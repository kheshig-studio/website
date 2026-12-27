(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const oc="170",Ld=0,Bc=1,Dd=2,lc=1,Id=2,Xn=3,Qn=0,Je=1,gn=2,vi=0,Ts=1,Es=2,Hc=3,Vc=4,Ud=5,Ii=100,Nd=101,Fd=102,kd=103,zd=104,Od=200,Bd=201,Hd=202,Vd=203,Qo=204,tl=205,Gd=206,Wd=207,Xd=208,Yd=209,$d=210,qd=211,Zd=212,Kd=213,jd=214,el=0,nl=1,il=2,Ls=3,sl=4,rl=5,al=6,ol=7,cc=0,Jd=1,Qd=2,Zn=0,tf=1,ef=2,nf=3,vu=4,sf=5,rf=6,af=7,xu=300,Ds=301,Is=302,ll=303,cl=304,Wa=306,ur=1e3,zi=1001,hl=1002,Rn=1003,of=1004,Ar=1005,In=1006,Ka=1007,Oi=1008,ti=1009,_u=1010,yu=1011,dr=1012,hc=1013,Gi=1014,$n=1015,_r=1016,uc=1017,dc=1018,Us=1020,Mu=35902,Su=1021,bu=1022,An=1023,wu=1024,Tu=1025,As=1026,Ns=1027,Eu=1028,fc=1029,Au=1030,pc=1031,mc=1033,xa=33776,_a=33777,ya=33778,Ma=33779,ul=35840,dl=35841,fl=35842,pl=35843,ml=36196,gl=37492,vl=37496,xl=37808,_l=37809,yl=37810,Ml=37811,Sl=37812,bl=37813,wl=37814,Tl=37815,El=37816,Al=37817,Rl=37818,Cl=37819,Pl=37820,Ll=37821,Sa=36492,Dl=36494,Il=36495,Ru=36283,Ul=36284,Nl=36285,Fl=36286,lf=3200,cf=3201,gc=0,hf=1,mi="",Ke="srgb",zs="srgb-linear",Xa="linear",he="srgb",Ki=7680,Gc=519,uf=512,df=513,ff=514,Cu=515,pf=516,mf=517,gf=518,vf=519,kl=35044,Wc="300 es",qn=2e3,Ca=2001;class Os{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ba=Math.PI/180,zl=180/Math.PI;function Kn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Ye(i,t,e){return Math.max(t,Math.min(e,i))}function xf(i,t){return(i%t+t)%t}function ja(i,t,e){return(1-e)*i+e*t}function Dn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function de(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,r,a,o,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],b=s[1],M=s[4],_=s[7],L=s[2],A=s[5],R=s[8];return r[0]=a*x+o*b+l*L,r[3]=a*m+o*M+l*A,r[6]=a*f+o*_+l*R,r[1]=c*x+h*b+u*L,r[4]=c*m+h*M+u*A,r[7]=c*f+h*_+u*R,r[2]=d*x+p*b+g*L,r[5]=d*m+p*M+g*A,r[8]=d*f+p*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(o*n-s*a)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ja.makeScale(t,e)),this}rotate(t){return this.premultiply(Ja.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ja.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ja=new Zt;function Pu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Pa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function _f(){const i=Pa("canvas");return i.style.display="block",i}const Xc={};function ir(i){i in Xc||(Xc[i]=!0,console.warn(i))}function yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Mf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Sf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ee={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(i.r=jn(i.r),i.g=jn(i.g),i.b=jn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(i.r=Rs(i.r),i.g=Rs(i.g),i.b=Rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===mi?Xa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function jn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Yc=[.64,.33,.3,.6,.15,.06],$c=[.2126,.7152,.0722],qc=[.3127,.329],Zc=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kc=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[zs]:{primaries:Yc,whitePoint:qc,transfer:Xa,toXYZ:Zc,fromXYZ:Kc,luminanceCoefficients:$c,workingColorSpaceConfig:{unpackColorSpace:Ke},outputColorSpaceConfig:{drawingBufferColorSpace:Ke}},[Ke]:{primaries:Yc,whitePoint:qc,transfer:he,toXYZ:Zc,fromXYZ:Kc,luminanceCoefficients:$c,outputColorSpaceConfig:{drawingBufferColorSpace:Ke}}});let ji;class bf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=Pa("canvas")),ji.width=t.width,ji.height=t.height;const n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Pa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=jn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(jn(e[n]/255)*255):e[n]=jn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let wf=0;class Lu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:wf++}),this.uuid=Kn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qa(s[a].image)):r.push(Qa(s[a]))}else r=Qa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Qa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Tf=0;class Qe extends Os{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=zi,s=zi,r=In,a=Oi,o=An,l=ti,c=Qe.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Kn(),this.name="",this.source=new Lu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ur:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case hl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ur:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case hl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=xu;Qe.DEFAULT_ANISOTROPY=1;class fe{constructor(t=0,e=0,n=0,s=1){fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,_=(p+1)/2,L=(f+1)/2,A=(h+d)/4,R=(u+x)/4,D=(g+m)/4;return M>_&&M>L?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=R/n):_>L?_<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),n=A/s,r=D/s):L<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),n=R/r,s=D/r),this.set(n,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-x)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ef extends Os{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Lu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends Ef{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Du extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Af extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Cn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-o;const f=l*d+c*p+h*g+u*x,b=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){const L=Math.sqrt(M),A=Math.atan2(L,f*b);m=Math.sin(m*A)/L,o=Math.sin(o*A)/L}const _=o*b;if(l=l*m+d*_,c=c*m+p*_,h=h*m+g*_,u=u*m+x*_,m===1-o){const L=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=L,c*=L,h*=L,u*=L}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-o*p,t[e+2]=c*g+h*p+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ye(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return to.copy(this).projectOnVector(t),this.sub(to)}reflect(t){return this.sub(to.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ye(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const to=new w,jc=new Cn;class yr{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Mn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mn):Mn.fromBufferAttribute(r,a),Mn.applyMatrix4(t.matrixWorld),this.expandByPoint(Mn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Rr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Rr.copy(n.boundingBox)),Rr.applyMatrix4(t.matrixWorld),this.union(Rr)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Mn),Mn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Cr.subVectors(this.max,Gs),Ji.subVectors(t.a,Gs),Qi.subVectors(t.b,Gs),ts.subVectors(t.c,Gs),ai.subVectors(Qi,Ji),oi.subVectors(ts,Qi),_i.subVectors(Ji,ts);let e=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-_i.z,_i.y,ai.z,0,-ai.x,oi.z,0,-oi.x,_i.z,0,-_i.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-_i.y,_i.x,0];return!eo(e,Ji,Qi,ts,Cr)||(e=[1,0,0,0,1,0,0,0,1],!eo(e,Ji,Qi,ts,Cr))?!1:(Pr.crossVectors(ai,oi),e=[Pr.x,Pr.y,Pr.z],eo(e,Ji,Qi,ts,Cr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new w,new w,new w,new w,new w,new w,new w,new w],Mn=new w,Rr=new yr,Ji=new w,Qi=new w,ts=new w,ai=new w,oi=new w,_i=new w,Gs=new w,Cr=new w,Pr=new w,yi=new w;function eo(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){yi.fromArray(i,r);const o=s.x*Math.abs(yi.x)+s.y*Math.abs(yi.y)+s.z*Math.abs(yi.z),l=t.dot(yi),c=e.dot(yi),h=n.dot(yi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Rf=new yr,Ws=new w,no=new w;class Mr{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Rf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ws.subVectors(t,this.center);const e=Ws.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ws,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(no.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ws.copy(t.center).add(no)),this.expandByPoint(Ws.copy(t.center).sub(no))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const On=new w,io=new w,Lr=new w,li=new w,so=new w,Dr=new w,ro=new w;class vc{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,On)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=On.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(On.copy(this.origin).addScaledVector(this.direction,e),On.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){io.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),li.copy(this.origin).sub(io);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Lr),o=li.dot(this.direction),l=-li.dot(Lr),c=li.lengthSq(),h=Math.abs(1-a*a);let u,d,p,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(io).addScaledVector(Lr,d),p}intersectSphere(t,e){On.subVectors(t.center,this.origin);const n=On.dot(this.direction),s=On.dot(On)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,On)!==null}intersectTriangle(t,e,n,s,r){so.subVectors(e,t),Dr.subVectors(n,t),ro.crossVectors(so,Dr);let a=this.direction.dot(ro),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,t);const l=o*this.direction.dot(Dr.crossVectors(li,Dr));if(l<0)return null;const c=o*this.direction.dot(so.cross(li));if(c<0||l+c>a)return null;const h=-o*li.dot(ro);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,a,o,l,c,h,u,d,p,g,x,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,x,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,p,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),a=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-o*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d+x*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=x+d*o,e[10]=a*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=x-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const d=a*h,p=a*u,g=o*h,x=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const d=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=a*l,p=a*c,g=o*l,x=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Cf,t,Pf)}lookAt(t,e,n){const s=this.elements;return rn.subVectors(t,e),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),ci.crossVectors(n,rn),ci.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),ci.crossVectors(n,rn)),ci.normalize(),Ir.crossVectors(rn,ci),s[0]=ci.x,s[4]=Ir.x,s[8]=rn.x,s[1]=ci.y,s[5]=Ir.y,s[9]=rn.y,s[2]=ci.z,s[6]=Ir.z,s[10]=rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],b=n[3],M=n[7],_=n[11],L=n[15],A=s[0],R=s[4],D=s[8],y=s[12],v=s[1],C=s[5],z=s[9],T=s[13],I=s[2],k=s[6],N=s[10],V=s[14],F=s[3],K=s[7],it=s[11],rt=s[15];return r[0]=a*A+o*v+l*I+c*F,r[4]=a*R+o*C+l*k+c*K,r[8]=a*D+o*z+l*N+c*it,r[12]=a*y+o*T+l*V+c*rt,r[1]=h*A+u*v+d*I+p*F,r[5]=h*R+u*C+d*k+p*K,r[9]=h*D+u*z+d*N+p*it,r[13]=h*y+u*T+d*V+p*rt,r[2]=g*A+x*v+m*I+f*F,r[6]=g*R+x*C+m*k+f*K,r[10]=g*D+x*z+m*N+f*it,r[14]=g*y+x*T+m*V+f*rt,r[3]=b*A+M*v+_*I+L*F,r[7]=b*R+M*C+_*k+L*K,r[11]=b*D+M*z+_*N+L*it,r[15]=b*y+M*T+_*V+L*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*p-n*l*p)+x*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],b=u*m*c-x*d*c+x*l*p-o*m*p-u*l*f+o*d*f,M=g*d*c-h*m*c-g*l*p+a*m*p+h*l*f-a*d*f,_=h*x*c-g*u*c+g*o*p-a*x*p-h*o*f+a*u*f,L=g*u*l-h*x*l-g*o*d+a*x*d+h*o*m-a*u*m,A=e*b+n*M+s*_+r*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=b*R,t[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*R,t[2]=(o*m*r-x*l*r+x*s*c-n*m*c-o*s*f+n*l*f)*R,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*p-n*l*p)*R,t[4]=M*R,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*f-e*l*f)*R,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*R,t[8]=_*R,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*f-e*u*f)*R,t[10]=(a*x*r-g*o*r+g*n*c-e*x*c-a*n*f+e*o*f)*R,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*R,t[12]=L*R,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*R,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,g=r*u,x=a*h,m=a*u,f=o*u,b=l*c,M=l*h,_=l*u,L=n.x,A=n.y,R=n.z;return s[0]=(1-(x+f))*L,s[1]=(p+_)*L,s[2]=(g-M)*L,s[3]=0,s[4]=(p-_)*A,s[5]=(1-(d+f))*A,s[6]=(m+b)*A,s[7]=0,s[8]=(g+M)*R,s[9]=(m-b)*R,s[10]=(1-(d+x))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=es.set(s[0],s[1],s[2]).length();const a=es.set(s[4],s[5],s[6]).length(),o=es.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Sn.copy(this);const c=1/r,h=1/a,u=1/o;return Sn.elements[0]*=c,Sn.elements[1]*=c,Sn.elements[2]*=c,Sn.elements[4]*=h,Sn.elements[5]*=h,Sn.elements[6]*=h,Sn.elements[8]*=u,Sn.elements[9]*=u,Sn.elements[10]*=u,e.setFromRotationMatrix(Sn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=qn){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(o===qn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Ca)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=qn){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),d=(e+t)*c,p=(n+s)*h;let g,x;if(o===qn)g=(a+r)*u,x=-2*u;else if(o===Ca)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const es=new w,Sn=new le,Cf=new w(0,0,0),Pf=new w(1,1,1),ci=new w,Ir=new w,rn=new w,Jc=new le,Qc=new Cn;class xn{constructor(t=0,e=0,n=0,s=xn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Jc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xn.DEFAULT_ORDER="XYZ";class Iu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Lf=0;const th=new w,ns=new Cn,Bn=new le,Ur=new w,Xs=new w,Df=new w,If=new Cn,eh=new w(1,0,0),nh=new w(0,1,0),ih=new w(0,0,1),sh={type:"added"},Uf={type:"removed"},is={type:"childadded",child:null},ao={type:"childremoved",child:null};class we extends Os{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=Kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=we.DEFAULT_UP.clone();const t=new w,e=new xn,n=new Cn,s=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Zt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=we.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Iu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bn.lookAt(Xs,Ur,this.up):Bn.lookAt(Ur,Xs,this.up),this.quaternion.setFromRotationMatrix(Bn),s&&(Bn.extractRotation(s.matrixWorld),ns.setFromRotationMatrix(Bn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(sh),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Uf),ao.child=t,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(sh),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,t,Df),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xs,If,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}we.DEFAULT_UP=new w(0,1,0);we.DEFAULT_MATRIX_AUTO_UPDATE=!0;we.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new w,Hn=new w,oo=new w,Vn=new w,ss=new w,rs=new w,rh=new w,lo=new w,co=new w,ho=new w,uo=new fe,fo=new fe,po=new fe;class ln{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Hn.subVectors(n,e),oo.subVectors(t,e);const a=bn.dot(bn),o=bn.dot(Hn),l=bn.dot(oo),c=Hn.dot(Hn),h=Hn.dot(oo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Vn)===null?!1:Vn.x>=0&&Vn.y>=0&&Vn.x+Vn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Vn.x),l.addScaledVector(a,Vn.y),l.addScaledVector(o,Vn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return uo.setScalar(0),fo.setScalar(0),po.setScalar(0),uo.fromBufferAttribute(t,e),fo.fromBufferAttribute(t,n),po.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uo,r.x),a.addScaledVector(fo,r.y),a.addScaledVector(po,r.z),a}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Hn.subVectors(t,e),bn.cross(Hn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),bn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ln.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ln.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return ln.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return ln.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ln.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ss.subVectors(s,n),rs.subVectors(r,n),lo.subVectors(t,n);const l=ss.dot(lo),c=rs.dot(lo);if(l<=0&&c<=0)return e.copy(n);co.subVectors(t,s);const h=ss.dot(co),u=rs.dot(co);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(ss,a);ho.subVectors(t,r);const p=ss.dot(ho),g=rs.dot(ho);if(g>=0&&p<=g)return e.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(rs,o);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return rh.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(rh,o);const f=1/(m+x+d);return a=x*f,o=d*f,e.copy(n).addScaledVector(ss,a).addScaledVector(rs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function mo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class zt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=xf(t,1),e=Ye(e,0,1),n=Ye(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=mo(a,r,t+1/3),this.g=mo(a,r,t),this.b=mo(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){const n=Uu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=jn(t.r),this.g=jn(t.g),this.b=jn(t.b),this}copyLinearToSRGB(t){return this.r=Rs(t.r),this.g=Rs(t.g),this.b=Rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return ee.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Ye(Ve.r*255,0,255))*65536+Math.round(Ye(Ve.g*255,0,255))*256+Math.round(Ye(Ve.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,s=Ve.g,r=Ve.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Ke){ee.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,s=Ve.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Nr);const n=ja(hi.h,Nr.h,e),s=ja(hi.s,Nr.s,e),r=ja(hi.l,Nr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new zt;zt.NAMES=Uu;let Nf=0;class ii extends Os{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=Kn(),this.name="",this.blending=Ts,this.side=Qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qo,this.blendDst=tl,this.blendEquation=Ii,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ts&&(n.blending=this.blending),this.side!==Qn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Qo&&(n.blendSrc=this.blendSrc),this.blendDst!==tl&&(n.blendDst=this.blendDst),this.blendEquation!==Ii&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ye extends ii{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new w,Fr=new ot;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kl,this.updateRanges=[],this.gpuType=$n,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Fr.fromBufferAttribute(this,e),Fr.applyMatrix3(t),this.setXY(e,Fr.x,Fr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kl&&(t.usage=this.usage),t}}class Nu extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Fu extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Me extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Ff=0;const un=new le,go=new we,as=new w,an=new yr,Ys=new yr,Fe=new w;class Oe extends Os{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ff++}),this.uuid=Kn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Pu(t)?Fu:Nu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return un.makeRotationFromQuaternion(t),this.applyMatrix4(un),this}rotateX(t){return un.makeRotationX(t),this.applyMatrix4(un),this}rotateY(t){return un.makeRotationY(t),this.applyMatrix4(un),this}rotateZ(t){return un.makeRotationZ(t),this.applyMatrix4(un),this}translate(t,e,n){return un.makeTranslation(t,e,n),this.applyMatrix4(un),this}scale(t,e,n){return un.makeScale(t,e,n),this.applyMatrix4(un),this}lookAt(t){return go.lookAt(t),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Me(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Ys.setFromBufferAttribute(o),this.morphTargetsRelative?(Fe.addVectors(an.min,Ys.min),an.expandByPoint(Fe),Fe.addVectors(an.max,Ys.max),an.expandByPoint(Fe)):(an.expandByPoint(Ys.min),an.expandByPoint(Ys.max))}an.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Fe.fromBufferAttribute(o,c),l&&(as.fromBufferAttribute(t,c),Fe.add(as)),s=Math.max(s,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let D=0;D<n.count;D++)o[D]=new w,l[D]=new w;const c=new w,h=new w,u=new w,d=new ot,p=new ot,g=new ot,x=new w,m=new w;function f(D,y,v){c.fromBufferAttribute(n,D),h.fromBufferAttribute(n,y),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,D),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(C),o[D].add(x),o[y].add(x),o[v].add(x),l[D].add(m),l[y].add(m),l[v].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let D=0,y=b.length;D<y;++D){const v=b[D],C=v.start,z=v.count;for(let T=C,I=C+z;T<I;T+=3)f(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const M=new w,_=new w,L=new w,A=new w;function R(D){L.fromBufferAttribute(s,D),A.copy(L);const y=o[D];M.copy(y),M.sub(L.multiplyScalar(L.dot(y))).normalize(),_.crossVectors(A,y);const C=_.dot(l[D])<0?-1:1;a.setXYZW(D,M.x,M.y,M.z,C)}for(let D=0,y=b.length;D<y;++D){const v=b[D],C=v.start,z=v.count;for(let T=C,I=C+z;T<I;T+=3)R(t.getX(T+0)),R(t.getX(T+1)),R(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new w,r=new w,a=new w,o=new w,l=new w,c=new w,h=new w,u=new w;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new tn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Oe,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,n);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ah=new le,Mi=new vc,kr=new Mr,oh=new w,zr=new w,Or=new w,Br=new w,vo=new w,Hr=new w,lh=new w,Vr=new w;class Et extends we{constructor(t=new Oe,e=new ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){Hr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(vo.fromBufferAttribute(u,t),a?Hr.addScaledVector(vo,h):Hr.addScaledVector(vo.sub(e),h))}e.add(Hr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),Mi.copy(t.ray).recast(t.near),!(kr.containsPoint(Mi.origin)===!1&&(Mi.intersectSphere(kr,oh)===null||Mi.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(ah.copy(r).invert(),Mi.copy(t.ray).applyMatrix4(ah),!(n.boundingBox!==null&&Mi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Mi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,L=M;_<L;_+=3){const A=o.getX(_),R=o.getX(_+1),D=o.getX(_+2);s=Gr(this,f,t,n,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const b=o.getX(m),M=o.getX(m+1),_=o.getX(m+2);s=Gr(this,a,t,n,c,h,u,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=a[m.materialIndex],b=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let _=b,L=M;_<L;_+=3){const A=_,R=_+1,D=_+2;s=Gr(this,f,t,n,c,h,u,A,R,D),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const b=m,M=m+1,_=m+2;s=Gr(this,a,t,n,c,h,u,b,M,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function kf(i,t,e,n,s,r,a,o){let l;if(t.side===Je?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Qn,o),l===null)return null;Vr.copy(o),Vr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Vr);return c<e.near||c>e.far?null:{distance:c,point:Vr.clone(),object:i}}function Gr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,zr),i.getVertexPosition(l,Or),i.getVertexPosition(c,Br);const h=kf(i,t,e,n,zr,Or,Br,lh);if(h){const u=new w;ln.getBarycoord(lh,zr,Or,Br,u),s&&(h.uv=ln.getInterpolatedAttribute(s,o,l,c,u,new ot)),r&&(h.uv1=ln.getInterpolatedAttribute(r,o,l,c,u,new ot)),a&&(h.normal=ln.getInterpolatedAttribute(a,o,l,c,u,new w),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new w,materialIndex:0};ln.getNormal(zr,Or,Br,d.normal),h.face=d,h.barycoord=u}return h}class cn extends Oe{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Me(c,3)),this.setAttribute("normal",new Me(h,3)),this.setAttribute("uv",new Me(u,2));function g(x,m,f,b,M,_,L,A,R,D,y){const v=_/R,C=L/D,z=_/2,T=L/2,I=A/2,k=R+1,N=D+1;let V=0,F=0;const K=new w;for(let it=0;it<N;it++){const rt=it*C-T;for(let Tt=0;Tt<k;Tt++){const Xt=Tt*v-z;K[x]=Xt*b,K[m]=rt*M,K[f]=I,c.push(K.x,K.y,K.z),K[x]=0,K[m]=0,K[f]=A>0?1:-1,h.push(K.x,K.y,K.z),u.push(Tt/R),u.push(1-it/D),V+=1}}for(let it=0;it<D;it++)for(let rt=0;rt<R;rt++){const Tt=d+rt+k*it,Xt=d+rt+k*(it+1),$=d+(rt+1)+k*(it+1),nt=d+(rt+1)+k*it;l.push(Tt,Xt,nt),l.push(Xt,$,nt),F+=6}o.addGroup(p,F,y),p+=F,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ze(i){const t={};for(let e=0;e<i.length;e++){const n=Fs(i[e]);for(const s in n)t[s]=n[s]}return t}function zf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ku(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}const Of={clone:Fs,merge:Ze};var Bf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ei extends ii{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bf,this.fragmentShader=Hf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Fs(t.uniforms),this.uniformsGroups=zf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class zu extends we{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new w,ch=new ot,hh=new ot;class nn extends zu{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=zl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ba*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return zl*2*Math.atan(Math.tan(ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,ch,hh),e.subVectors(hh,ch)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ba*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const os=-90,ls=1;class Vf extends we{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new nn(os,ls,t,e);s.layers=this.layers,this.add(s);const r=new nn(os,ls,t,e);r.layers=this.layers,this.add(r);const a=new nn(os,ls,t,e);a.layers=this.layers,this.add(a);const o=new nn(os,ls,t,e);o.layers=this.layers,this.add(o);const l=new nn(os,ls,t,e);l.layers=this.layers,this.add(l);const c=new nn(os,ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===qn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ca)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class Ou extends Qe{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ds,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Gf extends Wi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ou(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new ei({name:"CubemapFromEquirect",uniforms:Fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Je,blending:vi});r.uniforms.tEquirect.value=e;const a=new Et(s,r),o=e.minFilter;return e.minFilter===Oi&&(e.minFilter=In),new Vf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const xo=new w,Wf=new w,Xf=new Zt;class Pi{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=xo.subVectors(n,e).cross(Wf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(xo),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Xf.getNormalMatrix(t),s=this.coplanarPoint(xo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new Mr,Wr=new w;class xc{constructor(t=new Pi,e=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=qn){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],b=s[13],M=s[14],_=s[15];if(n[0].setComponents(l-r,d-c,m-p,_-f).normalize(),n[1].setComponents(l+r,d+c,m+p,_+f).normalize(),n[2].setComponents(l+a,d+h,m+g,_+b).normalize(),n[3].setComponents(l-a,d-h,m-g,_-b).normalize(),n[4].setComponents(l-o,d-u,m-x,_-M).normalize(),e===qn)n[5].setComponents(l+o,d+u,m+x,_+M).normalize();else if(e===Ca)n[5].setComponents(o,u,x,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Wr.x=s.normal.x>0?t.max.x:t.min.x,Wr.y=s.normal.y>0?t.max.y:t.min.y,Wr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Bu(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Yf(i){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Un extends Oe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){const b=f*d-a;for(let M=0;M<c;M++){const _=M*u-r;g.push(_,-b,0),x.push(0,0,1),m.push(M/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){const M=b+c*f,_=b+c*(f+1),L=b+1+c*(f+1),A=b+1+c*f;p.push(M,_,A),p.push(_,L,A)}this.setIndex(p),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Un(t.width,t.height,t.widthSegments,t.heightSegments)}}var $f=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qf=`#ifdef USE_ALPHAHASH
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
#endif`,Zf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qf=`#ifdef USE_AOMAP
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
#endif`,t0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e0=`#ifdef USE_BATCHING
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
#endif`,n0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,a0=`#ifdef USE_IRIDESCENCE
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
#endif`,o0=`#ifdef USE_BUMPMAP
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
#endif`,l0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,c0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,d0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,f0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,p0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,m0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,g0=`#define PI 3.141592653589793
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
} // validated`,v0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,x0=`vec3 transformedNormal = objectNormal;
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
#endif`,_0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,M0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,b0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,E0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,C0=`#ifdef USE_ENVMAP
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
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,D0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,I0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
}`,N0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,F0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,k0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,z0=`uniform bool receiveShadow;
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
#endif`,O0=`#ifdef USE_ENVMAP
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
#endif`,B0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,H0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,G0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,W0=`PhysicalMaterial material;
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
#endif`,X0=`struct PhysicalMaterial {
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
}`,Y0=`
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,q0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Z0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Q0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ep=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,np=`#if defined( USE_POINTS_UV )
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
#endif`,ip=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ap=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,op=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lp=`#ifdef USE_MORPHTARGETS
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
#endif`,cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,up=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,mp=`#ifdef USE_NORMALMAP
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
#endif`,gp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,vp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_p=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ep=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lp=`float getShadowMask() {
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
}`,Dp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ip=`#ifdef USE_SKINNING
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
#endif`,Up=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Np=`#ifdef USE_SKINNING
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
#endif`,Fp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Op=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bp=`#ifdef USE_TRANSMISSION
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
#endif`,Hp=`#ifdef USE_TRANSMISSION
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
#endif`,Vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$p=`uniform sampler2D t2D;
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jp=`#include <common>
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
}`,Qp=`#if DEPTH_PACKING == 3200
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
}`,tm=`#define DISTANCE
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
}`,em=`#define DISTANCE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,im=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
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
}`,rm=`uniform vec3 diffuse;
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
}`,am=`#include <common>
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#define LAMBERT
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
}`,cm=`#define LAMBERT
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
}`,hm=`#define MATCAP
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
}`,um=`#define MATCAP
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
}`,dm=`#define NORMAL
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
}`,fm=`#define NORMAL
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
}`,pm=`#define PHONG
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
}`,mm=`#define PHONG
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
}`,gm=`#define STANDARD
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
}`,vm=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,_m=`#define TOON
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
}`,ym=`uniform float size;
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#include <common>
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
}`,bm=`uniform vec3 color;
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
}`,wm=`uniform float rotation;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:$f,alphahash_pars_fragment:qf,alphamap_fragment:Zf,alphamap_pars_fragment:Kf,alphatest_fragment:jf,alphatest_pars_fragment:Jf,aomap_fragment:Qf,aomap_pars_fragment:t0,batching_pars_vertex:e0,batching_vertex:n0,begin_vertex:i0,beginnormal_vertex:s0,bsdfs:r0,iridescence_fragment:a0,bumpmap_pars_fragment:o0,clipping_planes_fragment:l0,clipping_planes_pars_fragment:c0,clipping_planes_pars_vertex:h0,clipping_planes_vertex:u0,color_fragment:d0,color_pars_fragment:f0,color_pars_vertex:p0,color_vertex:m0,common:g0,cube_uv_reflection_fragment:v0,defaultnormal_vertex:x0,displacementmap_pars_vertex:_0,displacementmap_vertex:y0,emissivemap_fragment:M0,emissivemap_pars_fragment:S0,colorspace_fragment:b0,colorspace_pars_fragment:w0,envmap_fragment:T0,envmap_common_pars_fragment:E0,envmap_pars_fragment:A0,envmap_pars_vertex:R0,envmap_physical_pars_fragment:O0,envmap_vertex:C0,fog_vertex:P0,fog_pars_vertex:L0,fog_fragment:D0,fog_pars_fragment:I0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:N0,lights_lambert_fragment:F0,lights_lambert_pars_fragment:k0,lights_pars_begin:z0,lights_toon_fragment:B0,lights_toon_pars_fragment:H0,lights_phong_fragment:V0,lights_phong_pars_fragment:G0,lights_physical_fragment:W0,lights_physical_pars_fragment:X0,lights_fragment_begin:Y0,lights_fragment_maps:$0,lights_fragment_end:q0,logdepthbuf_fragment:Z0,logdepthbuf_pars_fragment:K0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:J0,map_fragment:Q0,map_pars_fragment:tp,map_particle_fragment:ep,map_particle_pars_fragment:np,metalnessmap_fragment:ip,metalnessmap_pars_fragment:sp,morphinstance_vertex:rp,morphcolor_vertex:ap,morphnormal_vertex:op,morphtarget_pars_vertex:lp,morphtarget_vertex:cp,normal_fragment_begin:hp,normal_fragment_maps:up,normal_pars_fragment:dp,normal_pars_vertex:fp,normal_vertex:pp,normalmap_pars_fragment:mp,clearcoat_normal_fragment_begin:gp,clearcoat_normal_fragment_maps:vp,clearcoat_pars_fragment:xp,iridescence_pars_fragment:_p,opaque_fragment:yp,packing:Mp,premultiplied_alpha_fragment:Sp,project_vertex:bp,dithering_fragment:wp,dithering_pars_fragment:Tp,roughnessmap_fragment:Ep,roughnessmap_pars_fragment:Ap,shadowmap_pars_fragment:Rp,shadowmap_pars_vertex:Cp,shadowmap_vertex:Pp,shadowmask_pars_fragment:Lp,skinbase_vertex:Dp,skinning_pars_vertex:Ip,skinning_vertex:Up,skinnormal_vertex:Np,specularmap_fragment:Fp,specularmap_pars_fragment:kp,tonemapping_fragment:zp,tonemapping_pars_fragment:Op,transmission_fragment:Bp,transmission_pars_fragment:Hp,uv_pars_fragment:Vp,uv_pars_vertex:Gp,uv_vertex:Wp,worldpos_vertex:Xp,background_vert:Yp,background_frag:$p,backgroundCube_vert:qp,backgroundCube_frag:Zp,cube_vert:Kp,cube_frag:jp,depth_vert:Jp,depth_frag:Qp,distanceRGBA_vert:tm,distanceRGBA_frag:em,equirect_vert:nm,equirect_frag:im,linedashed_vert:sm,linedashed_frag:rm,meshbasic_vert:am,meshbasic_frag:om,meshlambert_vert:lm,meshlambert_frag:cm,meshmatcap_vert:hm,meshmatcap_frag:um,meshnormal_vert:dm,meshnormal_frag:fm,meshphong_vert:pm,meshphong_frag:mm,meshphysical_vert:gm,meshphysical_frag:vm,meshtoon_vert:xm,meshtoon_frag:_m,points_vert:ym,points_frag:Mm,shadow_vert:Sm,shadow_frag:bm,sprite_vert:wm,sprite_frag:Tm},ut={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Ln={basic:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new zt(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ze([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ze([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ze([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new zt(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ze([ut.points,ut.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ze([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ze([ut.common,ut.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ze([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ze([ut.sprite,ut.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ze([ut.common,ut.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ze([ut.lights,ut.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Ln.physical={uniforms:Ze([Ln.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const Xr={r:0,b:0,g:0},bi=new xn,Em=new le;function Am(i,t,e,n,s,r,a){const o=new zt(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?e:t).get(M)),M}function x(b){let M=!1;const _=g(b);_===null?f(o,l):_&&_.isColor&&(f(_,1),M=!0);const L=i.xr.getEnvironmentBlendMode();L==="additive"?n.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(b,M){const _=g(M);_&&(_.isCubeTexture||_.mapping===Wa)?(h===void 0&&(h=new Et(new cn(1,1,1),new ei({name:"BackgroundCubeMaterial",uniforms:Fs(Ln.backgroundCube.uniforms),vertexShader:Ln.backgroundCube.vertexShader,fragmentShader:Ln.backgroundCube.fragmentShader,side:Je,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(L,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),bi.copy(M.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(bi)),h.material.toneMapped=ee.getTransfer(_.colorSpace)!==he,(u!==_||d!==_.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Et(new Un(2,2),new ei({name:"BackgroundMaterial",uniforms:Fs(Ln.background.uniforms),vertexShader:Ln.background.vertexShader,fragmentShader:Ln.background.fragmentShader,side:Qn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=ee.getTransfer(_.colorSpace)!==he,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||d!==_.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=_,d=_.version,p=i.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,M){b.getRGB(Xr,ku(i)),n.buffers.color.setClear(Xr.r,Xr.g,Xr.b,M,a)}return{getClearColor:function(){return o},setClearColor:function(b,M=1){o.set(b),l=M,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:x,addToRenderList:m}}function Rm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(v,C,z,T,I){let k=!1;const N=u(T,z,C);r!==N&&(r=N,c(r.object)),k=p(v,T,z,I),k&&g(v,T,z,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(k||a)&&(a=!1,_(v,C,z,T),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,C,z){const T=z.wireframe===!0;let I=n[v.id];I===void 0&&(I={},n[v.id]=I);let k=I[C.id];k===void 0&&(k={},I[C.id]=k);let N=k[T];return N===void 0&&(N=d(l()),k[T]=N),N}function d(v){const C=[],z=[],T=[];for(let I=0;I<e;I++)C[I]=0,z[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:z,attributeDivisors:T,object:v,attributes:{},index:null}}function p(v,C,z,T){const I=r.attributes,k=C.attributes;let N=0;const V=z.getAttributes();for(const F in V)if(V[F].location>=0){const it=I[F];let rt=k[F];if(rt===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),it===void 0||it.attribute!==rt||rt&&it.data!==rt.data)return!0;N++}return r.attributesNum!==N||r.index!==T}function g(v,C,z,T){const I={},k=C.attributes;let N=0;const V=z.getAttributes();for(const F in V)if(V[F].location>=0){let it=k[F];it===void 0&&(F==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),F==="instanceColor"&&v.instanceColor&&(it=v.instanceColor));const rt={};rt.attribute=it,it&&it.data&&(rt.data=it.data),I[F]=rt,N++}r.attributes=I,r.attributesNum=N,r.index=T}function x(){const v=r.newAttributes;for(let C=0,z=v.length;C<z;C++)v[C]=0}function m(v){f(v,0)}function f(v,C){const z=r.newAttributes,T=r.enabledAttributes,I=r.attributeDivisors;z[v]=1,T[v]===0&&(i.enableVertexAttribArray(v),T[v]=1),I[v]!==C&&(i.vertexAttribDivisor(v,C),I[v]=C)}function b(){const v=r.newAttributes,C=r.enabledAttributes;for(let z=0,T=C.length;z<T;z++)C[z]!==v[z]&&(i.disableVertexAttribArray(z),C[z]=0)}function M(v,C,z,T,I,k,N){N===!0?i.vertexAttribIPointer(v,C,z,I,k):i.vertexAttribPointer(v,C,z,T,I,k)}function _(v,C,z,T){x();const I=T.attributes,k=z.getAttributes(),N=C.defaultAttributeValues;for(const V in k){const F=k[V];if(F.location>=0){let K=I[V];if(K===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(K=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(K=v.instanceColor)),K!==void 0){const it=K.normalized,rt=K.itemSize,Tt=t.get(K);if(Tt===void 0)continue;const Xt=Tt.buffer,$=Tt.type,nt=Tt.bytesPerElement,mt=$===i.INT||$===i.UNSIGNED_INT||K.gpuType===hc;if(K.isInterleavedBufferAttribute){const lt=K.data,St=lt.stride,kt=K.offset;if(lt.isInstancedInterleavedBuffer){for(let Ut=0;Ut<F.locationSize;Ut++)f(F.location+Ut,lt.meshPerAttribute);v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let Ut=0;Ut<F.locationSize;Ut++)m(F.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let Ut=0;Ut<F.locationSize;Ut++)M(F.location+Ut,rt/F.locationSize,$,it,St*nt,(kt+rt/F.locationSize*Ut)*nt,mt)}else{if(K.isInstancedBufferAttribute){for(let lt=0;lt<F.locationSize;lt++)f(F.location+lt,K.meshPerAttribute);v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<F.locationSize;lt++)m(F.location+lt);i.bindBuffer(i.ARRAY_BUFFER,Xt);for(let lt=0;lt<F.locationSize;lt++)M(F.location+lt,rt/F.locationSize,$,it,rt*nt,rt/F.locationSize*lt*nt,mt)}}else if(N!==void 0){const it=N[V];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(F.location,it);break;case 3:i.vertexAttrib3fv(F.location,it);break;case 4:i.vertexAttrib4fv(F.location,it);break;default:i.vertexAttrib1fv(F.location,it)}}}}b()}function L(){D();for(const v in n){const C=n[v];for(const z in C){const T=C[z];for(const I in T)h(T[I].object),delete T[I];delete C[z]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const z in C){const T=C[z];for(const I in T)h(T[I].object),delete T[I];delete C[z]}delete n[v.id]}function R(v){for(const C in n){const z=n[C];if(z[v.id]===void 0)continue;const T=z[v.id];for(const I in T)h(T[I].object),delete T[I];delete z[v.id]}}function D(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:y,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:b}}function Cm(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Pm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==An&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const D=R===_r&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==ti&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==$n&&!D)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),_=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),L=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:b,maxVaryings:M,maxFragmentUniforms:_,vertexTextures:L,maxSamples:A}}function Lm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new Pi,o=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const b=r?0:n,M=b*4;let _=f.clippingState||null;l.value=_,_=h(g,d,M,p);for(let L=0;L!==M;++L)_[L]=e[L];f.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=p+x*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,_=p;M!==x;++M,_+=4)a.copy(u[M]).applyMatrix4(b,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function Dm(i){let t=new WeakMap;function e(a,o){return o===ll?a.mapping=Ds:o===cl&&(a.mapping=Is),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===ll||o===cl)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new Gf(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Hu extends zu{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ss=4,uh=[.125,.215,.35,.446,.526,.582],Ui=20,_o=new Hu,dh=new zt;let yo=null,Mo=0,So=0,bo=!1;const Li=(1+Math.sqrt(5))/2,cs=1/Li,fh=[new w(-Li,cs,0),new w(Li,cs,0),new w(-cs,0,Li),new w(cs,0,Li),new w(0,Li,-cs),new w(0,Li,cs),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class Ol{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=gh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=mh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yo,Mo,So),this._renderer.xr.enabled=bo,t.scissorTest=!1,Yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ds||t.mapping===Is?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yo=this._renderer.getRenderTarget(),Mo=this._renderer.getActiveCubeFace(),So=this._renderer.getActiveMipmapLevel(),bo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:In,minFilter:In,generateMipmaps:!1,type:_r,format:An,colorSpace:zs,depthBuffer:!1},s=ph(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ph(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(r)),this._blurMaterial=Um(r,t,e)}return s}_compileMaterial(t){const e=new Et(this._lodPlanes[0],t);this._renderer.compile(e,_o)}_sceneToCubeUV(t,e,n,s){const o=new nn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(dh),h.toneMapping=Zn,h.autoClear=!1;const p=new ye({name:"PMREM.Background",side:Je,depthWrite:!1,depthTest:!1}),g=new Et(new cn,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(dh),x=!0);for(let f=0;f<6;f++){const b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const M=this._cubeSize;Yr(s,b*M,f>2?M:0,M,M),h.setRenderTarget(s),x&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ds||t.mapping===Is;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=gh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=mh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;Yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,_o)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=fh[(s-r-1)%fh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Et(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ui-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Ui;m>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ui}`);const f=[];let b=0;for(let R=0;R<Ui;++R){const D=R/x,y=Math.exp(-D*D/2);f.push(y),R===0?b+=y:R<m&&(b+=2*y)}for(let R=0;R<f.length;R++)f[R]=f[R]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:M}=this;d.dTheta.value=g,d.mipInt.value=M-n;const _=this._sizeLods[s],L=3*_*(s>M-Ss?s-M+Ss:0),A=4*(this._cubeSize-_);Yr(e,L,A,3*_,2*_),l.setRenderTarget(e),l.render(u,_o)}}function Im(i){const t=[],e=[],n=[];let s=i;const r=i-Ss+1+uh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ss?l=uh[a-i+Ss-1]:a===0&&(l=0),n.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,b=new Float32Array(x*g*p),M=new Float32Array(m*g*p),_=new Float32Array(f*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,D=A>2?0:-1,y=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];b.set(y,x*g*A),M.set(d,m*g*A);const v=[A,A,A,A,A,A];_.set(v,f*g*A)}const L=new Oe;L.setAttribute("position",new tn(b,x)),L.setAttribute("uv",new tn(M,m)),L.setAttribute("faceIndex",new tn(_,f)),t.push(L),s>Ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ph(i,t,e){const n=new Wi(i,t,e);return n.texture.mapping=Wa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Um(i,t,e){const n=new Float32Array(Ui),s=new w(0,1,0);return new ei({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:_c(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function mh(){return new ei({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_c(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function gh(){return new ei({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_c(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function _c(){return`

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
	`}function Nm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,c=l===ll||l===cl,h=l===Ds||l===Is;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Ol(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Ol(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Fm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ir("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function km(i,t,e,n){const s={},r=new WeakMap;function a(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",a),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const b=p.array;x=p.version;for(let M=0,_=b.length;M<_;M+=3){const L=b[M+0],A=b[M+1],R=b[M+2];d.push(L,A,A,R,R,L)}}else if(g!==void 0){const b=g.array;x=g.version;for(let M=0,_=b.length/3-1;M<_;M+=3){const L=M+0,A=M+1,R=M+2;d.push(L,A,A,R,R,L)}}else return;const m=new(Pu(d)?Fu:Nu)(d,1);m.version=x;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function zm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*a),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*a,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let b=0;b<g;b++)f+=p[b]*x[b];e.update(f,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Om(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Bm(i,t,e){const n=new WeakMap,s=new fe;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let v=function(){D.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var p=v;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),m===!0&&(_=3);let L=o.attributes.position.count*_,A=1;L>t.maxTextureSize&&(A=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);const R=new Float32Array(L*A*4*u),D=new Du(R,L,A,u);D.type=$n,D.needsUpdate=!0;const y=_*4;for(let C=0;C<u;C++){const z=f[C],T=b[C],I=M[C],k=L*A*4*C;for(let N=0;N<z.count;N++){const V=N*y;g===!0&&(s.fromBufferAttribute(z,N),R[k+V+0]=s.x,R[k+V+1]=s.y,R[k+V+2]=s.z,R[k+V+3]=0),x===!0&&(s.fromBufferAttribute(T,N),R[k+V+4]=s.x,R[k+V+5]=s.y,R[k+V+6]=s.z,R[k+V+7]=0),m===!0&&(s.fromBufferAttribute(I,N),R[k+V+8]=s.x,R[k+V+9]=s.y,R[k+V+10]=s.z,R[k+V+11]=I.itemSize===4?s.w:1)}}d={count:u,texture:D,size:new ot(L,A)},n.set(o,d),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Hm(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class Vu extends Qe{constructor(t,e,n,s,r,a,o,l,c,h=As){if(h!==As&&h!==Ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===As&&(n=Gi),n===void 0&&h===Ns&&(n=Us),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Rn,this.minFilter=l!==void 0?l:Rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Gu=new Qe,vh=new Vu(1,1),Wu=new Du,Xu=new Af,Yu=new Ou,xh=[],_h=[],yh=new Float32Array(16),Mh=new Float32Array(9),Sh=new Float32Array(4);function Bs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=xh[s];if(r===void 0&&(r=new Float32Array(s),xh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ne(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ya(i,t){let e=_h[t];e===void 0&&(e=new Int32Array(t),_h[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Ne(e,t)}}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Ne(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Ne(e,t)}}function Ym(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Sh.set(n),i.uniformMatrix2fv(this.addr,!1,Sh),Ne(e,n)}}function $m(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;Mh.set(n),i.uniformMatrix3fv(this.addr,!1,Mh),Ne(e,n)}}function qm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,n))return;yh.set(n),i.uniformMatrix4fv(this.addr,!1,yh),Ne(e,n)}}function Zm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Ne(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Ne(e,t)}}function Jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Ne(e,t)}}function Qm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function tg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Ne(e,t)}}function eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Ne(e,t)}}function ng(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Ne(e,t)}}function ig(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(vh.compareFunction=Cu,r=vh):r=Gu,e.setTexture2D(t||r,s)}function sg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Xu,s)}function rg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Yu,s)}function ag(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Wu,s)}function og(i){switch(i){case 5126:return Vm;case 35664:return Gm;case 35665:return Wm;case 35666:return Xm;case 35674:return Ym;case 35675:return $m;case 35676:return qm;case 5124:case 35670:return Zm;case 35667:case 35671:return Km;case 35668:case 35672:return jm;case 35669:case 35673:return Jm;case 5125:return Qm;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function lg(i,t){i.uniform1fv(this.addr,t)}function cg(i,t){const e=Bs(t,this.size,2);i.uniform2fv(this.addr,e)}function hg(i,t){const e=Bs(t,this.size,3);i.uniform3fv(this.addr,e)}function ug(i,t){const e=Bs(t,this.size,4);i.uniform4fv(this.addr,e)}function dg(i,t){const e=Bs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function fg(i,t){const e=Bs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function pg(i,t){const e=Bs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function mg(i,t){i.uniform1iv(this.addr,t)}function gg(i,t){i.uniform2iv(this.addr,t)}function vg(i,t){i.uniform3iv(this.addr,t)}function xg(i,t){i.uniform4iv(this.addr,t)}function _g(i,t){i.uniform1uiv(this.addr,t)}function yg(i,t){i.uniform2uiv(this.addr,t)}function Mg(i,t){i.uniform3uiv(this.addr,t)}function Sg(i,t){i.uniform4uiv(this.addr,t)}function bg(i,t,e){const n=this.cache,s=t.length,r=Ya(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Gu,r[a])}function wg(i,t,e){const n=this.cache,s=t.length,r=Ya(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Xu,r[a])}function Tg(i,t,e){const n=this.cache,s=t.length,r=Ya(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Yu,r[a])}function Eg(i,t,e){const n=this.cache,s=t.length,r=Ya(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Ne(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Wu,r[a])}function Ag(i){switch(i){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return xg;case 5125:return _g;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return bg;case 35679:case 36299:case 36307:return wg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}class Rg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=og(e.type)}}class Cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ag(e.type)}}class Pg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const wo=/(\w+)(\])?(\[|\.)?/g;function bh(i,t){i.seq.push(t),i.map[t.id]=t}function Lg(i,t,e){const n=i.name,s=n.length;for(wo.lastIndex=0;;){const r=wo.exec(n),a=wo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){bh(e,c===void 0?new Rg(o,i,t):new Cg(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Pg(o),bh(e,u)),e=u}}}class wa{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Lg(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function wh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const Dg=37297;let Ig=0;function Ug(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Th=new Zt;function Ng(i){ee._getMatrix(Th,ee.workingColorSpace,i);const t=`mat3( ${Th.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Xa:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Eh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Ug(i.getShaderSource(t),a)}else return s}function Fg(i,t){const e=Ng(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function kg(i,t){let e;switch(t){case tf:e="Linear";break;case ef:e="Reinhard";break;case nf:e="Cineon";break;case vu:e="ACESFilmic";break;case rf:e="AgX";break;case af:e="Neutral";break;case sf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $r=new w;function zg(){ee.getLuminanceCoefficients($r);const i=$r.x.toFixed(4),t=$r.y.toFixed(4),e=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(sr).join(`
`)}function Bg(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hg(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function sr(i){return i!==""}function Ah(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Rh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bl(i){return i.replace(Vg,Wg)}const Gg=new Map;function Wg(i,t){let e=jt[t];if(e===void 0){const n=Gg.get(t);if(n!==void 0)e=jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bl(e)}const Xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(i){return i.replace(Xg,Yg)}function Yg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ph(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function $g(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===lc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Id?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xn&&(t="SHADOWMAP_TYPE_VSM"),t}function qg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ds:case Is:t="ENVMAP_TYPE_CUBE";break;case Wa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Zg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Is:t="ENVMAP_MODE_REFRACTION";break}return t}function Kg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cc:t="ENVMAP_BLENDING_MULTIPLY";break;case Jd:t="ENVMAP_BLENDING_MIX";break;case Qd:t="ENVMAP_BLENDING_ADD";break}return t}function jg(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Jg(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=$g(e),c=qg(e),h=Zg(e),u=Kg(e),d=jg(e),p=Og(e),g=Bg(r),x=s.createProgram();let m,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(sr).join(`
`),f.length>0&&(f+=`
`)):(m=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(sr).join(`
`),f=[Ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?jt.tonemapping_pars_fragment:"",e.toneMapping!==Zn?kg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,Fg("linearToOutputTexel",e.outputColorSpace),zg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(sr).join(`
`)),a=Bl(a),a=Ah(a,e),a=Rh(a,e),o=Bl(o),o=Ah(o,e),o=Rh(o,e),a=Ch(a),o=Ch(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Wc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Wc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const M=b+m+a,_=b+f+o,L=wh(s,s.VERTEX_SHADER,M),A=wh(s,s.FRAGMENT_SHADER,_);s.attachShader(x,L),s.attachShader(x,A),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function R(C){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(x).trim(),T=s.getShaderInfoLog(L).trim(),I=s.getShaderInfoLog(A).trim();let k=!0,N=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,L,A);else{const V=Eh(s,L,"vertex"),F=Eh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+V+`
`+F)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(T===""||I==="")&&(N=!1);N&&(C.diagnostics={runnable:k,programLog:z,vertexShader:{log:T,prefix:m},fragmentShader:{log:I,prefix:f}})}s.deleteShader(L),s.deleteShader(A),D=new wa(s,x),y=Hg(s,x)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,Dg)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=L,this.fragmentShader=A,this}let Qg=0;class tv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ev(t),e.set(t,n)),n}}class ev{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}}function nv(i,t,e,n,s,r,a){const o=new Iu,l=new tv,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,v,C,z,T){const I=z.fog,k=T.geometry,N=y.isMeshStandardMaterial?z.environment:null,V=(y.isMeshStandardMaterial?e:t).get(y.envMap||N),F=V&&V.mapping===Wa?V.image.height:null,K=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));const it=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,rt=it!==void 0?it.length:0;let Tt=0;k.morphAttributes.position!==void 0&&(Tt=1),k.morphAttributes.normal!==void 0&&(Tt=2),k.morphAttributes.color!==void 0&&(Tt=3);let Xt,$,nt,mt;if(K){const oe=Ln[K];Xt=oe.vertexShader,$=oe.fragmentShader}else Xt=y.vertexShader,$=y.fragmentShader,l.update(y),nt=l.getVertexShaderID(y),mt=l.getFragmentShaderID(y);const lt=i.getRenderTarget(),St=i.state.buffers.depth.getReversed(),kt=T.isInstancedMesh===!0,Ut=T.isBatchedMesh===!0,Yt=!!y.map,j=!!y.matcap,st=!!V,U=!!y.aoMap,At=!!y.lightMap,tt=!!y.bumpMap,gt=!!y.normalMap,ht=!!y.displacementMap,Nt=!!y.emissiveMap,ft=!!y.metalnessMap,P=!!y.roughnessMap,S=y.anisotropy>0,G=y.clearcoat>0,q=y.dispersion>0,et=y.iridescence>0,Z=y.sheen>0,Rt=y.transmission>0,dt=S&&!!y.anisotropyMap,yt=G&&!!y.clearcoatMap,Qt=G&&!!y.clearcoatNormalMap,at=G&&!!y.clearcoatRoughnessMap,bt=et&&!!y.iridescenceMap,Ot=et&&!!y.iridescenceThicknessMap,Ht=Z&&!!y.sheenColorMap,wt=Z&&!!y.sheenRoughnessMap,te=!!y.specularMap,Kt=!!y.specularColorMap,pe=!!y.specularIntensityMap,O=Rt&&!!y.transmissionMap,pt=Rt&&!!y.thicknessMap,Y=!!y.gradientMap,Q=!!y.alphaMap,_t=y.alphaTest>0,vt=!!y.alphaHash,$t=!!y.extensions;let Te=Zn;y.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Te=i.toneMapping);const Be={shaderID:K,shaderType:y.type,shaderName:y.name,vertexShader:Xt,fragmentShader:$,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:Ut,batchingColor:Ut&&T._colorsTexture!==null,instancing:kt,instancingColor:kt&&T.instanceColor!==null,instancingMorph:kt&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:zs,alphaToCoverage:!!y.alphaToCoverage,map:Yt,matcap:j,envMap:st,envMapMode:st&&V.mapping,envMapCubeUVHeight:F,aoMap:U,lightMap:At,bumpMap:tt,normalMap:gt,displacementMap:d&&ht,emissiveMap:Nt,normalMapObjectSpace:gt&&y.normalMapType===hf,normalMapTangentSpace:gt&&y.normalMapType===gc,metalnessMap:ft,roughnessMap:P,anisotropy:S,anisotropyMap:dt,clearcoat:G,clearcoatMap:yt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:at,dispersion:q,iridescence:et,iridescenceMap:bt,iridescenceThicknessMap:Ot,sheen:Z,sheenColorMap:Ht,sheenRoughnessMap:wt,specularMap:te,specularColorMap:Kt,specularIntensityMap:pe,transmission:Rt,transmissionMap:O,thicknessMap:pt,gradientMap:Y,opaque:y.transparent===!1&&y.blending===Ts&&y.alphaToCoverage===!1,alphaMap:Q,alphaTest:_t,alphaHash:vt,combine:y.combine,mapUv:Yt&&x(y.map.channel),aoMapUv:U&&x(y.aoMap.channel),lightMapUv:At&&x(y.lightMap.channel),bumpMapUv:tt&&x(y.bumpMap.channel),normalMapUv:gt&&x(y.normalMap.channel),displacementMapUv:ht&&x(y.displacementMap.channel),emissiveMapUv:Nt&&x(y.emissiveMap.channel),metalnessMapUv:ft&&x(y.metalnessMap.channel),roughnessMapUv:P&&x(y.roughnessMap.channel),anisotropyMapUv:dt&&x(y.anisotropyMap.channel),clearcoatMapUv:yt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:at&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:bt&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:wt&&x(y.sheenRoughnessMap.channel),specularMapUv:te&&x(y.specularMap.channel),specularColorMapUv:Kt&&x(y.specularColorMap.channel),specularIntensityMapUv:pe&&x(y.specularIntensityMap.channel),transmissionMapUv:O&&x(y.transmissionMap.channel),thicknessMapUv:pt&&x(y.thicknessMap.channel),alphaMapUv:Q&&x(y.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(gt||S),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!k.attributes.uv&&(Yt||Q),fog:!!I,useFog:y.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:St,skinning:T.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Tt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:Yt&&y.map.isVideoTexture===!0&&ee.getTransfer(y.map.colorSpace)===he,decodeVideoTextureEmissive:Nt&&y.emissiveMap.isVideoTexture===!0&&ee.getTransfer(y.emissiveMap.colorSpace)===he,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gn,flipSided:y.side===Je,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:$t&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&y.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Be.vertexUv1s=c.has(1),Be.vertexUv2s=c.has(2),Be.vertexUv3s=c.has(3),c.clear(),Be}function f(y){const v=[];if(y.shaderID?v.push(y.shaderID):(v.push(y.customVertexShaderID),v.push(y.customFragmentShaderID)),y.defines!==void 0)for(const C in y.defines)v.push(C),v.push(y.defines[C]);return y.isRawShaderMaterial===!1&&(b(v,y),M(v,y),v.push(i.outputColorSpace)),v.push(y.customProgramCacheKey),v.join()}function b(y,v){y.push(v.precision),y.push(v.outputColorSpace),y.push(v.envMapMode),y.push(v.envMapCubeUVHeight),y.push(v.mapUv),y.push(v.alphaMapUv),y.push(v.lightMapUv),y.push(v.aoMapUv),y.push(v.bumpMapUv),y.push(v.normalMapUv),y.push(v.displacementMapUv),y.push(v.emissiveMapUv),y.push(v.metalnessMapUv),y.push(v.roughnessMapUv),y.push(v.anisotropyMapUv),y.push(v.clearcoatMapUv),y.push(v.clearcoatNormalMapUv),y.push(v.clearcoatRoughnessMapUv),y.push(v.iridescenceMapUv),y.push(v.iridescenceThicknessMapUv),y.push(v.sheenColorMapUv),y.push(v.sheenRoughnessMapUv),y.push(v.specularMapUv),y.push(v.specularColorMapUv),y.push(v.specularIntensityMapUv),y.push(v.transmissionMapUv),y.push(v.thicknessMapUv),y.push(v.combine),y.push(v.fogExp2),y.push(v.sizeAttenuation),y.push(v.morphTargetsCount),y.push(v.morphAttributeCount),y.push(v.numDirLights),y.push(v.numPointLights),y.push(v.numSpotLights),y.push(v.numSpotLightMaps),y.push(v.numHemiLights),y.push(v.numRectAreaLights),y.push(v.numDirLightShadows),y.push(v.numPointLightShadows),y.push(v.numSpotLightShadows),y.push(v.numSpotLightShadowsWithMaps),y.push(v.numLightProbes),y.push(v.shadowMapType),y.push(v.toneMapping),y.push(v.numClippingPlanes),y.push(v.numClipIntersection),y.push(v.depthPacking)}function M(y,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){const v=g[y.type];let C;if(v){const z=Ln[v];C=Of.clone(z.uniforms)}else C=y.uniforms;return C}function L(y,v){let C;for(let z=0,T=h.length;z<T;z++){const I=h[z];if(I.cacheKey===v){C=I,++C.usedTimes;break}}return C===void 0&&(C=new Jg(i,v,y,r),h.push(C)),C}function A(y){if(--y.usedTimes===0){const v=h.indexOf(y);h[v]=h[h.length-1],h.pop(),y.destroy()}}function R(y){l.remove(y)}function D(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:_,acquireProgram:L,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:D}}function iv(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function sv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,p,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function o(u,d,p,g,x,m){const f=a(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,x,m){const f=a(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||sv),n.length>1&&n.sort(d||Lh),s.length>1&&s.sort(d||Lh)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function rv(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Dh,i.set(n,[a])):s>=r.length?(a=new Dh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function av(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new zt};break;case"SpotLight":e={position:new w,direction:new w,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function ov(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let lv=0;function cv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function hv(i){const t=new av,e=ov(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new w);const s=new w,r=new le,a=new le;function o(c){let h=0,u=0,d=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,b=0,M=0,_=0,L=0,A=0,R=0;c.sort(cv);for(let y=0,v=c.length;y<v;y++){const C=c[y],z=C.color,T=C.intensity,I=C.distance,k=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=z.r*T,u+=z.g*T,d+=z.b*T;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],T);R++}else if(C.isDirectionalLight){const N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const V=C.shadow,F=e.get(C);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.directionalShadow[p]=F,n.directionalShadowMap[p]=k,n.directionalShadowMatrix[p]=C.shadow.matrix,b++}n.directional[p]=N,p++}else if(C.isSpotLight){const N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(z).multiplyScalar(T),N.distance=I,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[x]=N;const V=C.shadow;if(C.map&&(n.spotLightMap[L]=C.map,L++,V.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[x]=V.matrix,C.castShadow){const F=e.get(C);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,n.spotShadow[x]=F,n.spotShadowMap[x]=k,_++}x++}else if(C.isRectAreaLight){const N=t.get(C);N.color.copy(z).multiplyScalar(T),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){const N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){const V=C.shadow,F=e.get(C);F.shadowIntensity=V.intensity,F.shadowBias=V.bias,F.shadowNormalBias=V.normalBias,F.shadowRadius=V.radius,F.shadowMapSize=V.mapSize,F.shadowCameraNear=V.camera.near,F.shadowCameraFar=V.camera.far,n.pointShadow[g]=F,n.pointShadowMap[g]=k,n.pointShadowMatrix[g]=C.shadow.matrix,M++}n.point[g]=N,g++}else if(C.isHemisphereLight){const N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(T),N.groundColor.copy(C.groundColor).multiplyScalar(T),n.hemi[f]=N,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==p||D.pointLength!==g||D.spotLength!==x||D.rectAreaLength!==m||D.hemiLength!==f||D.numDirectionalShadows!==b||D.numPointShadows!==M||D.numSpotShadows!==_||D.numSpotMaps!==L||D.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=_+L-A,n.spotLightMap.length=L,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,D.directionalLength=p,D.pointLength=g,D.spotLength=x,D.rectAreaLength=m,D.hemiLength=f,D.numDirectionalShadows=b,D.numPointShadows=M,D.numSpotShadows=_,D.numSpotMaps=L,D.numLightProbes=R,n.version=lv++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){const M=c[f];if(M.isDirectionalLight){const _=n.directional[u];_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(M.isSpotLight){const _=n.spot[p];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),p++}else if(M.isRectAreaLight){const _=n.rectArea[g];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(M.width*.5,0,0),_.halfHeight.set(0,M.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(M.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(M.matrixWorld),_.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){const _=n.hemi[x];_.direction.setFromMatrixPosition(M.matrixWorld),_.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Ih(i){const t=new hv(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function uv(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Ih(i),t.set(s,[o])):r>=a.length?(o=new Ih(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class dv extends ii{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class fv extends ii{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const pv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mv=`uniform sampler2D shadow_pass;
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
}`;function gv(i,t,e){let n=new xc;const s=new ot,r=new ot,a=new fe,o=new dv({depthPacking:cf}),l=new fv,c={},h=e.maxTextureSize,u={[Qn]:Je,[Je]:Qn,[gn]:gn},d=new ei({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:pv,fragmentShader:mv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new Oe;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Et(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lc;let f=this.type;this.render=function(A,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),z=i.state;z.setBlending(vi),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const T=f!==Xn&&this.type===Xn,I=f===Xn&&this.type!==Xn;for(let k=0,N=A.length;k<N;k++){const V=A[k],F=V.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const K=F.getFrameExtents();if(s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||T===!0||I===!0){const rt=this.type!==Xn?{minFilter:Rn,magFilter:Rn}:{};F.map!==null&&F.map.dispose(),F.map=new Wi(s.x,s.y,rt),F.map.texture.name=V.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const it=F.getViewportCount();for(let rt=0;rt<it;rt++){const Tt=F.getViewport(rt);a.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),z.viewport(a),F.updateMatrices(V,rt),n=F.getFrustum(),_(R,D,F.camera,V,this.type)}F.isPointLightShadow!==!0&&this.type===Xn&&b(F,D),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(y,v,C)};function b(A,R){const D=t.update(x);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Wi(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,D,d,x,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,D,p,x,null)}function M(A,R,D,y){let v=null;const C=D.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)v=C;else if(v=D.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const z=v.uuid,T=R.uuid;let I=c[z];I===void 0&&(I={},c[z]=I);let k=I[T];k===void 0&&(k=v.clone(),I[T]=k,R.addEventListener("dispose",L)),v=k}if(v.visible=R.visible,v.wireframe=R.wireframe,y===Xn?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const z=i.properties.get(v);z.light=D}return v}function _(A,R,D,y,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Xn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,A.matrixWorld);const T=t.update(A),I=A.material;if(Array.isArray(I)){const k=T.groups;for(let N=0,V=k.length;N<V;N++){const F=k[N],K=I[F.materialIndex];if(K&&K.visible){const it=M(A,K,y,v);A.onBeforeShadow(i,A,R,D,T,it,F),i.renderBufferDirect(D,null,T,it,A,F),A.onAfterShadow(i,A,R,D,T,it,F)}}}else if(I.visible){const k=M(A,I,y,v);A.onBeforeShadow(i,A,R,D,T,k,null),i.renderBufferDirect(D,null,T,k,A,null),A.onAfterShadow(i,A,R,D,T,k,null)}}const z=A.children;for(let T=0,I=z.length;T<I;T++)_(z[T],R,D,y,v)}function L(A){A.target.removeEventListener("dispose",L);for(const D in c){const y=c[D],v=A.target.uuid;v in y&&(y[v].dispose(),delete y[v])}}}const vv={[el]:nl,[il]:al,[sl]:ol,[Ls]:rl,[nl]:el,[al]:il,[ol]:sl,[rl]:Ls};function xv(i,t){function e(){let O=!1;const pt=new fe;let Y=null;const Q=new fe(0,0,0,0);return{setMask:function(_t){Y!==_t&&!O&&(i.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){O=_t},setClear:function(_t,vt,$t,Te,Be){Be===!0&&(_t*=Te,vt*=Te,$t*=Te),pt.set(_t,vt,$t,Te),Q.equals(pt)===!1&&(i.clearColor(_t,vt,$t,Te),Q.copy(pt))},reset:function(){O=!1,Y=null,Q.set(-1,0,0,0)}}}function n(){let O=!1,pt=!1,Y=null,Q=null,_t=null;return{setReversed:function(vt){if(pt!==vt){const $t=t.get("EXT_clip_control");pt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Te=_t;_t=null,this.setClear(Te)}pt=vt},getReversed:function(){return pt},setTest:function(vt){vt?lt(i.DEPTH_TEST):St(i.DEPTH_TEST)},setMask:function(vt){Y!==vt&&!O&&(i.depthMask(vt),Y=vt)},setFunc:function(vt){if(pt&&(vt=vv[vt]),Q!==vt){switch(vt){case el:i.depthFunc(i.NEVER);break;case nl:i.depthFunc(i.ALWAYS);break;case il:i.depthFunc(i.LESS);break;case Ls:i.depthFunc(i.LEQUAL);break;case sl:i.depthFunc(i.EQUAL);break;case rl:i.depthFunc(i.GEQUAL);break;case al:i.depthFunc(i.GREATER);break;case ol:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Q=vt}},setLocked:function(vt){O=vt},setClear:function(vt){_t!==vt&&(pt&&(vt=1-vt),i.clearDepth(vt),_t=vt)},reset:function(){O=!1,Y=null,Q=null,_t=null,pt=!1}}}function s(){let O=!1,pt=null,Y=null,Q=null,_t=null,vt=null,$t=null,Te=null,Be=null;return{setTest:function(oe){O||(oe?lt(i.STENCIL_TEST):St(i.STENCIL_TEST))},setMask:function(oe){pt!==oe&&!O&&(i.stencilMask(oe),pt=oe)},setFunc:function(oe,_n,Fn){(Y!==oe||Q!==_n||_t!==Fn)&&(i.stencilFunc(oe,_n,Fn),Y=oe,Q=_n,_t=Fn)},setOp:function(oe,_n,Fn){(vt!==oe||$t!==_n||Te!==Fn)&&(i.stencilOp(oe,_n,Fn),vt=oe,$t=_n,Te=Fn)},setLocked:function(oe){O=oe},setClear:function(oe){Be!==oe&&(i.clearStencil(oe),Be=oe)},reset:function(){O=!1,pt=null,Y=null,Q=null,_t=null,vt=null,$t=null,Te=null,Be=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,M=null,_=null,L=null,A=null,R=new zt(0,0,0),D=0,y=!1,v=null,C=null,z=null,T=null,I=null;const k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,V=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(F)[1]),N=V>=1):F.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),N=V>=2);let K=null,it={};const rt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Xt=new fe().fromArray(rt),$=new fe().fromArray(Tt);function nt(O,pt,Y,Q){const _t=new Uint8Array(4),vt=i.createTexture();i.bindTexture(O,vt),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<Y;$t++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Q,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(pt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return vt}const mt={};mt[i.TEXTURE_2D]=nt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=nt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=nt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=nt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ls),tt(!1),gt(Bc),lt(i.CULL_FACE),U(vi);function lt(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function St(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function kt(O,pt){return u[O]!==pt?(i.bindFramebuffer(O,pt),u[O]=pt,O===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=pt),O===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function Ut(O,pt){let Y=p,Q=!1;if(O){Y=d.get(pt),Y===void 0&&(Y=[],d.set(pt,Y));const _t=O.textures;if(Y.length!==_t.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let vt=0,$t=_t.length;vt<$t;vt++)Y[vt]=i.COLOR_ATTACHMENT0+vt;Y.length=_t.length,Q=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Q=!0);Q&&i.drawBuffers(Y)}function Yt(O){return g!==O?(i.useProgram(O),g=O,!0):!1}const j={[Ii]:i.FUNC_ADD,[Nd]:i.FUNC_SUBTRACT,[Fd]:i.FUNC_REVERSE_SUBTRACT};j[kd]=i.MIN,j[zd]=i.MAX;const st={[Od]:i.ZERO,[Bd]:i.ONE,[Hd]:i.SRC_COLOR,[Qo]:i.SRC_ALPHA,[$d]:i.SRC_ALPHA_SATURATE,[Xd]:i.DST_COLOR,[Gd]:i.DST_ALPHA,[Vd]:i.ONE_MINUS_SRC_COLOR,[tl]:i.ONE_MINUS_SRC_ALPHA,[Yd]:i.ONE_MINUS_DST_COLOR,[Wd]:i.ONE_MINUS_DST_ALPHA,[qd]:i.CONSTANT_COLOR,[Zd]:i.ONE_MINUS_CONSTANT_COLOR,[Kd]:i.CONSTANT_ALPHA,[jd]:i.ONE_MINUS_CONSTANT_ALPHA};function U(O,pt,Y,Q,_t,vt,$t,Te,Be,oe){if(O===vi){x===!0&&(St(i.BLEND),x=!1);return}if(x===!1&&(lt(i.BLEND),x=!0),O!==Ud){if(O!==m||oe!==y){if((f!==Ii||_!==Ii)&&(i.blendEquation(i.FUNC_ADD),f=Ii,_=Ii),oe)switch(O){case Ts:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.ONE,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Es:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Hc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Vc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}b=null,M=null,L=null,A=null,R.set(0,0,0),D=0,m=O,y=oe}return}_t=_t||pt,vt=vt||Y,$t=$t||Q,(pt!==f||_t!==_)&&(i.blendEquationSeparate(j[pt],j[_t]),f=pt,_=_t),(Y!==b||Q!==M||vt!==L||$t!==A)&&(i.blendFuncSeparate(st[Y],st[Q],st[vt],st[$t]),b=Y,M=Q,L=vt,A=$t),(Te.equals(R)===!1||Be!==D)&&(i.blendColor(Te.r,Te.g,Te.b,Be),R.copy(Te),D=Be),m=O,y=!1}function At(O,pt){O.side===gn?St(i.CULL_FACE):lt(i.CULL_FACE);let Y=O.side===Je;pt&&(Y=!Y),tt(Y),O.blending===Ts&&O.transparent===!1?U(vi):U(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),a.setFunc(O.depthFunc),a.setTest(O.depthTest),a.setMask(O.depthWrite),r.setMask(O.colorWrite);const Q=O.stencilWrite;o.setTest(Q),Q&&(o.setMask(O.stencilWriteMask),o.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),o.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Nt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):St(i.SAMPLE_ALPHA_TO_COVERAGE)}function tt(O){v!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),v=O)}function gt(O){O!==Ld?(lt(i.CULL_FACE),O!==C&&(O===Bc?i.cullFace(i.BACK):O===Dd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):St(i.CULL_FACE),C=O}function ht(O){O!==z&&(N&&i.lineWidth(O),z=O)}function Nt(O,pt,Y){O?(lt(i.POLYGON_OFFSET_FILL),(T!==pt||I!==Y)&&(i.polygonOffset(pt,Y),T=pt,I=Y)):St(i.POLYGON_OFFSET_FILL)}function ft(O){O?lt(i.SCISSOR_TEST):St(i.SCISSOR_TEST)}function P(O){O===void 0&&(O=i.TEXTURE0+k-1),K!==O&&(i.activeTexture(O),K=O)}function S(O,pt,Y){Y===void 0&&(K===null?Y=i.TEXTURE0+k-1:Y=K);let Q=it[Y];Q===void 0&&(Q={type:void 0,texture:void 0},it[Y]=Q),(Q.type!==O||Q.texture!==pt)&&(K!==Y&&(i.activeTexture(Y),K=Y),i.bindTexture(O,pt||mt[O]),Q.type=O,Q.texture=pt)}function G(){const O=it[K];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Rt(){try{i.texSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function at(){try{i.texStorage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{i.texImage2D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(O){Xt.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),Xt.copy(O))}function wt(O){$.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function te(O,pt){let Y=c.get(pt);Y===void 0&&(Y=new WeakMap,c.set(pt,Y));let Q=Y.get(O);Q===void 0&&(Q=i.getUniformBlockIndex(pt,O.name),Y.set(O,Q))}function Kt(O,pt){const Q=c.get(pt).get(O);l.get(pt)!==Q&&(i.uniformBlockBinding(pt,Q,O.__bindingPointIndex),l.set(pt,Q))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,it={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,b=null,M=null,_=null,L=null,A=null,R=new zt(0,0,0),D=0,y=!1,v=null,C=null,z=null,T=null,I=null,Xt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:St,bindFramebuffer:kt,drawBuffers:Ut,useProgram:Yt,setBlending:U,setMaterial:At,setFlipSided:tt,setCullFace:gt,setLineWidth:ht,setPolygonOffset:Nt,setScissorTest:ft,activeTexture:P,bindTexture:S,unbindTexture:G,compressedTexImage2D:q,compressedTexImage3D:et,texImage2D:bt,texImage3D:Ot,updateUBOMapping:te,uniformBlockBinding:Kt,texStorage2D:Qt,texStorage3D:at,texSubImage2D:Z,texSubImage3D:Rt,compressedTexSubImage2D:dt,compressedTexSubImage3D:yt,scissor:Ht,viewport:wt,reset:pe}}function Uh(i,t,e,n){const s=_v(n);switch(e){case Su:return i*t;case wu:return i*t;case Tu:return i*t*2;case Eu:return i*t/s.components*s.byteLength;case fc:return i*t/s.components*s.byteLength;case Au:return i*t*2/s.components*s.byteLength;case pc:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case An:return i*t*4/s.components*s.byteLength;case mc:return i*t*4/s.components*s.byteLength;case xa:case _a:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ya:case Ma:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case pl:return Math.max(i,16)*Math.max(t,8)/4;case ul:case fl:return Math.max(i,8)*Math.max(t,8)/2;case ml:case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case wl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Pl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sa:case Dl:case Il:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Ru:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Nl:case Fl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function _v(i){switch(i){case ti:case _u:return{byteLength:1,components:1};case dr:case yu:case _r:return{byteLength:2,components:1};case uc:case dc:return{byteLength:2,components:4};case Gi:case hc:case $n:return{byteLength:4,components:1};case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function yv(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ot,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):Pa("canvas")}function x(P,S,G){let q=1;const et=ft(P);if((et.width>G||et.height>G)&&(q=G/Math.max(et.width,et.height)),q<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const Z=Math.floor(q*et.width),Rt=Math.floor(q*et.height);u===void 0&&(u=g(Z,Rt));const dt=S?g(Z,Rt):u;return dt.width=Z,dt.height=Rt,dt.getContext("2d").drawImage(P,0,0,Z,Rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Z+"x"+Rt+")."),dt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),P;return P}function m(P){return P.generateMipmaps}function f(P){i.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(P,S,G,q,et=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Z=S;if(S===i.RED&&(G===i.FLOAT&&(Z=i.R32F),G===i.HALF_FLOAT&&(Z=i.R16F),G===i.UNSIGNED_BYTE&&(Z=i.R8)),S===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.R8UI),G===i.UNSIGNED_SHORT&&(Z=i.R16UI),G===i.UNSIGNED_INT&&(Z=i.R32UI),G===i.BYTE&&(Z=i.R8I),G===i.SHORT&&(Z=i.R16I),G===i.INT&&(Z=i.R32I)),S===i.RG&&(G===i.FLOAT&&(Z=i.RG32F),G===i.HALF_FLOAT&&(Z=i.RG16F),G===i.UNSIGNED_BYTE&&(Z=i.RG8)),S===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RG8UI),G===i.UNSIGNED_SHORT&&(Z=i.RG16UI),G===i.UNSIGNED_INT&&(Z=i.RG32UI),G===i.BYTE&&(Z=i.RG8I),G===i.SHORT&&(Z=i.RG16I),G===i.INT&&(Z=i.RG32I)),S===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),G===i.UNSIGNED_INT&&(Z=i.RGB32UI),G===i.BYTE&&(Z=i.RGB8I),G===i.SHORT&&(Z=i.RGB16I),G===i.INT&&(Z=i.RGB32I)),S===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),G===i.UNSIGNED_INT&&(Z=i.RGBA32UI),G===i.BYTE&&(Z=i.RGBA8I),G===i.SHORT&&(Z=i.RGBA16I),G===i.INT&&(Z=i.RGBA32I)),S===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),S===i.RGBA){const Rt=et?Xa:ee.getTransfer(q);G===i.FLOAT&&(Z=i.RGBA32F),G===i.HALF_FLOAT&&(Z=i.RGBA16F),G===i.UNSIGNED_BYTE&&(Z=Rt===he?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function _(P,S){let G;return P?S===null||S===Gi||S===Us?G=i.DEPTH24_STENCIL8:S===$n?G=i.DEPTH32F_STENCIL8:S===dr&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Gi||S===Us?G=i.DEPTH_COMPONENT24:S===$n?G=i.DEPTH_COMPONENT32F:S===dr&&(G=i.DEPTH_COMPONENT16),G}function L(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rn&&P.minFilter!==In?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function A(P){const S=P.target;S.removeEventListener("dispose",A),D(S),S.isVideoTexture&&h.delete(S)}function R(P){const S=P.target;S.removeEventListener("dispose",R),v(S)}function D(P){const S=n.get(P);if(S.__webglInit===void 0)return;const G=P.source,q=d.get(G);if(q){const et=q[S.__cacheKey];et.usedTimes--,et.usedTimes===0&&y(P),Object.keys(q).length===0&&d.delete(G)}n.remove(P)}function y(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const G=P.source,q=d.get(G);delete q[S.__cacheKey],a.memory.textures--}function v(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(S.__webglFramebuffer[q]))for(let et=0;et<S.__webglFramebuffer[q].length;et++)i.deleteFramebuffer(S.__webglFramebuffer[q][et]);else i.deleteFramebuffer(S.__webglFramebuffer[q]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[q])}else{if(Array.isArray(S.__webglFramebuffer))for(let q=0;q<S.__webglFramebuffer.length;q++)i.deleteFramebuffer(S.__webglFramebuffer[q]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let q=0;q<S.__webglColorRenderbuffer.length;q++)S.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[q]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const G=P.textures;for(let q=0,et=G.length;q<et;q++){const Z=n.get(G[q]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(G[q])}n.remove(P)}let C=0;function z(){C=0}function T(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function I(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function k(P,S){const G=n.get(P);if(P.isVideoTexture&&ht(P),P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){const q=P.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(G,P,S);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+S)}function N(P,S){const G=n.get(P);if(P.version>0&&G.__version!==P.version){$(G,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+S)}function V(P,S){const G=n.get(P);if(P.version>0&&G.__version!==P.version){$(G,P,S);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+S)}function F(P,S){const G=n.get(P);if(P.version>0&&G.__version!==P.version){nt(G,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+S)}const K={[ur]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[hl]:i.MIRRORED_REPEAT},it={[Rn]:i.NEAREST,[of]:i.NEAREST_MIPMAP_NEAREST,[Ar]:i.NEAREST_MIPMAP_LINEAR,[In]:i.LINEAR,[Ka]:i.LINEAR_MIPMAP_NEAREST,[Oi]:i.LINEAR_MIPMAP_LINEAR},rt={[uf]:i.NEVER,[vf]:i.ALWAYS,[df]:i.LESS,[Cu]:i.LEQUAL,[ff]:i.EQUAL,[gf]:i.GEQUAL,[pf]:i.GREATER,[mf]:i.NOTEQUAL};function Tt(P,S){if(S.type===$n&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===In||S.magFilter===Ka||S.magFilter===Ar||S.magFilter===Oi||S.minFilter===In||S.minFilter===Ka||S.minFilter===Ar||S.minFilter===Oi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,K[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,K[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,K[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,it[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,it[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Rn||S.minFilter!==Ar&&S.minFilter!==Oi||S.type===$n&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Xt(P,S){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",A));const q=S.source;let et=d.get(q);et===void 0&&(et={},d.set(q,et));const Z=I(S);if(Z!==P.__cacheKey){et[Z]===void 0&&(et[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,G=!0),et[Z].usedTimes++;const Rt=et[P.__cacheKey];Rt!==void 0&&(et[P.__cacheKey].usedTimes--,Rt.usedTimes===0&&y(S)),P.__cacheKey=Z,P.__webglTexture=et[Z].texture}return G}function $(P,S,G){let q=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(q=i.TEXTURE_3D);const et=Xt(P,S),Z=S.source;e.bindTexture(q,P.__webglTexture,i.TEXTURE0+G);const Rt=n.get(Z);if(Z.version!==Rt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);const dt=ee.getPrimaries(ee.workingColorSpace),yt=S.colorSpace===mi?null:ee.getPrimaries(S.colorSpace),Qt=S.colorSpace===mi||dt===yt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let at=x(S.image,!1,s.maxTextureSize);at=Nt(S,at);const bt=r.convert(S.format,S.colorSpace),Ot=r.convert(S.type);let Ht=M(S.internalFormat,bt,Ot,S.colorSpace,S.isVideoTexture);Tt(q,S);let wt;const te=S.mipmaps,Kt=S.isVideoTexture!==!0,pe=Rt.__version===void 0||et===!0,O=Z.dataReady,pt=L(S,at);if(S.isDepthTexture)Ht=_(S.format===Ns,S.type),pe&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Ht,at.width,at.height):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,bt,Ot,null));else if(S.isDataTexture)if(te.length>0){Kt&&pe&&e.texStorage2D(i.TEXTURE_2D,pt,Ht,te[0].width,te[0].height);for(let Y=0,Q=te.length;Y<Q;Y++)wt=te[Y],Kt?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,bt,Ot,wt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,wt.width,wt.height,0,bt,Ot,wt.data);S.generateMipmaps=!1}else Kt?(pe&&e.texStorage2D(i.TEXTURE_2D,pt,Ht,at.width,at.height),O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,at.width,at.height,bt,Ot,at.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,at.width,at.height,0,bt,Ot,at.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Kt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ht,te[0].width,te[0].height,at.depth);for(let Y=0,Q=te.length;Y<Q;Y++)if(wt=te[Y],S.format!==An)if(bt!==null)if(Kt){if(O)if(S.layerUpdates.size>0){const _t=Uh(wt.width,wt.height,S.format,S.type);for(const vt of S.layerUpdates){const $t=wt.data.subarray(vt*_t/wt.data.BYTES_PER_ELEMENT,(vt+1)*_t/wt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,vt,wt.width,wt.height,1,bt,$t)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,at.depth,bt,wt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,wt.width,wt.height,at.depth,0,wt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?O&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,wt.width,wt.height,at.depth,bt,Ot,wt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,wt.width,wt.height,at.depth,0,bt,Ot,wt.data)}else{Kt&&pe&&e.texStorage2D(i.TEXTURE_2D,pt,Ht,te[0].width,te[0].height);for(let Y=0,Q=te.length;Y<Q;Y++)wt=te[Y],S.format!==An?bt!==null?Kt?O&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,bt,wt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ht,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,wt.width,wt.height,bt,Ot,wt.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,wt.width,wt.height,0,bt,Ot,wt.data)}else if(S.isDataArrayTexture)if(Kt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ht,at.width,at.height,at.depth),O)if(S.layerUpdates.size>0){const Y=Uh(at.width,at.height,S.format,S.type);for(const Q of S.layerUpdates){const _t=at.data.subarray(Q*Y/at.data.BYTES_PER_ELEMENT,(Q+1)*Y/at.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,at.width,at.height,1,bt,Ot,_t)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,at.width,at.height,at.depth,bt,Ot,at.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,at.width,at.height,at.depth,0,bt,Ot,at.data);else if(S.isData3DTexture)Kt?(pe&&e.texStorage3D(i.TEXTURE_3D,pt,Ht,at.width,at.height,at.depth),O&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,at.width,at.height,at.depth,bt,Ot,at.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,at.width,at.height,at.depth,0,bt,Ot,at.data);else if(S.isFramebufferTexture){if(pe)if(Kt)e.texStorage2D(i.TEXTURE_2D,pt,Ht,at.width,at.height);else{let Y=at.width,Q=at.height;for(let _t=0;_t<pt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ht,Y,Q,0,bt,Ot,null),Y>>=1,Q>>=1}}else if(te.length>0){if(Kt&&pe){const Y=ft(te[0]);e.texStorage2D(i.TEXTURE_2D,pt,Ht,Y.width,Y.height)}for(let Y=0,Q=te.length;Y<Q;Y++)wt=te[Y],Kt?O&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,bt,Ot,wt):e.texImage2D(i.TEXTURE_2D,Y,Ht,bt,Ot,wt);S.generateMipmaps=!1}else if(Kt){if(pe){const Y=ft(at);e.texStorage2D(i.TEXTURE_2D,pt,Ht,Y.width,Y.height)}O&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,bt,Ot,at)}else e.texImage2D(i.TEXTURE_2D,0,Ht,bt,Ot,at);m(S)&&f(q),Rt.__version=Z.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function nt(P,S,G){if(S.image.length!==6)return;const q=Xt(P,S),et=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+G);const Z=n.get(et);if(et.version!==Z.__version||q===!0){e.activeTexture(i.TEXTURE0+G);const Rt=ee.getPrimaries(ee.workingColorSpace),dt=S.colorSpace===mi?null:ee.getPrimaries(S.colorSpace),yt=S.colorSpace===mi||Rt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);const Qt=S.isCompressedTexture||S.image[0].isCompressedTexture,at=S.image[0]&&S.image[0].isDataTexture,bt=[];for(let Q=0;Q<6;Q++)!Qt&&!at?bt[Q]=x(S.image[Q],!0,s.maxCubemapSize):bt[Q]=at?S.image[Q].image:S.image[Q],bt[Q]=Nt(S,bt[Q]);const Ot=bt[0],Ht=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),te=M(S.internalFormat,Ht,wt,S.colorSpace),Kt=S.isVideoTexture!==!0,pe=Z.__version===void 0||q===!0,O=et.dataReady;let pt=L(S,Ot);Tt(i.TEXTURE_CUBE_MAP,S);let Y;if(Qt){Kt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,te,Ot.width,Ot.height);for(let Q=0;Q<6;Q++){Y=bt[Q].mipmaps;for(let _t=0;_t<Y.length;_t++){const vt=Y[_t];S.format!==An?Ht!==null?Kt?O&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,vt.width,vt.height,Ht,vt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,te,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,0,0,vt.width,vt.height,Ht,wt,vt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t,te,vt.width,vt.height,0,Ht,wt,vt.data)}}}else{if(Y=S.mipmaps,Kt&&pe){Y.length>0&&pt++;const Q=ft(bt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,te,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(at){Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,bt[Q].width,bt[Q].height,Ht,wt,bt[Q].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,bt[Q].width,bt[Q].height,0,Ht,wt,bt[Q].data);for(let _t=0;_t<Y.length;_t++){const $t=Y[_t].image[Q].image;Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,$t.width,$t.height,Ht,wt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,te,$t.width,$t.height,0,Ht,wt,$t.data)}}else{Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Ht,wt,bt[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,te,Ht,wt,bt[Q]);for(let _t=0;_t<Y.length;_t++){const vt=Y[_t];Kt?O&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,0,0,Ht,wt,vt.image[Q]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,_t+1,te,Ht,wt,vt.image[Q])}}}m(S)&&f(i.TEXTURE_CUBE_MAP),Z.__version=et.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function mt(P,S,G,q,et,Z){const Rt=r.convert(G.format,G.colorSpace),dt=r.convert(G.type),yt=M(G.internalFormat,Rt,dt,G.colorSpace),Qt=n.get(S),at=n.get(G);if(at.__renderTarget=S,!Qt.__hasExternalTextures){const bt=Math.max(1,S.width>>Z),Ot=Math.max(1,S.height>>Z);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Z,yt,bt,Ot,S.depth,0,Rt,dt,null):e.texImage2D(et,Z,yt,bt,Ot,0,Rt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),gt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,et,at.__webglTexture,0,tt(S)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,et,at.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(P,S,G){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const q=S.depthTexture,et=q&&q.isDepthTexture?q.type:null,Z=_(S.stencilBuffer,et),Rt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=tt(S);gt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,Z,S.width,S.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,Z,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,Z,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Rt,i.RENDERBUFFER,P)}else{const q=S.textures;for(let et=0;et<q.length;et++){const Z=q[et],Rt=r.convert(Z.format,Z.colorSpace),dt=r.convert(Z.type),yt=M(Z.internalFormat,Rt,dt,Z.colorSpace),Qt=tt(S);G&&gt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,yt,S.width,S.height):gt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,yt,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,yt,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const q=n.get(S.depthTexture);q.__renderTarget=S,(!q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),k(S.depthTexture,0);const et=q.__webglTexture,Z=tt(S);if(S.depthTexture.format===As)gt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(S.depthTexture.format===Ns)gt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function kt(P){const S=n.get(P),G=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const q=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),q){const et=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,q.removeEventListener("dispose",et)};q.addEventListener("dispose",et),S.__depthDisposeCallback=et}S.__boundDepthTexture=q}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");St(S.__webglFramebuffer,P)}else if(G){S.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[q]),S.__webglDepthbuffer[q]===void 0)S.__webglDepthbuffer[q]=i.createRenderbuffer(),lt(S.__webglDepthbuffer[q],P,!1);else{const et=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=S.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),lt(S.__webglDepthbuffer,P,!1);else{const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(P,S,G){const q=n.get(P);S!==void 0&&mt(q.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&kt(P)}function Yt(P){const S=P.texture,G=n.get(P),q=n.get(S);P.addEventListener("dispose",R);const et=P.textures,Z=P.isWebGLCubeRenderTarget===!0,Rt=et.length>1;if(Rt||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=S.version,a.memory.textures++),Z){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let yt=0;yt<S.mipmaps.length;yt++)G.__webglFramebuffer[dt][yt]=i.createFramebuffer()}else G.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)G.__webglFramebuffer[dt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Rt)for(let dt=0,yt=et.length;dt<yt;dt++){const Qt=n.get(et[dt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&gt(P)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){const yt=et[dt];G.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);const Qt=r.convert(yt.format,yt.colorSpace),at=r.convert(yt.type),bt=M(yt.internalFormat,Qt,at,yt.colorSpace,P.isXRRenderTarget===!0),Ot=tt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,bt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(G.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,S);for(let dt=0;dt<6;dt++)if(S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)mt(G.__webglFramebuffer[dt][yt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,yt);else mt(G.__webglFramebuffer[dt],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(S)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Rt){for(let dt=0,yt=et.length;dt<yt;dt++){const Qt=et[dt],at=n.get(Qt);e.bindTexture(i.TEXTURE_2D,at.__webglTexture),Tt(i.TEXTURE_2D,Qt),mt(G.__webglFramebuffer,P,Qt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(Qt)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(dt=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,q.__webglTexture),Tt(dt,S),S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)mt(G.__webglFramebuffer[yt],P,S,i.COLOR_ATTACHMENT0,dt,yt);else mt(G.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,dt,0);m(S)&&f(dt),e.unbindTexture()}P.depthBuffer&&kt(P)}function j(P){const S=P.textures;for(let G=0,q=S.length;G<q;G++){const et=S[G];if(m(et)){const Z=b(P),Rt=n.get(et).__webglTexture;e.bindTexture(Z,Rt),f(Z),e.unbindTexture()}}}const st=[],U=[];function At(P){if(P.samples>0){if(gt(P)===!1){const S=P.textures,G=P.width,q=P.height;let et=i.COLOR_BUFFER_BIT;const Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Rt=n.get(P),dt=S.length>1;if(dt)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[yt]);const Qt=n.get(S[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,G,q,0,0,G,q,et,i.NEAREST),l===!0&&(st.length=0,U.length=0,st.push(i.COLOR_ATTACHMENT0+yt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(st.push(Z),U.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,U)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,st))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,Rt.__webglColorRenderbuffer[yt]);const Qt=n.get(S[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function tt(P){return Math.min(s.maxSamples,P.samples)}function gt(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ht(P){const S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function Nt(P,S){const G=P.colorSpace,q=P.format,et=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==zs&&G!==mi&&(ee.getTransfer(G)===he?(q!==An||et!==ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),S}function ft(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=N,this.setTexture3D=V,this.setTextureCube=F,this.rebindTextures=Ut,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=kt,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=gt}function Mv(i,t){function e(n,s=mi){let r;const a=ee.getTransfer(s);if(n===ti)return i.UNSIGNED_BYTE;if(n===uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===_u)return i.BYTE;if(n===yu)return i.SHORT;if(n===dr)return i.UNSIGNED_SHORT;if(n===hc)return i.INT;if(n===Gi)return i.UNSIGNED_INT;if(n===$n)return i.FLOAT;if(n===_r)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===bu)return i.RGB;if(n===An)return i.RGBA;if(n===wu)return i.LUMINANCE;if(n===Tu)return i.LUMINANCE_ALPHA;if(n===As)return i.DEPTH_COMPONENT;if(n===Ns)return i.DEPTH_STENCIL;if(n===Eu)return i.RED;if(n===fc)return i.RED_INTEGER;if(n===Au)return i.RG;if(n===pc)return i.RG_INTEGER;if(n===mc)return i.RGBA_INTEGER;if(n===xa||n===_a||n===ya||n===Ma)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ya)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ma)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ul||n===dl||n===fl||n===pl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ul)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ml||n===gl||n===vl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ml||n===gl)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===vl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===xl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===El||n===Al||n===Rl||n===Cl||n===Pl||n===Ll)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ml)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Sl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===bl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Rl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Cl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pl)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sa||n===Dl||n===Il)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sa)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ru||n===Ul||n===Nl||n===Fl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Sa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Sv extends nn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Jt extends we{constructor(){super(),this.isGroup=!0,this.type="Group"}}const bv={type:"move"};class To{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(bv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Jt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`;class Ev{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ei({vertexShader:wv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Et(new Un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Av extends Os{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const x=new Ev,m=e.getContextAttributes();let f=null,b=null;const M=[],_=[],L=new ot;let A=null;const R=new nn;R.viewport=new fe;const D=new nn;D.viewport=new fe;const y=[R,D],v=new Sv;let C=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=M[$];return nt===void 0&&(nt=new To,M[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=M[$];return nt===void 0&&(nt=new To,M[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=M[$];return nt===void 0&&(nt=new To,M[$]=nt),nt.getHandSpace()};function T($){const nt=_.indexOf($.inputSource);if(nt===-1)return;const mt=M[nt];mt!==void 0&&(mt.update($.inputSource,$.frame,c||a),mt.dispatchEvent({type:$.type,data:$.inputSource}))}function I(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",I),s.removeEventListener("inputsourceschange",k);for(let $=0;$<M.length;$++){const nt=_[$];nt!==null&&(_[$]=null,M[$].disconnect(nt))}C=null,z=null,x.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,b=null,Xt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(L.width,L.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",I),s.addEventListener("inputsourceschange",k),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0){const nt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new Wi(p.framebufferWidth,p.framebufferHeight,{format:An,type:ti,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let nt=null,mt=null,lt=null;m.depth&&(lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=m.stencil?Ns:As,mt=m.stencil?Us:Gi);const St={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Wi(d.textureWidth,d.textureHeight,{format:An,type:ti,depthTexture:new Vu(d.textureWidth,d.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Xt.setContext(s),Xt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k($){for(let nt=0;nt<$.removed.length;nt++){const mt=$.removed[nt],lt=_.indexOf(mt);lt>=0&&(_[lt]=null,M[lt].disconnect(mt))}for(let nt=0;nt<$.added.length;nt++){const mt=$.added[nt];let lt=_.indexOf(mt);if(lt===-1){for(let kt=0;kt<M.length;kt++)if(kt>=_.length){_.push(mt),lt=kt;break}else if(_[kt]===null){_[kt]=mt,lt=kt;break}if(lt===-1)break}const St=M[lt];St&&St.connect(mt)}}const N=new w,V=new w;function F($,nt,mt){N.setFromMatrixPosition(nt.matrixWorld),V.setFromMatrixPosition(mt.matrixWorld);const lt=N.distanceTo(V),St=nt.projectionMatrix.elements,kt=mt.projectionMatrix.elements,Ut=St[14]/(St[10]-1),Yt=St[14]/(St[10]+1),j=(St[9]+1)/St[5],st=(St[9]-1)/St[5],U=(St[8]-1)/St[0],At=(kt[8]+1)/kt[0],tt=Ut*U,gt=Ut*At,ht=lt/(-U+At),Nt=ht*-U;if(nt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Nt),$.translateZ(ht),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),St[10]===-1)$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const ft=Ut+ht,P=Yt+ht,S=tt-Nt,G=gt+(lt-Nt),q=j*Yt/P*ft,et=st*Yt/P*ft;$.projectionMatrix.makePerspective(S,G,q,et,ft,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function K($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let nt=$.near,mt=$.far;x.texture!==null&&(x.depthNear>0&&(nt=x.depthNear),x.depthFar>0&&(mt=x.depthFar)),v.near=D.near=R.near=nt,v.far=D.far=R.far=mt,(C!==v.near||z!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,z=v.far),R.layers.mask=$.layers.mask|2,D.layers.mask=$.layers.mask|4,v.layers.mask=R.layers.mask|D.layers.mask;const lt=$.parent,St=v.cameras;K(v,lt);for(let kt=0;kt<St.length;kt++)K(St[kt],lt);St.length===2?F(v,R,D):v.projectionMatrix.copy(R.projectionMatrix),it($,v,lt)};function it($,nt,mt){mt===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(mt.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=zl*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function($){l=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let rt=null;function Tt($,nt){if(h=nt.getViewerPose(c||a),g=nt,h!==null){const mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let lt=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,lt=!0);for(let kt=0;kt<mt.length;kt++){const Ut=mt[kt];let Yt=null;if(p!==null)Yt=p.getViewport(Ut);else{const st=u.getViewSubImage(d,Ut);Yt=st.viewport,kt===0&&(t.setRenderTargetTextures(b,st.colorTexture,d.ignoreDepthValues?void 0:st.depthStencilTexture),t.setRenderTarget(b))}let j=y[kt];j===void 0&&(j=new nn,j.layers.enable(kt),j.viewport=new fe,y[kt]=j),j.matrix.fromArray(Ut.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Ut.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),kt===0&&(v.matrix.copy(j.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),lt===!0&&v.cameras.push(j)}const St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){const kt=u.getDepthInformation(mt[0]);kt&&kt.isValid&&kt.texture&&x.init(t,kt,s.renderState)}}for(let mt=0;mt<M.length;mt++){const lt=_[mt],St=M[mt];lt!==null&&St!==void 0&&St.update(lt,nt,c||a)}rt&&rt($,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),g=null}const Xt=new Bu;Xt.setAnimationLoop(Tt),this.setAnimationLoop=function($){rt=$},this.dispose=function(){}}}const wi=new xn,Rv=new le;function Cv(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ku(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,b,M,_){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,_)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,b,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Je&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Je&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const b=t.get(f),M=b.envMap,_=b.envMapRotation;M&&(m.envMap.value=M,wi.copy(_),wi.x*=-1,wi.y*=-1,wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),m.envMapRotation.value.setFromMatrix4(Rv.makeRotationFromEuler(wi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,b,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*b,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,b){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Je&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const b=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pv(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,M){const _=M.program;n.uniformBlockBinding(b,_)}function c(b,M){let _=s[b.id];_===void 0&&(g(b),_=h(b),s[b.id]=_,b.addEventListener("dispose",m));const L=M.program;n.updateUBOMapping(b,L);const A=t.render.frame;r[b.id]!==A&&(d(b),r[b.id]=A)}function h(b){const M=u();b.__bindingPointIndex=M;const _=i.createBuffer(),L=b.__size,A=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,_),i.bufferData(i.UNIFORM_BUFFER,L,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,_),_}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const M=s[b.id],_=b.uniforms,L=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,R=_.length;A<R;A++){const D=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,v=D.length;y<v;y++){const C=D[y];if(p(C,A,y,L)===!0){const z=C.__offset,T=Array.isArray(C.value)?C.value:[C.value];let I=0;for(let k=0;k<T.length;k++){const N=T[k],V=x(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,z+I,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,I),I+=V.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,M,_,L){const A=b.value,R=M+"_"+_;if(L[R]===void 0)return typeof A=="number"||typeof A=="boolean"?L[R]=A:L[R]=A.clone(),!0;{const D=L[R];if(typeof A=="number"||typeof A=="boolean"){if(D!==A)return L[R]=A,!0}else if(D.equals(A)===!1)return D.copy(A),!0}return!1}function g(b){const M=b.uniforms;let _=0;const L=16;for(let R=0,D=M.length;R<D;R++){const y=Array.isArray(M[R])?M[R]:[M[R]];for(let v=0,C=y.length;v<C;v++){const z=y[v],T=Array.isArray(z.value)?z.value:[z.value];for(let I=0,k=T.length;I<k;I++){const N=T[I],V=x(N),F=_%L,K=F%V.boundary,it=F+K;_+=K,it!==0&&L-it<V.storage&&(_+=L-it),z.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=_,_+=V.storage}}}const A=_%L;return A>0&&(_+=L-A),b.__size=_,b.__cache={},this}function x(b){const M={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(M.boundary=4,M.storage=4):b.isVector2?(M.boundary=8,M.storage=8):b.isVector3||b.isColor?(M.boundary=16,M.storage=12):b.isVector4?(M.boundary=16,M.storage=16):b.isMatrix3?(M.boundary=48,M.storage=48):b.isMatrix4?(M.boundary=64,M.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),M}function m(b){const M=b.target;M.removeEventListener("dispose",m);const _=a.indexOf(M.__bindingPointIndex);a.splice(_,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(const b in s)i.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}class Lv{constructor(t={}){const{canvas:e=_f(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const b=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this.toneMapping=Zn,this.toneMappingExposure=1;const _=this;let L=!1,A=0,R=0,D=null,y=-1,v=null;const C=new fe,z=new fe;let T=null;const I=new zt(0);let k=0,N=e.width,V=e.height,F=1,K=null,it=null;const rt=new fe(0,0,N,V),Tt=new fe(0,0,N,V);let Xt=!1;const $=new xc;let nt=!1,mt=!1;const lt=new le,St=new le,kt=new w,Ut=new fe,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function st(){return D===null?F:1}let U=n;function At(E,B){return e.getContext(E,B)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${oc}`),e.addEventListener("webglcontextlost",Q,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",vt,!1),U===null){const B="webgl2";if(U=At(B,E),U===null)throw At(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let tt,gt,ht,Nt,ft,P,S,G,q,et,Z,Rt,dt,yt,Qt,at,bt,Ot,Ht,wt,te,Kt,pe,O;function pt(){tt=new Fm(U),tt.init(),Kt=new Mv(U,tt),gt=new Pm(U,tt,t,Kt),ht=new xv(U,tt),gt.reverseDepthBuffer&&d&&ht.buffers.depth.setReversed(!0),Nt=new Om(U),ft=new iv,P=new yv(U,tt,ht,ft,gt,Kt,Nt),S=new Dm(_),G=new Nm(_),q=new Yf(U),pe=new Rm(U,q),et=new km(U,q,Nt,pe),Z=new Hm(U,et,q,Nt),Ht=new Bm(U,gt,P),at=new Lm(ft),Rt=new nv(_,S,G,tt,gt,pe,at),dt=new Cv(_,ft),yt=new rv,Qt=new uv(tt),Ot=new Am(_,S,G,ht,Z,p,l),bt=new gv(_,Z,gt),O=new Pv(U,Nt,gt,ht),wt=new Cm(U,tt,Nt),te=new zm(U,tt,Nt),Nt.programs=Rt.programs,_.capabilities=gt,_.extensions=tt,_.properties=ft,_.renderLists=yt,_.shadowMap=bt,_.state=ht,_.info=Nt}pt();const Y=new Av(_,U);this.xr=Y,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const E=tt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=tt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(E){E!==void 0&&(F=E,this.setSize(N,V,!1))},this.getSize=function(E){return E.set(N,V)},this.setSize=function(E,B,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,V=B,e.width=Math.floor(E*F),e.height=Math.floor(B*F),W===!0&&(e.style.width=E+"px",e.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(N*F,V*F).floor()},this.setDrawingBufferSize=function(E,B,W){N=E,V=B,F=W,e.width=Math.floor(E*W),e.height=Math.floor(B*W),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(rt)},this.setViewport=function(E,B,W,X){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,B,W,X),ht.viewport(C.copy(rt).multiplyScalar(F).round())},this.getScissor=function(E){return E.copy(Tt)},this.setScissor=function(E,B,W,X){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,B,W,X),ht.scissor(z.copy(Tt).multiplyScalar(F).round())},this.getScissorTest=function(){return Xt},this.setScissorTest=function(E){ht.setScissorTest(Xt=E)},this.setOpaqueSort=function(E){K=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(E=!0,B=!0,W=!0){let X=0;if(E){let H=!1;if(D!==null){const ct=D.texture.format;H=ct===mc||ct===pc||ct===fc}if(H){const ct=D.texture.type,xt=ct===ti||ct===Gi||ct===dr||ct===Us||ct===uc||ct===dc,Pt=Ot.getClearColor(),Lt=Ot.getClearAlpha(),Gt=Pt.r,qt=Pt.g,Dt=Pt.b;xt?(g[0]=Gt,g[1]=qt,g[2]=Dt,g[3]=Lt,U.clearBufferuiv(U.COLOR,0,g)):(x[0]=Gt,x[1]=qt,x[2]=Dt,x[3]=Lt,U.clearBufferiv(U.COLOR,0,x))}else X|=U.COLOR_BUFFER_BIT}B&&(X|=U.DEPTH_BUFFER_BIT),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Q,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),yt.dispose(),Qt.dispose(),ft.dispose(),S.dispose(),G.dispose(),Z.dispose(),pe.dispose(),O.dispose(),Rt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Dc),Y.removeEventListener("sessionend",Ic),xi.stop()};function Q(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=Nt.autoReset,B=bt.enabled,W=bt.autoUpdate,X=bt.needsUpdate,H=bt.type;pt(),Nt.autoReset=E,bt.enabled=B,bt.autoUpdate=W,bt.needsUpdate=X,bt.type=H}function vt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function $t(E){const B=E.target;B.removeEventListener("dispose",$t),Te(B)}function Te(E){Be(E),ft.remove(E)}function Be(E){const B=ft.get(E).programs;B!==void 0&&(B.forEach(function(W){Rt.releaseProgram(W)}),E.isShaderMaterial&&Rt.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,W,X,H,ct){B===null&&(B=Yt);const xt=H.isMesh&&H.matrixWorld.determinant()<0,Pt=Rd(E,B,W,X,H);ht.setMaterial(X,xt);let Lt=W.index,Gt=1;if(X.wireframe===!0){if(Lt=et.getWireframeAttribute(W),Lt===void 0)return;Gt=2}const qt=W.drawRange,Dt=W.attributes.position;let ne=qt.start*Gt,me=(qt.start+qt.count)*Gt;ct!==null&&(ne=Math.max(ne,ct.start*Gt),me=Math.min(me,(ct.start+ct.count)*Gt)),Lt!==null?(ne=Math.max(ne,0),me=Math.min(me,Lt.count)):Dt!=null&&(ne=Math.max(ne,0),me=Math.min(me,Dt.count));const ve=me-ne;if(ve<0||ve===1/0)return;pe.setup(H,X,Pt,W,Lt);let en,re=wt;if(Lt!==null&&(en=q.get(Lt),re=te,re.setIndex(en)),H.isMesh)X.wireframe===!0?(ht.setLineWidth(X.wireframeLinewidth*st()),re.setMode(U.LINES)):re.setMode(U.TRIANGLES);else if(H.isLine){let Ft=X.linewidth;Ft===void 0&&(Ft=1),ht.setLineWidth(Ft*st()),H.isLineSegments?re.setMode(U.LINES):H.isLineLoop?re.setMode(U.LINE_LOOP):re.setMode(U.LINE_STRIP)}else H.isPoints?re.setMode(U.POINTS):H.isSprite&&re.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(H._multiDrawInstances!==null)re.renderMultiDrawInstances(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount,H._multiDrawInstances);else if(tt.get("WEBGL_multi_draw"))re.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{const Ft=H._multiDrawStarts,kn=H._multiDrawCounts,ae=H._multiDrawCount,yn=Lt?q.get(Lt).bytesPerElement:1,Zi=ft.get(X).currentProgram.getUniforms();for(let sn=0;sn<ae;sn++)Zi.setValue(U,"_gl_DrawID",sn),re.render(Ft[sn]/yn,kn[sn])}else if(H.isInstancedMesh)re.renderInstances(ne,ve,H.count);else if(W.isInstancedBufferGeometry){const Ft=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,kn=Math.min(W.instanceCount,Ft);re.renderInstances(ne,ve,kn)}else re.render(ne,ve)};function oe(E,B,W){E.transparent===!0&&E.side===gn&&E.forceSinglePass===!1?(E.side=Je,E.needsUpdate=!0,Er(E,B,W),E.side=Qn,E.needsUpdate=!0,Er(E,B,W),E.side=gn):Er(E,B,W)}this.compile=function(E,B,W=null){W===null&&(W=E),f=Qt.get(W),f.init(B),M.push(f),W.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),E!==W&&E.traverseVisible(function(H){H.isLight&&H.layers.test(B.layers)&&(f.pushLight(H),H.castShadow&&f.pushShadow(H))}),f.setupLights();const X=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;const ct=H.material;if(ct)if(Array.isArray(ct))for(let xt=0;xt<ct.length;xt++){const Pt=ct[xt];oe(Pt,W,H),X.add(Pt)}else oe(ct,W,H),X.add(ct)}),M.pop(),f=null,X},this.compileAsync=function(E,B,W=null){const X=this.compile(E,B,W);return new Promise(H=>{function ct(){if(X.forEach(function(xt){ft.get(xt).currentProgram.isReady()&&X.delete(xt)}),X.size===0){H(E);return}setTimeout(ct,10)}tt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let _n=null;function Fn(E){_n&&_n(E)}function Dc(){xi.stop()}function Ic(){xi.start()}const xi=new Bu;xi.setAnimationLoop(Fn),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(E){_n=E,Y.setAnimationLoop(E),E===null?xi.stop():xi.start()},Y.addEventListener("sessionstart",Dc),Y.addEventListener("sessionend",Ic),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(_,E,B,D),f=Qt.get(E,M.length),f.init(B),M.push(f),St.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),$.setFromProjectionMatrix(St),mt=this.localClippingEnabled,nt=at.init(this.clippingPlanes,mt),m=yt.get(E,b.length),m.init(),b.push(m),Y.enabled===!0&&Y.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&Za(ct,B,-1/0,_.sortObjects)}Za(E,B,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(K,it),j=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,j&&Ot.addToRenderList(m,E),this.info.render.frame++,nt===!0&&at.beginShadows();const W=f.state.shadowsArray;bt.render(W,E,B),nt===!0&&at.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=m.opaque,H=m.transmissive;if(f.setupLights(),B.isArrayCamera){const ct=B.cameras;if(H.length>0)for(let xt=0,Pt=ct.length;xt<Pt;xt++){const Lt=ct[xt];Nc(X,H,E,Lt)}j&&Ot.render(E);for(let xt=0,Pt=ct.length;xt<Pt;xt++){const Lt=ct[xt];Uc(m,E,Lt,Lt.viewport)}}else H.length>0&&Nc(X,H,E,B),j&&Ot.render(E),Uc(m,E,B);D!==null&&(P.updateMultisampleRenderTarget(D),P.updateRenderTargetMipmap(D)),E.isScene===!0&&E.onAfterRender(_,E,B),pe.resetDefaultState(),y=-1,v=null,M.pop(),M.length>0?(f=M[M.length-1],nt===!0&&at.setGlobalState(_.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Za(E,B,W,X){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)W=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)f.pushLight(E),E.castShadow&&f.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){X&&Ut.setFromMatrixPosition(E.matrixWorld).applyMatrix4(St);const xt=Z.update(E),Pt=E.material;Pt.visible&&m.push(E,xt,Pt,W,Ut.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const xt=Z.update(E),Pt=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ut.copy(E.boundingSphere.center)):(xt.boundingSphere===null&&xt.computeBoundingSphere(),Ut.copy(xt.boundingSphere.center)),Ut.applyMatrix4(E.matrixWorld).applyMatrix4(St)),Array.isArray(Pt)){const Lt=xt.groups;for(let Gt=0,qt=Lt.length;Gt<qt;Gt++){const Dt=Lt[Gt],ne=Pt[Dt.materialIndex];ne&&ne.visible&&m.push(E,xt,ne,W,Ut.z,Dt)}}else Pt.visible&&m.push(E,xt,Pt,W,Ut.z,null)}}const ct=E.children;for(let xt=0,Pt=ct.length;xt<Pt;xt++)Za(ct[xt],B,W,X)}function Uc(E,B,W,X){const H=E.opaque,ct=E.transmissive,xt=E.transparent;f.setupLightsView(W),nt===!0&&at.setGlobalState(_.clippingPlanes,W),X&&ht.viewport(C.copy(X)),H.length>0&&Tr(H,B,W),ct.length>0&&Tr(ct,B,W),xt.length>0&&Tr(xt,B,W),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function Nc(E,B,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new Wi(1,1,{generateMipmaps:!0,type:tt.has("EXT_color_buffer_half_float")||tt.has("EXT_color_buffer_float")?_r:ti,minFilter:Oi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));const ct=f.state.transmissionRenderTarget[X.id],xt=X.viewport||C;ct.setSize(xt.z,xt.w);const Pt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(I),k=_.getClearAlpha(),k<1&&_.setClearColor(16777215,.5),_.clear(),j&&Ot.render(W);const Lt=_.toneMapping;_.toneMapping=Zn;const Gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),nt===!0&&at.setGlobalState(_.clippingPlanes,X),Tr(E,W,X),P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct),tt.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let Dt=0,ne=B.length;Dt<ne;Dt++){const me=B[Dt],ve=me.object,en=me.geometry,re=me.material,Ft=me.group;if(re.side===gn&&ve.layers.test(X.layers)){const kn=re.side;re.side=Je,re.needsUpdate=!0,Fc(ve,W,X,en,re,Ft),re.side=kn,re.needsUpdate=!0,qt=!0}}qt===!0&&(P.updateMultisampleRenderTarget(ct),P.updateRenderTargetMipmap(ct))}_.setRenderTarget(Pt),_.setClearColor(I,k),Gt!==void 0&&(X.viewport=Gt),_.toneMapping=Lt}function Tr(E,B,W){const X=B.isScene===!0?B.overrideMaterial:null;for(let H=0,ct=E.length;H<ct;H++){const xt=E[H],Pt=xt.object,Lt=xt.geometry,Gt=X===null?xt.material:X,qt=xt.group;Pt.layers.test(W.layers)&&Fc(Pt,B,W,Lt,Gt,qt)}}function Fc(E,B,W,X,H,ct){E.onBeforeRender(_,B,W,X,H,ct),E.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(_,B,W,X,E,ct),H.transparent===!0&&H.side===gn&&H.forceSinglePass===!1?(H.side=Je,H.needsUpdate=!0,_.renderBufferDirect(W,B,X,H,E,ct),H.side=Qn,H.needsUpdate=!0,_.renderBufferDirect(W,B,X,H,E,ct),H.side=gn):_.renderBufferDirect(W,B,X,H,E,ct),E.onAfterRender(_,B,W,X,H,ct)}function Er(E,B,W){B.isScene!==!0&&(B=Yt);const X=ft.get(E),H=f.state.lights,ct=f.state.shadowsArray,xt=H.state.version,Pt=Rt.getParameters(E,H.state,ct,B,W),Lt=Rt.getProgramCacheKey(Pt);let Gt=X.programs;X.environment=E.isMeshStandardMaterial?B.environment:null,X.fog=B.fog,X.envMap=(E.isMeshStandardMaterial?G:S).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",$t),Gt=new Map,X.programs=Gt);let qt=Gt.get(Lt);if(qt!==void 0){if(X.currentProgram===qt&&X.lightsStateVersion===xt)return zc(E,Pt),qt}else Pt.uniforms=Rt.getUniforms(E),E.onBeforeCompile(Pt,_),qt=Rt.acquireProgram(Pt,Lt),Gt.set(Lt,qt),X.uniforms=Pt.uniforms;const Dt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=at.uniform),zc(E,Pt),X.needsLights=Pd(E),X.lightsStateVersion=xt,X.needsLights&&(Dt.ambientLightColor.value=H.state.ambient,Dt.lightProbe.value=H.state.probe,Dt.directionalLights.value=H.state.directional,Dt.directionalLightShadows.value=H.state.directionalShadow,Dt.spotLights.value=H.state.spot,Dt.spotLightShadows.value=H.state.spotShadow,Dt.rectAreaLights.value=H.state.rectArea,Dt.ltc_1.value=H.state.rectAreaLTC1,Dt.ltc_2.value=H.state.rectAreaLTC2,Dt.pointLights.value=H.state.point,Dt.pointLightShadows.value=H.state.pointShadow,Dt.hemisphereLights.value=H.state.hemi,Dt.directionalShadowMap.value=H.state.directionalShadowMap,Dt.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Dt.spotShadowMap.value=H.state.spotShadowMap,Dt.spotLightMatrix.value=H.state.spotLightMatrix,Dt.spotLightMap.value=H.state.spotLightMap,Dt.pointShadowMap.value=H.state.pointShadowMap,Dt.pointShadowMatrix.value=H.state.pointShadowMatrix),X.currentProgram=qt,X.uniformsList=null,qt}function kc(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=wa.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function zc(E,B){const W=ft.get(E);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function Rd(E,B,W,X,H){B.isScene!==!0&&(B=Yt),P.resetTextureUnits();const ct=B.fog,xt=X.isMeshStandardMaterial?B.environment:null,Pt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:zs,Lt=(X.isMeshStandardMaterial?G:S).get(X.envMap||xt),Gt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,qt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!W.morphAttributes.position,ne=!!W.morphAttributes.normal,me=!!W.morphAttributes.color;let ve=Zn;X.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(ve=_.toneMapping);const en=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,re=en!==void 0?en.length:0,Ft=ft.get(X),kn=f.state.lights;if(nt===!0&&(mt===!0||E!==v)){const hn=E===v&&X.id===y;at.setState(X,E,hn)}let ae=!1;X.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==kn.state.version||Ft.outputColorSpace!==Pt||H.isBatchedMesh&&Ft.batching===!1||!H.isBatchedMesh&&Ft.batching===!0||H.isBatchedMesh&&Ft.batchingColor===!0&&H.colorTexture===null||H.isBatchedMesh&&Ft.batchingColor===!1&&H.colorTexture!==null||H.isInstancedMesh&&Ft.instancing===!1||!H.isInstancedMesh&&Ft.instancing===!0||H.isSkinnedMesh&&Ft.skinning===!1||!H.isSkinnedMesh&&Ft.skinning===!0||H.isInstancedMesh&&Ft.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ft.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ft.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ft.instancingMorph===!1&&H.morphTexture!==null||Ft.envMap!==Lt||X.fog===!0&&Ft.fog!==ct||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==at.numPlanes||Ft.numIntersection!==at.numIntersection)||Ft.vertexAlphas!==Gt||Ft.vertexTangents!==qt||Ft.morphTargets!==Dt||Ft.morphNormals!==ne||Ft.morphColors!==me||Ft.toneMapping!==ve||Ft.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Ft.__version=X.version);let yn=Ft.currentProgram;ae===!0&&(yn=Er(X,B,H));let Zi=!1,sn=!1,Hs=!1;const xe=yn.getUniforms(),Pn=Ft.uniforms;if(ht.useProgram(yn.program)&&(Zi=!0,sn=!0,Hs=!0),X.id!==y&&(y=X.id,sn=!0),Zi||v!==E){ht.buffers.depth.getReversed()?(lt.copy(E.projectionMatrix),Mf(lt),Sf(lt),xe.setValue(U,"projectionMatrix",lt)):xe.setValue(U,"projectionMatrix",E.projectionMatrix),xe.setValue(U,"viewMatrix",E.matrixWorldInverse);const si=xe.map.cameraPosition;si!==void 0&&si.setValue(U,kt.setFromMatrixPosition(E.matrixWorld)),gt.logarithmicDepthBuffer&&xe.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&xe.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,sn=!0,Hs=!0)}if(H.isSkinnedMesh){xe.setOptional(U,H,"bindMatrix"),xe.setOptional(U,H,"bindMatrixInverse");const hn=H.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),xe.setValue(U,"boneTexture",hn.boneTexture,P))}H.isBatchedMesh&&(xe.setOptional(U,H,"batchingTexture"),xe.setValue(U,"batchingTexture",H._matricesTexture,P),xe.setOptional(U,H,"batchingIdTexture"),xe.setValue(U,"batchingIdTexture",H._indirectTexture,P),xe.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&xe.setValue(U,"batchingColorTexture",H._colorsTexture,P));const Vs=W.morphAttributes;if((Vs.position!==void 0||Vs.normal!==void 0||Vs.color!==void 0)&&Ht.update(H,W,yn),(sn||Ft.receiveShadow!==H.receiveShadow)&&(Ft.receiveShadow=H.receiveShadow,xe.setValue(U,"receiveShadow",H.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Pn.envMap.value=Lt,Pn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&B.environment!==null&&(Pn.envMapIntensity.value=B.environmentIntensity),sn&&(xe.setValue(U,"toneMappingExposure",_.toneMappingExposure),Ft.needsLights&&Cd(Pn,Hs),ct&&X.fog===!0&&dt.refreshFogUniforms(Pn,ct),dt.refreshMaterialUniforms(Pn,X,F,V,f.state.transmissionRenderTarget[E.id]),wa.upload(U,kc(Ft),Pn,P)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(wa.upload(U,kc(Ft),Pn,P),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&xe.setValue(U,"center",H.center),xe.setValue(U,"modelViewMatrix",H.modelViewMatrix),xe.setValue(U,"normalMatrix",H.normalMatrix),xe.setValue(U,"modelMatrix",H.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const hn=X.uniformsGroups;for(let si=0,ri=hn.length;si<ri;si++){const Oc=hn[si];O.update(Oc,yn),O.bind(Oc,yn)}}return yn}function Cd(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function Pd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(E,B,W){ft.get(E.texture).__webglTexture=B,ft.get(E.depthTexture).__webglTexture=W;const X=ft.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||tt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const W=ft.get(E);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,W=0){D=E,A=B,R=W;let X=!0,H=null,ct=!1,xt=!1;if(E){const Lt=ft.get(E);if(Lt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Lt.__hasExternalTextures)P.rebindTextures(E,ft.get(E.texture).__webglTexture,ft.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Dt=E.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&ft.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const Gt=E.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(xt=!0);const qt=ft.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?H=qt[B][W]:H=qt[B],ct=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?H=ft.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?H=qt[W]:H=qt,C.copy(E.viewport),z.copy(E.scissor),T=E.scissorTest}else C.copy(rt).multiplyScalar(F).floor(),z.copy(Tt).multiplyScalar(F).floor(),T=Xt;if(ht.bindFramebuffer(U.FRAMEBUFFER,H)&&X&&ht.drawBuffers(E,H),ht.viewport(C),ht.scissor(z),ht.setScissorTest(T),ct){const Lt=ft.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+B,Lt.__webglTexture,W)}else if(xt){const Lt=ft.get(E.texture),Gt=B||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.__webglTexture,W||0,Gt)}y=-1},this.readRenderTargetPixels=function(E,B,W,X,H,ct,xt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Pt=Pt[xt]),Pt){ht.bindFramebuffer(U.FRAMEBUFFER,Pt);try{const Lt=E.texture,Gt=Lt.format,qt=Lt.type;if(!gt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!gt.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-X&&W>=0&&W<=E.height-H&&U.readPixels(B,W,X,H,Kt.convert(Gt),Kt.convert(qt),ct)}finally{const Lt=D!==null?ft.get(D).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,B,W,X,H,ct,xt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=ft.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&xt!==void 0&&(Pt=Pt[xt]),Pt){const Lt=E.texture,Gt=Lt.format,qt=Lt.type;if(!gt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!gt.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-X&&W>=0&&W<=E.height-H){ht.bindFramebuffer(U.FRAMEBUFFER,Pt);const Dt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Dt),U.bufferData(U.PIXEL_PACK_BUFFER,ct.byteLength,U.STREAM_READ),U.readPixels(B,W,X,H,Kt.convert(Gt),Kt.convert(qt),0);const ne=D!==null?ft.get(D).__webglFramebuffer:null;ht.bindFramebuffer(U.FRAMEBUFFER,ne);const me=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await yf(U,me,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Dt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,ct),U.deleteBuffer(Dt),U.deleteSync(me),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,W=0){E.isTexture!==!0&&(ir("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const X=Math.pow(2,-W),H=Math.floor(E.image.width*X),ct=Math.floor(E.image.height*X),xt=B!==null?B.x:0,Pt=B!==null?B.y:0;P.setTexture2D(E,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,xt,Pt,H,ct),ht.unbindTexture()},this.copyTextureToTexture=function(E,B,W=null,X=null,H=0){E.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],B=arguments[2],H=arguments[3]||0,W=null);let ct,xt,Pt,Lt,Gt,qt,Dt,ne,me;const ve=E.isCompressedTexture?E.mipmaps[H]:E.image;W!==null?(ct=W.max.x-W.min.x,xt=W.max.y-W.min.y,Pt=W.isBox3?W.max.z-W.min.z:1,Lt=W.min.x,Gt=W.min.y,qt=W.isBox3?W.min.z:0):(ct=ve.width,xt=ve.height,Pt=ve.depth||1,Lt=0,Gt=0,qt=0),X!==null?(Dt=X.x,ne=X.y,me=X.z):(Dt=0,ne=0,me=0);const en=Kt.convert(B.format),re=Kt.convert(B.type);let Ft;B.isData3DTexture?(P.setTexture3D(B,0),Ft=U.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(P.setTexture2DArray(B,0),Ft=U.TEXTURE_2D_ARRAY):(P.setTexture2D(B,0),Ft=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,B.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,B.unpackAlignment);const kn=U.getParameter(U.UNPACK_ROW_LENGTH),ae=U.getParameter(U.UNPACK_IMAGE_HEIGHT),yn=U.getParameter(U.UNPACK_SKIP_PIXELS),Zi=U.getParameter(U.UNPACK_SKIP_ROWS),sn=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ve.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ve.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Lt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Gt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,qt);const Hs=E.isDataArrayTexture||E.isData3DTexture,xe=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Pn=ft.get(E),Vs=ft.get(B),hn=ft.get(Pn.__renderTarget),si=ft.get(Vs.__renderTarget);ht.bindFramebuffer(U.READ_FRAMEBUFFER,hn.__webglFramebuffer),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let ri=0;ri<Pt;ri++)Hs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(E).__webglTexture,H,qt+ri),E.isDepthTexture?(xe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ft.get(B).__webglTexture,H,me+ri),U.blitFramebuffer(Lt,Gt,ct,xt,Dt,ne,ct,xt,U.DEPTH_BUFFER_BIT,U.NEAREST)):xe?U.copyTexSubImage3D(Ft,H,Dt,ne,me+ri,Lt,Gt,ct,xt):U.copyTexSubImage2D(Ft,H,Dt,ne,me+ri,Lt,Gt,ct,xt);ht.bindFramebuffer(U.READ_FRAMEBUFFER,null),ht.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else xe?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(Ft,H,Dt,ne,me,ct,xt,Pt,en,re,ve.data):B.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,H,Dt,ne,me,ct,xt,Pt,en,ve.data):U.texSubImage3D(Ft,H,Dt,ne,me,ct,xt,Pt,en,re,ve):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,H,Dt,ne,ct,xt,en,re,ve.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,H,Dt,ne,ve.width,ve.height,en,ve.data):U.texSubImage2D(U.TEXTURE_2D,H,Dt,ne,ct,xt,en,re,ve);U.pixelStorei(U.UNPACK_ROW_LENGTH,kn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ae),U.pixelStorei(U.UNPACK_SKIP_PIXELS,yn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,sn),H===0&&B.generateMipmaps&&U.generateMipmap(Ft),ht.unbindTexture()},this.copyTextureToTexture3D=function(E,B,W=null,X=null,H=0){return E.isTexture!==!0&&(ir("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,E=arguments[2],B=arguments[3],H=arguments[4]||0),ir('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,W,X,H)},this.initRenderTarget=function(E){ft.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),ht.unbindTexture()},this.resetState=function(){A=0,R=0,D=null,ht.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}}class yc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=n}clone(){return new yc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hl extends we{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Dv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kl,this.updateRanges=[],this.version=0,this.uuid=Kn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Kn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const qe=new w;class La{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=de(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=de(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=de(e,this.array),n=de(n,this.array),s=de(s,this.array),r=de(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new La(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class $u extends ii{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let hs;const $s=new w,us=new w,ds=new w,fs=new ot,qs=new ot,qu=new le,qr=new w,Zs=new w,Zr=new w,Nh=new ot,Eo=new ot,Fh=new ot;class Iv extends we{constructor(t=new $u){if(super(),this.isSprite=!0,this.type="Sprite",hs===void 0){hs=new Oe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Dv(e,5);hs.setIndex([0,1,2,0,2,3]),hs.setAttribute("position",new La(n,3,0,!1)),hs.setAttribute("uv",new La(n,2,3,!1))}this.geometry=hs,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),us.setFromMatrixScale(this.matrixWorld),qu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ds.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&us.multiplyScalar(-ds.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Kr(qr.set(-.5,-.5,0),ds,a,us,s,r),Kr(Zs.set(.5,-.5,0),ds,a,us,s,r),Kr(Zr.set(.5,.5,0),ds,a,us,s,r),Nh.set(0,0),Eo.set(1,0),Fh.set(1,1);let o=t.ray.intersectTriangle(qr,Zs,Zr,!1,$s);if(o===null&&(Kr(Zs.set(-.5,.5,0),ds,a,us,s,r),Eo.set(0,1),o=t.ray.intersectTriangle(qr,Zr,Zs,!1,$s),o===null))return;const l=t.ray.origin.distanceTo($s);l<t.near||l>t.far||e.push({distance:l,point:$s.clone(),uv:ln.getInterpolation($s,qr,Zs,Zr,Nh,Eo,Fh,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Kr(i,t,e,n,s,r){fs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(qs.x=r*fs.x-s*fs.y,qs.y=s*fs.x+r*fs.y):qs.copy(fs),i.copy(t),i.x+=qs.x,i.y+=qs.y,i.applyMatrix4(qu)}class fr extends ii{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new zt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Da=new w,Ia=new w,kh=new le,Ks=new vc,jr=new Mr,Ao=new w,zh=new w;class Uv extends we{constructor(t=new Oe,e=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Da.fromBufferAttribute(e,s-1),Ia.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Da.distanceTo(Ia);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(s),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;kh.copy(s).invert(),Ks.copy(t.ray).applyMatrix4(kh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const f=h.getX(x),b=h.getX(x+1),M=Jr(this,t,Ks,l,f,b);M&&e.push(M)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(p),f=Jr(this,t,Ks,l,x,m);f&&e.push(f)}}else{const p=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let x=p,m=g-1;x<m;x+=c){const f=Jr(this,t,Ks,l,x,x+1);f&&e.push(f)}if(this.isLineLoop){const x=Jr(this,t,Ks,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Jr(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(Da.fromBufferAttribute(a,s),Ia.fromBufferAttribute(a,r),e.distanceSqToSegment(Da,Ia,Ao,zh)>n)return;Ao.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Ao);if(!(l<t.near||l>t.far))return{distance:l,point:zh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Oh=new w,Bh=new w;class Vl extends Uv{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Oh.fromBufferAttribute(e,s),Bh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Oh.distanceTo(Bh);t.setAttribute("lineDistance",new Me(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Zu extends ii{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Hh=new le,Gl=new vc,Qr=new Mr,ta=new w;class Nv extends we{constructor(t=new Oe,e=new Zu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qr.copy(n.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;Hh.copy(s).invert(),Gl.copy(t.ray).applyMatrix4(Hh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let g=d,x=p;g<x;g++){const m=c.getX(g);ta.fromBufferAttribute(u,m),Vh(ta,m,l,s,t,e,this)}}else{const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=d,x=p;g<x;g++)ta.fromBufferAttribute(u,g),Vh(ta,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Vh(i,t,e,n,s,r,a){const o=Gl.distanceSqToPoint(i);if(o<e){const l=new w;Gl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class $a extends Qe{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Nn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new w);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new w,s=[],r=[],a=[],o=new w,l=new le;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new w)}r[0]=new w,a[0]=new w;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ye(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Mc extends Nn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Fv extends Mc{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Sc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const ea=new w,Ro=new Sc,Co=new Sc,Po=new Sc;class kv extends Nn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(ea.subVectors(s[0],s[1]).add(s[0]),c=ea);const u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(ea.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=ea),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ro.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Co.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Po.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ro.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Co.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Po.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ro.calc(l),Co.calc(l),Po.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Gh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function zv(i,t){const e=1-i;return e*e*t}function Ov(i,t){return 2*(1-i)*i*t}function Bv(i,t){return i*i*t}function or(i,t,e,n){return zv(i,t)+Ov(i,e)+Bv(i,n)}function Hv(i,t){const e=1-i;return e*e*e*t}function Vv(i,t){const e=1-i;return 3*e*e*i*t}function Gv(i,t){return 3*(1-i)*i*i*t}function Wv(i,t){return i*i*i*t}function lr(i,t,e,n,s){return Hv(i,t)+Vv(i,e)+Gv(i,n)+Wv(i,s)}class Ku extends Nn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lr(t,s.x,r.x,a.x,o.x),lr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xv extends Nn{constructor(t=new w,e=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new w){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(lr(t,s.x,r.x,a.x,o.x),lr(t,s.y,r.y,a.y,o.y),lr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class ju extends Nn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yv extends Nn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ju extends Nn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(or(t,s.x,r.x,a.x),or(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $v extends Nn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(or(t,s.x,r.x,a.x),or(t,s.y,r.y,a.y),or(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qu extends Nn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Gh(o,l.x,c.x,h.x,u.x),Gh(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var Wl=Object.freeze({__proto__:null,ArcCurve:Fv,CatmullRomCurve3:kv,CubicBezierCurve:Ku,CubicBezierCurve3:Xv,EllipseCurve:Mc,LineCurve:ju,LineCurve3:Yv,QuadraticBezierCurve:Ju,QuadraticBezierCurve3:$v,SplineCurve:Qu});class qv extends Nn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new Wl[s.type]().fromJSON(s))}return this}}class Xl extends qv{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new ju(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Ju(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Ku(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Qu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const c=new Mc(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class gi extends Oe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],c=new w,h=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Me(a,3)),this.setAttribute("normal",new Me(o,3)),this.setAttribute("uv",new Me(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gi(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class vn extends Oe{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const x=[],m=n/2;let f=0;b(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Me(u,3)),this.setAttribute("normal",new Me(d,3)),this.setAttribute("uv",new Me(p,2));function b(){const _=new w,L=new w;let A=0;const R=(e-t)/n;for(let D=0;D<=r;D++){const y=[],v=D/r,C=v*(e-t)+t;for(let z=0;z<=s;z++){const T=z/s,I=T*l+o,k=Math.sin(I),N=Math.cos(I);L.x=C*k,L.y=-v*n+m,L.z=C*N,u.push(L.x,L.y,L.z),_.set(k,R,N).normalize(),d.push(_.x,_.y,_.z),p.push(T,1-v),y.push(g++)}x.push(y)}for(let D=0;D<s;D++)for(let y=0;y<r;y++){const v=x[y][D],C=x[y+1][D],z=x[y+1][D+1],T=x[y][D+1];(t>0||y!==0)&&(h.push(v,C,T),A+=3),(e>0||y!==r-1)&&(h.push(C,z,T),A+=3)}c.addGroup(f,A,0),f+=A}function M(_){const L=g,A=new ot,R=new w;let D=0;const y=_===!0?t:e,v=_===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;const C=g;for(let z=0;z<=s;z++){const I=z/s*l+o,k=Math.cos(I),N=Math.sin(I);R.x=y*N,R.y=m*v,R.z=y*k,u.push(R.x,R.y,R.z),d.push(0,v,0),A.x=k*.5+.5,A.y=N*.5*v+.5,p.push(A.x,A.y),g++}for(let z=0;z<s;z++){const T=L+z,I=C+z;_===!0?h.push(I,I+1,T):h.push(I+1,I,T),D+=3}c.addGroup(f,D,_===!0?1:2),f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class bc extends vn{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new bc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Sr extends Oe{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Me(r,3)),this.setAttribute("normal",new Me(r.slice(),3)),this.setAttribute("uv",new Me(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const M=new w,_=new w,L=new w;for(let A=0;A<e.length;A+=3)p(e[A+0],M),p(e[A+1],_),p(e[A+2],L),l(M,_,L,b)}function l(b,M,_,L){const A=L+1,R=[];for(let D=0;D<=A;D++){R[D]=[];const y=b.clone().lerp(_,D/A),v=M.clone().lerp(_,D/A),C=A-D;for(let z=0;z<=C;z++)z===0&&D===A?R[D][z]=y:R[D][z]=y.clone().lerp(v,z/C)}for(let D=0;D<A;D++)for(let y=0;y<2*(A-D)-1;y++){const v=Math.floor(y/2);y%2===0?(d(R[D][v+1]),d(R[D+1][v]),d(R[D][v])):(d(R[D][v+1]),d(R[D+1][v+1]),d(R[D+1][v]))}}function c(b){const M=new w;for(let _=0;_<r.length;_+=3)M.x=r[_+0],M.y=r[_+1],M.z=r[_+2],M.normalize().multiplyScalar(b),r[_+0]=M.x,r[_+1]=M.y,r[_+2]=M.z}function h(){const b=new w;for(let M=0;M<r.length;M+=3){b.x=r[M+0],b.y=r[M+1],b.z=r[M+2];const _=m(b)/2/Math.PI+.5,L=f(b)/Math.PI+.5;a.push(_,1-L)}g(),u()}function u(){for(let b=0;b<a.length;b+=6){const M=a[b+0],_=a[b+2],L=a[b+4],A=Math.max(M,_,L),R=Math.min(M,_,L);A>.9&&R<.1&&(M<.2&&(a[b+0]+=1),_<.2&&(a[b+2]+=1),L<.2&&(a[b+4]+=1))}}function d(b){r.push(b.x,b.y,b.z)}function p(b,M){const _=b*3;M.x=t[_+0],M.y=t[_+1],M.z=t[_+2]}function g(){const b=new w,M=new w,_=new w,L=new w,A=new ot,R=new ot,D=new ot;for(let y=0,v=0;y<r.length;y+=9,v+=6){b.set(r[y+0],r[y+1],r[y+2]),M.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),A.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),D.set(a[v+4],a[v+5]),L.copy(b).add(M).add(_).divideScalar(3);const C=m(L);x(A,v+0,b,C),x(R,v+2,M,C),x(D,v+4,_,C)}}function x(b,M,_,L){L<0&&b.x===1&&(a[M]=b.x-1),_.x===0&&_.z===0&&(a[M]=L/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function f(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sr(t.vertices,t.indices,t.radius,t.details)}}const na=new w,ia=new w,Lo=new w,sa=new ln;class Yl extends Oe{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(ba*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:x,b:m,c:f}=sa;if(x.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),f.fromBufferAttribute(o,c[2]),sa.getNormal(Lo),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let b=0;b<3;b++){const M=(b+1)%3,_=u[b],L=u[M],A=sa[h[b]],R=sa[h[M]],D=`${_}_${L}`,y=`${L}_${_}`;y in d&&d[y]?(Lo.dot(d[y].normal)<=r&&(p.push(A.x,A.y,A.z),p.push(R.x,R.y,R.z)),d[y]=null):D in d||(d[D]={index0:c[b],index1:c[M],normal:Lo.clone()})}}for(const g in d)if(d[g]){const{index0:x,index1:m}=d[g];na.fromBufferAttribute(o,x),ia.fromBufferAttribute(o,m),p.push(na.x,na.y,na.z),p.push(ia.x,ia.y,ia.z)}this.setAttribute("position",new Me(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class $l extends Xl{constructor(t){super(t),this.uuid=Kn(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Xl().fromJSON(s))}return this}}const Zv={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=td(i,0,s,e,!0);const a=[];if(!r||r.next===r.prev)return a;let o,l,c,h,u,d,p;if(n&&(r=tx(i,t,r,e)),i.length>80*e){o=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<o&&(o=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-o,h-l),p=p!==0?32767/p:0}return pr(r,a,e,o,l,p,0),a}};function td(i,t,e,n,s){let r,a;if(s===ux(i,t,e,n)>0)for(r=t;r<e;r+=n)a=Wh(r,i[r],i[r+1],a);else for(r=e-n;r>=t;r-=n)a=Wh(r,i[r],i[r+1],a);return a&&qa(a,a.next)&&(gr(a),a=a.next),a}function Xi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(qa(e,e.next)||be(e.prev,e,e.next)===0)){if(gr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function pr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&rx(i,n,s,r);let o=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?jv(i,n,s,r):Kv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),gr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Jv(Xi(i),t,e),pr(i,t,e,n,s,r,2)):a===2&&Qv(i,t,e,n,s,r):pr(Xi(i),t,e,n,s,r,1);break}}}function Kv(i){const t=i.prev,e=i,n=i.next;if(be(t,e,n)>=0)return!1;const s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=s<r?s<a?s:a:r<a?r:a,u=o<l?o<c?o:c:l<c?l:c,d=s>r?s>a?s:a:r>a?r:a,p=o>l?o>c?o:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&bs(s,o,r,l,a,c,g.x,g.y)&&be(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function jv(i,t,e,n){const s=i.prev,r=i,a=i.next;if(be(s,r,a)>=0)return!1;const o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,p=o<l?o<c?o:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=o>l?o>c?o:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=ql(p,g,t,e,n),b=ql(x,m,t,e,n);let M=i.prevZ,_=i.nextZ;for(;M&&M.z>=f&&_&&_.z<=b;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&bs(o,h,l,u,c,d,M.x,M.y)&&be(M.prev,M,M.next)>=0||(M=M.prevZ,_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&bs(o,h,l,u,c,d,_.x,_.y)&&be(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;M&&M.z>=f;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==s&&M!==a&&bs(o,h,l,u,c,d,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;_&&_.z<=b;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==s&&_!==a&&bs(o,h,l,u,c,d,_.x,_.y)&&be(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Jv(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!qa(s,r)&&ed(s,n,n.next,r)&&mr(s,r)&&mr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),gr(n),gr(n.next),n=i=r),n=n.next}while(n!==i);return Xi(n)}function Qv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&lx(a,o)){let l=nd(a,o);a=Xi(a,a.next),l=Xi(l,l.next),pr(a,t,e,n,s,r,0),pr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function tx(i,t,e,n){const s=[];let r,a,o,l,c;for(r=0,a=t.length;r<a;r++)o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=td(i,o,l,n,!1),c===c.next&&(c.steiner=!0),s.push(ox(c));for(s.sort(ex),r=0;r<s.length;r++)e=nx(s[r],e);return e}function ex(i,t){return i.x-t.x}function nx(i,t){const e=ix(i,t);if(!e)return t;const n=nd(e,i);return Xi(n,n.next),Xi(e,e.next)}function ix(i,t){let e=t,n=-1/0,s;const r=i.x,a=i.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){const d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const o=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&bs(a<c?r:n,a,l,c,a<c?n:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),mr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&sx(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function sx(i,t){return be(i.prev,i,t.prev)<0&&be(t.next,i,i.next)<0}function rx(i,t,e,n){let s=i;do s.z===0&&(s.z=ql(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ax(s)}function ax(i){let t,e,n,s,r,a,o,l,c=1;do{for(e=i,i=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<c&&(o++,n=n.nextZ,!!n);t++);for(l=c;o>0||l>0&&n;)o!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,o--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(a>1);return i}function ql(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function ox(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bs(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function lx(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!cx(i,t)&&(mr(i,t)&&mr(t,i)&&hx(i,t)&&(be(i.prev,i,t.prev)||be(i,t.prev,t))||qa(i,t)&&be(i.prev,i,i.next)>0&&be(t.prev,t,t.next)>0)}function be(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function qa(i,t){return i.x===t.x&&i.y===t.y}function ed(i,t,e,n){const s=aa(be(i,t,e)),r=aa(be(i,t,n)),a=aa(be(e,n,i)),o=aa(be(e,n,t));return!!(s!==r&&a!==o||s===0&&ra(i,e,t)||r===0&&ra(i,n,t)||a===0&&ra(e,i,n)||o===0&&ra(e,t,n))}function ra(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function aa(i){return i>0?1:i<0?-1:0}function cx(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ed(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function mr(i,t){return be(i.prev,i,i.next)<0?be(i,t,i.next)>=0&&be(i,i.prev,t)>=0:be(i,t,i.prev)<0||be(i,i.next,t)<0}function hx(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function nd(i,t){const e=new Zl(i.i,i.x,i.y),n=new Zl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Wh(i,t,e,n){const s=new Zl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function gr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Zl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ux(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}class cr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return cr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Xh(t),Yh(n,t);let a=t.length;e.forEach(Xh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Yh(n,e[l]);const o=Zv.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}}function Xh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Yh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ua extends Oe{constructor(t=new $l([new ot(.5,.5),new ot(-.5,.5),new ot(-.5,-.5),new ot(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o];a(c)}this.setAttribute("position",new Me(s,3)),this.setAttribute("uv",new Me(r,2)),this.computeVertexNormals();function a(o){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:dx;let M,_=!1,L,A,R,D;f&&(M=f.getSpacedPoints(h),_=!0,d=!1,L=f.computeFrenetFrames(h,!1),A=new w,R=new w,D=new w),d||(m=0,p=0,g=0,x=0);const y=o.extractPoints(c);let v=y.shape;const C=y.holes;if(!cr.isClockWise(v)){v=v.reverse();for(let j=0,st=C.length;j<st;j++){const U=C[j];cr.isClockWise(U)&&(C[j]=U.reverse())}}const T=cr.triangulateShape(v,C),I=v;for(let j=0,st=C.length;j<st;j++){const U=C[j];v=v.concat(U)}function k(j,st,U){return st||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(st,U)}const N=v.length,V=T.length;function F(j,st,U){let At,tt,gt;const ht=j.x-st.x,Nt=j.y-st.y,ft=U.x-j.x,P=U.y-j.y,S=ht*ht+Nt*Nt,G=ht*P-Nt*ft;if(Math.abs(G)>Number.EPSILON){const q=Math.sqrt(S),et=Math.sqrt(ft*ft+P*P),Z=st.x-Nt/q,Rt=st.y+ht/q,dt=U.x-P/et,yt=U.y+ft/et,Qt=((dt-Z)*P-(yt-Rt)*ft)/(ht*P-Nt*ft);At=Z+ht*Qt-j.x,tt=Rt+Nt*Qt-j.y;const at=At*At+tt*tt;if(at<=2)return new ot(At,tt);gt=Math.sqrt(at/2)}else{let q=!1;ht>Number.EPSILON?ft>Number.EPSILON&&(q=!0):ht<-Number.EPSILON?ft<-Number.EPSILON&&(q=!0):Math.sign(Nt)===Math.sign(P)&&(q=!0),q?(At=-Nt,tt=ht,gt=Math.sqrt(S)):(At=ht,tt=Nt,gt=Math.sqrt(S/2))}return new ot(At/gt,tt/gt)}const K=[];for(let j=0,st=I.length,U=st-1,At=j+1;j<st;j++,U++,At++)U===st&&(U=0),At===st&&(At=0),K[j]=F(I[j],I[U],I[At]);const it=[];let rt,Tt=K.concat();for(let j=0,st=C.length;j<st;j++){const U=C[j];rt=[];for(let At=0,tt=U.length,gt=tt-1,ht=At+1;At<tt;At++,gt++,ht++)gt===tt&&(gt=0),ht===tt&&(ht=0),rt[At]=F(U[At],U[gt],U[ht]);it.push(rt),Tt=Tt.concat(rt)}for(let j=0;j<m;j++){const st=j/m,U=p*Math.cos(st*Math.PI/2),At=g*Math.sin(st*Math.PI/2)+x;for(let tt=0,gt=I.length;tt<gt;tt++){const ht=k(I[tt],K[tt],At);lt(ht.x,ht.y,-U)}for(let tt=0,gt=C.length;tt<gt;tt++){const ht=C[tt];rt=it[tt];for(let Nt=0,ft=ht.length;Nt<ft;Nt++){const P=k(ht[Nt],rt[Nt],At);lt(P.x,P.y,-U)}}}const Xt=g+x;for(let j=0;j<N;j++){const st=d?k(v[j],Tt[j],Xt):v[j];_?(R.copy(L.normals[0]).multiplyScalar(st.x),A.copy(L.binormals[0]).multiplyScalar(st.y),D.copy(M[0]).add(R).add(A),lt(D.x,D.y,D.z)):lt(st.x,st.y,0)}for(let j=1;j<=h;j++)for(let st=0;st<N;st++){const U=d?k(v[st],Tt[st],Xt):v[st];_?(R.copy(L.normals[j]).multiplyScalar(U.x),A.copy(L.binormals[j]).multiplyScalar(U.y),D.copy(M[j]).add(R).add(A),lt(D.x,D.y,D.z)):lt(U.x,U.y,u/h*j)}for(let j=m-1;j>=0;j--){const st=j/m,U=p*Math.cos(st*Math.PI/2),At=g*Math.sin(st*Math.PI/2)+x;for(let tt=0,gt=I.length;tt<gt;tt++){const ht=k(I[tt],K[tt],At);lt(ht.x,ht.y,u+U)}for(let tt=0,gt=C.length;tt<gt;tt++){const ht=C[tt];rt=it[tt];for(let Nt=0,ft=ht.length;Nt<ft;Nt++){const P=k(ht[Nt],rt[Nt],At);_?lt(P.x,P.y+M[h-1].y,M[h-1].x+U):lt(P.x,P.y,u+U)}}}$(),nt();function $(){const j=s.length/3;if(d){let st=0,U=N*st;for(let At=0;At<V;At++){const tt=T[At];St(tt[2]+U,tt[1]+U,tt[0]+U)}st=h+m*2,U=N*st;for(let At=0;At<V;At++){const tt=T[At];St(tt[0]+U,tt[1]+U,tt[2]+U)}}else{for(let st=0;st<V;st++){const U=T[st];St(U[2],U[1],U[0])}for(let st=0;st<V;st++){const U=T[st];St(U[0]+N*h,U[1]+N*h,U[2]+N*h)}}n.addGroup(j,s.length/3-j,0)}function nt(){const j=s.length/3;let st=0;mt(I,st),st+=I.length;for(let U=0,At=C.length;U<At;U++){const tt=C[U];mt(tt,st),st+=tt.length}n.addGroup(j,s.length/3-j,1)}function mt(j,st){let U=j.length;for(;--U>=0;){const At=U;let tt=U-1;tt<0&&(tt=j.length-1);for(let gt=0,ht=h+m*2;gt<ht;gt++){const Nt=N*gt,ft=N*(gt+1),P=st+At+Nt,S=st+tt+Nt,G=st+tt+ft,q=st+At+ft;kt(P,S,G,q)}}}function lt(j,st,U){l.push(j),l.push(st),l.push(U)}function St(j,st,U){Ut(j),Ut(st),Ut(U);const At=s.length/3,tt=b.generateTopUV(n,s,At-3,At-2,At-1);Yt(tt[0]),Yt(tt[1]),Yt(tt[2])}function kt(j,st,U,At){Ut(j),Ut(st),Ut(At),Ut(st),Ut(U),Ut(At);const tt=s.length/3,gt=b.generateSideWallUV(n,s,tt-6,tt-3,tt-2,tt-1);Yt(gt[0]),Yt(gt[1]),Yt(gt[3]),Yt(gt[1]),Yt(gt[2]),Yt(gt[3])}function Ut(j){s.push(l[j*3+0]),s.push(l[j*3+1]),s.push(l[j*3+2])}function Yt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fx(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,a=t.shapes.length;r<a;r++){const o=e[t.shapes[r]];n.push(o)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Wl[s.type]().fromJSON(s)),new Ua(n,t.options)}}const dx={generateTopUV:function(i,t,e,n,s){const r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ot(r,a),new ot(o,l),new ot(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new ot(a,1-l),new ot(c,1-u),new ot(d,1-g),new ot(x,1-f)]:[new ot(o,1-l),new ot(h,1-u),new ot(p,1-g),new ot(m,1-f)]}};function fx(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Na extends Sr{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Na(t.radius,t.detail)}}class Fa extends Sr{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fa(t.radius,t.detail)}}class on extends Oe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let c=0;const h=[],u=new w,d=new w,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const b=[],M=f/n;let _=0;f===0&&a===0?_=.5/e:f===n&&l===Math.PI&&(_=-.5/e);for(let L=0;L<=e;L++){const A=L/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+M*o),u.y=t*Math.cos(a+M*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+M*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(A+_,1-M),b.push(c++)}h.push(b)}for(let f=0;f<n;f++)for(let b=0;b<e;b++){const M=h[f][b+1],_=h[f][b],L=h[f+1][b],A=h[f+1][b+1];(f!==0||a>0)&&p.push(M,_,A),(f!==n-1||l<Math.PI)&&p.push(_,L,A)}this.setIndex(p),this.setAttribute("position",new Me(g,3)),this.setAttribute("normal",new Me(x,3)),this.setAttribute("uv",new Me(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class wc extends Sr{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new wc(t.radius,t.detail)}}class ka extends ii{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Bi extends ii{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=cc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Tc extends we{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class $h extends Tc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Do=new le,qh=new w,Zh=new w;class id{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xc,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),Do.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Do),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Do)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Kh=new le,js=new w,Io=new w;class px extends id{constructor(){super(new nn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new fe(2,1,1,1),new fe(0,1,1,1),new fe(3,1,1,1),new fe(1,1,1,1),new fe(3,0,1,1),new fe(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),js.setFromMatrixPosition(t.matrixWorld),n.position.copy(js),Io.copy(n.position),Io.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Io),n.updateMatrixWorld(),s.makeTranslation(-js.x,-js.y,-js.z),Kh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kh)}}class Kl extends Tc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new px}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class mx extends id{constructor(){super(new Hu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jh extends Tc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(we.DEFAULT_UP),this.updateMatrix(),this.target=new we,this.shadow=new mx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=oc);const _e={paper:15986920,paperShade:15130832,ink:1447183,red:9047819,redHot:13639706},Yi={half:22},Ct={radius:.34,standHeight:1.75,crouchHeight:1.1,slideHeight:.95,walk:6.4,sprint:9.2,crouch:3.4,ads:4.4,groundAccel:85,airAccel:20,friction:11,overspeedDecel:9,maxSpeed:16,jumpVel:7,gravity:21,stepHeight:.42,slideSpeed:12.4,slideBonus:.9,slideTime:1.05,slideFriction:2.4,slideCooldown:.3,coyote:.1,dashSpeed:15,dashTime:.16,dashCooldown:2.2,wallrunTime:1.4,wallrunGravity:4,wallrunMinSpeed:9,wallJumpOut:7,wallJumpUp:7.2,maxHp:100},pi={offset:.46,roll:.26,speed:10,drop:.07,moveMul:.72,gunShift:.018},We={punchBack:.3,punchFov:55,punchRoll:.6,punchDamp:14,shakeDecay:2.6,shakeAmp:.08,shakeRoll:1.6,landDip:.11,jumpDip:.025,hitPush:.12,headSnap:.35,muzzleLight:3.2,shellDelay:.32},Jn={rifle:{id:"rifle",auto:!0,fireInterval:.095,mag:28,reload:1.85,headDmg:46,bodyDmg:23,pellets:1,falloffStart:30,falloffEnd:60,minDmgMul:.75,hipSpread:2,adsSpread:.14,moveSpread:1.4,airSpread:4,slideSpread:2.6,recoil:.62,recoilYaw:.22,adsZoom:.68,adsTime:.17,range:90,tr:"Tüfek",en:"Rifle"},shotgun:{id:"shotgun",auto:!1,fireInterval:.72,mag:6,reload:2.1,headDmg:22,bodyDmg:15,pellets:9,falloffStart:6,falloffEnd:20,minDmgMul:.2,hipSpread:5.2,adsSpread:3.6,moveSpread:.6,airSpread:1.2,slideSpread:.4,recoil:4.2,recoilYaw:.5,adsZoom:.85,adsTime:.14,range:45,tr:"Pompalı",en:"Shotgun"},sniper:{id:"sniper",auto:!1,fireInterval:1.25,mag:5,reload:2.6,headDmg:150,bodyDmg:60,pellets:1,falloffStart:200,falloffEnd:300,minDmgMul:1,hipSpread:7,adsSpread:.02,moveSpread:3.2,airSpread:9,slideSpread:6,recoil:3.5,recoilYaw:.4,adsZoom:.28,adsTime:.3,range:140,swapTime:.5,scope:!0,tr:"Keskin nişancı",en:"Sniper"},pistol:{id:"pistol",auto:!1,fireInterval:.15,mag:12,reload:1.3,headDmg:50,bodyDmg:25,pellets:1,falloffStart:20,falloffEnd:45,minDmgMul:.7,hipSpread:1.1,adsSpread:.25,moveSpread:.8,airSpread:2.5,slideSpread:1.5,recoil:1.3,recoilYaw:.3,adsZoom:.85,adsTime:.12,range:70,swapTime:.18,tr:"Tabanca",en:"Pistol"},smg:{id:"smg",auto:!0,fireInterval:.065,mag:32,reload:1.7,headDmg:30,bodyDmg:15,pellets:1,falloffStart:12,falloffEnd:32,minDmgMul:.6,hipSpread:1.6,adsSpread:.45,moveSpread:.5,airSpread:2,slideSpread:1,recoil:.45,recoilYaw:.3,adsZoom:.8,adsTime:.13,range:60,swapTime:.25,tr:"SMG",en:"SMG"},burst:{id:"burst",auto:!1,fireInterval:.34,mag:24,reload:2,headDmg:54,bodyDmg:27,pellets:1,falloffStart:40,falloffEnd:80,minDmgMul:.8,hipSpread:1.8,adsSpread:.1,moveSpread:1.4,airSpread:4,slideSpread:2.6,recoil:.7,recoilYaw:.15,adsZoom:.62,adsTime:.18,range:100,burst:3,burstGap:.065,tr:"Burst tüfek",en:"Burst rifle"}},za=["rifle","burst","smg","shotgun","sniper","pistol"],jl=[{id:"classic",tr:"Klasik",en:"Classic",dtr:"5 raundu ilk alan kazanır.",den:"First to 5 rounds.",endless:!1},{id:"streak",tr:"Sonsuz: Seri",en:"Endless: Streak",dtr:"Kaybedene kadar devam. Her galibiyette Nöbetçi bir kademe zorlaşır.",den:"Go until you lose a round. The Sentinel gets harder with every win.",endless:!0},{id:"lives",tr:"Sonsuz: 3 can",en:"Endless: 3 lives",dtr:"3 hakkın var; kaybedilen raunt bir can götürür. Skor: kazanılan raunt.",den:"3 lives; each lost round costs one. Score: rounds won.",endless:!0},{id:"oneshot",tr:"Tek mermi",en:"One shot",dtr:"Tek isabet öldürür, ikiniz için de. 5 raundu ilk alan kazanır.",den:"One hit kills, for both of you. First to 5.",endless:!1},{id:"rotation",tr:"Silah rotasyonu",en:"Weapon rotation",dtr:"Her raunt rastgele bir silah, ikiniz de aynısıyla. 5 raundu ilk alan kazanır.",den:"A random weapon each round, the same for both. First to 5.",endless:!1}],De={radius:.38,height:1.9,eye:1.66,headR:.25,run:7.8,walk:5,fov:115,hearSprint:15,perceptionLag:.2},Di={winRounds:5,roundTime:90,countdown:3,roundEnd:4.2},Yn=1/120,ni=[];function Se(i,t,e,n,s,r="paper",a=0){ni.push({min:new w(i-e/2,a,t-n/2),max:new w(i+e/2,a+s,t+n/2),style:r})}function Wt(i,t,e,n,s,r="paper"){Se(i,t,e,n,s,r),Se(i,-t,e,n,s,r)}const Ae=Yi.half,ps={avlu:{tr:"Avlu",en:"Courtyard",descTr:"Üç koridor, alçak siperler. Klasik.",descEn:"Three lanes, low cover. Classic."},kanal:{tr:"Kanal",en:"Canal",descTr:"Uzun, yüksek duvarlar: duvar koşusu için.",descEn:"Long, tall walls: built for wall-running."},kule:{tr:"Kule",en:"Tower",descTr:"Ortada merdivenle çıkılan kule, yanlarda balkonlar. Yüksek zemin kimde?",descEn:"A central tower reached by stairs, balconies on the sides. Who holds high ground?"}};let sd="avlu",vr=9.5;function Ec(i){Se(0,-Ae-.5,2*Ae+2,1,i,"wall"),Se(0,Ae+.5,2*Ae+2,1,i,"wall"),Se(-Ae-.5,0,1,2*Ae+2,i,"wall"),Se(Ae+.5,0,1,2*Ae+2,i,"wall")}function gx(){Ec(5),Wt(-6.25,12.5,6.5,1,3),Wt(6.25,12.5,6.5,1,3),Wt(-9.5,8,1,8,3),Wt(9.5,8,1,8,3),Se(0,0,2.6,2.6,3.6,"ink"),Wt(0,6,4,.8,1,"low"),Se(-4.5,0,1.5,1.5,1,"low"),Se(4.5,0,1.5,1.5,1,"low"),Se(-16,0,2,4,2.6,"ink"),Wt(-19,7,2,2,1,"low"),Wt(-13,9,1.5,1.5,2.2),Se(17,0,.8,6,1,"low"),Wt(14,6,2.5,2,2.6),Wt(20,10,2,2,1,"low"),Wt(-15,17,2,2,1,"low"),Wt(15,17,2,2,1,"low"),Wt(-5.5,16.5,3,1,1,"low"),Wt(-18.6,16,1.6,1.6,2),Wt(-17,16,1.6,1.6,1,"low"),Wt(18.6,19.5,1.6,1.6,2),vr=9.5,br.push(ze(-14.2,-3.2,-16,10,"W"),ze(-12,-10.6,-18,6,"W"),ze(-19.5,-9.2,-18,8,"W"),ze(2.2,-2.2,0,11,"C"),ze(-2.2,-2.2,0,11,"C"),ze(1.5,-7.2,0,12,"C"),ze(14,-7.6,16,8,"E"),ze(18.6,-4.2,18,10,"E"),ze(20.5,-12,17,6,"E"))}function vx(){Ec(6.5),Wt(-8.5,9.5,.8,13,4.6,"ink"),Wt(8.5,9.5,.8,13,4.6,"ink"),Wt(-3.6,8,1.4,1.4,4.2),Wt(3.6,8,1.4,1.4,4.2),Wt(0,12.5,4.5,.8,1,"low"),Se(0,0,3.2,1,1.1,"low"),Se(-4.5,0,1.4,2.4,2.4),Se(4.5,0,1.4,2.4,2.4),Wt(0,4.5,1.2,1.2,1,"low"),Se(-15.5,0,.8,12,4.2),Wt(-19.5,10.5,2,2,1,"low"),Wt(-12,10,1.6,1.6,2.4),Se(-12,0,1.4,1.4,1,"low"),Wt(13.5,3.5,3.4,.8,4.2),Wt(18.5,9.5,3.4,.8,4.2),Se(19,0,1,3.2,1,"low"),Wt(12.5,12.5,1.6,1.6,1,"low"),Wt(0,17,6,.8,2.6),Wt(-13,18.5,2,2,1,"low"),Wt(13,18.5,2,2,1,"low"),Wt(-19,18,1.6,1.6,2),Wt(-17.4,18,1.6,1.6,1,"low"),vr=8.5,br.push(ze(-13.5,-6.8,-12,10,"W"),ze(-17.5,-7.5,-18,9,"W"),ze(-11,-11.8,-14,6,"W"),ze(-2.2,-9.3,0,12,"C"),ze(2.2,-9.3,0,12,"C"),ze(0,-1.4,0,12,"C"),ze(13.5,-5,15,8,"E"),ze(19.5,-11,18,6,"E"),ze(16,-2.2,12,9,"E"))}function Uo(i,t,e,n,s,r=.4,a=.6,o=!0){const l=Math.round(s/r);for(let c=1;c<l;c++){const h=s-c*r,u=t+e*(c-.5)*a;o?Wt(i,u,n,a,h,"plat"):Se(i,u,n,a,h,"plat")}}function xx(){Ec(7),Se(0,0,8,8,2.8,"plat"),Uo(2.6,4,1,2.2,2.8),Wt(-.8,2.6,3.2,.6,1,"low"),Se(-2.6,0,1,1,2,"paper",2.8),Se(2.4,0,1.6,.6,1,"low",2.8),Se(-19.5,0,5,14,2.2,"plat"),Se(19.5,0,5,14,2.2,"plat"),Uo(-19.5,7,1,2.2,2.2),Uo(19.5,7,1,2.2,2.2),Wt(-18,2.5,.5,2.4,.9,"low"),Wt(18,2.5,.5,2.4,.9,"low"),Wt(-9.5,9,1,6,3),Wt(9.5,9,1,6,3),Wt(-13,3.5,1.6,1.6,1,"low"),Wt(13,3.5,1.6,1.6,1,"low"),Wt(-5.5,11,2,1.2,1,"low"),Wt(6,12.5,1.4,1.4,2.4,"ink"),Wt(0,16.2,6,.8,2.4),Wt(-12,18,2,2,1,"low"),Wt(12,18,2,2,1,"low"),vr=9;const i=(t,e,n,s,r,a)=>({p:new w(t,0,e),look:new w(n,s,r),lane:a});br.push(i(-.8,-3.4,0,1.4,12,"C"),i(1.8,-3.2,-6,1.4,12,"C"),i(-3,-6.5,0,4.2,6,"C"),i(-19.5,-5.5,-14,1.4,10,"W"),i(-13.5,-6,-19,3.6,8,"W"),i(-12.5,-12,-16,1.4,6,"W"),i(19.5,-5.5,14,1.4,10,"E"),i(13.5,-6,19,3.6,8,"E"),i(12.5,-12,16,1.4,6,"E"))}const ks=ni,_x=new w(0,0,20),yx=new w(0,0,-20);function rd(i){sd=i,ni.length=0,br.length=0,i==="kanal"?vx():i==="kule"?xx():gx(),Mx()}function Jl(i,t,e,n,s=2){const r=n+.14;let a=null,o=1/0;for(const l of ni){if(l.style==="plat"||l.max.y-t<s||l.min.y>t+1)continue;const c=e>l.min.z-.05&&e<l.max.z+.05,h=i>l.min.x-.05&&i<l.max.x+.05;if(c){const u=l.min.x-i,d=i-l.max.x;u>=0&&u<r&&u<o&&(o=u,a=new w(-1,0,0)),d>=0&&d<r&&d<o&&(o=d,a=new w(1,0,0))}if(h){const u=l.min.z-e,d=e-l.max.z;u>=0&&u<r&&u<o&&(o=u,a=new w(0,0,-1)),d>=0&&d<r&&d<o&&(o=d,a=new w(0,0,1))}}return a}function Oa(i,t,e,n){let s=0,r=n,a=-1,o=0;for(let l=0;l<3;l++){const c=l===0?i.x:l===1?i.y:i.z,h=l===0?t.x:l===1?t.y:t.z,u=l===0?e.min.x:l===1?e.min.y:e.min.z,d=l===0?e.max.x:l===1?e.max.y:e.max.z;if(Math.abs(h)<1e-9){if(c<u||c>d)return null}else{const p=1/h;let g=(u-c)*p,x=(d-c)*p,m=-1;if(g>x){const f=g;g=x,x=f,m=1}if(g>s&&(s=g,a=l,o=m),x<r&&(r=x),s>r)return null}}return a<0?null:{t:s,axis:a,sign:o}}function Ql(i,t,e){let n=null,s=e;for(const r of ni){const a=Oa(i,t,r,s);if(a&&a.t<s){s=a.t;const o=new w;a.axis===0?o.x=a.sign:a.axis===1?o.y=a.sign:o.z=a.sign,n={t:a.t,normal:o,box:r}}}if(t.y<-1e-6){const r=-i.y/t.y;r>0&&r<s&&(n={t:r,normal:new w(0,1,0),box:null})}return n}const oa=new w;function mn(i,t){oa.subVectors(t,i);const e=oa.length();if(e<1e-4)return!0;oa.divideScalar(e);for(const n of ni)if(Oa(i,oa,n,e))return!1;return!0}function Jh(i,t,e,n,s){const r=i.x-e.x,a=i.y-e.y,o=i.z-e.z,l=r*t.x+a*t.y+o*t.z,c=r*r+a*a+o*o-n*n,h=l*l-c;if(h<0)return null;const u=-l-Math.sqrt(h);return u<0||u>s?null:u}function rr(i,t,e,n,s){for(const r of ni)if(i+n>r.min.x+1e-4&&i-n<r.max.x-1e-4&&e+n>r.min.z+1e-4&&e-n<r.max.z-1e-4&&t+s>r.min.y+1e-4&&t<r.max.y-1e-4)return r;return null}function tc(i,t,e,n,s,r,a){let o=!1;for(const h of[0,2]){const u=(h===0?t.x:t.z)*e;if(u===0)continue;h===0?i.x+=u:i.z+=u;const d=rr(i.x,i.y,i.z,n,s);if(d){const p=d.max.y-i.y;if(r&&p>0&&p<=a&&!rr(i.x,d.max.y+.001,i.z,n,s)){i.y=d.max.y+.001;continue}h===0?(i.x=u>0?d.min.x-n-.001:d.max.x+n+.001,t.x=0):(i.z=u>0?d.min.z-n-.001:d.max.z+n+.001,t.z=0),o=!0}}let l=!1;i.y+=t.y*e;const c=rr(i.x,i.y,i.z,n,s);return c&&(t.y<=0?(i.y=c.max.y,l=!0):i.y=c.min.y-s-.001,t.y=0),i.y<=0&&(i.y=0,t.y<0&&(t.y=0),l=!0),!l&&t.y<=0&&(i.y<.002||rr(i.x,i.y-.02,i.z,n,s))&&(l=!0),{grounded:l,hitWall:o}}const $i=.5,se=Math.round(2*Ae/$i),ad=new Uint8Array(se*se),Ba=new Float32Array(se*se),Ac=.45;function Mx(){for(let t=0;t<se;t++)for(let e=0;e<se;e++){const n=-Ae+(t+.5)*$i,s=-Ae+(e+.5)*$i;let r=0;for(const o of ni)o.style==="plat"&&n>o.min.x&&n<o.max.x&&s>o.min.z&&s<o.max.z&&(r=Math.max(r,o.max.y));Ba[e*se+t]=r;let a=0;if(Math.abs(n)>Ae-.5||Math.abs(s)>Ae-.5)a=1;else for(const o of ni)if(!(o.max.y<=r+.4||o.min.y>=r+1.8)&&!(o.style==="plat"&&o.max.y<=r+Ac)&&n>o.min.x-.5&&n<o.max.x+.5&&s>o.min.z-.5&&s<o.max.z+.5){a=1;break}ad[e*se+t]=a}}function Qh(i,t){const[e,n]=Ha(i,t);return Ba[n*se+e]}function Ha(i,t){const e=Math.max(0,Math.min(se-1,Math.floor((i+Ae)/$i))),n=Math.max(0,Math.min(se-1,Math.floor((t+Ae)/$i)));return[e,n]}function Sx(i,t){return new w(-Ae+(i+.5)*$i,0,-Ae+(t+.5)*$i)}function Cs(i,t){return i<0||t<0||i>=se||t>=se?!0:ad[t*se+i]===1}function Ta(i,t){const[e,n]=Ha(i,t);return!Cs(e,n)}function tu(i,t){if(!Cs(i,t))return[i,t];for(let e=1;e<12;e++)for(let n=-e;n<=e;n++)for(let s=-e;s<=e;s++)if(Math.max(Math.abs(n),Math.abs(s))===e&&!Cs(i+n,t+s))return[i+n,t+s];return[i,t]}function bx(i,t){const e=t.x-i.x,n=t.z-i.z,s=Math.hypot(e,n),r=Math.ceil(s/.2);let a=Qh(i.x,i.z);for(let o=1;o<=r;o++){const l=o/r,c=i.x+e*l,h=i.z+n*l;if(!Ta(c,h))return!1;const u=Qh(c,h);if(u-a>Ac)return!1;a=u}return!0}const Js=new Float32Array(se*se),No=new Int32Array(se*se),la=new Uint8Array(se*se);function od(i,t){const[e,n]=tu(...Ha(i.x,i.z)),[s,r]=tu(...Ha(t.x,t.z)),a=n*se+e,o=r*se+s;Js.fill(1/0),No.fill(-1),la.fill(0);const l=[],c=(f,b)=>{l.push([f,b]);let M=l.length-1;for(;M>0;){const _=M-1>>1;if(l[_][0]<=l[M][0])break;[l[_],l[M]]=[l[M],l[_]],M=_}},h=()=>{const f=l[0],b=l.pop();if(l.length){l[0]=b;let M=0;for(;;){const _=2*M+1,L=_+1;let A=M;if(_<l.length&&l[_][0]<l[A][0]&&(A=_),L<l.length&&l[L][0]<l[A][0]&&(A=L),A===M)break;[l[A],l[M]]=[l[M],l[A]],M=A}}return f},u=f=>{const b=f%se,M=f/se|0,_=Math.abs(b-s),L=Math.abs(M-r);return Math.max(_,L)+.414*Math.min(_,L)};Js[a]=0,c(u(a),a);let d=!1;for(;l.length;){const[,f]=h();if(la[f])continue;if(la[f]=1,f===o){d=!0;break}const b=f%se,M=f/se|0;for(let _=-1;_<=1;_++)for(let L=-1;L<=1;L++){if(!_&&!L)continue;const A=b+_,R=M+L;if(Cs(A,R))continue;const D=Ba[R*se+A]-Ba[M*se+b];if(D>Ac||_&&L&&(Cs(b+_,M)||Cs(b,M+L)))continue;const y=R*se+A;if(la[y])continue;const v=Js[f]+(_&&L?1.414:1)+(D<-.6?2:0);v<Js[y]&&(Js[y]=v,No[y]=f,c(v+u(y),y))}}if(!d)return[t.clone()];const p=[];for(let f=o;f!==-1;f=No[f])p.push(Sx(f%se,f/se|0));p.reverse();const g=[];let x=i.clone(),m=0;for(;m<p.length;){let f=m;for(let b=p.length-1;b>m;b--)if(bx(x,p[b])){f=b;break}g.push(p[f]),x=p[f],m=f+1}return g}function Rc(i){return i<-vr?"W":i>vr?"E":"C"}function wx(i,t){if(t>13)return{tr:"kendi avlun",en:"your yard"};if(t<-13)return{tr:"Nöbetçi'nin avlusu",en:"the Sentinel's yard"};const e=Rc(i),n=e==="W"?"batı koridoru":e==="E"?"doğu koridoru":"orta koridor",s=e==="W"?"west lane":e==="E"?"east lane":"middle lane",r=t>4?["güney ucu","south end"]:t<-4?["kuzey ucu","north end"]:["ortası","middle"];return{tr:`${n} ${r[0]}`,en:`${s}, ${r[1]}`}}const Ni={W:{tr:"batı koridoru",en:"west lane"},C:{tr:"orta koridor",en:"middle lane"},E:{tr:"doğu koridoru",en:"east lane"}};function ze(i,t,e,n,s){return{p:new w(i,0,t),look:new w(e,1.4,n),lane:s}}const br=[],En=2,Ce=Math.round(2*Ae/En);function eu(i,t){const e=Math.max(0,Math.min(Ce-1,Math.floor((i+Ae)/En)));return Math.max(0,Math.min(Ce-1,Math.floor((t+Ae)/En)))*Ce+e}function Qs(i){const t=i%Ce,e=i/Ce|0;return new w(-Ae+(t+.5)*En,0,-Ae+(e+.5)*En)}rd("avlu");const Fi=["L","R","S","J","C"],Ea=["HOLD","FLANK","RUSH"],Fo="gozcu.defter.v1",Tx=3;function ld(){return{heat:new Array(Tx*Ce*Ce).fill(0),lanes:{W:0,C:0,E:0},contacts:new Array(Ce*Ce).fill(0)}}function ca(){return{v:2,rounds:0,matches:0,pWins:0,bWins:0,lossStreak:0,adapt:0,maps:{avlu:ld()},weapon:{rifleShots:0,shotShots:0,shotDist:0,rifleDist:0},ngram:{},fireDelay:{sum:0,n:0},predAcc:.5,retreat:{yes:0,n:0},repeek:{yes:0,n:0},lean:{yes:0,n:0},tactics:{HOLD:{a:1,b:1},FLANK:{a:1,b:1},RUSH:{a:1,b:1}},shown:{}}}const ws={HOLD:{tr:"Pusu",en:"Ambush"},FLANK:{tr:"Kuşatma",en:"Flank"},RUSH:{tr:"Baskın",en:"Rush"}},hr={L:"←",R:"→",S:"■",J:"⤒",C:"⤓"};function nu(i){const t=i-.3333333333333333,e=1/Math.sqrt(9*t);for(;;){let n,s;do{const a=Math.random(),o=Math.random();n=Math.sqrt(-2*Math.log(a+1e-12))*Math.cos(2*Math.PI*o),s=1+e*n}while(s<=0);s=s*s*s;const r=Math.random();if(r<1-.0331*n*n*n*n||Math.log(r)<.5*n*n+t*(1-s+Math.log(s)))return t*s}}function Ex(i,t){const e=nu(i),n=nu(t);return e/(e+n)}class Ax{constructor(){this.d=ca(),this.hist=[],this.persist=!0,this.skillOverride=null,this.learnOff=!1,this.learnSpeed="normal",this.mapId="avlu",this.diffOffset=0,this.modeBonus=null,this.wk="",this.load()}get f(){return this.learnSpeed==="slow"?.8:this.learnSpeed==="fast"?.22:.4}minT(){return Math.max(2,Math.round(4*this.f))}minN(){return Math.max(2,Math.round(3*this.f))}skillRounds(){return this.learnSpeed==="slow"?20:this.learnSpeed==="fast"?4:9}decay(){return this.learnSpeed==="slow"?.94:this.learnSpeed==="fast"?.85:.9}setWeapon(t){const e=t==="rifle"?"":t+":";e!==this.wk&&(this.wk=e,this.hist=[])}get m(){var t,e;return(t=this.d.maps)[e=this.mapId]||(t[e]=ld())}setMap(t){this.mapId=t}recordWeaponUse(t,e){const n=this.d.weapon;t==="shotgun"?(n.shotShots+=1,n.shotDist+=Math.min(e,40)):(n.rifleShots+=1,n.rifleDist+=Math.min(e,60))}weaponHabit(){const t=this.d.weapon,e=t.rifleShots+t.shotShots*4;return{shotShare:e?t.shotShots*4/e:0,shotAvg:t.shotShots?t.shotDist/t.shotShots:0,rifleAvg:t.rifleShots?t.rifleDist/t.rifleShots:0,n:e}}load(){try{const t=localStorage.getItem(Fo);if(!t)return;const e=JSON.parse(t);if(e&&e.v===2&&(this.d={...ca(),...e}),this.d.lean||(this.d.lean={yes:0,n:0}),typeof this.d.predAcc!="number")this.d.predAcc=.5;else if(e&&e.v===1){const{heat:n,lanes:s,contacts:r,...a}=e;this.d={...ca(),...a,v:2,maps:{avlu:{heat:n,lanes:s,contacts:r}}}}}catch{}}save(){if(this.persist)try{const t=n=>n.map(s=>Math.round(s*100)/100),e={};for(const n in this.d.maps)e[n]={...this.d.maps[n],heat:t(this.d.maps[n].heat),contacts:t(this.d.maps[n].contacts)};localStorage.setItem(Fo,JSON.stringify({...this.d,maps:e}))}catch{}}reset(){this.d=ca(),this.hist=[];try{localStorage.removeItem(Fo)}catch{}}recordPosition(t,e,n,s){this.m.heat[n*Ce*Ce+eu(t,e)]+=s}recordLane(t){this.m.lanes[t]+=1}recordContact(t,e){this.m.contacts[eu(t,e)]+=1}recordFireDelay(t){this.d.fireDelay.sum+=Math.min(t,2.5),this.d.fireDelay.n+=1}recordRetreat(t){this.d.retreat.n+=1,t&&(this.d.retreat.yes+=1)}recordLean(t){this.d.lean.n+=1,t&&(this.d.lean.yes+=1)}leanRate(){const t=this.d.lean;return t.n>=this.minN()?t.yes/t.n:null}recordRepeek(t){this.d.repeek.n+=1,t&&(this.d.repeek.yes+=1)}resetHistory(){this.hist=[]}pushSym(t){if(t==="L"||t==="R"||t==="S"){const s=this.rawLateral();if(s.conf>.05){const r=s.v<-.3?"L":s.v>.3?"R":"S";this.d.predAcc=this.d.predAcc*.93+(r===t?.07:0)}}const e=this.hist,n=s=>{var a,o;const r=(a=this.d.ngram)[o=this.wk+s]||(a[o]={});r[t]=(r[t]||0)+1};n(""),e.length>=1&&n(e[e.length-1]),e.length>=2&&n(e[e.length-2]+e[e.length-1]),e.push(t),e.length>8&&e.shift()}dist(t){const e=this.d.ngram[this.wk+t]||{};let n=0;for(const r of Fi)n+=e[r]||0;const s={};for(const r of Fi)s[r]=n>0?(e[r]||0)/n:.2;return{p:s,total:n}}predictNext(){const t=this.hist;if(t.length>=2){const n=this.dist(t[t.length-2]+t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(14*this.f)),order:3}}if(t.length>=1){const n=this.dist(t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(18*this.f))*.85,order:2}}const e=this.dist("");return{p:e.p,conf:Math.min(1,e.total/(30*this.f))*.6,order:1}}distFor(t){if(t.length>=2){const n=this.dist(t[t.length-2]+t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(14*this.f))}}if(t.length>=1){const n=this.dist(t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(18*this.f))*.85}}const e=this.dist("");return{p:e.p,conf:Math.min(1,e.total/(30*this.f))*.6}}predTrust(){return Math.max(.1,Math.min(1,(this.d.predAcc-.35)/.4))}expectedLateral(){if(this.learnOff)return{v:0,conf:0};const t=this.rawLateral();return{v:t.v,conf:t.conf*this.predTrust()}}rawLateral(){const t=this.hist,e=this.distFor(t),n=e.p.R-e.p.L;let s=0;for(const a of Fi){if(e.p[a]<.02)continue;const o=this.distFor([...t,a]);s+=e.p[a]*(o.p.R-o.p.L)}const r=.5*(n+s);return{v:r,conf:e.conf*(.4+.6*Math.abs(r))}}lanePred(){const t=this.m.lanes,e=t.W+t.C+t.E+1.5;return{W:(t.W+.5)/e,C:(t.C+.5)/e,E:(t.E+.5)/e}}laneTotal(){const t=this.m.lanes;return t.W+t.C+t.E}heatGuess(t,e){const n=t*Ce*Ce;let s=0;const r=[];for(let o=0;o<Ce*Ce;o++){const l=this.m.heat[n+o];if(l>.05){const c=Qs(o);if(c.z>13.5||e&&e(c))continue;r.push([o,l*l]),s+=l*l}}if(!r.length)return null;let a=Math.random()*s;for(const[o,l]of r)if(a-=l,a<=0)return Qs(o);return Qs(r[r.length-1][0])}bestContactFrom(t,e){let n=null;for(let s=0;s<this.m.contacts.length;s++){const r=this.m.contacts[s];if(r<.8)continue;const a=Qs(s),o=a.distanceTo(t);if(o>34||o<3)continue;const l=r/(1+o*.03);n&&l<=n.w||(a.y=1.4,e(a)&&(n={p:a,w:l}))}return n}retreatRate(){const t=this.d.retreat;return t.n>=this.minN()?t.yes/t.n:null}repeekRate(){const t=this.d.repeek;return t.n>=this.minN()?t.yes/t.n:null}avgFireDelay(){const t=this.d.fireDelay;return t.n>=this.minN()?t.sum/t.n:null}symShare(t){const{p:e,total:n}=this.dist("");return{share:n?e[t]:0,total:n}}skill(){return this.skillOverride!==null?this.skillOverride:Math.max(.08,Math.min(1,this.rawSkill()))}rawSkill(){return this.modeBonus!==null?.25+this.diffOffset+this.modeBonus:.28+.27*Math.min(1,this.d.rounds/this.skillRounds())+this.diffOffset+this.d.adapt}overdrive(){return this.skillOverride!==null||this.modeBonus===null?0:Math.max(0,Math.min(1,(this.rawSkill()-1)/.6))}knowledge(){const t=Math.min(1,this.laneTotal()/(6*this.f)),e=Math.min(1,this.dist("").total/(60*this.f)),n=Math.min(1,this.m.contacts.reduce((r,a)=>r+a,0)/(8*this.f)),s=Math.min(1,(this.d.retreat.n+this.d.repeek.n+this.d.fireDelay.n+this.d.lean.n)/(12*this.f));return(t+e+n+s)/4}chooseTactic(){let t="HOLD",e=-1;const n=this.avgFireDelay();for(const s of Ea){const{a:r,b:a}=this.d.tactics[s];let o=Ex(r,a);s==="RUSH"&&n!==null&&n>.7&&(o+=.08),s==="HOLD"&&this.laneTotal()>=3&&(o+=.05),o>e&&(e=o,t=s)}return t}tacticMean(t){const{a:e,b:n}=this.d.tactics[t];return e/(e+n)}rewardTactic(t,e){for(const n of Ea){const s=this.d.tactics[n];s.a=1+(s.a-1)*this.decay(),s.b=1+(s.b-1)*this.decay()}this.d.tactics[t].a+=e,this.d.tactics[t].b+=1-e}endRound(t){this.d.rounds+=1,this.modeBonus===null&&t!==null&&(this.d.adapt=Math.max(-.25,Math.min(.3,this.d.adapt+(t?.05:-.06)))),t===!0?(this.d.pWins++,this.d.lossStreak=0):t===!1&&(this.d.bWins++,this.d.lossStreak++);const e=this.decay();for(let s=0;s<this.m.heat.length;s++)this.m.heat[s]*=e;for(let s=0;s<this.m.contacts.length;s++)this.m.contacts[s]*=e;for(const s of["W","C","E"])this.m.lanes[s]*=e;const n=this.d.weapon;n.rifleShots*=.95,n.rifleDist*=.95,n.shotShots*=.95,n.shotDist*=.95;for(const s in this.d.ngram){const r=this.d.ngram[s];for(const a of Fi)r[a]&&(r[a]=r[a]*.95)}this.save()}endMatch(){this.d.matches+=1,this.save()}insights(){const t=[],e=A=>`%${Math.round(A*100)}`,n=A=>`${Math.round(A*100)}%`,s=this.laneTotal();if(s>=Math.max(1.2,2.5*this.f)){const A=this.lanePred(),R=Object.keys(A).sort((D,y)=>A[y]-A[D])[0];A[R]>=.5&&t.push({id:"lane-"+R,strength:A[R]*Math.min(1,s/5),tr:`Çoğunlukla ${Ni[R].tr} üzerinden geliyorsun (${e(A[R])}).`,en:`You usually come through the ${Ni[R].en} (${n(A[R])}).`,rtr:"O koridora pusu kuruyorum.",ren:"I'm setting an ambush there."})}const r=this.symShare("L"),a=this.symShare("R"),o=r.share+a.share;if(r.total>=12*this.f&&o>.25){const A=r.share/o,R=A>=.5?"L":"R",D=Math.max(A,1-A);D>=.6&&t.push({id:"strafe-"+R,strength:(D-.4)*1.4*Math.min(1,r.total/(30*this.f)),tr:`Çatışmada ${e(D)} ${R==="L"?"sola":"sağa"} kaçıyorsun.`,en:`In a fight you dodge ${R==="L"?"left":"right"} ${n(D)} of the time.`,rtr:"Nişanımı o yöne kaydırıyorum.",ren:"I'm leading my aim that way."})}let l="",c=0,h="S",u=0;for(const A in this.d.ngram){if(!A.startsWith(this.wk))continue;const R=A.slice(this.wk.length);if(R.length!==2||R.includes(":"))continue;const{p:D,total:y}=this.dist(R);if(!(y<Math.max(3,5*this.f)))for(const v of Fi)(v==="L"||v==="R")&&D[v]>c&&!(R[0]===v&&R[1]===v)&&(c=D[v],l=R,h=v,u=y)}if(c>=.65&&l){const A=l.split("").map(R=>hr[R]).join(" ");t.push({id:"rhythm-"+l+h,strength:(c-.4)*1.5*Math.min(1,u/(10*this.f)),tr:`${A} hareketinden sonra ${e(c)} ${hr[h]} yapıyorsun.`,en:`After ${A} you go ${hr[h]} ${n(c)} of the time.`,rtr:"Ritmini okuyup bir adım önüne nişan alıyorum.",ren:"I read your rhythm and aim one step ahead."})}let d=-1,p=0,g=0;for(let A=0;A<this.m.contacts.length;A++)g+=this.m.contacts[A],this.m.contacts[A]>p&&(p=this.m.contacts[A],d=A);if(d>=0&&p>=1.8){const A=Qs(d),R=wx(A.x,A.z);t.push({id:"contact-"+d,strength:Math.min(1,p/Math.max(3,g*.6)),tr:`Karşıma genelde ${R.tr} tarafından çıkıyorsun.`,en:`You usually show up from the ${R.en}.`,rtr:"O açıyı önceden tutuyorum.",ren:"I pre-aim that angle now."})}const x=this.avgFireDelay();x!==null&&(x<.4?t.push({id:"fire-fast",strength:.55,tr:`Beni görür görmez ateş ediyorsun (ort. ${x.toFixed(2)} sn).`,en:`You shoot the moment you see me (avg ${x.toFixed(2)} s).`,rtr:"Açıkta daha kısa kalıp siper değiştiriyorum.",ren:"I stay exposed for less time and swap cover."}):x>.7&&t.push({id:"fire-slow",strength:.55,tr:`Ateş etmeden önce bekliyorsun (ort. ${x.toFixed(2)} sn).`,en:`You wait before shooting (avg ${x.toFixed(2)} s).`,rtr:"Daha sık üstüne yürüyorum.",ren:"I push you more often."}));const m=this.retreatRate();m!==null&&(m>=.6?t.push({id:"retreat-yes",strength:m*Math.min(1,this.d.retreat.n/5),tr:`Yaralanınca geri çekiliyorsun (${e(m)}).`,en:`You fall back when hurt (${n(m)}).`,rtr:"Kaçtığında peşine düşüyorum.",ren:"When you run, I chase."}):m<=.3&&t.push({id:"retreat-no",strength:(1-m)*.8*Math.min(1,this.d.retreat.n/5),tr:"Yaralı olsan da geri adım atmıyorsun.",en:"You don't back off even when hurt.",rtr:"Yaralıyken seninle kafa kafaya girmiyorum.",ren:"I won't trade with you while I'm hurt."}));const f=this.repeekRate();f!==null&&f>=.55&&t.push({id:"repeek",strength:f*Math.min(1,this.d.repeek.n/5),tr:`Siperden hep aynı yerden tekrar çıkıyorsun (${e(f)}).`,en:`You re-peek from the same spot (${n(f)}).`,rtr:"O köşeye nişan alıp bekliyorum.",ren:"I hold that corner and wait."});const b=this.symShare("C"),M=this.symShare("J");b.total>=15*this.f&&b.share>=.22&&t.push({id:"crouch",strength:b.share*1.5,tr:`Çatışmada sık sık eğilip kayıyorsun (${e(b.share)}).`,en:`You crouch and slide a lot in fights (${n(b.share)}).`,rtr:"Nişanımı aşağıda tutuyorum.",ren:"I keep my aim low."}),M.total>=15*this.f&&M.share>=.18&&t.push({id:"jump",strength:M.share*1.6,tr:`Çatışmada çok zıplıyorsun (${e(M.share)}).`,en:`You jump a lot in fights (${n(M.share)}).`,rtr:"Düştüğün yere nişan alıyorum.",ren:"I aim where you'll land."});const _=this.leanRate();_!==null&&_>=.35&&t.push({id:"lean",strength:Math.min(1,_*1.2),tr:`Köşelerden yatarak bakıyorsun (${e(_)}).`,en:`You peek corners by leaning (${n(_)}).`,rtr:"Köşeleri kafa hizasında tutuyorum.",ren:"I hold corners at head height."});const L=this.weaponHabit();if(L.n>=30*this.f&&(L.shotShare>=.35&&L.shotAvg<12?t.push({id:"weapon-shotgun",strength:Math.min(1,L.shotShare*1.2),tr:`Yakına gelince pompalıya geçiyorsun (ort. ${L.shotAvg.toFixed(0)} m).`,en:`You switch to the shotgun up close (avg ${L.shotAvg.toFixed(0)} m).`,rtr:"Mesafemi koruyorum.",ren:"I keep my distance."}):L.shotShare<.15&&L.rifleAvg>18&&t.push({id:"weapon-longrange",strength:.5,tr:`Tüfekle uzaktan oynuyorsun (ort. ${L.rifleAvg.toFixed(0)} m).`,en:`You play long range with the rifle (avg ${L.rifleAvg.toFixed(0)} m).`,rtr:"Siperden siper üstüne yürüyorum.",ren:"I close in cover to cover."})),this.d.rounds>=Math.max(2,4*this.f)){const A=[...Ea].sort((D,y)=>this.tacticMean(y)-this.tacticMean(D))[0],R=this.tacticMean(A);R>=.55&&t.push({id:"tactic-"+A,strength:(R-.4)*1.2,tr:`Sana karşı en iyi işleyen taktiğim: ${ws[A].tr} (${e(R)}).`,en:`My best tactic against you: ${ws[A].en} (${n(R)}).`,rtr:"Onu daha sık deneyeceğim.",ren:"I'll use it more often."})}return t.sort((A,R)=>R.strength-A.strength)}freshInsights(t=2){const s=this.insights().filter(r=>r.strength>=.3).filter(r=>this.d.shown[r.id]===void 0||r.strength-this.d.shown[r.id]>=.15).slice(0,t);for(const r of s)this.d.shown[r.id]=r.strength;return s}}const tr=new w;function dn(i,t,e,n,s,r){const a=2*Math.PI*s/4,o=Math.max(r-2*s,0),l=Math.PI/4;tr.copy(t),tr[n]=0,tr.normalize();const c=.5*a/(a+o),h=1-tr.angleTo(i)/l;return Math.sign(tr[e])===1?h*c:o/(a+o)+c+c*(1-h)}class Rx extends cn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new w,l=new w,c=new w(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new w,x=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(o.fromArray(h,m),l.copy(o),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(o.x)+l.x*r,h[m+1]=c.y*Math.sign(o.y)+l.y*r,h[m+2]=c.z*Math.sign(o.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=dn(g,l,"z","y",r,n),d[f+1]=1-dn(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[f+0]=1-dn(g,l,"z","y",r,n),d[f+1]=1-dn(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[f+0]=1-dn(g,l,"x","z",r,t),d[f+1]=dn(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-dn(g,l,"x","z",r,t),d[f+1]=1-dn(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-dn(g,l,"x","y",r,t),d[f+1]=1-dn(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[f+0]=dn(g,l,"x","y",r,t),d[f+1]=1-dn(g,l,"y","x",r,e);break}}}function ec(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Oe;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=iu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let x=0;x<a[h].length;++x)p.push(a[h][x][d]);const g=iu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function iu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const a=new t(r),o=new tn(a,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);o.setComponent(d+u,g,x)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}const Cx=new w(0,1,0);class Xe{constructor(){this.parts=new Map}add(t,e,n,s=0,r=0,a=0){const o=n.index?n.toNonIndexed():n;for(const d of Object.keys(o.attributes))d!=="position"&&d!=="normal"&&o.deleteAttribute(d);o.clearGroups(),o.translate(s,r,a);const l=new zt(e),c=o.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([l.r,l.g,l.b],d*3);o.setAttribute("color",new tn(h,3));const u=this.parts.get(t)??[];return u.push(o),this.parts.set(t,u),this}box(t,e,n,s,r,a=0,o=0,l=0,c=0,h=.0035){const u=new Rx(n,s,r,Math.max(n,s,r)>.09?2:1,Math.min(h,n/2.2,s/2.2,r/2.2));return c&&u.rotateX(c),this.add(t,e,u,a,o,l)}cyl(t,e,n,s,r,a,o,l=n,c=18){const h=new vn(l,n,s,c);return h.rotateX(-Math.PI/2),this.add(t,e,h,r,a,o)}prof(t,e,n,s,r=.004,a=0){const o=new $l(n.map(([c,h])=>new ot(c,h))),l=new Ua(o,{depth:s-2*r,bevelEnabled:!0,bevelSize:r,bevelOffset:-r,bevelThickness:r,bevelSegments:2,curveSegments:6});return l.translate(0,0,-(s-2*r)/2),l.rotateY(-Math.PI/2),this.add(t,e,l,a,0,0)}frame(t,e,n,s,r,a,o,l){const c=(p,g,x,m)=>{p.moveTo(-g+m,-x),p.lineTo(g-m,-x),p.quadraticCurveTo(g,-x,g,-x+m),p.lineTo(g,x-m),p.quadraticCurveTo(g,x,g-m,x),p.lineTo(-g+m,x),p.quadraticCurveTo(-g,x,-g,x-m),p.lineTo(-g,-x+m),p.quadraticCurveTo(-g,-x,-g+m,-x)},h=new $l,u=new Xl;c(h,n/2,s/2,.012),c(u,n/2-r,s/2-r,.008),h.holes.push(u);const d=new Ua(h,{depth:a,bevelEnabled:!1,curveSegments:5});return this.add(t,e,d,0,o,l-a/2)}limb(t,e,n,s,r,a=r,o=10,l=!0){const c=new w(...n),h=new w(...s),u=h.clone().sub(c),d=u.length(),p=new vn(a,r,d,o,1,!!l);return p.applyQuaternion(new Cn().setFromUnitVectors(Cx,u.normalize())),this.add(t,e,p,(n[0]+s[0])/2,(n[1]+s[1])/2,(n[2]+s[2])/2),l&&(this.add(t,e,new on(r,o,6),...n),this.add(t,e,new on(a,o,6),...s)),this}chain(t,e,n,s,r=s,a=9){for(let o=0;o<n.length-1;o++){const l=c=>s+(r-s)*(c/(n.length-1));this.limb(t,e,n[o],n[o+1],l(o),l(o+1),a)}return this}ball(t,e,n,s,r,a,o=a,l=a){const c=new on(1,16,12);return c.scale(a,o,l),this.add(t,e,c,n,s,r)}build(t){const e=new Jt;for(const[n,s]of this.parts)e.add(new Et(ec(s,!1),t[n]));return e}merged(){return ec([...this.parts.values()].flat(),!1)}}const Vt=2830131,Ee=1382169,Gn=2171943,Ie=5791331,ko=5527359,Px=8022090,su=7161126,ru=11569726;function au(i,t,e,n){i.box("metal",Vt,.02,.01,t-e,0,n,(t+e)/2,0,.001);for(let s=t-.008;s>e;s-=.019)i.box("metal",Vt,.026,.006,.011,0,n+.006,s,0,.0012)}function ha(i,t=0){i.chain("poly",Ee,[[0,-.046,t+.018],[0,-.076,t+.024],[0,-.082,t+.045],[0,-.076,t+.072],[0,-.055,t+.082]],.0042,.0042,6),i.chain("metal",Ie,[[0,-.04,t+.05],[0,-.056,t+.047],[0,-.068,t+.041]],.0032,.0028,6)}const Ti=(i,t,e,n=.027,s=.0042)=>i.limb("metal",Ie,[-n,t,e],[n,t,e],s,s,8,!1),zo=(i,t,e=0)=>{i.prof("poly",t,[[.076+e,-.036],[.12+e,-.036],[.124+e,-.06],[.152+e,-.142],[.146+e,-.153],[.108+e,-.15],[.101+e,-.138],[.093+e,-.1],[.08+e,-.07]],.036,.009);for(let n=0;n<5;n++)i.box("poly",Ee,.0372,.0028,.022,0,-.082-n*.012,.117+e+n*.004,0,.001)};function ua(i,t,e,n,s){i.cyl("metal",Vt,t,s,0,e,n);for(let r=0;r<3;r++)i.cyl("metal",Ee,t+6e-4,.006,0,e,n-s*.32+r*s*.24);i.cyl("metal",328965,t*.55,.002,0,e,n-s/2-4e-4)}function cd(i){const t=new Xe,e=new Xe,n=new Xe,s=new Xe,r={body:t,mag:e,magPos:[0,-.06,-.06],bolt:n,boltPos:[.035,.02,.06],pump:null,pumpPos:[0,-.012,-.31],grip:[0,-.1,.113],guard:{p:[0,0,-.3],hw:.033,hh:.036},muzzle:[0,.012,-.69],dot:null},a=o=>{t.prof("poly",o,[[.17,.004],[.172,-.028],[.08,-.044],[.026,-.046],[.006,-.064],[-.106,-.064],[-.116,-.034],[-.17,-.03],[-.17,.004]],.05,.005),t.prof("metal",Vt,[[.172,.002],[.17,.03],[.15,.042],[-.17,.042],[-.17,.002]],.046,.006),t.box("metal",Ie,.004,.02,.07,.0225,.018,-.03,0,.001),t.box("metal",Vt,.008,.026,.02,.025,.018,.018,0,.002),t.limb("metal",Ie,[-.024,-.016,.088],[-.03,-.016,.088],.0075,.0075,10),t.box("metal",Ie,.004,.006,.026,-.031,-.013,.078,.2,.0015),t.box("metal",Vt,.006,.026,.012,-.027,-.006,-.004,0,.002),Ti(t,-.018,.13),Ti(t,-.018,-.14),Ti(t,-.028,.045,.0262,.003),ha(t)};if(i==="rifle"){a(Gn),zo(t,Gn),au(t,.15,-.43,.046),t.cyl("poly",Gn,.037,.268,0,.004,-.305,.034,8);for(const o of[-1,1])for(let l=0;l<4;l++)t.box("poly",789774,.006,.013,.042,o*.0325,.006,-.215-l*.058,0,.002);t.box("metal",Vt,.022,.012,.09,0,-.036,-.38,0,.002),t.cyl("metal",Vt,.0098,.2,0,.012,-.53),t.box("metal",Vt,.022,.034,.03,0,.022,-.475),ua(t,.016,.012,-.655,.07),t.cyl("metal",Vt,.0165,.15,0,.01,.235),t.prof("poly",Gn,[[.2,.034],[.3,.038],[.392,.034],[.392,-.09],[.365,-.092],[.32,-.046],[.235,-.022],[.2,-.016]],.036,.007),t.box("poly",Ee,.038,.13,.014,0,-.028,.398,0,.005),t.box("poly",789774,.0375,.012,.05,0,-.004,.33,0,.003),t.box("metal",Vt,.034,.018,.056,0,.061,-.02),t.frame("metal",Ee,.064,.062,.0065,.056,.098,-.02),t.limb("metal",Ie,[.031,.084,-.02],[.039,.084,-.02],.008,.008,12),r.dot={p:[0,.098,-.05],r:.0026},e.prof("poly",Ee,[[.034,.02],[-.036,.02],[-.037,-.05],[-.046,-.1],[-.064,-.152],[.004,-.17],[.024,-.11],[.033,-.05]],.03,.004);for(let o=0;o<4;o++)e.box("poly",3356218,.0315,.0035,.05,0,-.045-o*.026,-.004-o*.0055,.12+o*.07,.001);e.box("poly",Vt,.034,.012,.078,0,-.163,-.03,.27),n.box("metal",Ie,.02,.009,.012,-.006).limb("metal",Ie,[0,0,0],[.007,0,.002],.004,.005)}else if(i==="burst"){a(ko),zo(t,Gn),r.magPos=[0,-.06,-.05],t.prof("poly",ko,[[-.165,.036],[-.455,.028],[-.47,.015],[-.47,-.02],[-.45,-.034],[-.165,-.042]],.058,.011);for(const o of[-1,1])for(let l=0;l<6;l++)t.box("poly",1316111,.005,.03,.008,o*.0275,0,-.2-l*.042,.35,.0015);t.cyl("metal",Vt,.0105,.18,0,.012,-.56),ua(t,.0155,.012,-.665,.06),t.frame("metal",Vt,.058,.064,.0068,.17,.075,-.02),au(t,.06,-.1,.108),t.box("metal",Vt,.016,.028,.012,0,.044,-.44),t.prof("poly",ko,[[.165,.026],[.39,.022],[.39,-.082],[.36,-.082],[.17,-.032]],.04,.008),t.box("poly",Ee,.042,.11,.014,0,-.03,.395,0,.005),r.dot={p:[0,.075,-.1],r:.003},r.muzzle=[0,.012,-.7],e.prof("metal",Vt,[[.033,.02],[-.034,.02],[-.042,-.06],[-.056,-.122],[.01,-.134],[.026,-.06]],.03,.003),e.box("poly",Ee,.034,.01,.074,0,-.128,-.023,.18),n.box("metal",Ie,.02,.009,.012,-.006).limb("metal",Ie,[0,0,0],[.007,0,.002],.004,.005)}else if(i==="smg"){t.prof("metal",Vt,[[.13,.036],[.12,.044],[-.13,.044],[-.13,-.036],[0,-.044],[.13,-.04]],.05,.007),t.prof("poly",Gn,[[0,-.03],[-.085,-.03],[-.082,-.09],[-.018,-.09]],.044,.005),ha(t,-.02),zo(t,Gn,-.03),t.cyl("poly",Gn,.029,.15,0,0,-.2,.026,10);for(const o of[-1,1])for(let l=0;l<3;l++)t.box("poly",789774,.005,.012,.026,o*.0255,.004,-.155-l*.04,0,.002);t.cyl("metal",Vt,.011,.08,0,.01,-.3),ua(t,.0155,.01,-.34,.05),t.box("metal",Ie,.004,.018,.05,.0245,.018,-.03,0,.001),Ti(t,-.02,.1,.0265),Ti(t,-.02,-.1,.0265);for(const o of[-1,1])t.chain("metal",Vt,[[o*.02,.01,.12],[o*.02,.008,.31],[o*.016,-.05,.325]],.005,.005,8);t.box("poly",Ee,.05,.085,.014,0,-.02,.334,0,.005),t.frame("metal",Vt,.036,.034,.005,.012,.064,.08);for(const o of[-1,1])t.box("metal",Vt,.004,.034,.012,o*.012,.056,-.24,0,.001);t.box("metal",Vt,.028,.014,.016,0,.036,-.24),t.box("metal",Vt,.005,.03,.008,0,.052,-.24,0,.001),r.dot={p:[0,.07,-.24],r:.0032},r.magPos=[0,-.06,-.05],r.boltPos=[.033,.02,0],r.grip=[0,-.1,.083],r.guard={p:[0,-.002,-.2],hw:.027,hh:.028},r.muzzle=[0,.01,-.37],e.box("metal",Ee,.026,.2,.046,0,-.09,0,0,.004);for(let o=0;o<5;o++)e.box("metal",ru,.0268,.005,.006,0,-.06-o*.025,.012,0,.001);e.box("poly",Vt,.032,.014,.054,0,-.192,0),n.box("metal",Ie,.018,.012,.018)}else if(i==="pistol"){t.prof("poly",Gn,[[.055,.008],[-.15,.008],[-.15,-.012],[-.045,-.02],[0,-.022],[.018,-.1],[.026,-.128],[.07,-.122],[.064,-.09],[.05,-.03],[.062,-.008]],.032,.006),t.chain("poly",Ee,[[0,-.018,-.062],[0,-.05,-.056],[0,-.056,-.03],[0,-.05,.002]],.0045,.0045,6),t.chain("metal",Ie,[[0,-.018,-.022],[0,-.042,-.03]],.0034,.003,6);for(let o=0;o<5;o++)t.box("poly",Ee,.0335,.003,.026,0,-.045-o*.013,.036+o*.0045,0,.001);r.boltPos=[0,.03,-.06],n.prof("metal",Vt,[[.1,-.02],[.1,.014],[.092,.021],[-.095,.021],[-.1,.012],[-.1,-.02]],.034,.005);for(let o=0;o<6;o++)n.box("metal",Ee,.0346,.026,.003,0,0,.045+o*.008,.15,.001);n.box("metal",Ie,.004,.014,.036,.0155,.008,-.012,0,.001);for(const o of[-1,1])n.box("metal",Vt,.006,.012,.008,o*.0085,.0265,.09,0,.001);n.box("metal",Vt,.005,.01,.01,0,.0225,-.088,0,.001),n.cyl("metal",Ie,.0075,.006,0,.002,-.102),n.cyl("metal",328965,.005,.0065,0,.002,-.1025),r.dot={p:[0,.058,-.15],r:.003},r.magPos=[0,-.04,.03],r.grip=[0,-.07,.045],r.muzzle=[0,.03,-.17],e.box("metal",Vt,.022,.1,.036,0,-.035,.012,-.18),e.box("poly",Ee,.033,.012,.05,0,-.094,.022,-.1)}else if(i==="sniper"){t.prof("metal",Vt,[[.2,.03],[.19,.038],[-.21,.038],[-.21,-.012],[.2,-.012]],.046,.008),t.prof("poly",Px,[[.49,.03],[.32,.034],[.27,0],[.2,-.004],[-.47,-.002],[-.48,-.03],[-.4,-.046],[-.1,-.052],[.02,-.052],[.08,-.046],[.098,-.09],[.118,-.15],[.158,-.148],[.146,-.08],[.19,-.052],[.4,-.09],[.49,-.1]],.046,.01),ha(t),t.box("poly",Ee,.048,.138,.016,0,-.034,.496,0,.005),t.box("poly",5720367,.05,.018,.13,0,.037,.4,0,.007),t.cyl("metal",Vt,.0165,.5,0,.015,-.45,.0115),t.cyl("metal",Vt,.0115,.24,0,.015,-.8),ua(t,.018,.015,-.95,.09),t.cyl("metal",Ee,.0165,.3,0,.088,-.02,.0165,20),t.cyl("metal",Ee,.017,.05,0,.088,-.16,.029,20).cyl("metal",Ee,.029,.075,0,.088,-.222,.03,20),t.cyl("metal",Ee,.025,.07,0,.088,.14,.022,20).cyl("poly",Vt,.0265,.02,0,.088,.165,.0265,20),t.cyl("metal",3806482,.026,.002,0,.088,-.2602,.026,20),t.limb("metal",Vt,[0,.1,-.01],[0,.118,-.01],.012,.012,14).limb("metal",Vt,[.014,.088,-.01],[.032,.088,-.01],.011,.011,14);for(const o of[-.09,.065])t.box("metal",Vt,.026,.03,.022,0,.056,o),t.cyl("metal",Vt,.0205,.02,0,.088,o);for(const o of[-1,1])t.limb("metal",Vt,[o*.02,-.05,-.43],[o*.022,-.052,-.24],.006,.005,8);r.boltPos=[.045,.02,.08],r.magPos=[0,-.06,-.04],r.guard={p:[0,-.02,-.3],hw:.026,hh:.034},r.muzzle=[0,.015,-1],e.box("metal",Ee,.034,.07,.085,0,-.022,0),e.box("poly",Vt,.037,.01,.09,0,-.057,0),n.limb("metal",Ie,[-.03,0,0],[.008,-.002,.004],.007,.006).limb("metal",Ie,[.008,-.002,.004],[.034,-.016,.012],.0055).ball("poly",Ee,.038,-.018,.013,.0125)}else{r.mag=null,r.bolt=null,r.pump=s,t.prof("metal",Vt,[[.15,.024],[.12,.044],[-.15,.044],[-.15,-.042],[.06,-.044],[.15,-.034]],.054,.008),t.box("metal",Ie,.004,.024,.075,.0265,.012,-.04,0,.001),t.box("metal",789774,.034,.004,.09,0,-.0445,-.05,0,.001),Ti(t,-.02,.06,.0285),Ti(t,-.02,.1,.0285),ha(t,.004),t.cyl("metal",Vt,.0155,.58,0,.022,-.44),t.cyl("metal",328965,.0115,.002,0,.022,-.7305),t.cyl("metal",Vt,.0135,.47,0,-.016,-.385),t.cyl("metal",Ie,.0155,.025,0,-.016,-.625),t.box("metal",Vt,.02,.056,.016,0,.003,-.56),t.box("metal",Vt,.004,.012,.012,0,.0385,-.715,0,.001),t.prof("poly",su,[[.13,.022],[.17,.014],[.24,.004],[.4,0],[.4,-.115],[.37,-.115],[.23,-.075],[.18,-.09],[.158,-.148],[.114,-.15],[.1,-.1],[.085,-.04]],.042,.011),t.box("poly",Ee,.044,.122,.016,0,-.057,.405,0,.005);for(let o=0;o<4;o++)t.limb("poly",9248534,[-.034,-.016,-.07+o*.027],[-.034,.022,-.07+o*.027],.0095,.0095,10,!1),t.limb("metal",ru,[-.034,-.03,-.07+o*.027],[-.034,-.016,-.07+o*.027],.01,.01,10,!1);r.dot={p:[0,.043,-.715],r:.0042},r.muzzle=[0,.022,-.74],r.guard={p:[0,0,0],hw:.03,hh:.03},s.cyl("poly",su,.031,.17,0,0,0,.029,12);for(let o=0;o<7;o++)s.cyl("poly",3941395,.0318,.004,0,0,-.06+o*.02,.0318,12);s.cyl("metal",Vt,.0325,.008,0,0,.082).cyl("metal",Vt,.0315,.008,0,0,-.082)}return r}const $e=3092786,Cc=1513498,Lx=5199942,ou=4410172;function Pc(i,t,e){const n=s=>[t[0]+(e[0]-t[0])*s,t[1]+(e[1]-t[1])*s,t[2]+(e[2]-t[2])*s];i.limb("glove",$e,n(-.03),n(.16),.027,.032,14),i.limb("glove",Cc,n(.06),n(.11),.0325,.0335,14,!1),i.limb("cloth",ou,n(.14),n(.18),.0395,.0405,16,!1);for(let s=0;s<6;s++){const r=.17+s*.14,a=.037+s*.0045;i.limb("cloth",s%2?ou:Lx,n(r),n(r+.14),a+(s%2?.0025:0),a+.0045+(s%2?0:.002),16)}}function Dx(){const i=new Xe;return[.026,.004,-.017].forEach((t,e)=>{const n=.0118-e*8e-4;i.chain("glove",$e,[[.026,t,.026],[.034,t,-.014],[.014,t-.001,-.04],[-.016,t-.002,-.038],[-.029,t-.003,-.014]],n,n*.88),i.ball("glove",Cc,.036,t,-.014,.0105,.0095,.012)}),i.chain("glove",$e,[[.026,.045,.018],[.034,.052,-.026],[.022,.05,-.052],[.004,.044,-.056]],.0115,.0095),i.ball("glove",$e,.024,.012,.028,.02,.046,.034),i.ball("glove",$e,.004,.026,.042,.026,.032,.02),i.chain("glove",$e,[[.008,.044,.044],[-.02,.055,.032],[-.03,.05,.004],[-.031,.044,-.018]],.0145,.0105),i.limb("glove",$e,[.014,0,.045],[.026,-.03,.085],.03,.027,14),Pc(i,[.026,-.03,.085],[.09,-.2,.42]),i}function Ix(i,t){const e=new Xe;return[-.036,-.013,.01,.032].forEach((n,s)=>{const r=.0112-(s===3?.0012:0);e.chain("glove",$e,[[-.004,-t-.014,n],[i*.75,-t-.012,n-.002],[i+.012,-t*.3,n-.004],[i+.008,t*.55,n-.005]],r,r*.88)}),e.ball("glove",$e,-.012,-t-.016,.004,.033,.016,.047),e.ball("glove",$e,-i*.75,-t*.75-.01,.022,.017,.022,.034),e.chain("glove",$e,[[-i*.7,-t*.9-.006,.028],[-i-.011,-t*.35,.006],[-i-.011,t*.18,-.026],[-i-.007,t*.35,-.05]],.0145,.0105),e.box("glove",Cc,.03,.008,.05,-.012,-t-.031,-.004,0,.004),e.limb("glove",$e,[-.018,-t-.016,.035],[-.042,-t-.045,.085],.028,.027,14),Pc(e,[-.042,-t-.045,.085],[-.17,-t-.25,.43]),e}function Ux(){const i=new Xe;return[.016,-.005,-.026].forEach(t=>i.chain("glove",$e,[[-.036,t,.018],[-.036,t,-.03],[-.012,t-.002,-.057],[.022,t-.003,-.056],[.044,t-.004,-.032]],.0115,.01)),i.ball("glove",$e,-.037,.004,.016,.017,.04,.036),i.chain("glove",$e,[[-.034,.03,.03],[-.037,.05,-.002],[-.031,.054,-.036]],.0145,.0105),i.limb("glove",$e,[-.036,-.012,.036],[-.052,-.045,.08],.028,.027,14),Pc(i,[-.052,-.045,.08],[-.2,-.24,.4]),i}function lu(i,t,e,n=0){return i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLp = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vLp;
        float h31(vec3 p){ p = fract(p * vec3(0.1031, 0.103, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
        float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
          return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 1.0 + ${e.toFixed(3)} * (n3(vLp * ${t.toFixed(1)}) - 0.5) * 2.0;
        ${n?`{ float a = n3(vLp * ${n.toFixed(1)} + 7.0), b2 = n3(vLp * ${(n*1.7).toFixed(1)} + 31.0);
          diffuseColor.rgb *= a > 0.56 ? vec3(0.52, 0.5, 0.45) : (b2 > 0.6 ? vec3(1.45, 1.35, 1.1) : vec3(1.0)); }`:""}`)},i.customProgramCacheKey=()=>`grain${t}|${e}|${n}`,i}function Nx(){const i=(t,e)=>new ka({vertexColors:!0,roughness:t,metalness:e});return{metal:i(.38,.65),poly:i(.62,.05),glove:lu(i(.78,0),520,.22),cloth:lu(i(.95,0),600,.2,34)}}let da=null;function hd(i){if(!da){const n=document.createElement("canvas");n.width=n.height=128;const s=n.getContext("2d");s.translate(64,64);const r=s.createRadialGradient(0,0,0,0,0,62);r.addColorStop(0,"rgba(255,250,225,1)"),r.addColorStop(.22,"rgba(255,205,110,0.95)"),r.addColorStop(.55,"rgba(255,120,30,0.4)"),r.addColorStop(1,"rgba(200,50,10,0)"),s.fillStyle=r,s.beginPath();for(let a=0;a<20;a++){const o=a/20*Math.PI*2,l=a%2?20:a%4?42:62;s.lineTo(Math.cos(o)*l,Math.sin(o)*l)}s.fill(),da=new $a(n),da.colorSpace=Ke}const t=new ye({map:da,color:new zt(2.4,2,1.6),transparent:!0,blending:Es,depthWrite:!1,side:gn,fog:!1}),e=new Jt;e.add(new Et(new Un(i*3.4,i*3.4),t));for(const n of[0,Math.PI/2]){const s=new Un(i*5,i*1.7);s.rotateY(Math.PI/2),s.rotateZ(n),s.translate(0,0,-i*1.1),e.add(new Et(s,t))}return e}const Bt=(i=0,t=0,e=0)=>new w(i,t,e),ms=["head","neck","shL","shR","elL","elR","haL","haR","hipL","hipR","knL","knR","ftL","ftR"],nc=.43,ud=.42,Aa=.29,Hi=.27,Oo=.86,ic=i=>Math.max(0,Math.min(1,i)),dd=i=>{const t=ic(i);return t*t*(3-2*t)},di=(i,t,e)=>dd((i-t)/(e-t)),Fx=i=>Math.atan2(Math.sin(i),Math.cos(i)),fi=6122092,Bo=5003355,fn=2831416,er=8221526,wn=1513755,Ho=2762274,Vo=4674650;function kx(){const i=new Xe;i.limb("cloth",fi,[0,.01,0],[0,-nc,0],.092,.068,14);for(let u=0;u<3;u++)i.limb("cloth",Bo,[0,-.1-u*.11,0],[0,-.125-u*.11,0],.092-u*.006,.09-u*.006,14,!1);const t=new Xe;t.limb("cloth",fi,[0,.01,0],[0,-nc,0],.092,.068,14),t.box("cloth",wn,.05,.17,.1,.095,-.17,0,0,.015).box("cloth",fn,.03,.07,.045,.1,-.07,.035,.3,.01),t.limb("cloth",er,[0,-.2,0],[0,-.23,0],.088,.087,14,!1);const e=new Xe;e.limb("cloth",fi,[0,0,0],[0,-.25,.008],.069,.058,14),e.limb("cloth",Ho,[0,-.22,.008],[0,-ud,0],.062,.052,14),e.box("cloth",fn,.115,.13,.045,0,-.005,-.058,0,.022).box("cloth",3753034,.08,.05,.02,0,-.005,-.082,0,.01);const n=new Xe;n.box("cloth",Ho,.1,.075,.17,0,-.018,-.03,0,.03).box("cloth",Ho,.096,.055,.13,0,-.03,-.125,.06,.026).box("cloth",wn,.104,.022,.27,0,-.062,-.055,0,.008);const s=new Xe;s.ball("cloth",fi,0,-.01,.005,.165,.115,.115),s.limb("cloth",wn,[0,.05,0],[0,.095,0],.158,.158,18,!1);for(const[u,d]of[[-.15,.04],[.15,.05],[-.08,.13],[.07,.14]])s.box("cloth",er,.075,.105,.06,u,.035,d,0,.015);const r=new Xe,a=new vn(.175,.145,.42,18);a.scale(1,1,.68),r.add("cloth",fi,a,0,-.25,0),r.ball("cloth",fi,0,-.07,.005,.2,.09,.105),r.limb("cloth",Bo,[0,.09,-.012],[0,-.05,0],.062,.078,12),r.box("cloth",fn,.3,.33,.075,0,-.22,-.115,.04,.03).box("cloth",fn,.31,.35,.07,0,-.21,.115,-.04,.03);for(const u of[-1,1])r.box("cloth",fn,.055,.02,.2,u*.1,-.016,0,0,.008),r.box("cloth",fn,.05,.13,.17,u*.155,-.31,0,0,.015);for(const u of[-.09,0,.09])r.box("cloth",er,.08,.125,.045,u,-.315,-.165,0,.012),r.box("cloth",wn,.056,.035,.026,u,-.245,-.165,0,.006);for(let u=0;u<3;u++)r.box("cloth",3753034,.27,.014,.01,0,-.115-u*.035,-.155,0,.003);r.box("cloth",wn,.055,.1,.035,-.11,-.13,-.165,0,.008).limb("cloth",wn,[-.125,-.08,-.165],[-.135,.1,-.13],.005,.003,6),r.box("cloth",er,.24,.28,.1,0,-.2,.195,0,.035).box("cloth",Bo,.19,.11,.05,0,-.26,.255,0,.02);const o=new Xe;o.limb("cloth",fi,[0,0,0],[0,-Aa,0],.07,.053,12),o.box("cloth",fn,.125,.12,.13,0,-.05,0,0,.045);const l=new Xe;l.limb("cloth",fi,[0,0,0],[0,-Hi+.05,0],.054,.042,12),l.ball("cloth",fn,0,0,.022,.05,.06,.04),l.limb("cloth",wn,[0,-Hi+.055,0],[0,-Hi+.015,0],.044,.042,12),l.ball("cloth",wn,0,-Hi-.02,0,.043,.052,.036);const c=new Xe;c.ball("cloth",wn,0,-.035,-.01,.105,.13,.12);const h=new on(1,26,16,0,Math.PI*2,0,1.62);h.scale(.148,.15,.172),c.add("cloth",Vo,h,0,.04,.008),c.box("cloth",Vo,.27,.035,.09,0,.048,-.135,.12,.014).box("cloth",Vo,.23,.1,.1,0,-.005,.1,0,.04);for(const u of[-1,1])c.limb("cloth",wn,[u*.115,-.02,.01],[u*.158,-.02,.01],.048,.042,16),c.box("cloth",fn,.012,.03,.13,u*.147,.065,0,0,.004),c.chain("cloth",er,[[u*.12,.01,-.05],[u*.095,-.1,-.06],[0,-.145,-.08]],.007,.007,6);c.box("cloth",fn,.05,.05,.02,0,.1,-.155,-.3,.006),c.box("cloth",fn,.19,.075,.06,0,-.005,-.11,0,.026).box("cloth",fn,.1,.075,.06,0,-.085,-.105,.2,.026);for(const u of[-1,1])c.limb("cloth",wn,[u*.05,-.09,-.11],[u*.088,-.105,-.145],.03,.032,14);return c.cyl("cloth",723981,.046,.035,0,-.002,-.15,.042,20),{thighL:i.merged(),thighR:t.merged(),shin:e.merged(),foot:n.merged(),pelvis:s.merged(),torso:r.merged(),uarm:o.merged(),farm:l.merged(),head:c.merged()}}class zx{constructor(){this.root=new Jt,this.mat=new ka({vertexColors:!0,roughness:.82,metalness:.02}),this.eyeMat=new ye({color:new zt(1.9,.07,.03),fog:!1}),this.bones={},this.guns=new Map,this.gunId="rifle",this.gun=new Jt,this.flash=hd(.08),this.flashT=0,this.j=Object.fromEntries(ms.map(c=>[c,Bt()])),this.prev=Object.fromEntries(ms.map(c=>[c,Bt()])),this.phase=0,this.run=0,this.aimW=0,this.kick=0,this.lastAmmo=99,this.time=0,this.moveDir=Bt(0,0,-1),this.lookF=Bt(0,0,-1),this.bodyF=Bt(0,0,-1),this.hit=Bt(),this.dead=!1,this.deadT=0,this.sticks=[],this.gunV=Bt(),this.gunW=Bt(),this.muzzle=Bt(),this.flashK=0,this.blobs=[],this.acc=0,this.ground=0,this.mat.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float rim = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.6); totalEmissiveRadiance += vec3(0.32, 0.5, 0.58) * rim * 0.28; }`)};const t=kx(),e=(c,h)=>{const u=new Et(h,this.mat);u.frustumCulled=!1,this.bones[c]=u,this.root.add(u)};e("torso",t.torso),e("pelvis",t.pelvis),e("head",t.head),e("thL",t.thighL),e("thR",t.thighR);for(const c of["L","R"])e("sh"+c,t.shin),e("ft"+c,t.foot),e("ua"+c,t.uarm),e("fa"+c,t.farm);const n=new Et(new gi(.033,20),this.eyeMat);n.position.set(0,-.002,-.1685),n.rotation.y=Math.PI,this.bones.head.add(n),this.flash.visible=!1,this.gun.add(this.flash),this.gun.scale.setScalar(Oo),this.root.add(this.gun);const s=document.createElement("canvas");s.width=s.height=64;const r=s.getContext("2d"),a=r.createRadialGradient(32,32,0,32,32,32);a.addColorStop(0,"rgba(0,0,0,1)"),a.addColorStop(.4,"rgba(0,0,0,0.55)"),a.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=a,r.fillRect(0,0,64,64);const o=new Un(1,1),l=new $a(s);o.rotateX(-Math.PI/2);for(let c=0;c<3;c++){const h=new Et(o,new ye({map:l,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));h.renderOrder=4,this.root.add(h),this.blobs.push(h)}}shade(t){const e=this.j,n=(e.hipL.x+e.hipR.x+e.neck.x)/3,s=(e.hipL.z+e.hipR.z+e.neck.z)/3,r=(o,l,c,h,u,d)=>{const p=this.blobs[o],g=Math.max(0,h-t);p.position.set(l,t+.012,c),p.scale.setScalar(u*(1+g*.6)),p.material.opacity=d/(1+g*2.2)},a=Math.min(e.hipL.y,e.neck.y);r(0,n,s,a-.12,1.15,.95),r(1,e.ftL.x,e.ftL.z,e.ftL.y-.07,.46,.75),r(2,e.ftR.x,e.ftR.z,e.ftR.y-.07,.46,.75)}set glow(t){this.mat.emissive.setRGB(t*.22,t*.02,0)}setGun(t){this.gunId=t;let e=this.guns.get(t);if(!e){const n=cd(t),s=new Jt,r=(a,o)=>{if(!a)return null;const l=new Et(a.merged(),this.mat);return l.position.set(...o),s.add(l),l};r(n.body,[0,0,0]),r(n.bolt,n.boltPos),r(n.pump,n.pumpPos),e={g:s,mag:r(n.mag,n.magPos),m:n},this.guns.set(t,e),this.gun.add(s)}for(const[n,s]of this.guns)s.g.visible=n===t;return e}reset(){this.dead=!1,this.eyeMat.color.setRGB(1.9,.07,.03),this.lastAmmo=99,this.kick=this.flashT=this.flashK=this.aimW=this.run=0,this.flash.visible=!1,this.hit.set(0,0,0)}ik(t,e,n,s,r,a){const o=Bt().subVectors(e,t),l=Math.max(.05,Math.min(o.length(),n+s-.002));o.normalize();const c=(n*n-s*s+l*l)/(2*l),h=Math.sqrt(Math.max(0,n*n-c*c)),u=r.clone().addScaledVector(o,-r.dot(o)).normalize();return a.copy(t).addScaledVector(o,c).addScaledVector(u,h)}place(t,e,n,s){const r=n.clone().normalize(),a=s.clone().negate();a.addScaledVector(r,-a.dot(r)),a.lengthSq()<1e-6&&a.set(r.y,-r.x,.01).addScaledVector(r,0),a.normalize();const o=Bt().crossVectors(r,a).normalize();a.crossVectors(o,r),t.position.copy(e),t.quaternion.setFromRotationMatrix(new le().makeBasis(o,r,a))}update(t,e,n,s,r,a,o){if(this.time+=e,!t.alive){this.dead||this.collapse(t,o),this.fall(e);return}if(e>0)for(const tt of ms)this.prev[tt].copy(this.j[tt]);const l=this.j,c=t.pos.clone().add(n).add(s),h=Bt(-Math.sin(t.aimYaw),0,-Math.cos(t.aimYaw)),u=Bt(Math.cos(t.aimYaw),0,-Math.sin(t.aimYaw)),d=ic(t.low),p=Math.hypot(t.vel.x,t.vel.z);p>.4&&this.moveDir.lerp(Bt(t.vel.x/p,0,t.vel.z/p),Math.min(1,e*12)).normalize(),this.run+=(ic(p/7.8)-this.run)*Math.min(1,e*10);const g=this.run,x=this.moveDir,m=Fx(t.aimYaw-t.yaw),f=t.yaw+m*.35,b=t.yaw+m*.8,M=Bt(-Math.sin(f),0,-Math.cos(f)),_=Bt(Math.cos(f),0,-Math.sin(f)),L=Bt(-Math.sin(b-.28),0,-Math.cos(b-.28));this.bodyF.copy(M),this.phase+=p*e*(3.1-g*.9);const A=this.phase,R=Math.min(1,p/1.6)*(1-d),D=Math.abs(Math.sin(A))*.035*g*R,y=Math.sin(this.time*1.8)*.004;l.head.copy(c).addScaledVector(u,.48*t.lean),l.head.y+=De.eye-.7*d-Math.abs(t.lean)*.06,this.hit.set(o.x,0,o.z).multiplyScalar(Math.min(.09,Math.hypot(r.x,r.y)*.3)),l.neck.copy(l.head).addScaledVector(h,-.02).add(this.hit),l.neck.y-=.175-y;const v=c.clone().addScaledVector(u,.1*t.lean).addScaledVector(x,-.13*g*(1-d)+.42*d).addScaledVector(this.hit,-.5);v.y+=(.93-D)*(1-d)+.3*d;const C=Bt().subVectors(l.neck,v).normalize();v.copy(l.neck).addScaledVector(C,-.53);const z=Bt().crossVectors(L,C).normalize(),T=Math.sin(A)*.03*g*R;l.shL.copy(l.neck).addScaledVector(z,-.19).addScaledVector(C,-.075).addScaledVector(L,T),l.shR.copy(l.neck).addScaledVector(z,.19).addScaledVector(C,-.075).addScaledVector(L,-T),l.hipL.copy(v).addScaledVector(_,-.095),l.hipR.copy(v).addScaledVector(_,.095),l.hipL.y-=.03,l.hipR.y-=.03;const I=t.wallT>0?.28:0,k=[["ftL","hipL","knL",-1,0],["ftR","hipR","knR",1,Math.PI]],N=[];for(const[tt,gt,ht,Nt,ft]of k){const P=Math.cos(A+ft),S=Math.max(0,Math.sin(A+ft)),G=.17+g*.24,q=c.clone().addScaledVector(_,Nt*(.12-.03*g)).addScaledVector(x,(-P*G-.1*g)*R);if(q.addScaledVector(M,(Nt<0?.13:-.12)*(1-R)).addScaledVector(u,.06*t.lean),q.y+=.075+S*(.07+.24*g)*R,d>0){const Z=c.clone().addScaledVector(x,Nt<0?1.12:.62).addScaledVector(_,Nt*.13);Z.y+=Nt<0?.11:.09,q.lerp(Z,d)}I&&q.addScaledVector(t.wallN,-I),l[tt].copy(q);const et=M.clone().addScaledVector(_,Nt*.18);d>0&&(et.y+=d*1.4),this.ik(l[gt],q,nc,ud,et,l[ht]),N.push(-S*.5*(P>0?1.2:-.5)*R*(.4+g))}const V=this.setGun(t.gun.def.id),F=t.gun.reloading?1-t.gun.reloadT/t.gun.reloadTime:-1;t.gun.ammo<this.lastAmmo&&this.lastAmmo<99&&(this.kick=1,this.flashT=.045,this.flash.rotation.z=Math.random()*6),this.lastAmmo=t.gun.ammo,this.kick*=Math.exp(-e*14);const K=t.sees||t.state==="combat"||t.state==="hold"?1:0;this.aimW+=(K-this.aimW)*Math.min(1,e*9);const it=dd(this.aimW)*(F>=0?1-.55*di(F,0,.12)*(1-di(F,.88,1)):1),rt=F>=0?di(F,0,.12)*(1-di(F,.88,1)):0,Tt=t.aimYaw+(1-it)*.6,Xt=t.aimPitch-(1-it)*.62+this.kick*.05+rt*.25,$=new Cn().setFromEuler(new xn(Xt,Tt,rt*.5,"YXZ")),nt=this.gunId==="pistol",mt=l.head.clone().addScaledVector(h,nt?.42:.24).addScaledVector(u,.05);mt.y-=nt?.13:.18,mt.y+=Math.sin(t.aimPitch)*.25;const St=l.neck.clone().addScaledVector(L,.25).addScaledVector(z,.12).addScaledVector(C,-.27-D*.6).lerp(mt,it).addScaledVector(h,-.045*this.kick),kt=tt=>Bt(...tt).multiplyScalar(Oo).applyQuaternion($);this.gun.quaternion.copy($),this.gun.position.copy(St).sub(kt(V.m.grip));const Ut=tt=>kt(tt).add(this.gun.position);l.haR.copy(Ut([.015,V.m.grip[1],V.m.grip[2]+.03]));const Yt=V.m.guard,j=Yt.p[2]+(V.m.pump?V.m.pumpPos[2]:0),st=Ut(nt?[-.03,-.09,.03]:[-.012,Yt.p[1]-Yt.hh-.02,j+.02]);if(V.mag&&V.mag.position.set(...V.m.magPos),F>=0){const tt=v.clone().addScaledVector(_,-.17).addScaledVector(M,.14);tt.y+=.05;const gt=Ut([-.02,V.m.magPos[1]-.09,V.m.magPos[2]]),ht=di(F,.14,.34)*(1-di(F,.42,.6)),Nt=di(F,.02,.12)*(1-di(F,.68,.84)),ft=st.clone().lerp(gt.clone().lerp(tt,ht),Nt);if(V.mag&&ht>0){const P=Bt().subVectors(ft,gt).applyQuaternion($.clone().invert()).divideScalar(Oo);V.mag.position.add(P)}l.haL.copy(ft)}else l.haL.copy(st);this.armIk(l,C,z),this.flashT-=e,this.flash.visible=this.flashT>0,this.flashK=Math.max(0,this.flashT/.045),this.flash.position.set(...V.m.muzzle),this.muzzle.copy(Ut(V.m.muzzle));const U=t.aimPitch*.8+a;this.lookF.set(-Math.sin(t.aimYaw)*Math.cos(U),Math.sin(U),-Math.cos(t.aimYaw)*Math.cos(U));const At=Bt(0,1,0).addScaledVector(u,t.lean*.25-.1*it*(nt?0:1)).addScaledVector(h,-Math.sin(U));this.pose(L,M,this.lookF,At,N),this.ground=t.wallT>0?0:Math.max(0,t.pos.y),this.shade(this.ground)}armIk(t,e,n){const s=e.clone().negate();for(const[r,a,o,l]of[["shL","elL","haL",-1],["shR","elR","haR",1]]){const c=Bt().subVectors(t[o],t[r]);c.length()>Aa+Hi&&t[r].addScaledVector(c.normalize(),Math.min(.09,Bt().subVectors(t[o],t[r]).length()-Aa-Hi)),this.ik(t[r],t[o],Aa,Hi,s.clone().addScaledVector(n,l*.55),t[a])}}pose(t,e,n,s,r){const a=this.j,o=this.bones,l=Bt().addVectors(a.hipL,a.hipR).multiplyScalar(.5);l.y+=.03;const c=Bt().subVectors(a.neck,l);this.place(o.torso,a.neck,c,t),this.place(o.pelvis,l,c.clone().normalize().add(Bt(0,.8,0)),e),this.place(o.head,a.head,s,n),["L","R"].forEach((h,u)=>{const d=a["hip"+h],p=a["kn"+h],g=a["ft"+h];this.place(o["th"+h],d,Bt().subVectors(d,p),e);const x=Bt().subVectors(p,g);this.place(o["sh"+h],p,x,e.clone().addScaledVector(Bt().subVectors(p,d).normalize(),.3));const m=Bt(0,1,0).lerp(x.clone().normalize(),this.dead?.75:.12),f=e.clone();f.y+=Math.sin(r[u]??0),r[u]&&m.addScaledVector(e,-Math.sin(r[u])),this.place(o["ft"+h],g,m,f);const b=a["sh"+h],M=a["el"+h],_=a["ha"+h];this.place(o["ua"+h],b,Bt().subVectors(b,M),t),this.place(o["fa"+h],M,Bt().subVectors(M,_),Bt().subVectors(_,b).add(t))})}collapse(t,e){this.dead=!0,this.deadT=0,this.flash.visible=!1,this.flashK=0;const n=this.j,s=this.prev,r=.75+Math.random()*.5,a=(Math.random()-.5)*1.6,o=Bt(-e.z,0,e.x),l={head:2.6,neck:2.5,shL:2.4+a,shR:2.4-a,hipL:1,hipR:1,elL:2,elR:2,haL:1.6,haR:1.6,knL:.2,knR:-.3};for(const h of ms){const u=t.vel.clone().multiplyScalar(.8).addScaledVector(e,(l[h]??0)*r).addScaledVector(o,a*(h==="head"||h==="neck"?.5:.2));u.y=h==="knL"||h==="knR"?.4:0,s[h].copy(n[h]).addScaledVector(u,-.008333333333333333)}const c=[["head","neck"],["head","shL"],["head","shR"],["neck","shL"],["neck","shR"],["shL","shR"],["neck","hipL"],["neck","hipR"],["shL","hipL"],["shR","hipR"],["shL","hipR"],["shR","hipL"],["hipL","hipR"],["shL","elL"],["elL","haL"],["shR","elR"],["elR","haR"],["hipL","knL"],["knL","ftL"],["hipR","knR"],["knR","ftR"],["knL","knR",.17],["ftL","ftR",.18],["hipL","ftL",.45],["hipR","ftR",.45],["shL","haL",.26],["shR","haR",.26],["neck","knL",.5],["neck","knR",.5],["head","hipL",.93*n.head.distanceTo(n.hipL)],["head","hipR",.93*n.head.distanceTo(n.hipR)],["haL","hipL",.2],["haR","hipR",.2]];this.sticks=c.map(([h,u,d])=>({a:n[h],b:n[u],pa:h,pb:u,L:d??n[h].distanceTo(n[u]),min:d!==void 0})),this.gunV.copy(t.vel).multiplyScalar(.6).addScaledVector(e,1.2).add(Bt((Math.random()-.5)*1.2,1.3,(Math.random()-.5)*1.2)),this.gunW.set((Math.random()-.5)*7,(Math.random()-.5)*6,(Math.random()-.5)*9),this.acc=0}solid(t,e,n,s){t.y<n&&(t.y=n,e&&(e.x+=(t.x-e.x)*s,e.z+=(t.z-e.z)*s));for(const r of ks){if(t.x<r.min.x-n||t.x>r.max.x+n||t.z<r.min.z-n||t.z>r.max.z+n||t.y<r.min.y-n||t.y>r.max.y+n)continue;const a=[t.x-r.min.x+n,r.max.x+n-t.x,t.z-r.min.z+n,r.max.z+n-t.z,r.max.y+n-t.y],o=a.indexOf(Math.min(...a));o===0?t.x-=a[0]:o===1?t.x+=a[1]:o===2?t.z-=a[2]:o===3?t.z+=a[3]:t.y+=a[4],e&&e.lerp(t,s)}}fall(t){const e=this.j,n=this.prev,s=1/120;this.acc=Math.min(this.acc+t,.1),this.deadT+=t;const r=Math.max(.04,1-this.deadT*1.4)*(this.deadT<.7&&Math.sin(this.deadT*55)<-.2?.3:1);if(this.eyeMat.color.setRGB(1.9*r,.07*r,.03*r),this.deadT<5)for(;this.acc>=s;){this.acc-=s;for(const m of ms){const f=e[m],b=n[m],M=f.x,_=f.y,L=f.z,A=.994;f.set(M+(M-b.x)*A,_+(_-b.y)*A-9.8*s*s,L+(L-b.z)*A),b.set(M,_,L)}for(let m=0;m<5;m++){for(const f of this.sticks){const b=f.b.x-f.a.x,M=f.b.y-f.a.y,_=f.b.z-f.a.z,L=Math.hypot(b,M,_)||1e-5;if(f.min&&L>=f.L)continue;const A=(L-f.L)/L*(f.min?.25:.5);f.a.x+=b*A,f.a.y+=M*A,f.a.z+=_*A,f.b.x-=b*A,f.b.y-=M*A,f.b.z-=_*A}for(const f of ms)this.solid(e[f],m===4?n[f]:null,f==="head"?.14:f==="neck"||f.startsWith("hip")||f.startsWith("sh")?.12:.065,.35)}const p=this.gun;this.gunV.y-=9.8*s,p.position.addScaledVector(this.gunV,s);const g=this.gunW.length();g>.01&&p.quaternion.premultiply(new Cn().setFromAxisAngle(this.gunW.clone().divideScalar(g),g*s));const x=p.position.clone();if(this.solid(p.position,null,.04,0),!x.equals(p.position)){this.gunV.multiplyScalar(.8),this.gunV.y=Math.abs(this.gunV.y)<.6?0:Math.abs(this.gunV.y)*.25,this.gunW.multiplyScalar(.8);const m=Bt(0,0,-1).applyQuaternion(p.quaternion);m.y=0,m.lengthSq()<.01&&m.set(1,0,0),m.normalize();const f=Bt(1,0,0).applyQuaternion(p.quaternion).y>=0?1:-1,b=Bt(0,f,0),M=m.clone().negate(),_=Bt().crossVectors(M,b);p.quaternion.slerp(new Cn().setFromRotationMatrix(new le().makeBasis(b,_,M)),.16)}}const a=Bt().addVectors(e.hipL,e.hipR).multiplyScalar(.5),o=Bt().subVectors(e.neck,a).normalize(),l=Bt().subVectors(e.shR,e.shL),c=Bt().subVectors(e.hipR,e.hipL),h=Bt().crossVectors(o,l).normalize(),u=Bt().crossVectors(o,c).normalize(),d=Bt().subVectors(e.head,e.neck).normalize().lerp(o,.4);this.pose(h,u,h.clone().lerp(this.lookF,Math.max(0,.6-this.deadT*2)),d,[]),this.shade(this.ground)}}class Ox extends Hl{constructor(){super();const t=new cn;t.deleteAttribute("uv");const e=new ka({side:Je}),n=new ka,s=new Kl(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Et(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const a=new Et(t,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);const o=new Et(t,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);const l=new Et(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Et(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Et(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Et(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new Et(t,gs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new Et(t,gs(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new Et(t,gs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new Et(t,gs(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new Et(t,gs(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new Et(t,gs(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function gs(i){const t=new ye;return t.color.setScalar(i),t}const ce=Yi.half,ki={lamp:30,ambient:.17,fog:2760985,fogNear:14,fogFar:72,exposure:1.25};let Go=7;const ue=()=>(Go=Go*16807%2147483647,Go/2147483647);function Ge(i,t,e,n,s,r,a){for(let o=0;o<e;o++){const l=ue()*t,c=ue()*t,h=n+ue()*(s-n),u=a*(.4+ue()*.6);for(const d of[-t,0,t])for(const p of[-t,0,t]){if(l+d+h<0||l+d-h>t||c+p+h<0||c+p-h>t)continue;const g=i.createRadialGradient(l+d,c+p,0,l+d,c+p,h);g.addColorStop(0,`rgba(${r},${u})`),g.addColorStop(1,`rgba(${r},0)`),i.fillStyle=g,i.fillRect(l+d-h,c+p-h,h*2,h*2)}}}function Wn(i,t,e){const n=i.getImageData(0,0,t,t);for(let s=0;s<n.data.length;s+=4){const r=(ue()-.5)*e;n.data[s]+=r,n.data[s+1]+=r,n.data[s+2]+=r}i.putImageData(n,0,0)}function fa(i,t,e,n){i.strokeStyle=n;for(let s=0;s<e;s++){let r=t*(.15+ue()*.7),a=t*(.15+ue()*.7),o=ue()*6.28;i.lineWidth=.7+ue()*1.3,i.beginPath(),i.moveTo(r,a);for(let l=0;l<14;l++)o+=(ue()-.5)*1.1,r=Math.max(4,Math.min(t-4,r+Math.cos(o)*9)),a=Math.max(4,Math.min(t-4,a+Math.sin(o)*9)),i.lineTo(r,a);i.stroke()}}function Tn(i,t){const e=document.createElement("canvas");e.width=e.height=i;const n=e.getContext("2d",{willReadFrequently:!0});t(n,i);const s=new $a(e);return s.wrapS=s.wrapT=ur,s.colorSpace=Ke,s.anisotropy=4,s}const Ei=(i,t,e)=>{i.fillStyle=e,i.fillRect(0,0,t,t)},Bx={plaster:()=>Tn(1024,(i,t)=>{Ei(i,t,"#b9a07a"),Ge(i,t,60,60,240,"140,112,76",.3),Ge(i,t,50,40,180,"214,190,150",.26);for(let e=0;e<9;e++){const n=90+ue()*(t-180),s=90+ue()*(t-180),r=14+ue()*42;i.beginPath();for(let a=0;a<18;a++){const o=a/18*6.283,l=r*(.65+ue()*.55);i.lineTo(n+Math.cos(o)*l*1.4,s+Math.sin(o)*l)}i.closePath(),i.fillStyle="#857a69",i.fill(),i.strokeStyle="rgba(60,46,30,0.55)",i.lineWidth=2.5,i.stroke()}fa(i,t,12,"rgba(62,46,30,0.55)"),Wn(i,t,20)}),panel:()=>Tn(1024,(i,t)=>{Ei(i,t,"#a39a88"),Ge(i,t,70,50,200,"112,102,84",.28),Ge(i,t,40,30,150,"192,184,166",.24);for(let e=0;e<4;e++){const n=e*256;i.fillStyle="rgba(44,38,28,0.65)",i.fillRect(n,0,4,t),i.fillRect(0,n,t,4),i.fillStyle="rgba(230,222,204,0.22)",i.fillRect(n+4,0,2,t),i.fillRect(0,n+4,t,2);for(let s=0;s<4;s++)for(const[r,a]of[[52,52],[204,52],[52,204],[204,204]])i.beginPath(),i.arc(n+r,s*256+a,7,0,7),i.fillStyle="rgba(38,32,24,0.75)",i.fill()}fa(i,t,9,"rgba(48,40,28,0.5)"),Wn(i,t,18)}),floor:()=>Tn(1024,(i,t)=>{Ei(i,t,"#807869"),Ge(i,t,90,40,220,"66,58,46",.3),Ge(i,t,50,40,160,"160,150,130",.2);for(let e=0;e<2;e++)i.fillStyle="rgba(30,25,18,0.7)",i.fillRect(e*512,0,5,t),i.fillRect(0,e*512,t,5);Ge(i,t,9,30,95,"26,22,17",.6),i.strokeStyle="rgba(34,28,22,0.22)";for(let e=0;e<26;e++){const n=60+ue()*(t-160),s=60+ue()*(t-160);i.lineWidth=1+ue()*4,i.beginPath(),i.moveTo(n,s),i.quadraticCurveTo(n+30,s+ue()*40-20,n+40+ue()*60,s+ue()*60-30),i.stroke()}fa(i,t,18,"rgba(24,20,14,0.6)"),Wn(i,t,26)}),concrete:()=>Tn(512,(i,t)=>{Ei(i,t,"#99907f"),Ge(i,t,50,30,130,"90,80,64",.34),Ge(i,t,30,20,80,"196,188,170",.24),fa(i,t,6,"rgba(40,34,24,0.55)"),Wn(i,t,26)}),crate:()=>Tn(512,(i,t)=>{for(let n=0;n<6;n++){const s=n*t/6,r=88+ue()*26;i.fillStyle=`rgb(${r+38},${r+4},${r-34})`,i.fillRect(0,s,t,t/6),i.strokeStyle="rgba(48,30,14,0.28)";for(let a=0;a<9;a++){const o=s+ue()*(t/6);i.lineWidth=.8+ue(),i.beginPath(),i.moveTo(0,o),i.bezierCurveTo(t*.3,o+ue()*10-5,t*.7,o+ue()*10-5,t,o),i.stroke()}i.fillStyle="rgba(22,13,6,0.85)",i.fillRect(0,s-3,t,6)}const e=58;i.fillStyle="#8d6a42",i.strokeStyle="rgba(24,14,6,0.9)",i.lineWidth=5;for(const[n,s,r,a]of[[0,0,t,e],[0,t-e,t,e],[0,e,e,t-2*e],[t-e,e,e,t-2*e]])i.fillRect(n,s,r,a),i.strokeRect(n,s,r,a);i.fillStyle="#2b2119";for(const n of[20,40,t-40,t-20])for(const s of[20,40,t-40,t-20])i.beginPath(),i.arc(n,s,4,0,7),i.fill();i.save(),i.translate(t/2,t/2),i.fillStyle="rgba(28,20,12,0.62)",i.font="bold 62px Consolas, monospace",i.textAlign="center",i.fillText("KH-07",0,20),i.restore(),Ge(i,t,16,40,140,"30,18,8",.34),Wn(i,t,20)}),metal:()=>Tn(512,(i,t)=>{for(let e=0;e<t;e++){const s=58+Math.sin(e/t*Math.PI*2*8)*20;i.fillStyle=`rgb(${s*.72},${s*.95},${s*.98})`,i.fillRect(e,0,1,t)}Ge(i,t,26,14,70,"120,62,26",.42),Ge(i,t,26,30,110,"14,16,16",.4),Wn(i,t,16)}),ceiling:()=>Tn(512,(i,t)=>{Ei(i,t,"#3c362c");for(let e=0;e<8;e++)i.fillStyle="rgba(16,13,9,0.4)",i.fillRect(e*64,0,10,t),i.fillStyle="rgba(150,136,108,0.08)",i.fillRect(e*64+10,0,6,t);Ge(i,t,24,60,160,"18,14,9",.25),Wn(i,t,12)}),door:()=>Tn(512,(i,t)=>{Ei(i,t,"#4d5a58"),Ge(i,t,30,30,140,"26,32,32",.4),i.strokeStyle="rgba(14,16,16,0.85)",i.lineWidth=8,i.strokeRect(12,12,t-24,t-24),i.beginPath(),i.moveTo(t/2,12),i.lineTo(t/2,t-12),i.stroke();for(const e of[90,t/2+70])i.fillStyle="#1a1d1c",i.fillRect(e,80,96,130),i.fillStyle="rgba(255,190,110,0.32)",i.fillRect(e+8,88,80,114);i.fillStyle="#b9b4a6",i.fillRect(t/2-46,t*.55,30,12),i.fillRect(t/2+16,t*.55,30,12),Ge(i,t,14,20,60,"122,64,28",.35),Wn(i,t,14)}),hazard:()=>Tn(256,(i,t)=>{Ei(i,t,"#c1902a"),i.fillStyle="#1b1814";for(let e=-2;e<5;e++)i.beginPath(),i.moveTo(e*64,t),i.lineTo(e*64+32,t),i.lineTo(e*64+32+t,0),i.lineTo(e*64+t,0),i.fill();Ge(i,t,24,10,60,"40,30,16",.45),Wn(i,t,24)}),fence:()=>Tn(256,(i,t)=>{i.clearRect(0,0,t,t),i.strokeStyle="#a9a492",i.lineWidth=5;for(let e=-4;e<9;e++)i.beginPath(),i.moveTo(e*64,0),i.lineTo(e*64+t,t),i.moveTo(e*64,t),i.lineTo(e*64+t,0),i.stroke()})};function Hx(i){const t=Bx[i]?.()??null,n={steel:3356730,pipe:7616288}[i]??16777215,s=new Bi({color:n,map:t});t&&(i==="panel"||i==="plaster"||i==="crate")&&(s.bumpMap=t,s.bumpScale=i==="crate"?3:2),i==="fence"&&(s.alphaTest=.4,s.side=gn);const r=i==="plaster"||i==="panel";return s.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 bake; varying vec3 vBake; varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBake = bake; vWp = position;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBake; varying vec3 vWp;`).replace("#include <map_fragment>",`#include <map_fragment>
        ${r?`{ // alt yarısı boyalı duvar + yere yakın kir
          float e = smoothstep(1.17, 1.19, vWp.y + (diffuseColor.r - 0.4) * 0.05);
          diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.52, 0.62, 0.55), diffuseColor.rgb, e);
          float ln = 1.0 - smoothstep(0.02, 0.028, abs(vWp.y - 1.2));
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.28, 0.035, 0.02), ln * 0.85);
        }`:""}
        ${i!=="floor"&&i!=="ceiling"?"diffuseColor.rgb *= 1.0 - 0.45 * exp(-max(vWp.y, 0.0) * 5.0);":""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        { // pişmiş ışık + kabartmanın ışığa tepkisi
          vec3 upV = normalize((viewMatrix * vec4(0.25, 1.0, 0.35, 0.0)).xyz);
          float rel = 1.0 + 1.6 * dot(normal - nonPerturbedNormal, upV);
          irradiance += vBake * PI * clamp(rel, 0.35, 1.9);
        }`)},s.customProgramCacheKey=()=>"bake-"+i,s}const cu=(()=>{const i=[];for(let t=0;t<12;t++){const e=(t+.5)/12,n=t*2.39996,s=Math.sqrt(e);i.push(new w(Math.cos(n)*s,Math.sqrt(1-e),Math.sin(n)*s))}return i})();class Vx{constructor(t){this.lamps=t,this.a=new w,this.b=new w,this.t=new w,this.s=new w,this.jit=[new w(.35,0,.2),new w(-.35,0,-.2),new w(.1,0,-.4)]}at(t,e,n){const s=this.a.copy(t).addScaledVector(e,.04);this.t.set(e.y>.9||e.y<-.9?1:-e.z,0,e.y>.9||e.y<-.9?0:e.x).normalize(),this.s.crossVectors(e,this.t);let r=0;for(const l of cu)this.b.copy(s).addScaledVector(this.t,l.x*1.8).addScaledVector(e,l.y*1.8).addScaledVector(this.s,l.z*1.8),this.b.y<0?r+=.35:mn(s,this.b)&&(r+=1);const a=r/cu.length,o=ki.ambient*(.25+.75*a);n.setRGB(o*1,o*.86,o*.72);for(const l of this.lamps){this.b.subVectors(l.p,s);const c=this.b.lengthSq();if(c>19*19)continue;const h=Math.sqrt(c),u=(this.b.dot(e)/h+.18)/1.18;if(u<=0)continue;let d=0;for(const g of this.jit)this.b.copy(l.p).add(g),mn(s,this.b)&&d++;const p=l.power*ki.lamp*(d/3+.05)*u*(.4+.6*a)/(c+5)*(1-h/19);n.r+=l.c.r*p,n.g+=l.c.g*p,n.b+=l.c.b*p}}}let Wo={};const Gx=i=>Wo[i]??(Wo[i]=Hx(i));let pa=null;const hu=new Map;function Wx(i){const t=hu.get(i);if(t)return t;let e=5;for(const T of ks)e=Math.max(e,T.max.y);const n=e+1.4,s=[],r=new zt(1,.66,.34),a=new zt(.72,.9,.86);[-15.5,0,15.5].forEach((T,I)=>[-17,-6,6,17].forEach((k,N)=>{const V=(I+N)%4===3?a:r;s.push({p:new w(T,n-1.1,k),c:V,power:(I*3+N)%5===2?.55:1})}));const o=new Vx(s),l={},c=new zt,h=new w,u=new w,d=(T,I)=>{const k=I.attributes.position,N=I.attributes.normal,V=new Float32Array(k.count*3);for(let F=0;F<k.count;F++)o.at(h.fromBufferAttribute(k,F),u.fromBufferAttribute(N,F),c),V.set([c.r,c.g,c.b],F*3);I.setAttribute("bake",new tn(V,3)),(l[T]||(l[T]=[])).push(I)},p=(T,I,k,N,V,F)=>{const K=k.length(),it=N.length(),rt=Math.max(1,Math.ceil(K/F)),Tt=Math.max(1,Math.ceil(it/F)),Xt=new Un(1,1,rt,Tt),$=new w().crossVectors(k,N).normalize(),nt=Xt.attributes.position,mt=Xt.attributes.normal,lt=Xt.attributes.uv;for(let St=0;St<nt.count;St++){const kt=nt.getX(St)+.5,Ut=nt.getY(St)+.5,Yt=I.x+k.x*kt+N.x*Ut,j=I.y+k.y*kt+N.y*Ut,st=I.z+k.z*kt+N.z*Ut;nt.setXYZ(St,Yt,j,st),mt.setXYZ(St,$.x,$.y,$.z),V>0&&(Math.abs($.y)>.5?lt.setXY(St,Yt/V,st/V):lt.setXY(St,(Math.abs($.x)>.5?st:Yt)/V,j/V))}d(T,Xt)},g=(T,I,k)=>new w(T,I,k),x=(T,I,k,N,V,F=T)=>{const K=k.x-I.x,it=k.y-I.y,rt=k.z-I.z,Tt=ce+.01;k.x<Tt&&p(T,g(k.x,I.y,k.z),g(0,0,-rt),g(0,it,0),N,V),I.x>-Tt&&p(T,g(I.x,I.y,I.z),g(0,0,rt),g(0,it,0),N,V),k.z<Tt&&p(T,g(I.x,I.y,k.z),g(K,0,0),g(0,it,0),N,V),I.z>-Tt&&p(T,g(k.x,I.y,I.z),g(-K,0,0),g(0,it,0),N,V),I.x>-Tt&&k.x<Tt&&I.z>-Tt&&k.z<Tt&&(p(F,g(I.x,k.y,k.z),g(K,0,0),g(0,0,-rt),N,V),I.y>.05&&p(T,g(I.x,I.y,I.z),g(K,0,0),g(0,0,rt),N,V))},m=(T,I,k,N,V,F,K,it=0)=>x(T,g(I-V/2,k-F/2,N-K/2),g(I+V/2,k+F/2,N+K/2),it,2);p("floor",g(-ce,0,ce),g(2*ce,0,0),g(0,0,-2*ce),5,.4),p("ceiling",g(-ce,n,-ce),g(2*ce,0,0),g(0,0,2*ce),4,1.1);for(const T of ks){const I=T.max.x-T.min.x,k=T.max.z-T.min.z,N=T.max.y-T.min.y;if(T.style==="wall")x("plaster",T.min,T.max.clone().setY(n),4,.45);else if(T.style==="low"&&I<2.6&&k<2.6)x("crate",T.min,T.max,0,.35);else if(T.style==="low"){x("concrete",T.min,T.max,2,.35);const V=.006,F=T.max.y-.17;x("hazard",g(T.min.x-V,F,T.min.z-V),g(T.max.x+V,F+.13,T.max.z+V),.5,.5)}else if(T.style==="ink"){x("metal",T.min,T.max,2,.4);const V=.03;for(const F of[T.min.y+.07,T.max.y-.07])x("steel",g(T.min.x-V,F-.07,T.min.z-V),g(T.max.x+V,F+.07,T.max.z+V),0,.6);for(const F of[T.min.x,T.max.x])for(const K of[T.min.z,T.max.z])m("steel",F,T.min.y+N/2,K,.12,N,.12)}else if(T.style==="plat")x("concrete",T.min,T.max,2,.45),N>.5&&I>1.5&&k<.8&&m("steel",T.min.x+I/2,T.max.y-.02,T.min.z+k/2,I+.02,.05,k+.02);else{x("panel",T.min,T.max,4,.4);const V=.025;x("steel",g(T.min.x-V,T.min.y,T.min.z-V),g(T.max.x+V,T.min.y+.14,T.max.z+V),0,.6),x("concrete",g(T.min.x-.05,T.max.y-.1,T.min.z-.05),g(T.max.x+.05,T.max.y+.012,T.max.z+.05),2,.6)}}const f=(T,I,k,N,V,F,K)=>{const rt=new vn(I,I,k,10,Math.max(1,Math.ceil(k/1.2)),!0).toNonIndexed();K==="x"&&rt.rotateZ(Math.PI/2),K==="z"&&rt.rotateX(Math.PI/2),rt.translate(N,V,F);const Tt=[];for(let Xt=0;Xt<rt.attributes.position.count;Xt++)Tt.push(Xt);rt.setIndex(Tt),d(T,rt)},b=2*ce-.2;for(const T of[-1,1]){f("pipe",.11,b,T*(ce-.2),n-1,0,"z"),f("steel",.07,b,T*(ce-.16),n-1.35,0,"z"),f("pipe",.09,b,0,n-1.15,T*(ce-.18),"x");for(const I of[-14,-4.5,7,16]){f("steel",.055,n-1,T*(ce-.1),(n-1)/2,I,"y");for(let k=1;k<n-1;k+=1.4)m("steel",T*(ce-.06),k,I,.12,.05,.2)}m("steel",T*8,n-.55,0,.9,.6,2*ce-1);for(let I=-20;I<=20;I+=4)m("steel",T*8,n-.55,I,.98,.68,.09);for(const I of[0,13*T]){const k=T*(ce-.03);m("steel",I,1.32,k,2.5,2.64,.07);const N=g(-T*2.2,0,0);p("door",g(I+T*1.1,.02,T*(ce-.075)),N,g(0,2.45,0),0,.5)}for(const[I,k]of[[-9.5,.7],[-8.65,.7],[-7.9,.45],[11.5,.9]])m("steel",T*(ce-.09),1.75,I*T,.18,.95,k),m("hazard",T*(ce-.187),2.05,I*T,.01,.14,.14),f("steel",.025,n-3.3,T*(ce-.08),2.2+(n-3.3)/2,I*T,"y");for(const I of[2,14]){const k=T*(ce-.07);p("fence",g(k,.1,I+1.6*T),g(0,0,-3.2*T),g(0,2.5,0),.6,.6);for(const N of[-1.6,0,1.6])f("steel",.03,2.6,k,1.3,I+N,"y");f("steel",.03,3.2,k,2.6,I,"z")}}for(let T=-ce+3;T<ce;T+=5.6)m("steel",0,n-.12,T,2*ce,.24,.12),m("steel",0,n-.25,T,2*ce,.04,.34);const M=new Jt;for(const T in l){const I=l[T],k=new Et(ec(I,!1),Gx(T));I.forEach(N=>N.dispose()),k.receiveShadow=T==="floor"||T==="crate"||T==="concrete",k.renderOrder=T==="ceiling"?3:T==="floor"?2:T==="plaster"?1:0,k.matrixAutoUpdate=!1,M.add(k)}pa||(pa=Tn(128,(T,I)=>{const k=T.createRadialGradient(I/2,I/2,0,I/2,I/2,I/2);k.addColorStop(0,"rgba(255,255,255,1)"),k.addColorStop(.25,"rgba(255,255,255,0.28)"),k.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=k,T.fillRect(0,0,I,I)}));const _=new bc(.42,.3,16,1,!0),L=new on(.13,12,8),A=new vn(.3,2.3,n-1.4,24,1,!0),R=new Bi({color:2896687,side:gn,emissive:1708554});for(const T of s){const I=new Et(_,R);I.position.copy(T.p).y+=.12;const k=new Et(new vn(.012,.012,1),R);k.position.copy(T.p).y+=.7;const N=new Et(L,new ye({color:T.c.clone().multiplyScalar(3.2*T.power),fog:!1}));N.position.copy(T.p);const V=new Iv(new $u({map:pa,color:T.c,opacity:.55*T.power,blending:Es,depthWrite:!1,fog:!1}));V.position.copy(T.p).y-=.05,V.scale.setScalar(2.4);const F=new ei({transparent:!0,depthWrite:!1,blending:Es,side:Qn,uniforms:{c:{value:T.c.clone().multiplyScalar(.16*T.power)}},vertexShader:"varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vP=p.xyz; vN=normalMatrix*normal; gl_Position=projectionMatrix*p; }",fragmentShader:"uniform vec3 c; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ float f=pow(abs(dot(normalize(vN),normalize(-vP))),2.2); gl_FragColor=vec4(c*f*vU.y*vU.y*smoothstep(1.,4.,-vP.z),1.); }"}),K=new Et(A,F);K.position.copy(T.p).y-=(n-1.4)/2-.1,M.add(I,k,N,V,K)}const D=420,y=new Float32Array(D*3);for(let T=0;T<D;T++)y.set([(ue()-.5)*2*ce,ue()*(n-1),(ue()-.5)*2*ce],T*3);const v=new Oe;v.setAttribute("position",new tn(y,3));const C=new Nv(v,new Zu({map:pa,color:16767392,size:.045,transparent:!0,opacity:.5,depthWrite:!1,blending:Es}));C.frustumCulled=!1,M.add(C);const z={group:M,update(T){C.position.set(Math.sin(T*.11)*.8,Math.sin(T*.17)*.25,Math.cos(T*.09)*.8)}};return hu.set(i,z),z}const vs=.6,Ra=i=>i<=0?0:i>=1?1:i*i*(3-2*i),ma=(i,t,e)=>i<t||i>e?0:Math.sin((i-t)/(e-t)*Math.PI),ke=(i,t,e)=>Ra((i-t)/(e-t));class Xx{constructor(){this.group=new Jt,this.kick=0,this.flashT=0,this.pumpT=0,this.swayX=0,this.swayY=0,this.boltT=0,this.idleT=0,this.kickSide=0,this.sightV=new w,this.airY=0,this.cur="rifle",this.mInk=new Bi({color:_e.ink}),this.mDark=new Bi({color:2894370}),this.mPaper=new Bi({color:_e.paper}),this.mShade=new Bi({color:13617074}),this.mRed=new ye({color:_e.redHot}),this.eLight=new fr({color:9406842}),this.eInk=new fr({color:_e.ink}),this.inkObjs=[],this.tacObjs=[],this.tac=!1,this.scoped=!1,this.rigs={rifle:this.buildRifle(),shotgun:this.buildShotgun(),sniper:this.buildSniper(),smg:this.buildSmg(),burst:this.buildBurst(),pistol:this.buildPistol()};for(const t in this.rigs){const e=this.rigs[t];this.group.add(e.root),e.root.visible=t==="rifle"}}setLook(t){this.tac=t,t&&!this.tacObjs.length&&this.buildTactical();for(const e of this.inkObjs)e.visible=!t;for(const e of this.tacObjs)e.visible=t;for(const e in this.rigs){const n=this.rigs[e].flash;n.material.visible=!t}}buildTactical(){const t=Nx(),e=new ye({color:new zt(1.7,.03,.02)}),n=new ye({color:10473688,transparent:!0,opacity:.07,depthWrite:!1});for(const s in this.rigs){const r=this.rigs[s],a=new Set([r.flash]);r.root.traverse(o=>{(o.isMesh||o.isLineSegments)&&!a.has(o)&&this.inkObjs.push(o)})}for(const s in this.rigs){const r=s,a=this.rigs[r],o=a.model=cd(r),l=(d,p,g)=>{if(!d||!p)return;const x=d.build(t);return p.add(x),this.tacObjs.push(x),x};l(o.body,a.root),l(o.mag,a.mag);const c=a.bolt?this.carrier(a.root,a.bolt):null;c&&(a.bolt=c),l(o.bolt,a.bolt),l(o.pump,a.pump);const h=(d,p,g,x)=>{const m=l(x,d),f=d.quaternion.clone().invert();m.position.set(...p).sub(d.position).applyQuaternion(f),m.quaternion.copy(f).multiply(new Cn().setFromAxisAngle(new w(1,0,0),g))};if(h(a.handR,o.grip,r==="pistol"?-.2:-.32,Dx()),r==="pistol"?h(a.handL,o.grip,-.1,Ux()):h(a.handL,o.guard.p,0,Ix(o.guard.hw,o.guard.hh)),o.dot){const d=new Et(new on(o.dot.r,10,8),e);d.position.set(...o.dot.p),a.root.add(d),this.tacObjs.push(d)}if(r==="rifle"){const d=new Et(new Un(.052,.05),n);d.position.set(0,a.sightY,0),a.root.add(d),this.tacObjs.push(d)}const u=hd(r==="shotgun"||r==="sniper"?.075:r==="pistol"?.042:.052);a.flash.add(u),this.tacObjs.push(u)}}carrier(t,e){const n=new Jt;return n.position.copy(e.position),e.parent.add(n),n.add(e),e.position.set(0,0,0),n}finish(t,e,n,s){const r=new we;r.position.set(0,s.muzzleY??.012,s.muzzleZ),n.add(r);const a=this.hand(e,0,-.1,.1,1);a.rotation.x=-.3;let o=s.handL;o||(o=this.hand(e,-.02,-.04,-.28,-1),o.rotation.set(.1,.2,-.5));const l=this.flashMesh(n,s.muzzleZ-.03,s.flash??.05);return e.scale.setScalar(vs),{magY:s.mag?.position.y,magZ:s.mag?.position.z,boltZ:s.bolt?.position.z,id:t,root:e,mag:s.mag,pump:null,handR:a,handRHome:a.position.clone(),model:null,handL:o,handLHome:o.position.clone(),bolt:s.bolt,muzzle:r,flash:l,sightY:s.sightY,sightZ:s.sightZ??0,hip:s.hip,kickZ:s.kickZ,kickRot:s.kickRot}}buildSniper(){const t=new Jt,e=new Jt;t.add(e),this.box(e,.06,.08,.42,0,0,0,this.mInk),this.box(e,.058,.07,.3,0,-.005,-.34,this.mShade),this.cyl(e,.012,.52,0,.015,-.68,this.mInk),this.box(e,.03,.03,.08,0,.015,-.95,this.mInk),this.cyl(e,.028,.3,0,.088,-.03,this.mInk,10),this.cyl(e,.034,.05,0,.088,-.19,this.mInk,10),this.cyl(e,.032,.04,0,.088,.13,this.mInk,10),this.box(e,.02,.03,.03,0,.055,-.08,this.mDark,!1),this.box(e,.02,.03,.03,0,.055,.05,this.mDark,!1);const n=new Et(new gi(.026,14),new ye({color:8330520}));n.position.set(0,.088,-.216),n.rotation.y=Math.PI,e.add(n);const s=this.box(e,.05,.014,.014,.045,.02,.08,this.mShade);this.box(e,.022,.022,.022,.07,.02,.08,this.mInk,!1);const r=new Jt;return r.position.set(0,-.06,-.04),this.box(r,.04,.07,.08,0,-.03,0,this.mDark),e.add(r),this.box(e,.04,.11,.05,0,-.08,.12,this.mInk,!0,-.32),this.box(e,.05,.09,.3,0,-.03,.34,this.mShade,!0,.05),this.box(e,.054,.12,.03,0,-.04,.49,this.mInk),this.finish("sniper",t,e,{mag:r,bolt:s,muzzleZ:-1,muzzleY:.015,sightY:.088,hip:new w(.14,-.14,-.4),kickZ:.08,kickRot:.14,flash:.07})}buildSmg(){const t=new Jt,e=new Jt;t.add(e),this.box(e,.055,.085,.26,0,0,0,this.mInk),this.box(e,.05,.05,.14,0,-.005,-.2,this.mDark),this.cyl(e,.011,.1,0,.01,-.31,this.mInk);for(let a=0;a<3;a++)this.box(e,.052,.008,.02,0,0,-.15-a*.035,this.mShade,!1);const n=new Jt;n.position.set(0,-.06,-.05),this.box(n,.03,.2,.05,0,-.09,0,this.mDark),this.box(n,.032,.012,.052,0,-.19,0,this.mShade,!1),e.add(n),this.box(e,.038,.1,.045,0,-.08,.08,this.mInk,!0,-.3),this.box(e,.012,.012,.22,.02,0,.22,this.mInk,!1),this.box(e,.012,.012,.22,-.02,0,.22,this.mInk,!1),this.box(e,.05,.07,.02,0,-.02,.33,this.mInk),this.box(e,.02,.03,.012,0,.055,.08,this.mInk,!1),this.box(e,.008,.03,.01,0,.055,-.24,this.mInk,!1);const s=new Et(new on(.004,6,5),this.mRed);s.position.set(0,.07,-.24),e.add(s);const r=this.box(e,.012,.018,.03,.033,.02,0,this.mShade);return this.finish("smg",t,e,{mag:n,bolt:r,muzzleZ:-.37,sightY:.07,sightZ:-.24,hip:new w(.13,-.13,-.36),kickZ:.015,kickRot:.03})}buildBurst(){const t=new Jt,e=new Jt;t.add(e),this.box(e,.06,.085,.36,0,0,0,this.mInk),this.box(e,.062,.075,.3,0,-.005,-.32,this.mShade);for(let a=0;a<5;a++)this.box(e,.064,.006,.012,0,.02,-.21-a*.05,this.mInk,!1);this.cyl(e,.011,.18,0,.012,-.56,this.mInk),this.box(e,.026,.026,.05,0,.012,-.66,this.mInk),this.box(e,.012,.05,.18,.022,.07,-.02,this.mInk),this.box(e,.012,.05,.18,-.022,.07,-.02,this.mInk),this.box(e,.056,.012,.18,0,.1,-.02,this.mInk);const n=new Et(new on(.0035,6,5),this.mRed);n.position.set(0,.075,-.1),e.add(n);const s=new Jt;s.position.set(0,-.06,-.05),this.box(s,.036,.13,.065,0,-.06,0,this.mDark,!0,.18),e.add(s),this.box(e,.04,.11,.05,0,-.08,.1,this.mInk,!0,-.32),this.box(e,.045,.075,.22,0,-.015,.28,this.mInk);const r=this.box(e,.012,.018,.04,.035,.02,.06,this.mShade);return this.finish("burst",t,e,{mag:s,bolt:r,muzzleZ:-.7,sightY:.075,sightZ:-.1,hip:new w(.135,-.13,-.4),kickZ:.02,kickRot:.04})}buildPistol(){const t=new Jt,e=new Jt;t.add(e);const n=this.box(e,.036,.042,.2,0,.03,-.06,this.mInk);this.box(e,.034,.03,.15,0,-.005,-.04,this.mDark);for(let o=0;o<4;o++)this.box(e,.038,.03,.006,0,.032,0+o*.012,this.mShade,!1);this.box(e,.014,.012,.01,0,.056,.03,this.mInk,!1);const s=new Et(new on(.004,6,5),this.mRed);s.position.set(0,.058,-.15),e.add(s);const r=new Jt;r.position.set(0,-.04,.03),this.box(r,.032,.11,.05,0,-.04,0,this.mInk,!0,-.25),e.add(r);const a=this.hand(t,-.025,-.11,.06,-1);return a.rotation.set(-.3,.3,-.2),this.finish("pistol",t,e,{mag:r,bolt:n,muzzleZ:-.17,muzzleY:.03,sightY:.058,sightZ:-.15,hip:new w(.11,-.12,-.32),kickZ:.03,kickRot:.12,flash:.04,handL:a})}box(t,e,n,s,r,a,o,l,c=!0,h=0){const u=new cn(e,n,s),d=new Et(u,l);if(d.position.set(r,a,o),d.rotation.x=h,t.add(d),c){const p=new Vl(new Yl(u,25),l===this.mPaper||l===this.mShade?this.eInk:this.eLight);d.add(p)}return d}cyl(t,e,n,s,r,a,o,l=8){const c=new vn(e,e,n,l);c.rotateX(Math.PI/2);const h=new Et(c,o);h.position.set(s,r,a),t.add(h);const u=new Vl(new Yl(c,30),this.eLight);return h.add(u),h}hand(t,e,n,s,r){const a=new Jt;a.position.set(e,n,s),this.box(a,.055,.05,.075,0,0,0,this.mPaper),this.box(a,.05,.016,.05,-.022*r,.03,-.005,this.mPaper);const o=this.box(a,.065,.065,.32,.02*r,-.05,.19,this.mShade,!0,.35);return o.rotation.y=-.18*r,this.box(a,.068,.02,.02,0,0,.05,this.mInk,!1),t.add(a),a}flashMesh(t,e,n){const s=new Et(new Fa(n,0),new ye({color:_e.paper}));s.position.set(0,.012,e),s.scale.set(1,1,1.8),s.visible=!1,t.add(s);const r=new Et(new Fa(n*.5,0),new ye({color:_e.redHot}));return s.add(r),s}buildRifle(){const t=new Jt,e=new Jt;t.add(e),this.box(e,.058,.08,.34,0,0,0,this.mInk),this.box(e,.05,.03,.3,0,-.045,-.02,this.mDark),this.box(e,.034,.012,.36,0,.047,-.03,this.mDark);for(let d=0;d<7;d++)this.box(e,.038,.006,.012,0,.056,-.18+d*.045,this.mInk,!1);this.box(e,.056,.066,.27,0,0,-.305,this.mDark);for(let d=0;d<4;d++)this.box(e,.058,.012,.03,0,0,-.22-d*.055,this.mShade,!1);this.cyl(e,.011,.2,0,.012,-.53,this.mInk),this.box(e,.028,.028,.065,0,.012,-.645,this.mInk);for(let d=0;d<2;d++)this.box(e,.03,.006,.01,0,.022,-.63-d*.025,this.mShade,!1);const n=new we;n.position.set(0,.012,-.69),e.add(n);const s=new Jt;s.position.set(0,-.06,-.06),this.box(s,.036,.09,.07,0,-.04,0,this.mDark,!0,.12),this.box(s,.036,.08,.066,0,-.115,-.018,this.mDark,!0,.32),this.box(s,.038,.012,.072,0,-.158,-.032,this.mShade,!1,.32),e.add(s),this.box(e,.04,.11,.05,0,-.08,.1,this.mInk,!0,-.32),this.box(e,.04,.06,.2,0,-.012,.27,this.mDark),this.box(e,.046,.1,.03,0,-.03,.38,this.mInk),this.box(e,.03,.025,.12,0,.03,.25,this.mInk);const r=this.box(e,.012,.018,.04,.035,.02,.06,this.mShade),a=.098,o=new Jt;o.position.set(0,a,-.02),this.box(o,.05,.008,.07,0,.028,0,this.mInk),this.box(o,.05,.008,.07,0,-.028,0,this.mInk),this.box(o,.008,.06,.07,.024,0,0,this.mInk),this.box(o,.008,.06,.07,-.024,0,0,this.mInk),this.box(o,.03,.02,.05,0,-.045,0,this.mDark);const l=new Et(new on(.0032,8,6),this.mRed);l.position.set(0,0,-.03),o.add(l),e.add(o);const c=this.hand(t,0,-.1,.1,1);c.rotation.x=-.3;const h=this.hand(t,-.02,-.04,-.3,-1);h.rotation.set(.1,.2,-.5);const u=this.flashMesh(e,-.72,.05);return t.scale.setScalar(vs),{id:"rifle",root:t,mag:s,pump:null,handR:c,handRHome:c.position.clone(),model:null,handL:h,handLHome:h.position.clone(),bolt:r,muzzle:n,flash:u,sightY:a,sightZ:-.05,hip:new w(.135,-.13,-.4),kickZ:.025,kickRot:.05}}buildShotgun(){const t=new Jt,e=new Jt;t.add(e),this.box(e,.064,.085,.3,0,0,0,this.mInk),this.box(e,.066,.02,.06,0,0,-.05,this.mShade,!1),this.cyl(e,.015,.58,0,.022,-.44,this.mInk),this.cyl(e,.013,.46,0,-.016,-.38,this.mDark),this.box(e,.03,.03,.02,0,-.016,-.62,this.mInk);const n=new we;n.position.set(0,.022,-.74),e.add(n);const s=new Jt;s.position.set(0,-.012,-.31),this.box(s,.06,.055,.17,0,0,0,this.mShade);for(let c=0;c<5;c++)this.box(s,.062,.006,.008,0,-.012,-.06+c*.03,this.mInk,!1);e.add(s);const r=new Et(new on(.0055,8,6),this.mRed);r.position.set(0,.043,-.715),e.add(r),this.box(e,.03,.014,.012,0,.05,.02,this.mInk,!1),this.box(e,.042,.1,.05,0,-.08,.1,this.mInk,!0,-.35),this.box(e,.05,.075,.24,0,-.03,.28,this.mShade,!0,.08),this.box(e,.054,.1,.025,0,-.05,.4,this.mInk);const a=this.hand(t,0,-.1,.1,1);a.rotation.x=-.32;const o=this.hand(s,-.005,-.045,0,-1);o.rotation.set(.1,.15,-.45);const l=this.flashMesh(e,-.78,.075);return t.scale.setScalar(vs),{id:"shotgun",root:t,mag:null,pump:s,handR:a,handRHome:a.position.clone(),model:null,handL:o,handLHome:o.position.clone(),bolt:null,muzzle:n,flash:l,sightY:.043,sightZ:-.715,hip:new w(.135,-.13,-.42),kickZ:.07,kickRot:.16}}fired(t){this.kick=1,this.kickSide=(Math.random()-.5)*2,this.flashT=t==="shotgun"||t==="sniper"?.06:.04;const e=this.rigs[t].flash,n=.8+Math.random()*.5;e.scale.set(n,n,1.5+Math.random()*.8),t==="shotgun"&&(this.pumpT=1e-4),t==="sniper"&&(this.boltT=1e-4)}muzzleCamSpace(){const t=this.rigs[this.cur];return this.group.updateMatrixWorld(!0),t.muzzle.getWorldPosition(new w)}update(t,e){const n=t.gun.def.id;n!==this.cur&&(this.rigs[this.cur].root.visible=!1,this.cur=n,this.boltT=this.pumpT=0);const s=this.rigs[n];this.scoped=!!t.gun.def.scope&&t.ads>.85,s.root.visible=t.alive&&!this.scoped;const r=t.ads;this.kick*=Math.exp(-e*(n==="shotgun"||n==="sniper"?6:13)),this.kick<.001&&(this.kick=0),this.kickSide*=Math.exp(-e*9);const a=t.grounded||t.wallrun?0:Math.max(-1,Math.min(1,-t.vel.y/9));this.airY+=(a*.022-this.airY)*Math.min(1,e*8),this.flashT-=e,s.flash.visible=this.flashT>0,s.flash.rotation.z+=1.7;const o=1-r*.85;this.swayX+=(-t.lookDX*6e-4*o-this.swayX)*Math.min(1,e*10),this.swayY+=(t.lookDY*5e-4*o-this.swayY)*Math.min(1,e*10);const l=t.sprinting?1:0,c=t.horizSpeed(),h=Math.min(1,c/7)*(1-r*.85)*(t.grounded||t.wallrun?1:.3),u=t.sprinting?1.35:1,d=Math.cos(t.bob*.5)*.014*h*u,p=(Math.abs(Math.sin(t.bob*.5))-.5)*.014*h*u,g=Math.cos(t.bob*.5)*.025*h*u,x=t.gun.reloading?1-t.gun.reloadT/t.gun.reloadTime:-1,m=t.switchT>0?Ra(t.switchT/(t.gun.def.swapTime??.32)):0;this.idleT+=e;const f=(1-r*.9)*(1-Math.min(1,c/3)),b=Math.sin(this.idleT*.9)*.0022*f,M=Math.sin(this.idleT*1.7)*.003*f,_=new w(0,-s.sightY*vs,-.3),L=s.hip.clone().lerp(_,r),A=this.kick*this.kick*(3-2*this.kick);L.x+=b+d+this.swayX-l*.05+t.lean*pi.gunShift*(1-r*.7)+this.kickSide*A*.006,L.y+=M+p+this.swayY-l*.04-t.landKick*.035-m*.3+this.airY+A*.006*(1-r*.5),L.z+=A*s.kickZ*(1-r*.5);let R=A*s.kickRot*(1-r*.6)-l*.3-m*.7+M*3+this.swayY*2-this.airY*1.2,D=l*.55+this.swayX*3+this.kickSide*A*.03*(1-r*.6),y=l*.2+m*.35+(t.sliding?.3:0)+t.roll*1+g+this.kickSide*A*.05*(1-r*.5);const v=s.handL.position.copy(s.handLHome),C=s.handR.position.copy(s.handRHome),z=s.boltZ??.06;let T=n==="sniper"?0:Math.min(1,this.kick*1.4)*(n==="pistol"?.045:.05);if(s.mag&&s.mag.position.set(0,s.magY??-.06,s.magZ??-.06),x>=0&&s.mag){const N=ke(x,0,.14)*(1-ke(x,.86,1)),V=ma(x,.58,.68),F=ma(x,.82,.9);y+=-N*.42+F*.06,R+=N*.34+V*.07,D+=N*.3,L.y+=N*.055+V*.012,L.x-=N*.035;const K=ke(x,.13,.34)*(1-ke(x,.42,.6));s.mag.position.y-=K*.42,s.mag.position.z+=K*.1;const it=s.model?.guard.p??[0,0,-.3],rt=n==="pistol",Tt=rt?.02:-it[0],Xt=rt?-.06:(s.magY??-.06)-.075-it[1],$=rt?.01:(s.magZ??-.06)-.01-it[2],nt=ke(x,.02,.12)*(1-ke(x,.63,.76));v.x+=Tt*nt,v.y+=(Xt-K*.42)*nt,v.z+=($+K*.1)*nt;const mt=ke(x,.68,.8)*(1-ke(x,.88,1));rt||(v.x-=.022*mt,v.y+=.012*mt,v.z+=(.02-it[2])*mt),T=Math.max(T,ke(x,.05,.1)*(1-ke(x,.84,.87))*(rt?.045:.05))}else if(x>=0){const N=ke(x,0,.1)*(1-ke(x,.78,.92));y-=N*.42,R+=N*.2,L.y+=N*.02;for(let V=0;V<4;V++){const F=.12+V*.167,K=1-Math.min(1,Math.abs(x-F)/.083);if(K<=0)continue;const it=Ra(K);v.y+=-.02*N-(1-it)*.16*N,v.z+=(.26-(1-it)*.03)*N,R+=ma(x,F,F+.05)*.03}this.pumpT=x>.82?Math.min(.999,(x-.82)/.18):0}if(n==="sniper"&&this.boltT>0){this.boltT=Math.min(1,this.boltT+e/.95);const N=this.boltT,V=ke(N,.14,.32)*(1-ke(N,.8,.98)),F=ke(N,.36,.5)*(1-ke(N,.58,.74));C.x+=.05*V,C.y+=.085*V,C.z+=(-.025+F*.085)*V,T=F*.085,s.bolt&&(s.bolt.rotation.z=ke(N,.28,.36)*(1-ke(N,.74,.82))*.9),y+=V*.12,R+=F*.05,N>=1&&(this.boltT=0)}if(s.bolt&&(s.bolt.position.z=z+T),s.pump){this.pumpT>0&&x<0&&(this.pumpT=Math.min(1,this.pumpT+e/.5));const N=this.pumpT>0?ma(this.pumpT,.15,.85):0;s.pump.position.z=-.31+N*.09,this.pumpT>=1&&(this.pumpT=0)}s.root.rotation.set(R,D,y);const I=this.sightV.set(0,s.sightY*vs,s.sightZ*vs).applyEuler(s.root.rotation),k=Ra(r);L.x+=(-I.x-L.x)*k,L.y+=(-I.y-L.y)*k,s.root.position.copy(L)}}const xs=new zt(_e.ink),Yx=new zt(_e.paper);function Ai(i,t,e,n=.93){const s=new Bi({color:i});return s.onBeforeCompile=r=>{r.uniforms.uInk={value:t},r.uniforms.uAmt={value:e},r.uniforms.uScale={value:Math.min(window.devicePixelRatio||1,1.5)},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uInk; uniform float uAmt; uniform float uScale;`).replace("#include <opaque_fragment>",`#include <opaque_fragment>
        {
          float lumO = dot(gl_FragColor.rgb, vec3(0.299,0.587,0.114));
          float lumB = max(dot(diffuseColor.rgb, vec3(0.299,0.587,0.114)), 0.0001);
          float shade = lumO / lumB;
          vec2 fc = gl_FragCoord.xy / uScale;
          float l1 = 1.0 - smoothstep(0.09, 0.2, abs(fract((fc.x + fc.y) / 6.0) - 0.5));
          float l2 = 1.0 - smoothstep(0.09, 0.2, abs(fract((fc.x - fc.y) / 6.0) - 0.5));
          float h = 0.0;
          if (shade < 0.72) h = l1;
          if (shade < 0.5) h = max(h, l2);
          vec3 base = diffuseColor.rgb * (shade < 0.72 ? ${n.toFixed(3)} : 1.0);
          gl_FragColor.rgb = mix(base, uInk, h * uAmt);
        }`)},s}function $x(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#ebe6d8",t.fillRect(0,0,512,512),t.strokeStyle="rgba(22,21,15,0.16)",t.lineWidth=2;for(let n=0;n<=4;n++)t.beginPath(),t.moveTo(n*128,0),t.lineTo(n*128,512),t.stroke(),t.beginPath(),t.moveTo(0,n*128),t.lineTo(512,n*128),t.stroke();t.fillStyle="rgba(22,21,15,0.07)";for(let n=0;n<70;n++)t.beginPath(),t.arc(Math.random()*512,Math.random()*512,Math.random()*3+.5,0,Math.PI*2),t.fill();const e=new $a(i);return e.wrapS=e.wrapT=ur,e.repeat.set(Yi.half*2/8,Yi.half*2/8),e.colorSpace=Ke,e.anisotropy=4,e}class qx{constructor(t){this.scene=new Hl,this.gunScene=new Hl,this.baseFov=80,this.vm=new Xx,this.mapGroup=new Jt,this.lineInk=new fr({color:_e.ink}),this.linePaper=new fr({color:9209462}),this.look="ink",this.tac=null,this.rig=null,this.envTex=null,this.botInk=[],this.basePR=Math.min(window.devicePixelRatio||1,1.5),this.botRoot=new Jt,this.botHips=new Jt,this.botTorso=new Jt,this.botHead=new Jt,this.botFlash=0,this.parts=[],this.shattered=!1,this.tracers=[],this.particles=[],this.decals=[],this.decalIdx=0,this.shake=0,this.fovNow=80,this.shakeMul=1,this.pB=0,this.pBv=0,this.pR=0,this.pRv=0,this.dipY=0,this.dipV=0,this.muzzleLight=new Kl(16766624,0,7,2),this.gunLight=new Kl(16766624,0,2,2),this.flashL=0,this.botPush=new w,this.botTilt=new ot,this.botHeadKick=0,this.lastHitDir=new w,this.gTetra=[.04,.055,.07].map(h=>new wc(h,0)),this.gSpark=new cn(.014,.014,.16),this.gPuff=new Na(.09,0),this.mInkP=new ye({color:_e.ink}),this.mRedP=new ye({color:_e.red}),this.mBlueP=new ye({color:2839748}),this.mSpark=new ye({color:16757575,fog:!1}),this.mSparkHot=new ye({color:_e.redHot,fog:!1}),this.heatOverlay=null,this.stripMat=new ye({color:_e.ink}),this.eyeOffset=new w,this.eyeLag=new w,this.botLag=new w,this.lookYaw=0,this.lookPitch=0,this.renderer=new Lv({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=lc,this.renderer.autoClear=!1,this.scene.background=Yx.clone(),this.scene.fog=new yc(_e.paper,34,80),this.camera=new nn(80,1,.05,200),this.camera.rotation.order="YXZ",this.gunCam=new nn(58,1,.01,10);const e=this.hemi=new $h(16777215,16777215,.62*Math.PI);e.groundColor.setScalar(.62),this.scene.add(e);const n=new jh(16777215,.75*Math.PI);n.position.set(-14,30,9),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=n.shadow.camera;s.left=s.bottom=-30,s.right=s.top=30,s.near=1,s.far=80,n.shadow.bias=-6e-4,n.shadow.normalBias=.03,this.scene.add(n),this.sun=n;const r=Ai(16777215,xs,.22,.9);r.map=$x();const a=this.floor=new Et(new Un(Yi.half*2,Yi.half*2),r);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.scene.add(a),this.mats={wall:Ai(_e.paperShade,xs,0,.84),paper:Ai(_e.paper,xs,0,.84),low:Ai(15328211,xs,0,.84),ink:Ai(2762786,xs,0,.8),plat:Ai(14472642,xs,0,.84)},this.scene.add(this.mapGroup),this.buildMap(),this.botMat=Ai(2839748,new zt(1716078),0,.72),this.botMat.emissive=new zt(0),this.buildBot(),this.scene.add(this.botRoot);const o=this.gunHemi=new $h(16777215,10066329,2.2);this.gunScene.add(o);const l=this.gunSun=new jh(16777215,1.6);l.position.set(-1,2,1),this.gunScene.add(l),this.gunScene.add(this.vm.group),this.scene.add(this.muzzleLight),this.gunScene.add(this.gunLight);const c=new gi(.085,7);for(let h=0;h<160;h++){const u=new Et(c,new ye({color:_e.ink,polygonOffset:!0,polygonOffsetFactor:-2,transparent:!0,opacity:.85}));u.visible=!1,this.scene.add(u),this.decals.push(u)}}buildBot(){const t=this.botMat,e=this.botRoot;this.botHips.position.y=.92,e.add(this.botHips);const n=new cn(.19,.9,.22);n.translate(0,-.45,0),this.legL=new Et(n,t),this.legL.position.x=-.15,this.legR=new Et(n,t),this.legR.position.x=.15,this.botHips.add(this.legL,this.legR);const s=new Et(new vn(.27,.36,.72,6),t);s.position.y=.36,this.botTorso.position.y=0,this.botTorso.add(s),this.botHips.add(this.botTorso);const r=new Et(new cn(.12,.12,.5),t);r.position.set(.24,.5,-.25);const a=new Et(new cn(.08,.12,.62),t);a.position.set(.18,.55,-.55),this.botTorso.add(r,a),this.botHead.position.y=De.eye-.92;const o=new Et(new Na(De.headR,0),t);this.botHead.add(o);const l=new Et(new gi(.155,18),new ye({color:_e.paper}));l.position.z=-.25*.83,l.rotation.y=Math.PI;const c=new Et(new gi(.085,16),new ye({color:_e.red}));c.position.z=-.25*.83-.004,c.rotation.y=Math.PI;const h=new Et(new gi(.03,12),new ye({color:_e.ink}));h.position.z=-.006,c.add(h),this.iris=c,this.botHead.add(l,c),this.botHips.add(this.botHead),e.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),e.traverse(u=>{u.isMesh&&this.botInk.push(u)});for(const u of[this.legL,this.legR,s,r,a,this.botHead])this.parts.push({obj:u,vel:new w,spin:new w,hp:u.position.clone(),hq:u.quaternion.clone(),parent:u.parent})}setLook(t){if(t===this.look)return;this.look=t;const e=t==="tactical";document.body.classList.toggle("tactical",e),this.renderer.toneMapping=e?vu:Zn,this.renderer.toneMappingExposure=ki.exposure;const n=this.scene.fog;if(n.color.set(e?ki.fog:_e.paper),n.near=e?ki.fogNear:34,n.far=e?ki.fogFar:80,this.scene.background.set(e?ki.fog:_e.paper),this.floor.visible=!e,this.hemi.intensity=e?.5:.62*Math.PI,this.sun.intensity=e?.55:.75*Math.PI,this.sun.color.set(e?16763024:16777215),this.sun.position.set(e?-4:-14,30,e?3:9),this.sun.castShadow=this.renderer.shadowMap.enabled&&!e,this.muzzleLight.color.set(e?16756832:16766624),this.muzzleLight.distance=e?14:7,e&&!this.rig){this.rig=new zx,this.scene.add(this.rig.root);const s=new Ol(this.renderer);this.envTex=s.fromScene(new Ox,.04).texture,s.dispose()}this.rig&&(this.rig.root.visible=e),this.gunScene.environment=this.scene.environment=e?this.envTex:null,this.gunScene.environmentIntensity=.42,this.scene.environmentIntensity=.28;for(const s of this.botInk)s.visible=!e;this.mInkP.color.set(e?7168076:_e.ink),this.mBlueP.color.set(e?3753290:2839748),this.vm.setLook(e),this.gunHemi.color.set(e?16770764:16777215),this.gunHemi.groundColor.set(e?5917242:10066329),this.gunHemi.intensity=e?1.9:2.2,this.gunSun.intensity=e?2.6:1.6,this.gunSun.color.set(e?16766632:16777215),this.scene.traverse(s=>{const r=s.material;r&&(r.needsUpdate=!0)}),this.buildMap()}buildMap(){this.tac&&(this.scene.remove(this.tac.group),this.tac=null);for(const t of[...this.mapGroup.children])this.mapGroup.remove(t),t.geometry?.dispose();if(this.look==="tactical"){this.tac=Wx(sd),this.scene.add(this.tac.group);return}for(const t of ks){const e=new w().subVectors(t.max,t.min),n=.004+.004*(ks.indexOf(t)%3),s=new cn(e.x-n,e.y-n*.5,e.z-n),r=new Et(s,this.mats[t.style]);r.position.addVectors(t.min,t.max).multiplyScalar(.5),r.castShadow=t.style!=="wall",r.receiveShadow=!0,this.mapGroup.add(r);const a=new Vl(new Yl(s),t.style==="ink"?this.linePaper:this.lineInk);a.position.copy(r.position),this.mapGroup.add(a)}this.renderer.shadowMap.enabled&&(this.renderer.shadowMap.needsUpdate=!0)}setQuality(t,e){const n=t!=="low";this.renderer.shadowMap.enabled!==n&&(this.renderer.shadowMap.enabled=n,this.sun.castShadow=n&&this.look==="ink",this.scene.traverse(a=>{const o=a.material;o&&(o.needsUpdate=!0)}));const s=t==="high"?2048:1024;this.sun.shadow.mapSize.x!==s&&(this.sun.shadow.mapSize.set(s,s),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null);const r=(t==="low"?Math.min(1,this.basePR):t==="med"?Math.min(1.25,this.basePR):this.basePR)*e;this.renderer.setPixelRatio(Math.max(.4,r)),this.resize(window.innerWidth,window.innerHeight)}resize(t,e){this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.gunCam.aspect=t/e,this.gunCam.updateProjectionMatrix()}resetRound(){this.rig?.reset(),this.botFlash=0,this.shattered=!1;for(const t of this.parts)t.parent.add(t.obj),t.obj.position.copy(t.hp),t.obj.quaternion.copy(t.hq);for(const t of this.decals)t.visible=!1;for(const t of this.tracers)this.scene.remove(t.mesh);this.tracers=[];for(const t of this.particles)this.scene.remove(t.mesh),t.puff&&t.mesh.material.dispose();this.particles=[],this.botPush.set(0,0,0),this.botTilt.set(0,0),this.botHeadKick=0,this.pB=this.pBv=this.pR=this.pRv=this.dipY=this.dipV=0}addShake(t){this.shake=Math.min(1,this.shake+t)}punch(t,e){const n=this.shakeMul*(1-.45*e);this.pBv+=Math.min(3,t)*We.punchBack*n,this.pRv+=(Math.random()-.5)*2*We.punchRoll*Math.min(2.5,t)*n*(Math.PI/180)*22}muzzleFlash(t){this.vm.fired(t),this.flashL=t==="shotgun"||t==="sniper"?1.5:1}muzzleWorld(t){const e=this.vm.muzzleCamSpace(),n=Math.tan(this.camera.fov*Math.PI/360)/Math.tan(this.gunCam.fov*Math.PI/360);return new w(e.x*n,e.y*n,e.z).applyQuaternion(this.camera.quaternion).add(this.camera.position)}syncCamera(t,e,n){const s=t.grounded&&!t.sliding?Math.sin(t.bob)*.035*Math.min(1,t.horizSpeed()/6)*(1-t.ads*.8):0;t.fxLand>0&&(this.dipV-=We.landDip*t.fxLand*14*Math.max(.35,this.shakeMul),t.fxLand=0),t.fxJump>0&&(this.dipV-=We.jumpDip*14*Math.max(.35,this.shakeMul),t.fxJump=0);const r=Math.max(1,Math.ceil(e/(1/120))),a=e/r;for(let g=0;g<r;g++){const x=We.punchDamp;this.pBv+=(-120*this.pB-x*this.pBv)*a,this.pB+=this.pBv*a,this.pRv+=(-120*this.pR-x*this.pRv)*a,this.pR+=this.pRv*a,this.dipV+=(-110*this.dipY-13*this.dipV)*a,this.dipY+=this.dipV*a}this.shake=Math.max(0,this.shake-e*We.shakeDecay);const o=this.shake*this.shake*this.shakeMul,l=n,c=Math.sin(l*31.7)*.6+Math.sin(l*17.3+1.1)*.4,h=Math.sin(l*27.1+2.3)*.6+Math.sin(l*13.9+.4)*.4,u=Math.sin(l*21.3+4.1);this.camera.rotation.set(Math.max(-1.45,Math.min(1.45,t.pitch+this.lookPitch))+t.recoil*Math.PI/180,t.yaw+this.lookYaw+t.recoilYaw*Math.PI/180,t.roll+this.pR+u*o*We.shakeRoll*(Math.PI/180));const d=this.eyeOffset.set(c*o*We.shakeAmp,h*o*We.shakeAmp,this.pB);d.applyQuaternion(this.camera.quaternion),d.y+=s+this.dipY,this.camera.position.copy(t.eye).add(d).add(this.eyeLag);let p=2*Math.atan(Math.tan(this.baseFov*Math.PI/360)/Math.max(.5,this.camera.aspect))*180/Math.PI;t.sprinting&&(p+=6),t.sliding&&(p+=9),p=p+(p*t.gun.def.adsZoom-p)*t.ads,t.wallrun&&(p+=6),t.dashT>0&&(p+=10),this.fovNow+=(p-this.fovNow)*Math.min(1,e*12),this.camera.fov=this.fovNow+this.pB*We.punchFov*(1-.6*t.ads),this.camera.updateProjectionMatrix()}get viewRoll(){return this.camera.rotation.z}updateGun(t,e){this.vm.update(t,e),this.flashL=Math.max(0,this.flashL-e*22);const n=this.flashL>0?this.flashL*(.8+Math.random()*.4):0;this.muzzleLight.intensity=n*We.muzzleLight*(this.look==="tactical"?7:1),this.gunLight.intensity=n*(this.look==="tactical"?2.2:.9),this.tac?.update(performance.now()/1e3),n>0&&(this.camera.updateMatrixWorld(),this.muzzleLight.position.copy(this.muzzleWorld(t.ads)),this.gunLight.position.copy(this.vm.muzzleCamSpace()))}botMuzzle(){return this.look==="tactical"&&this.rig?this.rig.muzzle.clone():null}updateBot(t,e){if(this.botFlash=Math.max(0,this.botFlash-e*6),this.botMat.emissive.setRGB(this.botFlash*.75,this.botFlash*.1,0),this.look==="tactical"&&this.rig){const o=this.rig;if(o.glow=this.botFlash,this.botPush.multiplyScalar(Math.exp(-e*9)),this.botTilt.multiplyScalar(Math.exp(-e*8)),this.botHeadKick*=Math.exp(-e*7),!t.alive&&!this.shattered){this.shattered=!0;for(let l=0;l<14;l++)this.particle(new w(t.pos.x,t.pos.y+1.2,t.pos.z),!0,3)}o.update(t,e,this.botLag,this.botPush,this.botTilt,this.botHeadKick,this.lastHitDir),o.flashK>0&&this.muzzleLight.intensity===0&&(this.muzzleLight.position.copy(o.muzzle),this.muzzleLight.intensity=o.flashK*We.muzzleLight*6);return}if(!t.alive){this.shattered||this.shatter(t);for(const o of this.parts)o.vel.y-=14*e,o.obj.position.addScaledVector(o.vel,e),o.obj.position.y<.08&&(o.obj.position.y=.08,o.vel.multiplyScalar(.5),o.vel.y=Math.abs(o.vel.y)*.3,o.spin.multiplyScalar(.6)),o.obj.rotation.x+=o.spin.x*e,o.obj.rotation.y+=o.spin.y*e,o.obj.rotation.z+=o.spin.z*e;return}const n=Math.exp(-e*9);this.botPush.multiplyScalar(n),this.botTilt.multiplyScalar(Math.exp(-e*8)),this.botHeadKick*=Math.exp(-e*7),this.botRoot.position.copy(t.pos).add(this.botLag).add(this.botPush),this.botRoot.rotation.set(0,t.yaw,0,"YXZ"),this.botHips.position.y=.92-.55*t.low,this.botHips.rotation.x=.55*t.low+this.botTilt.x,this.botHips.rotation.z=this.botTilt.y,this.botRoot.rotation.z=-t.lean*.32+(t.wallT>0?t.wallSide*.35:0);const s=Math.sin(t.walkPhase)*Math.min(.6,Math.hypot(t.vel.x,t.vel.z)*.12);this.legL.rotation.x=s,this.legR.rotation.x=-s;const r=t.aimYaw-t.yaw;this.botTorso.rotation.y=Math.atan2(Math.sin(r),Math.cos(r))*.6,this.botHead.rotation.set(t.aimPitch+this.botHeadKick,Math.atan2(Math.sin(r),Math.cos(r)),0,"YXZ");const a=.65+t.alert*.6;this.iris.scale.setScalar(a)}botHit(t,e=!1,n=0,s=1){if(this.botFlash=1,!t)return;const r=Math.min(1.6,s),a=t.x,o=t.z,l=Math.hypot(a,o)||1;this.lastHitDir.set(a/l,0,o/l),this.botPush.addScaledVector(this.lastHitDir,We.hitPush*r),this.botPush.length()>.3&&this.botPush.setLength(.3);const c=-Math.sin(n),h=-Math.cos(n),u=Math.cos(n),d=-Math.sin(n),p=(a*c+o*h)/l,g=(a*u+o*d)/l;this.botTilt.x=Math.max(-.4,Math.min(.4,this.botTilt.x-p*.16*r)),this.botTilt.y=Math.max(-.4,Math.min(.4,this.botTilt.y-g*.16*r)),this.botHeadKick=Math.min(.6,this.botHeadKick+(e?We.headSnap:We.headSnap*.25)*r)}shatter(t){this.shattered=!0,this.botRoot.updateMatrixWorld(!0);for(const e of this.parts){const n=new w,s=new Cn;e.obj.getWorldPosition(n),e.obj.getWorldQuaternion(s),this.scene.add(e.obj),e.obj.position.copy(n),e.obj.quaternion.copy(s),e.vel.set((Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4).addScaledVector(this.lastHitDir,2.5+Math.random()*2),e.spin.set((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10)}for(let e=0;e<26;e++)this.particle(new w(t.pos.x,1.2,t.pos.z),!0,5);this.botPush.set(0,0,0),this.botTilt.set(0,0),this.botHeadKick=0}tracer(t,e,n){const s=t.distanceTo(e);if(s<.3)return;const r=new vn(n?.012:.008,n?.012:.008,s,4,1,!0);r.rotateX(Math.PI/2);const a=new ye({color:n?_e.redHot:this.look==="tactical"?16762490:_e.ink,transparent:!0,opacity:.9,fog:!1}),o=new Et(r,a);o.position.addVectors(t,e).multiplyScalar(.5),o.lookAt(e),this.scene.add(o),this.tracers.push({mesh:o,life:n?.14:.08,max:n?.14:.08})}impact(t,e,n,s=!0){const r=n?6:3;for(let a=0;a<r;a++)this.particle(t,n,2.5,e);if(n){for(let a=0;a<4;a++)this.particle(t,!1,3,e,this.mBlueP);this.spark(t,null,4,!0)}else s&&(this.spark(t,e,5,!1),this.puff(t,e));if(!n&&e){const a=this.decals[this.decalIdx++%this.decals.length];a.visible=!0,a.position.copy(t).addScaledVector(e,.012),a.lookAt(t.clone().add(e)),a.rotation.z=Math.random()*6,a.scale.setScalar(.7+Math.random()*.7)}}particle(t,e,n,s,r){if(this.particles.length>260)return;const a=new Et(this.gTetra[Math.random()*3|0],r??(e?this.mRedP:this.mInkP));a.position.copy(t);const o=new w((Math.random()-.5)*n,Math.random()*n,(Math.random()-.5)*n);s&&o.addScaledVector(s,n*.6),this.scene.add(a),this.particles.push({mesh:a,vel:o,spin:new w(Math.random()*9,Math.random()*9,0),life:.6+Math.random()*.4})}spark(t,e,n,s){for(let r=0;r<n;r++){if(this.particles.length>260)return;const a=new Et(this.gSpark,s||Math.random()<.35?this.mSparkHot:this.mSpark);a.position.copy(t);const o=new w(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize().multiplyScalar(4+Math.random()*5);e&&o.addScaledVector(e,4+Math.random()*3);const l=.09+Math.random()*.12,c=.6+Math.random()*.8;a.scale.set(1,1,c),this.scene.add(a),this.particles.push({mesh:a,vel:o,spin:new w,life:l,max:l,grav:9,drag:3,spark:!0,s0:c})}}puff(t,e){if(this.particles.length>260)return;const n=new ye({color:13617074,transparent:!0,opacity:.55,depthWrite:!1}),s=new Et(this.gPuff,n);s.position.copy(t),e&&s.position.addScaledVector(e,.05);const r=e?e.clone().multiplyScalar(.8):new w(0,.5,0);r.y+=.25,this.scene.add(s),this.particles.push({mesh:s,vel:r,spin:new w(1,2,0),life:.35,max:.35,grav:0,drag:4,puff:!0,s0:1})}render(t){for(let e=this.tracers.length-1;e>=0;e--){const n=this.tracers[e];n.life-=t,n.mesh.material.opacity=Math.max(0,n.life/n.max)*.9,n.life<=0&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.tracers.splice(e,1))}for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.vel.y-=(n.grav??12)*t,n.drag&&n.vel.multiplyScalar(Math.exp(-n.drag*t)),n.mesh.position.addScaledVector(n.vel,t),n.mesh.position.y<.02&&(n.mesh.position.y=.02,n.spark?n.vel.y=Math.abs(n.vel.y)*.3:n.vel.set(0,0,0)),n.spark){const s=Math.max(0,n.life/n.max);n.mesh.lookAt(n.mesh.position.x+n.vel.x,n.mesh.position.y+n.vel.y,n.mesh.position.z+n.vel.z),n.mesh.scale.set(s,s,n.s0*s)}else if(n.puff){const s=1-Math.max(0,n.life/n.max);n.mesh.scale.setScalar(1+s*2.2),n.mesh.material.opacity=.55*(1-s),n.mesh.rotation.x+=n.spin.x*t,n.mesh.rotation.y+=n.spin.y*t}else n.mesh.rotation.x+=n.spin.x*t,n.mesh.rotation.y+=n.spin.y*t;n.life<=0&&(this.scene.remove(n.mesh),n.puff&&n.mesh.material.dispose(),this.particles.splice(e,1))}this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.renderer.render(this.gunScene,this.gunCam)}}class Zx{constructor(){this.ctx=null,this.master=null,this.noise=null,this.volume=.7,this.shellT=0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const t=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const e=this.noise.getChannelData(0);for(let n=0;n<t;n++)e[n]=Math.random()*2-1}catch{this.ctx=null}}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}listener(t,e){const n=this.ctx;if(!n)return;const s=n.listener,r=-Math.sin(e),a=-Math.cos(e);s.positionX?(s.positionX.value=t.x,s.positionY.value=t.y,s.positionZ.value=t.z,s.forwardX.value=r,s.forwardY.value=0,s.forwardZ.value=a,s.upX.value=0,s.upY.value=1,s.upZ.value=0):(s.setPosition(t.x,t.y,t.z),s.setOrientation(r,0,a,0,1,0))}out(t){const e=this.ctx;if(!e||!this.master)return null;if(!t)return this.master;const n=e.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=3,n.rolloffFactor=.9,n.positionX.value=t.x,n.positionY.value=t.y,n.positionZ.value=t.z,n.connect(this.master),n}burst(t,e,n,s,r,a="bandpass"){const o=this.ctx,l=o.createBufferSource();l.buffer=this.noise;const c=o.createBiquadFilter();c.type=a,c.frequency.value=n,c.Q.value=s;const h=o.createGain(),u=o.currentTime;h.gain.setValueAtTime(r,u),h.gain.exponentialRampToValueAtTime(.001,u+e),l.connect(c).connect(h).connect(t),l.start(u,Math.random()*.5),l.stop(u+e+.02)}tone(t,e,n,s,r,a="sine",o=0){const l=this.ctx,c=l.createOscillator();c.type=a;const h=l.createGain(),u=l.currentTime+o;c.frequency.setValueAtTime(e,u),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),u+s),h.gain.setValueAtTime(1e-4,u),h.gain.linearRampToValueAtTime(r,u+.005),h.gain.exponentialRampToValueAtTime(1e-4,u+s),c.connect(h).connect(t),c.start(u),c.stop(u+s+.02)}shot(t,e="rifle"){const n=this.out(t);if(!n)return;if(e==="sniper"||e==="bot-sniper"){this.burst(n,.45,900,.5,1.4),this.burst(n,.1,5e3,1,.6,"highpass"),this.tone(n,80,30,.45,1.1,"triangle"),this.tone(n,500,380,.04,.15,"square",.55),this.tone(n,420,330,.04,.15,"square",.8);return}if(e==="pistol"){this.burst(n,.08,1700,.9,.55),this.tone(n,170,60,.08,.5,"triangle");return}if(e==="smg"){this.burst(n,.07,1900,.9,.45),this.tone(n,150,60,.06,.4,"triangle");return}if(e==="shotgun"){this.burst(n,.32,700,.6,1.3),this.burst(n,.08,3500,1,.5,"highpass"),this.tone(n,95,35,.3,1,"triangle"),this.tone(n,300,200,.05,.2,"square",.42),this.burst(n,.06,1800,2,.25,"bandpass");return}const s=e==="bot",r=.9+Math.random()*.2;this.burst(n,.11,(s?1500:1250)*r,.8,s?1.1:.6),this.burst(n,.04,4500,1.2,.3,"highpass"),this.tone(n,(s?160:130)*r,45,.1,s?.8:.55,"triangle"),s||(this.tone(n,70*r,38,.09,.35,"sine"),this.burst(n,.28,520,.6,.09,"lowpass"))}shell(t){const e=this.out();if(!e||!this.ctx)return;const n=this.ctx.currentTime;if(n-this.shellT<.14)return;this.shellT=n;const s=We.shellDelay+(t==="shotgun"?.27:0)+Math.random()*.12,r=t==="shotgun"?1700:t==="sniper"?2600:3300,a=t==="smg"||t==="rifle"?.035:.05,o=.92+Math.random()*.16;this.tone(e,r*o,r*o*.94,.05,a,"sine",s),this.tone(e,r*o*1.48,r*o*1.4,.035,a*.6,"sine",s),this.tone(e,r*o*1.03,r*o*.97,.035,a*.55,"sine",s+.09+Math.random()*.03)}dashAt(t){const e=this.out(t);e&&this.burst(e,.2,1200,.5,.6,"bandpass")}slideAt(t){const e=this.out(t);e&&this.burst(e,.35,900,.6,.5,"lowpass")}dash(){const t=this.out();t&&(this.burst(t,.22,1200,.5,.45,"bandpass"),this.tone(t,220,520,.12,.12,"sine"))}jump(){const t=this.out();t&&this.burst(t,.06,500,1,.25,"lowpass")}land(){const t=this.out();t&&(this.burst(t,.08,300,1,.5,"lowpass"),this.tone(t,70,40,.1,.3,"sine"))}swap(){const t=this.out();t&&(this.tone(t,700,600,.03,.15,"square"),this.tone(t,500,450,.04,.15,"square",.12))}hit(t=!1,e=!1){const n=this.out();n&&(this.burst(n,.05,900,1.2,.3,"lowpass"),this.tone(n,220,90,.06,.25,"sine"),e?(this.tone(n,2900,2600,.07,.28,"square"),this.tone(n,1900,1900,.09,.15,"sine",.02)):this.tone(n,1500+Math.random()*300,1300,.05,.22,"square"),t&&(this.tone(n,110,40,.35,.45,"sine",.02),this.burst(n,.3,300,.7,.25,"lowpass"),this.tone(n,660,660,.18,.25,"triangle",.06),this.tone(n,990,990,.3,.25,"triangle",.14)))}hurt(t=!1){const e=this.out();e&&(this.tone(e,t?120:90,40,.25,.8,"sine"),this.burst(e,.12,t?900:400,1,.5,"lowpass"))}whiz(t){const e=this.out(t);e&&this.burst(e,.09,3e3,3,.4)}step(t){const e=this.out(t);e&&this.burst(e,.05,700,1.5,.45,"lowpass")}impact(t){const e=this.out(t);e&&this.burst(e,.04,2500,2,.15)}reload(t="rifle"){const e=this.out();if(!e)return;if(t==="shotgun"){for(let s=0;s<4;s++)this.tone(e,800,700,.03,.15,"square",.25+s*.35);this.tone(e,300,200,.06,.2,"square",1.8);return}const n=(Jn[t]?.reload??1.85)/1.85;this.tone(e,600,500,.03,.2,"square",.2*n),this.tone(e,900,800,.03,.2,"square",1.1*n),this.tone(e,400,300,.04,.2,"square",1.55*n)}dry(){const t=this.out();t&&this.tone(t,1200,1100,.02,.15,"square")}beep(t=!1){const e=this.out();e&&this.tone(e,t?1320:660,t?1320:660,t?.3:.12,.25,"sine")}sting(t){const e=this.out();if(!e)return;(t?[523,659,784]:[392,330,262]).forEach((s,r)=>this.tone(e,s,s,.35,.22,"triangle",r*.12))}slide(){const t=this.out();t&&this.burst(t,.35,900,.6,.25,"lowpass")}}class Ps{constructor(t){this.def=t,this.cooldown=0,this.reloadT=0,this.burstLeft=0,this.ammo=t.mag}get mag(){return this.def.mag}get reloadTime(){return this.def.reload}get reloading(){return this.reloadT>0}refill(){this.ammo=this.def.mag,this.reloadT=0,this.cooldown=0}cancelReload(){this.reloadT=0,this.burstLeft=0}update(t){return this.cooldown=Math.max(0,this.cooldown-t),this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0)?(this.reloadT=0,this.ammo=this.def.mag,!0):!1}canFire(){return this.cooldown<=0&&this.reloadT<=0&&this.ammo>0}fire(t=this.def.fireInterval){this.ammo--,this.cooldown=t}startReload(){return this.reloadT>0||this.ammo>=this.def.mag?!1:(this.reloadT=this.def.reload,!0)}}const _s=Math.PI/180,uu={W:-16,C:0,E:16};function Ri(){return Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(2*Math.PI*Math.random())}function nr(i,t){let e=i-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}class Kx{constructor(t){this.brain=t,this.pos=new w,this.vel=new w,this.yaw=Math.PI,this.aimYaw=Math.PI,this.aimPitch=0,this.hp=100,this.maxHp=100,this.alive=!0,this.gun=new Ps(Jn.rifle),this.state="travel",this.tactic="HOLD",this.lane="C",this.spot=null,this.path=[],this.repathT=0,this.sees=!1,this.seeT=0,this.unseenT=99,this.reactT=0,this.lastSeen=new w,this.lastSeenTime=-99,this.lostSightPos=null,this.lostSightTime=-99,this.heardPos=null,this.heardTime=-99,this.holdPoint=null,this.holdUntil=0,this.stateT=0,this.strafeDir=1,this.strafeT=0,this.errYaw=0,this.errPitch=0,this.errT=0,this.aimHead=!1,this.shotsThisPeek=0,this.walkPhase=0,this.alert=0,this.deathT=0,this.dmgDealt=0,this.dmgTaken=0,this.intent="",this.predV=0,this.predConf=0,this.preaimed=!1,this.hist=[],this.thinkT=0,this.mech={wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!0},this.low=0,this.lean=0,this.leanWant=0,this.slideT=0,this.slideCd=0,this.dashT=0,this.dashCd=0,this.dashDir=new w,this.wallT=0,this.wallCd=0,this.wallSide=0,this.wallN=new w,this.moveEvent=null}get hpPct(){return this.hp/this.maxHp*100}rightVec(){return new w(Math.cos(this.aimYaw),0,-Math.sin(this.aimYaw))}eyeAt(t){const e=this.rightVec().multiplyScalar(.48*t);return new w(this.pos.x+e.x,this.pos.y+De.eye-.7*this.low-Math.abs(t)*.06,this.pos.z+e.z)}get eye(){return this.eyeAt(this.lean)}headCenter(){return this.eyeAt(this.lean)}bodyTop(){return this.pos.y+De.eye-De.headR-.7*this.low}onHit(t){if(this.alive)if(this.mech.dash&&this.dashCd<=0&&this.state==="combat"&&Math.random()<.6){const e=this.rightVec().multiplyScalar(Math.random()<.5?-1:1),n=this.pos.clone().addScaledVector(e,2);Ta(n.x,n.z)||e.multiplyScalar(-1),this.dashDir.copy(e),this.dashT=.16,this.dashCd=3.2,this.moveEvent="dash"}else this.mech.slide&&this.slideCd<=0&&this.hpPct<70&&Math.random()<.5&&this.startSlide()}startSlide(){if(Math.hypot(this.vel.x,this.vel.z)<2){const e=this.rightVec().multiplyScalar(this.strafeDir);this.vel.x=e.x*6,this.vel.z=e.z*6}this.slideT=.75,this.slideCd=2.5,this.moveEvent="slide"}reset(t){this.pos.copy(yx),this.vel.set(0,0,0),this.yaw=this.aimYaw=Math.PI,this.aimPitch=0,this.hp=this.maxHp=100,this.alive=!0,this.gun.refill(),this.sees=!1,this.seeT=0,this.unseenT=99,this.lostSightPos=null,this.heardPos=null,this.holdPoint=null,this.hist=[],this.deathT=0,this.dmgDealt=this.dmgTaken=0,this.shotsThisPeek=0,this.lastSeenTime=-99,this.alert=0,this.low=this.lean=this.leanWant=0,this.slideT=this.dashT=this.wallT=0,this.slideCd=this.dashCd=this.wallCd=0,this.startTactic(t)}startTactic(t){const e=this.brain;this.tactic=e.chooseTactic();const n=e.lanePred(),s=["W","C","E"];if(this.tactic==="HOLD"){let r;if(Math.random()<.75)r=s.sort((o,l)=>n[l]-n[o])[0];else{let o=Math.random();r="C";for(const l of["W","C","E"])if(o-=n[l],o<=0){r=l;break}}this.lane=r;const a=br.filter(o=>o.lane===r);this.spot=a[Math.floor(Math.random()*a.length)],this.goTo(this.spot.p),this.setState("travel",t)}else if(this.tactic==="FLANK")this.lane=["W","E","C"].sort((r,a)=>n[r]-n[a])[0],this.spot=null,this.goTo(new w(uu[this.lane],0,6)),this.setState("travel",t);else{this.spot=null;const r=this.guessPlayer(t);this.lane=Rc(r.x),this.goTo(r),this.setState("travel",t)}}setState(t,e){this.state=t,this.stateT=e}goTo(t){this.path=od(this.pos,t),this.repathT=0}guessPlayer(t){if(this.heardPos&&t-this.heardTime<5)return this.heardPos.clone();const e=t<10?0:t<25?1:2,n=this.brain.heatGuess(e);if(n)return n;const s=this.brain.lanePred();let r=Math.random(),a="C";for(const o of["W","C","E"])if(r-=s[o],r<=0){a=o;break}return new w(uu[a],0,Math.max(-4,Math.min(15,14-t*1.2)))}hear(t,e,n){this.alive&&(this.heardPos=new w(t.x+Ri()*e,0,t.z+Ri()*e),this.heardTime=n,!this.sees&&(this.state==="travel"||this.state==="hold")&&(this.holdPoint=new w(this.heardPos.x,1.4,this.heardPos.z),this.holdUntil=n+1.2))}update(t,e,n,s){if(!this.alive)return this.deathT+=t,null;this.gun.update(t);const r=this.brain.skill(),a=this.brain.overdrive();for(this.hist.push({t:e,p:n.pos.clone(),v:n.vel.clone(),h:n.height,lx:n.leanX,lz:n.leanZ,lean:n.lean});this.hist.length>2&&this.hist[0].t<e-.6;)this.hist.shift();const o=this.eye,l=n.headPos(),c=new w(n.pos.x,n.pos.y+n.height*.6,n.pos.z),h=new w().subVectors(c,o),u=h.length(),d=Math.atan2(-h.x,-h.z),p=Math.abs(nr(d,this.aimYaw))<De.fov/2*_s||u<2.5,g=n.alive&&(mn(o,l)||mn(o,c)),x=!s&&n.alive&&g&&p;if(x&&!this.sees){const F=new w(-Math.sin(this.aimYaw),0,-Math.cos(this.aimYaw)),K=new w(h.x,0,h.z).normalize();this.preaimed=F.dot(K)>Math.cos(12*_s);let it=.62-.36*r+Math.random()*.12;this.preaimed&&(it*=.55),this.reactT=Math.max(.19-.08*a,it*(1-.5*a)),this.seeT=0,this.shotsThisPeek=0;const rt=this.brain.leanRate();this.aimHead=Math.random()<.12+.33*r+(rt!==null&&rt>.3?.3:0),this.unseenT>2&&(this.brain.recordContact(n.pos.x,n.pos.z),this.brain.recordLean(Math.abs(n.lean)>.3)),this.lostSightPos&&e-this.lostSightTime<6&&e-this.lostSightTime>.6&&(this.brain.recordRepeek(this.lostSightPos.distanceTo(n.pos)<3.5),this.lostSightPos=null),this.brain.resetHistory(),this.setState("combat",e)}if(!x&&this.sees&&(this.lostSightPos=n.pos.clone(),this.lostSightTime=e,this.onLostSight(e,n)),this.sees=x,x?(this.seeT+=t,this.unseenT=0,this.lastSeen.copy(n.pos),this.lastSeenTime=e,this.reactT-=t):this.unseenT+=t,this.alert+=((x?1:this.unseenT<3?.5:.15)-this.alert)*Math.min(1,t*5),s)return this.vel.set(0,0,0),null;this.thinkT-=t,this.thinkT<=0&&(this.thinkT=.2,this.think(e,n,r));const m=this.movement(t,e,n,h,u),f=this.state==="combat"?De.walk:this.state==="hold"?0:De.run,b=30*t,M=m.x*f,_=m.z*f,L=M-this.vel.x,A=_-this.vel.z,R=Math.hypot(L,A);R<=b?(this.vel.x=M,this.vel.z=_):(this.vel.x+=L/R*b,this.vel.z+=A/R*b),this.slideCd=Math.max(0,this.slideCd-t),this.dashCd=Math.max(0,this.dashCd-t),this.wallCd=Math.max(0,this.wallCd-t);const D=Math.hypot(this.vel.x,this.vel.z)>De.run*.8;if(this.mech.slide&&this.slideT<=0&&this.slideCd<=0&&D&&(this.state==="chase"||this.state==="travel"&&this.intent==="hunt")){const F=this.pos.distanceTo(this.lastSeenTime>-50?this.lastSeen:n.pos);F>5&&F<16&&Math.random()<t*1.5&&this.startSlide()}if(this.slideT>0){this.slideT-=t;const F=Math.hypot(this.vel.x,this.vel.z)||1,K=Math.max(4,10.5*Math.min(1,this.slideT/.75+.35));this.vel.x=this.vel.x/F*K,this.vel.z=this.vel.z/F*K}if(this.dashT>0&&(this.dashT-=t,this.vel.x=this.dashDir.x*14,this.vel.z=this.dashDir.z*14),this.mech.wallrun&&this.wallT<=0&&this.wallCd<=0&&D&&this.state==="travel"&&this.pos.y<.05){const F=Jl(this.pos.x,this.pos.y,this.pos.z,De.radius+.75);if(F&&Math.random()<t*2.5){this.wallT=.9,this.wallCd=4;const K=new w(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.wallSide=F.x*K.x+F.z*K.z>0?-1:1,this.wallN.copy(F),this.moveEvent="wallrun"}}if(this.wallT>0){this.wallT-=t;const F=1-this.wallT/.9,K=Math.sin(F*Math.PI)*1.3;this.vel.y=(K-this.pos.y)/Math.max(t,.001),this.vel.x=this.vel.x*1.004-this.wallN.x*1.6,this.vel.z=this.vel.z*1.004-this.wallN.z*1.6,this.wallT<=0&&(this.vel.y=0)}else this.vel.y-=Ct.gravity*t;this.low+=((this.slideT>0?1:0)-this.low)*Math.min(1,t*12);const y=this.mech.lean&&Math.hypot(this.vel.x,this.vel.z)<2.5&&this.slideT<=0?this.leanWant:0;this.lean+=(y-this.lean)*Math.min(1,t*9),tc(this.pos,this.vel,t,De.radius,De.height-.7*this.low,this.wallT<=0,.45);const v=Math.hypot(this.vel.x,this.vel.z);this.walkPhase+=v*t*1.7,v>.5&&!x&&(this.yaw=Math.atan2(-this.vel.x,-this.vel.z));const C=this.aimTarget(e,n,x,r),z=new w().subVectors(C,o),T=Math.atan2(-z.x,-z.z)+this.errYaw,I=Math.atan2(z.y,Math.hypot(z.x,z.z))+this.errPitch,k=(x?240+360*r:230)*_s*t,N=nr(T,this.aimYaw);this.aimYaw+=Math.max(-k,Math.min(k,N*Math.min(1,t*(x?9+6*r:6))));const V=I-this.aimPitch;if(this.aimPitch+=Math.max(-k,Math.min(k,V*Math.min(1,t*10))),x?this.yaw+=nr(this.aimYaw,this.yaw)*Math.min(1,t*8):v<.5&&(this.yaw+=nr(this.aimYaw,this.yaw)*Math.min(1,t*4)),this.errT-=t,this.errT<=0){this.errT=.25+Math.random()*.2;const F=(.35+1.7*(1-r))*(1-.5*a)*_s*(u>20?1.15:1);this.errYaw=Ri()*F,this.errPitch=Ri()*F*.6}if(!this.gun.reloading&&this.gun.ammo===0&&this.gun.startReload(),!x&&this.unseenT>2&&this.gun.ammo<this.gun.mag*.5&&this.gun.startReload(),x&&this.reactT<=0&&this.gun.canFire()){const F=Math.abs(nr(T,this.aimYaw))+Math.abs(I-this.aimPitch),K=Math.max(1.2*_s,Math.atan2(.45,u));if(F<K){const it=Math.max(this.gun.def.burst?.1:this.gun.def.fireInterval,.1+(.03+Math.random()*.1)*(1.3-r));this.gun.fire(it),this.shotsThisPeek++;const rt=(.5+1.6*(1-r)+(v>1?.5:0))*(1-.5*a)*_s,Tt=new w(-Math.sin(this.aimYaw+Ri()*rt*.5)*Math.cos(this.aimPitch),Math.sin(this.aimPitch+Ri()*rt*.5),-Math.cos(this.aimYaw+Ri()*rt*.5)*Math.cos(this.aimPitch)).normalize();return{origin:o,dir:Tt}}}return null}onLostSight(t,e){const n=this.brain,s=n.retreatRate(),r=n.repeekRate();if(this.hpPct<=40&&e.hpPct>=this.hpPct){this.startRetreat(t,e);return}if(s!==null&&s>=.55&&e.hpPct<=65&&this.hpPct>=45){this.intent="chase",this.goTo(this.lastSeen),this.setState("chase",t);return}this.holdPoint=new w(this.lastSeen.x,this.lastSeen.y+this.holdY(),this.lastSeen.z);const a=r!==null&&r>=.55?3.2:1;this.holdUntil=t+a,this.intent=r!==null&&r>=.55?"holdAngle":"brief",this.setState("hold",t)}startRetreat(t,e){const n=new w(e.pos.x,e.pos.y+1.5,e.pos.z);let s=null,r=-1/0;for(let a=0;a<50;a++){const o=Math.random()*Math.PI*2,l=3+Math.random()*8,c=new w(this.pos.x+Math.cos(o)*l,0,this.pos.z+Math.sin(o)*l);if(!Ta(c.x,c.z))continue;const h=new w(c.x,1.5,c.z);if(mn(n,h))continue;const u=c.distanceTo(e.pos)*.5-c.distanceTo(this.pos);u>r&&(r=u,s=c)}s&&(this.goTo(s),this.intent="retreat",this.setState("retreat",t))}decideLean(t){if(!this.mech.lean||!t){this.leanWant=0;return}if(mn(this.eyeAt(0),t)){this.leanWant=this.state==="combat"&&this.hpPct<60?this.strafeDir>0?.6:-.6:0;return}mn(this.eyeAt(1),t)?this.leanWant=1:mn(this.eyeAt(-1),t)?this.leanWant=-1:this.leanWant=0}think(t,e,n){const s=this.brain,r=e.headPos();if(this.state==="combat"||this.state==="hold"){const a=this.state==="combat"||this.unseenT<1?r:this.holdPoint||(this.spot?this.spot.look:null);this.decideLean(a)}else this.leanWant=0;if(this.state==="combat"&&this.sees){const a=s.avgFireDelay(),o=s.retreatRate(),l=o!==null&&o<=.3?55:35;if(this.hpPct<=l&&e.hpPct>this.hpPct+15){this.startRetreat(t,e);return}if(a!==null&&a<.4&&this.shotsThisPeek>=3&&this.seeT>1.2){this.startRetreat(t,e);return}return}if(this.state==="hold"&&this.holdPoint&&t>this.holdUntil&&this.intent!=="ambush"){this.holdPoint=null,this.intent="search",this.goTo(this.lastSeenTime>-50?this.lastSeen:this.guessPlayer(t)),this.setState("search",t);return}if(this.state==="retreat"&&this.path.length===0){this.holdPoint=this.lastSeenTime>-50?new w(this.lastSeen.x,this.lastSeen.y+this.holdY(),this.lastSeen.z):null,this.holdUntil=t+2.5,this.intent="holdAngle",this.setState("hold",t);return}if(this.state==="travel"&&this.path.length===0){if(this.tactic==="HOLD"&&this.spot){this.intent="ambush",this.holdPoint=null,this.setState("hold",t);return}this.intent="hunt",this.goTo(this.guessPlayer(t));return}if(this.state==="hold"&&this.intent==="ambush"&&t-this.stateT>20){this.intent="hunt",this.goTo(this.guessPlayer(t)),this.setState("travel",t);return}if(this.state==="search"||this.state==="chase"){this.path.length===0&&(this.intent="hunt",this.goTo(this.guessPlayer(t)),this.setState("travel",t));return}this.state==="travel"&&this.tactic!=="HOLD"&&(this.repathT+=.2,this.repathT>3&&this.intent==="hunt"&&this.goTo(this.guessPlayer(t))),(this.state==="travel"||this.state==="hold"&&this.intent==="ambush"&&t-this.stateT>6)&&this.heardPos&&t-this.heardTime<.3&&(this.intent="hunt",this.goTo(this.heardPos),this.setState("travel",t))}followPath(){for(;this.path.length;){const t=this.path[0],e=t.x-this.pos.x,n=t.z-this.pos.z,s=Math.hypot(e,n);if(s<.45){this.path.shift();continue}return new w(e/s,0,n/s)}return new w}movement(t,e,n,s,r){if(this.state==="combat"){this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.35+Math.random()*.6,this.strafeDir=Math.random()<.5?-1:1);const a=new w(s.x,0,s.z).normalize(),o=new w(-a.z,0,a.x).multiplyScalar(this.strafeDir);let l=0;this.tactic==="RUSH"||n.hpPct<=50?l=r>7?.7:0:r>26?l=.6:r<4&&(l=-.5);const c=this.brain.weaponHabit();n.gun.def.id==="shotgun"||c.n>=30&&c.shotShare>=.35?r<13&&(l=-.9):c.n>=30&&c.rifleAvg>18&&r>10&&this.hpPct>50&&(l=Math.max(l,.5));const h=this.gun.def.id;h==="shotgun"?l=r>5?.9:0:h==="smg"?l=r>10?.7:l:h==="sniper"&&(l=r<16?-.8:0);const u=o.addScaledVector(a,l),d=this.pos.clone().addScaledVector(u.clone().normalize(),.8);return Ta(d.x,d.z)||(this.strafeDir*=-1,this.strafeT=.4),this.unseenT>.8&&(this.setState("search",e),this.goTo(this.lastSeen)),u.lengthSq()>0?u.normalize():u}return this.state==="hold"?new w:this.followPath()}aimTarget(t,e,n,s){if(this.predV=0,this.predConf=0,n){const o=De.perceptionLag;let l=this.hist[0];for(const R of this.hist)if(R.t<=t-o)l=R;else break;const c=l.p.clone(),h=this.eye,u=new w(c.x-h.x,0,c.z-h.z).normalize(),d=new w(u.z,0,-u.x),p=l.v.dot(d),{v:g,conf:x}=this.brain.expectedLateral(),m=x*(.45+.55*s);this.predV=g,this.predConf=m;const f=o+.1,b=.1+.25*s,M=(1-m)*p*b+m*g*Ct.walk*.85;c.addScaledVector(d,M*f);const _=l.v.dot(u);c.addScaledVector(u,_*f*b);const L=this.brain.symShare("C"),A=L.total>15&&L.share>.22?.08:0;return Math.abs(l.lean)>.3?(c.x+=l.lx,c.z+=l.lz,c.y+=l.h-.15-Math.abs(l.lean)*.06):c.y+=this.aimHead?l.h-.15:l.h*(.62-A),c}if(this.holdPoint&&(this.state==="hold"||t<this.holdUntil))return this.holdPoint;if(this.state==="hold"&&this.intent==="ambush"&&this.spot){const o=this.eye,l=this.brain.bestContactFrom(this.pos,c=>mn(o,c));return l?l.p:this.spot.look}const r=this.eye;if(this.state!=="chase"){const o=this.brain.bestContactFrom(this.pos,l=>l.distanceTo(r)<22&&mn(r,l));if(o&&o.w>1.2)return o.p}return Math.hypot(this.vel.x,this.vel.z)>.5?new w(this.pos.x+this.vel.x*3,1.5,this.pos.z+this.vel.z*3):new w(this.pos.x-Math.sin(this.aimYaw)*5,1.5,this.pos.z-Math.cos(this.aimYaw)*5)}holdY(){const t=this.brain.leanRate();return t!==null&&t>.3?1.55:1.3}intentLabel(t){const e={ambush:["pusuda bekliyor","waiting in ambush"],hunt:["seni arıyor","hunting you"],chase:["peşinde","chasing you"],holdAngle:["köşeyi tutuyor","holding the corner"],brief:["köşeyi tutuyor","holding the corner"],retreat:["siper değiştiriyor","repositioning"],search:["son gördüğü yere gidiyor","checking last sighting"],travel:["yerleşiyor","moving into position"]};let n=this.intent;if(this.state==="combat")return t==="tr"?"çatışmada":"engaging";this.state==="travel"&&(n===""||n==="ambush")&&(n="travel");const s=e[n]||e.travel;return t==="tr"?s[0]:s[1]}}class jx{constructor(){this.pos=new w,this.vel=new w,this.yaw=0,this.pitch=0,this.height=Ct.standHeight,this.grounded=!0,this.crouching=!1,this.sliding=!1,this.slideT=0,this.slideCd=0,this.sprinting=!1,this.coyote=0,this.ads=0,this.hp=Ct.maxHp,this.maxHp=Ct.maxHp,this.alive=!0,this.recoil=0,this.recoilYaw=0,this.guns=[new Ps(Jn.rifle),new Ps(Jn.shotgun)],this.cur=0,this.switchT=0,this.bob=0,this.landKick=0,this.sens=.0022,this.airTime=0,this.dashT=0,this.dashCd=0,this.airDashUsed=!1,this.wallrun=!1,this.wallT=0,this.wallN=new w,this.wallCd=0,this.lastWallN=new w,this.roll=0,this.lookDX=0,this.lookDY=0,this.event=null,this.mech={wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!0},this.adsSensMul=.6,this.lean=0,this.leanAmt=0,this.leanX=0,this.leanZ=0,this.justLanded=0,this.fxLand=0,this.fxJump=0}get gun(){return this.guns[this.cur]}reset(){this.pos.copy(_x),this.vel.set(0,0,0),this.yaw=0,this.pitch=0,this.height=Ct.standHeight,this.crouching=this.sliding=this.sprinting=this.wallrun=!1,this.hp=this.maxHp=Ct.maxHp,this.alive=!0,this.recoil=this.recoilYaw=0,this.ads=0,this.dashT=this.dashCd=0,this.switchT=0,this.lean=this.leanX=this.leanZ=0,this.leanAmt=0,this.roll=0,this.fxLand=this.fxJump=0,this.cur=0;for(const t of this.guns)t.refill()}get eye(){return new w(this.pos.x+this.leanX,this.pos.y+this.height-.12-Math.abs(this.lean)*pi.drop,this.pos.z+this.leanZ)}headPos(){return new w(this.pos.x+this.leanX,this.pos.y+this.height-.15-Math.abs(this.lean)*pi.drop,this.pos.z+this.leanZ)}forward(t=new w){const e=this.pitch+this.recoil*Math.PI/180,n=this.yaw+this.recoilYaw*Math.PI/180,s=Math.cos(e);return t.set(-Math.sin(n)*s,Math.sin(e),-Math.cos(n)*s)}lookScale(){return this.sens*(1-(1-this.adsSensMul)*this.ads)}get hpPct(){return this.hp/this.maxHp*100}horizSpeed(){return Math.hypot(this.vel.x,this.vel.z)}spread(){const t=this.gun.def,e=this.horizSpeed();let n=t.hipSpread+(t.adsSpread-t.hipSpread)*this.ads;return n+=t.moveSpread*Math.min(1,e/Ct.sprint)*(1-.6*this.ads),!this.grounded&&!this.wallrun&&(n+=t.airSpread),(this.sliding||this.wallrun)&&(n+=t.slideSpread*(1-.5*this.ads)),this.crouching&&!this.sliding&&(n*=.8),n}setLoadout(t){this.guns=t.map(e=>new Ps(Jn[e])),this.cur=0}switchTo(t){return t>=this.guns.length||t===this.cur||this.switchT>0?!1:(this.gun.cancelReload(),this.cur=t,this.switchT=this.gun.def.swapTime??.32,!0)}update(t,e,n){this.event=null;const s=this.lookScale();if(this.yaw-=e.lookX*s,this.pitch-=e.lookY*s,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch)),this.lookDX+=(e.lookX-this.lookDX)*Math.min(1,t*20),this.lookDY+=(e.lookY-this.lookDY)*Math.min(1,t*20),this.recoil=Math.max(0,this.recoil-t*(5+this.recoil*7)),this.recoilYaw*=Math.max(0,1-t*8),this.landKick=Math.max(0,this.landKick-t*4),this.switchT=Math.max(0,this.switchT-t),!this.alive){this.vel.x*=.9,this.vel.z*=.9,this.vel.y-=Ct.gravity*t;const y=tc(this.pos,this.vel,t,Ct.radius,.5,this.grounded,0);this.grounded=y.grounded,this.height=Math.max(.35,this.height-t*3),this.roll+=(.35-this.roll)*Math.min(1,t*3);return}let r=n?0:e.fwd,a=n?0:e.right;const o=Math.hypot(r,a);o>1&&(r/=o,a/=o);const l=Math.sin(this.yaw),c=Math.cos(this.yaw),h=-l*r+c*a,u=-c*r-l*a,d=this.gun.def,p=e.ads&&!this.gun.reloading&&!n&&this.switchT<=0;if(this.ads+=((p?1:0)-this.ads)*Math.min(1,t/(d.adsTime*.45)),this.sprinting=!n&&e.sprint&&r>.3&&!p&&!this.crouching&&this.grounded&&!this.sliding,this.slideCd=Math.max(0,this.slideCd-t),this.dashCd=Math.max(0,this.dashCd-t),this.wallCd=Math.max(0,this.wallCd-t),this.grounded&&(this.airDashUsed=!1,this.lastWallN.set(0,0,0)),!n&&this.mech.dash&&e.dashPressed&&this.dashCd<=0&&!(this.airDashUsed&&!this.grounded)){let y=h,v=u;o<.1&&(y=-l,v=-c);const C=Math.hypot(y,v)||1,z=Math.max(Ct.dashSpeed,this.horizSpeed());this.vel.x=y/C*z,this.vel.z=v/C*z,this.grounded||(this.vel.y=Math.max(this.vel.y,.5),this.airDashUsed=!0),this.dashT=Ct.dashTime,this.dashCd=Ct.dashCooldown,this.wallrun=!1,this.event="dash"}this.dashT>0&&(this.dashT-=t);const g=this.horizSpeed();this.justLanded=Math.max(0,this.justLanded-t);const x=this.grounded&&!this.sliding&&this.slideCd<=0&&g>Ct.walk*.9;if(!n&&this.mech.slide&&x&&(e.crouchPressed||e.crouch&&this.justLanded>0&&g>Ct.walk+1)){this.sliding=!0,this.slideT=Ct.slideTime;const y=Math.min(Ct.maxSpeed,g>=Ct.slideSpeed-.5?this.mech.slideHop?g+Ct.slideBonus:Ct.slideSpeed:Math.max(g,Ct.slideSpeed)),v=g||1;this.vel.x=this.vel.x/v*y,this.vel.z=this.vel.z/v*y,this.sprinting=!1,this.event="slide"}const m=!n&&e.crouch;let f=Ct.standHeight;if(this.sliding?f=Ct.slideHeight:m&&(f=Ct.crouchHeight),f>this.height&&rr(this.pos.x,this.pos.y,this.pos.z,Ct.radius,f)&&(f=this.height),this.crouching=!this.sliding&&f<Ct.standHeight-.1,this.height+=(f-this.height)*Math.min(1,t*14),this.mech.wallrun&&!this.grounded&&!this.wallrun&&!n&&this.airTime>.06&&r>.2&&this.wallCd<=0&&this.horizSpeed()>5){const y=Jl(this.pos.x,this.pos.y,this.pos.z,Ct.radius);if(y&&!y.equals(this.lastWallN)){const v=this.vel.x*y.x+this.vel.z*y.z,C=this.vel.x-v*y.x,z=this.vel.z-v*y.z,T=Math.hypot(C,z);if(T>2.5){const I=Math.min(Ct.maxSpeed,Math.max(T,Ct.wallrunMinSpeed));this.vel.x=C/T*I,this.vel.z=z/T*I,this.vel.y=Math.min(2.4,Math.max(this.vel.y,1.2)),this.wallrun=!0,this.wallT=Ct.wallrunTime,this.wallN.copy(y),this.lastWallN.copy(y),this.sliding=!1,this.airDashUsed=!1,this.event="wallrun"}}}if(this.grounded?this.coyote=Ct.coyote:this.coyote-=t,!n&&e.jumpPressed){if(this.wallrun){const y=this.horizSpeed();this.vel.x=this.vel.x/(y||1)*y*.95+this.wallN.x*Ct.wallJumpOut,this.vel.z=this.vel.z/(y||1)*y*.95+this.wallN.z*Ct.wallJumpOut,this.vel.y=Ct.wallJumpUp,this.wallrun=!1,this.wallCd=.25,this.event="walljump"}else if(this.coyote>0){if(this.vel.y=Ct.jumpVel,this.coyote=0,this.grounded=!1,this.sliding&&(this.sliding=!1,this.slideCd=.12,!this.mech.slideHop)){const y=this.horizSpeed();y>Ct.sprint&&(this.vel.x*=Ct.sprint/y,this.vel.z*=Ct.sprint/y)}this.event="jump",this.fxJump=1}}if(this.wallrun){this.wallT-=t;const y=Jl(this.pos.x,this.pos.y,this.pos.z,Ct.radius+.1,1);this.wallT<=0||!y||!y.equals(this.wallN)||r<=0||this.grounded?(this.wallrun=!1,this.wallCd=.35):(this.vel.y-=Ct.wallrunGravity*t,this.vel.x-=this.wallN.x*2*t,this.vel.z-=this.wallN.z*2*t)}else if(this.sliding){this.slideT-=t;const y=this.horizSpeed(),v=Math.max(0,y-Ct.slideFriction*t*(1+y*.12));y>0&&(this.vel.x*=v/y,this.vel.z*=v/y),this.vel.x+=h*t*7,this.vel.z+=u*t*7,(this.slideT<=0||v<Ct.crouch)&&(this.sliding=!1,this.slideCd=Ct.slideCooldown)}else if(!(this.dashT>0)){let y=Ct.walk;this.sprinting&&(y=Ct.sprint),this.crouching&&(y=Ct.crouch),this.ads>.5&&(y=Math.min(y,Ct.ads)),this.gun.reloading&&!this.sprinting&&(y*=.92),y*=1-(1-pi.moveMul)*Math.abs(this.lean);const v=this.horizSpeed();if(this.grounded)if(v>y+.3){const C=Math.max(y,v-Ct.overspeedDecel*t*(o>0?1:2.5));let z=this.vel.x/v,T=this.vel.z/v;if(o>0){z+=h*t*6,T+=u*t*6;const I=Math.hypot(z,T)||1;z/=I,T/=I}this.vel.x=z*C,this.vel.z=T*C}else{const C=h*y,z=u*y,T=(o>0?Ct.groundAccel:Ct.friction*6)*t,I=C-this.vel.x,k=z-this.vel.z,N=Math.hypot(I,k);N<=T?(this.vel.x=C,this.vel.z=z):(this.vel.x+=I/N*T,this.vel.z+=k/N*T)}else if(o>0){this.vel.x+=h*Ct.airAccel*t,this.vel.z+=u*Ct.airAccel*t;const C=this.horizSpeed(),z=Math.max(v,y);C>z&&(this.vel.x*=z/C,this.vel.z*=z/C)}}this.wallrun||(this.vel.y-=Ct.gravity*t);const b=this.horizSpeed();b>Ct.maxSpeed&&(this.vel.x*=Ct.maxSpeed/b,this.vel.z*=Ct.maxSpeed/b);const M=!this.grounded,_=this.vel.y,L=tc(this.pos,this.vel,t,Ct.radius,this.height,this.grounded,Ct.stepHeight);this.grounded=L.grounded,this.grounded&&(this.wallrun=!1),this.grounded&&M&&this.airTime>.2&&(this.justLanded=.15),this.grounded&&M&&_<-4&&(this.landKick=Math.min(1,-_/14),this.fxLand=Math.max(this.fxLand,Math.min(1,(-_-3)/11)),this.event||(this.event="land")),this.grounded?this.airTime=0:this.airTime+=t;const A=this.mech.lean&&!n&&this.grounded&&!this.sliding&&!this.sprinting?e.lean:0;this.lean+=(A-this.lean)*Math.min(1,t*pi.speed),Math.abs(this.lean)<.002&&A===0&&(this.lean=0);{const y=Math.cos(this.yaw),v=-Math.sin(this.yaw);let C=pi.offset*this.lean;if(C!==0){const z=Math.sign(C),T=new w(y*z,0,v*z),I=this.pos.y+this.height-.12-Math.abs(this.lean)*pi.drop;for(const k of[I,I-.35]){const N=Ql(new w(this.pos.x,k,this.pos.z),T,Math.abs(C)+.2);N&&(C=z*Math.min(Math.abs(C),Math.max(0,N.t-.2)))}}this.leanAmt=Math.abs(C)<Math.abs(this.leanAmt)||Math.sign(C)!==Math.sign(this.leanAmt)?C:this.leanAmt+(C-this.leanAmt)*Math.min(1,t*18),this.leanX=y*this.leanAmt,this.leanZ=v*this.leanAmt}let R=-this.lean*pi.roll;if(this.sliding&&(R=-.07),this.wallrun){const y=Math.cos(this.yaw),v=-Math.sin(this.yaw);R=(this.wallN.x*y+this.wallN.z*v)*.16}this.roll+=(R-this.roll)*Math.min(1,t*9);const D=this.horizSpeed();this.grounded&&!this.sliding&&D>.5&&(this.bob+=t*D*1.35),this.wallrun&&(this.bob+=t*D*1.5)}}const fd="gozcu.rekor.v1";function pd(){try{return JSON.parse(localStorage.getItem(fd)||"{}")}catch{return{}}}const ys={min:new w,max:new w};function Jx(){return Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(2*Math.PI*Math.random())}function du(i,t){if(t<=i.falloffStart)return 1;if(t>=i.falloffEnd)return i.minDmgMul;const e=(t-i.falloffStart)/(i.falloffEnd-i.falloffStart);return 1+(i.minDmgMul-1)*e}class Qx{constructor(t,e,n,s){this.brain=t,this.view=e,this.sfx=n,this.ev=s,this.player=new jx,this.phase="menu",this.phaseT=0,this.roundT=0,this.round=0,this.pScore=0,this.bScore=0,this.timeScale=1,this.slowT=0,this.map="avlu",this.mode="classic",this.loadout=["rifle","shotgun"],this.lives=3,this.roundWeapon="rifle",this.stats=this.freshStats(),this.death=null,this.roundBShots=0,this.roundBHits=0,this.symT=0,this.laneDone=!1,this.pSees=!1,this.pUnseenT=99,this.fireDelayStart=null,this.retreatCheck=null,this.stepT=0,this.hearT=0,this.lastCount=-1,this.lastInsights=!1,this.bot=new Kx(t)}freshStats(){return{pShots:0,pHits:0,pHeads:0,bShots:0,bHits:0,roundsBotHitRate:[]}}setMap(t){this.map=t,rd(t),this.brain.setMap(t),this.view.buildMap()}get endless(){return jl.find(t=>t.id===this.mode).endless}startMatch(t=this.map,e=this.mode,n=this.loadout){t!==this.map&&this.setMap(t),this.mode=e,this.loadout=n,this.lives=3,this.round=0,this.pScore=this.bScore=0,this.stats=this.freshStats(),this.nextRound()}nextRound(){this.round++,this.mode==="rotation"?(this.roundWeapon=za[Math.floor(Math.random()*za.length)],this.player.setLoadout([this.roundWeapon]),this.bot.gun=new Ps(Jn[this.roundWeapon])):(this.player.setLoadout(this.loadout),this.bot.gun=new Ps(Jn.rifle)),this.brain.modeBonus=this.mode==="streak"?this.pScore*.07:this.mode==="lives"?this.pScore*.04:null,this.player.reset(),this.bot.reset(0),this.mode==="oneshot"&&(this.player.hp=this.player.maxHp=1,this.bot.hp=this.bot.maxHp=1),this.view.resetRound(),this.roundT=0,this.laneDone=!1,this.symT=0,this.pSees=!1,this.pUnseenT=99,this.fireDelayStart=null,this.retreatCheck=null,this.death=null,this.roundBShots=this.roundBHits=0,this.timeScale=1,this.setPhase("countdown"),this.lastCount=-1,this.ev.roundStart(this.round)}setPhase(t){this.phase=t,this.phaseT=0}get frozen(){return this.phase!=="live"}step(t,e){if(this.phase==="menu"||this.phase==="matchEnd")return;this.phaseT+=t,this.slowT>0&&(this.slowT-=t,this.slowT<=0&&(this.timeScale=1));const n=t*this.timeScale;if(this.phase==="countdown"){const a=Math.ceil(Di.countdown-this.phaseT);a!==this.lastCount&&(this.lastCount=a,a>0&&(this.ev.countdown(a),this.sfx.beep(!1))),this.phaseT>=Di.countdown&&(this.setPhase("live"),this.ev.countdown(0),this.sfx.beep(!0))}const s=this.player;switch(s.update(n,e,this.frozen),s.event){case"slide":this.sfx.slide();break;case"dash":this.sfx.dash();break;case"wallrun":this.sfx.slide();break;case"walljump":case"jump":this.sfx.jump();break;case"land":this.sfx.land();break}for(let a=0;a<s.guns.length;a++)a===s.cur?s.guns[a].update(n):s.guns[a].cooldown=Math.max(0,s.guns[a].cooldown-n);if(this.phase==="live"&&s.alive){if(e.weaponSlot>=0){const l=e.weaponSlot===2?1-s.cur:e.weaponSlot;s.switchTo(l)&&this.sfx.swap()}e.reloadPressed&&s.switchT<=0&&s.gun.startReload()&&this.sfx.reload(s.gun.def.id);const a=s.gun.def,o=s.gun;a.burst?(e.firePressed&&o.burstLeft===0&&s.switchT<=0&&(o.canFire()?o.burstLeft=a.burst:this.playerFire()),o.burstLeft>0&&o.cooldown<=0&&(o.ammo<=0||o.reloading?o.burstLeft=0:(o.burstLeft--,this.playerFire(o.burstLeft>0?a.burstGap:a.fireInterval)))):(a.auto&&e.fireHeld||e.firePressed)&&s.switchT<=0&&this.playerFire(),this.roundT+=n}const r=this.bot.update(n,this.roundT,s,this.frozen||!s.alive);if(this.bot.moveEvent&&this.bot.pos.distanceTo(s.pos)<25){const a=this.bot.pos.clone().setY(.3);this.bot.moveEvent==="dash"?this.sfx.dashAt(a):this.sfx.slideAt(a)}if(this.bot.moveEvent=null,r&&this.phase==="live"&&this.botFire(r.origin,r.dir),this.phase==="live"){this.observe(n);const a=Math.hypot(this.bot.vel.x,this.bot.vel.z);if(this.stepT-=n,this.bot.alive&&a>2.5&&this.stepT<=0&&(this.stepT=a>6?.3:.42,this.bot.pos.distanceTo(s.pos)<24&&this.sfx.step(this.bot.pos.clone().setY(.2))),this.roundT>=Di.roundTime){const o=s.hp>this.bot.hp?!0:s.hp<this.bot.hp?!1:null;this.endRound(o,"time")}}if(this.phase==="roundEnd"&&this.phaseT>=Di.roundEnd+(this.lastInsights?1.2:0)+(this.death?.8:0))if(this.matchOver()){this.setPhase("matchEnd"),this.brain.endMatch(),this.brain.modeBonus=null;const a=this.endless,o=pd(),l=o[this.mode]||0,c=a&&this.pScore>l;if(c){o[this.mode]=this.pScore;try{localStorage.setItem(fd,JSON.stringify(o))}catch{}}this.ev.matchEnd(a?this.pScore>0:this.pScore>this.bScore,this.stats,{mode:this.mode,endless:a,score:this.pScore,best:Math.max(l,this.pScore),newRecord:c})}else this.nextRound()}matchOver(){return this.mode==="streak"?this.bScore>0:this.mode==="lives"?this.lives<=0:this.pScore>=Di.winRounds||this.bScore>=Di.winRounds}endRound(t,e){if(this.phase!=="live")return;this.setPhase("roundEnd"),t===!0?this.pScore++:t===!1&&(this.bScore++,this.lives--);const n=this.bot,s=t===!1?1:t===null?.5:n.dmgDealt/Math.max(1,n.dmgDealt+n.dmgTaken)*.6;this.brain.rewardTactic(n.tactic,s),this.brain.endRound(t),this.stats.roundsBotHitRate.push(this.roundBShots?this.roundBHits/this.roundBShots:0);const r=this.brain.freshInsights(2);this.lastInsights=r.length>0,this.slowT=e==="time"?0:1.1,this.timeScale=e==="time"?1:.25,this.sfx.sting(t!==!1),this.ev.roundEnd({round:this.round,playerWon:t,reason:e,tactic:n.tactic,lane:n.lane,insights:r,pScore:this.pScore,bScore:this.bScore,death:e==="death"?this.death:null})}playerFire(t){const e=this.player,n=e.gun,s=n.def;if(!n.canFire()){n.ammo===0&&!n.reloading&&n.cooldown<=0&&(this.sfx.dry(),n.startReload()&&this.sfx.reload(s.id));return}n.fire(t),this.stats.pShots++;const r=e.eye.add(this.view.eyeOffset),a=e.forward(),o=e.spread()*Math.PI/180,l=this.bot;this.brain.recordWeaponUse(s.id,r.distanceTo(l.pos)),e.recoil+=s.recoil*(1-.4*e.ads)*(.85+Math.random()*.3),e.recoilYaw+=Jx()*s.recoilYaw*(1-.4*e.ads),this.view.muzzleFlash(s.id),this.view.punch(s.recoil,e.ads),this.view.addShake(s.id==="shotgun"?.4:s.id==="sniper"?.35:.06),this.sfx.shot(void 0,s.id),this.sfx.shell(s.id),this.brain.setWeapon(s.id),this.bot.hear(e.pos,1.5,this.roundT),this.fireDelayStart!==null&&(this.brain.recordFireDelay(this.roundT-this.fireDelayStart),this.fireDelayStart=null);const c=new w(0,1,0),h=new w().crossVectors(a,c).normalize(),u=new w().crossVectors(h,a).normalize();let d=0,p=!1,g=null;const x=this.view.muzzleWorld(e.ads);for(let m=0;m<s.pellets;m++){const f=a.clone(),b=Math.random()*Math.PI*2,M=Math.sqrt(Math.random())*Math.tan(o/2);f.addScaledVector(h,Math.cos(b)*M).addScaledVector(u,Math.sin(b)*M).normalize();const _=Ql(r,f,s.range);let L=_?_.t:s.range,A=null;if(l.alive){const D=Jh(r,f,l.headCenter(),De.headR,L);D!==null&&(A="head",L=D),ys.min.set(l.pos.x-De.radius,l.pos.y,l.pos.z-De.radius),ys.max.set(l.pos.x+De.radius,l.bodyTop(),l.pos.z+De.radius);const y=Oa(r,f,ys,L);y&&y.t<L&&(A="body",L=y.t)}const R=r.clone().addScaledVector(f,L);if((m<3||s.pellets===1)&&this.view.tracer(x,R,!1),A){const D=(A==="head"?s.headDmg:s.bodyDmg)*du(s,L);d+=D,A==="head"&&(p=!0),g=R,m<4&&this.view.impact(R,null,!0)}else _&&(this.view.impact(R,_.normal,!1,m<3),m===0&&R.distanceTo(l.pos)<6&&this.sfx.impact(R))}if(d>0&&g){const m=this.mode==="oneshot"?Math.max(1,Math.round(d)):Math.round(d);l.hp-=m,l.dmgTaken+=m,this.stats.pHits++,p&&this.stats.pHeads++,this.view.botHit(a,p,l.yaw,Math.min(1.6,.5+m/40));const f=l.hp<=0;this.sfx.hit(f,p),this.ev.hitMarker(f,p),this.ev.damageNumber(g,m,p,f),l.hear(e.pos,.6,this.roundT),l.onHit(this.roundT),f&&(l.alive=!1,this.endRound(!0,"kill"))}n.ammo===0&&n.startReload()&&this.sfx.reload(s.id)}botFire(t,e){const n=this.player,s=this.bot,r=s.gun.def;this.stats.bShots++,this.roundBShots++,this.sfx.shot(t,r.id==="sniper"?"bot-sniper":"bot");const a=Ql(t,e,r.range);let o=a?a.t:r.range,l=null;const c=n.headPos(),h=Jh(t,e,c,.2,o);h!==null&&(l="head",o=h),ys.min.set(n.pos.x-.32,n.pos.y,n.pos.z-.32),ys.max.set(n.pos.x+.32,n.pos.y+n.height-.33,n.pos.z+.32);const u=Oa(t,e,ys,o);u&&u.t<o&&(l="body",o=u.t);const d=t.clone().addScaledVector(e,o),p=t.clone().add(new w(-Math.sin(s.aimYaw-.35)*.5,-.12,-Math.cos(s.aimYaw-.35)*.5));if(this.view.tracer(this.view.botMuzzle()??p,d,!0),l&&n.alive){let g=Math.round((l==="head"?r.headDmg:r.bodyDmg)*du(r,o));r.pellets>1&&(g=Math.round(g*r.pellets*Math.max(.15,Math.min(.85,1.1-o/14)))),n.hp=Math.max(0,n.hp-g),s.dmgDealt+=g,this.stats.bHits++,this.roundBHits++,this.sfx.hurt(l==="head"),this.view.addShake(l==="head"?.7:.45);const x=Math.atan2(-(s.pos.x-n.pos.x),-(s.pos.z-n.pos.z));this.ev.damaged(x-n.yaw,n.hp),n.hp<=65&&n.hp>0&&!this.retreatCheck&&(this.retreatCheck={t:this.roundT,d:n.pos.distanceTo(s.pos)}),n.hp<=0&&(n.alive=!1,this.death={dist:t.distanceTo(n.pos),head:l==="head",predV:s.predV,predConf:s.predConf,botHp:Math.max(0,s.hp)},this.endRound(!1,"death"))}else{a&&this.view.impact(d,a.normal,!1);const x=new w().subVectors(n.eye,t).dot(e);if(x>0&&x<o+1){const m=t.clone().addScaledVector(e,x);m.distanceTo(n.eye)<1.6&&this.sfx.whiz(m)}}}observe(t){const e=this.player,n=this.bot,s=this.brain;if(!e.alive||!n.alive)return;s.setWeapon(e.gun.def.id);const r=this.roundT<10?0:this.roundT<25?1:2;if(s.recordPosition(e.pos.x,e.pos.z,r,t),!this.laneDone&&e.pos.z<9&&(this.laneDone=!0,s.recordLane(Rc(e.pos.x))),n.sees){if(this.symT+=t,this.symT>=.15){this.symT=0;let p;if(!e.grounded&&!e.wallrun)p="J";else if(e.sliding||e.crouching)p="C";else{const g=e.pos.x-n.pos.x,x=e.pos.z-n.pos.z,m=Math.hypot(g,x)||1,f=e.vel.x*(x/m)+e.vel.z*(-g/m);p=f<-1.8?"L":f>1.8?"R":"S"}s.pushSym(p)}}else this.symT=.1;const a=e.eye,o=n.headCenter(),l=new w().subVectors(o,a),c=l.length(),d=e.forward().dot(l.clone().divideScalar(c))>Math.cos(40*Math.PI/180)&&mn(a,o);if(d&&!this.pSees&&this.pUnseenT>1.5&&(this.fireDelayStart=this.roundT),d?this.pUnseenT=0:this.pUnseenT+=t,this.pSees=d,this.fireDelayStart!==null&&this.roundT-this.fireDelayStart>2.5&&(this.fireDelayStart=null),this.retreatCheck&&this.roundT-this.retreatCheck.t>1.4){const p=e.pos.distanceTo(n.pos),g=p-this.retreatCheck.d>1.8||!n.sees&&p>this.retreatCheck.d+.3;s.recordRetreat(g),this.retreatCheck=null}this.hearT-=t,this.hearT<=0&&(e.sprinting||e.sliding||e.wallrun||e.dashT>0)&&e.pos.distanceTo(n.pos)<De.hearSprint&&(this.hearT=.5,n.hear(e.pos,2,this.roundT))}}const Va=[{id:"forward",tr:"İleri",en:"Forward",def:"KeyW"},{id:"back",tr:"Geri",en:"Back",def:"KeyS"},{id:"left",tr:"Sol",en:"Left",def:"KeyA"},{id:"right",tr:"Sağ",en:"Right",def:"KeyD"},{id:"jump",tr:"Zıpla / duvardan sıçra",en:"Jump / wall-jump",def:"Space"},{id:"crouch",tr:"Eğil / kay",en:"Crouch / slide",def:"KeyC"},{id:"sprint",tr:"Koş",en:"Sprint",def:"ShiftLeft"},{id:"dash",tr:"Atılma (dash)",en:"Dash",def:"KeyF"},{id:"leanL",tr:"Sola yat",en:"Lean left",def:"KeyQ"},{id:"leanR",tr:"Sağa yat",en:"Lean right",def:"KeyE"},{id:"fire",tr:"Ateş",en:"Fire",def:"Mouse0"},{id:"ads",tr:"Nişan al",en:"Aim",def:"Mouse2"},{id:"reload",tr:"Doldur",en:"Reload",def:"KeyR"},{id:"weapon1",tr:"Tüfek",en:"Rifle",def:"Digit1"},{id:"weapon2",tr:"Pompalı",en:"Shotgun",def:"Digit2"},{id:"panel",tr:"Nöbetçi göstergesi",en:"Sentinel panel",def:"KeyG"}],md="gozcu.tuslar.v1";function gd(){const i={};for(const t of Va)i[t.id]=t.def;return i}function t_(){const i=gd();try{const t=JSON.parse(localStorage.getItem(md)||"{}");for(const e of Va)typeof t[e.id]=="string"&&(i[e.id]=t[e.id])}catch{}return i}function fu(i){try{localStorage.setItem(md,JSON.stringify(i))}catch{}}function Xo(i,t){const e={Mouse0:["Sol tık","LMB"],Mouse1:["Orta tık","MMB"],Mouse2:["Sağ tık","RMB"],Mouse3:["Fare 4","Mouse 4"],Mouse4:["Fare 5","Mouse 5"]};return e[i]?t==="tr"?e[i][0]:e[i][1]:i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):i.startsWith("Numpad")?"Num "+i.slice(6):{Space:"Space",ShiftLeft:"L-Shift",ShiftRight:"R-Shift",ControlLeft:"L-Ctrl",ControlRight:"R-Ctrl",AltLeft:"L-Alt",AltRight:"R-Alt",Tab:"Tab",CapsLock:"Caps",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",Enter:"Enter"}[i]||i}const sc=[{id:"raw",name:"Nöbetçi",yaw:0},{id:"cs2",name:"CS2 / CS:GO",yaw:.022},{id:"apex",name:"Apex Legends",yaw:.022},{id:"valorant",name:"Valorant",yaw:.07},{id:"ow2",name:"Overwatch 2",yaw:.0066},{id:"cod",name:"Call of Duty (MW / Warzone)",yaw:.0066}];function vd(){return{fwd:0,right:0,sprint:!1,crouch:!1,crouchPressed:!1,jumpPressed:!1,firePressed:!1,fireHeld:!1,ads:!1,reloadPressed:!1,dashPressed:!1,weaponSlot:-1,lean:0,lookX:0,lookY:0}}class e_{constructor(t){this.el=t,this.down=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.locked=!1,this.wheel=0,this.binds=t_(),this.modes={crouchToggle:!1,adsToggle:!1,leanToggle:!1,autoSprint:!1},this.crouchOn=!1,this.adsOn=!1,this.leanOn=0,this.leanLast=0,this.capture=null,this.onKey=null,window.addEventListener("keydown",n=>{if(this.capture){n.preventDefault();const s=this.capture;this.capture=null,s(n.code);return}this.locked&&!["F11","F12"].includes(n.code)&&n.preventDefault(),n.repeat||this.press(n.code),this.down.add(n.code)}),window.addEventListener("keyup",n=>this.down.delete(n.code)),window.addEventListener("blur",()=>this.down.clear());const e=n=>{const s="Mouse"+n.button;if(this.capture){n.preventDefault();const r=this.capture;this.capture=null,r(s);return}this.locked&&(n.preventDefault(),this.press(s),this.down.add(s))};window.addEventListener("mousedown",e),window.addEventListener("mouseup",n=>this.down.delete("Mouse"+n.button)),t.addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("wheel",n=>{this.locked&&Math.abs(n.deltaY)>5&&(this.wheel=1)}),window.addEventListener("mousemove",n=>{this.locked&&(Math.abs(n.movementX)>600||Math.abs(n.movementY)>600||(this.mouseDX+=n.movementX,this.mouseDY+=n.movementY))}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked||this.down.clear()})}press(t){t===this.binds.leanL?this.leanLast=-1:t===this.binds.leanR&&(this.leanLast=1),this.pressed.add(t),this.onKey?.(t)}held(t){return this.down.has(this.binds[t])}hit(t){return this.pressed.has(this.binds[t])}resetToggles(){this.crouchOn=this.adsOn=!1,this.leanOn=0}requestLock(){try{const t=this.el.requestPointerLock({unadjustedMovement:!0});t&&t.catch&&t.catch(()=>this.el.requestPointerLock())}catch{this.el.requestPointerLock()}}sample(){const t=this.modes;t.crouchToggle&&this.hit("crouch")&&(this.crouchOn=!this.crouchOn),t.adsToggle&&this.hit("ads")&&(this.adsOn=!this.adsOn),t.leanToggle&&(this.hit("leanL")&&(this.leanOn=this.leanOn===-1?0:-1),this.hit("leanR")&&(this.leanOn=this.leanOn===1?0:1));const e=(this.held("forward")?1:0)-(this.held("back")?1:0),n=this.held("leanL"),s=this.held("leanR"),r=n&&s?this.leanLast||0:s?1:n?-1:0,a={fwd:e,right:(this.held("right")?1:0)-(this.held("left")?1:0),sprint:t.autoSprint?e>0:this.held("sprint"),crouch:t.crouchToggle?this.crouchOn:this.held("crouch"),crouchPressed:this.hit("crouch"),jumpPressed:this.hit("jump"),firePressed:this.hit("fire"),fireHeld:this.held("fire"),ads:t.adsToggle?this.adsOn:this.held("ads"),reloadPressed:this.hit("reload"),dashPressed:this.hit("dash"),weaponSlot:this.hit("weapon1")?0:this.hit("weapon2")?1:this.wheel?2:-1,lean:t.leanToggle?this.leanOn:r,lookX:this.mouseDX,lookY:this.mouseDY};return this.pressed.clear(),this.wheel=0,this.mouseDX=this.mouseDY=0,a}}function n_(){try{const t=new URLSearchParams(location.search).get("lang");if(t==="en"||t==="tr")return t;const e=localStorage.getItem("gozcu.lang");if(e==="en"||e==="tr")return e}catch{}return(document.referrer||"").includes("/en/")?"en":(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en"}let ie=n_();function xd(i){ie=i,document.documentElement.lang=i;try{localStorage.setItem("gozcu.lang",i)}catch{}}const Mt=(i,t)=>ie==="tr"?i:t,_d=(()=>{try{const i=new URLSearchParams(location.search).get("api");if(i&&/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(i))return i}catch{}return"https://api.kheshig.studio"})();async function i_(i){const t=await fetch(`${_d}/v1/scores?game=nobetci&mode=${encodeURIComponent(i)}`),e=await t.json();if(!t.ok||!e.ok)throw new Error(e.message||"hata");return e.scores}async function s_(i){const t=await fetch(`${_d}/v1/scores`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({game:"nobetci",...i})}),e=await t.json().catch(()=>({}));if(!t.ok||!e.ok)throw new Error(e.message||"Gönderilemedi.");return e.rank}function pu(){try{return localStorage.getItem("gozcu.isim")||""}catch{return""}}function r_(i){try{localStorage.setItem("gozcu.isim",i)}catch{}}const J=i=>document.getElementById(i),yd={all:{wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!0},tactical:{wallrun:!1,dash:!1,slide:!1,slideHop:!1,lean:!0},cod:{wallrun:!1,dash:!1,slide:!0,slideHop:!1,lean:!1},movement:{wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!1}};function Md(i){const t=sc.find(e=>e.id===i.sensGame)||sc[0];return t.yaw===0?.0022*i.sensNum:t.yaw*i.sensNum*Math.PI/180}function a_(){const i={sensGame:"raw",sensNum:1,dpi:800,adsMul:.6,mech:{...yd.all},modes:{crouchToggle:!1,adsToggle:!1,leanToggle:!1,autoSprint:!1},learn:"normal",mode:"classic",w1:"rifle",w2:"shotgun",ch:{color:"#16150f",size:9,gap:6,thick:2,dot:!1,dynamic:!0,outline:!0},fov:103,volume:.7,shake:1,live:!0,look:"ink",quality:"high",scale:1,fps:!1,map:"avlu",difficulty:"normal"};try{const t=JSON.parse(localStorage.getItem("gozcu.ayar")||"{}");return typeof t.sens=="number"&&t.sensNum===void 0&&(t.sensNum=t.sens),t.fov!==void 0&&t.fov<90&&t.mech===void 0&&(t.fov=103),delete t.sens,{...i,...t,mech:{...i.mech,...t.mech||{}},modes:{...i.modes,...t.modes||{}},ch:{...i.ch,...t.ch||{}}}}catch{return i}}function pn(i){try{localStorage.setItem("gozcu.ayar",JSON.stringify(i))}catch{}}class o_{constructor(t,e){this.brain=t,this.settings=e,this.hitT=0,this.dmgT=0,this.msgT=0,this.liveT=0,this.onPlay=()=>{},this.onResume=()=>{},this.onSettings=()=>{},this.onReset=()=>{},this.onMenu=()=>{},this.fillSelects=()=>{},this.pending=null,this.lastSent="",this.input=null,this.applyTexts(),J("btn-play").onclick=()=>this.onPlay(),J("btn-again").onclick=()=>this.onPlay(),J("btn-notebook").onclick=()=>this.openNotebook(),J("btn-notebook2").onclick=()=>this.openNotebook(),J("btn-settings").onclick=()=>this.show("settings",!0),J("btn-lang").onclick=()=>{xd(ie==="tr"?"en":"tr"),this.applyTexts(),J("set-sensgame").options[0].textContent=Mt("Nöbetçi (kendi)","Nöbetçi (native)")},J("nb-close").onclick=()=>this.show("notebook",!1),J("set-close").onclick=()=>this.show("settings",!1),J("btn-menu").onclick=()=>this.onMenu(),J("pause").onclick=()=>this.onResume(),J("nb-reset").onclick=()=>{confirm(Mt("Nöbetçi seni unutacak. Emin misin?","The Sentinel will forget you. Are you sure?"))&&(this.onReset(),this.renderNotebook())};const n=(v,C,z)=>{const T=J(v);T.value=String(this.settings[C]);const I=J(v+"-v");I.textContent=z(Number(T.value)),T.oninput=()=>{this.settings[C]=Number(T.value),I.textContent=z(Number(T.value)),pn(this.settings),this.onSettings(this.settings)}};n("set-fov","fov",v=>`${v}°`),n("set-adsmul","adsMul",v=>`×${v.toFixed(2)}`);const s=J("set-sensgame");s.innerHTML=sc.map(v=>`<option value="${v.id}">${v.id==="raw"?Mt("Nöbetçi (kendi)","Nöbetçi (native)"):v.name}</option>`).join(""),s.value=this.settings.sensGame;const r=J("set-sensnum"),a=J("set-dpi");r.value=String(this.settings.sensNum),a.value=String(this.settings.dpi);const o=()=>{const v=Md(this.settings),C=2*Math.PI/v/Math.max(1,this.settings.dpi)*2.54;J("set-cm").textContent=`${C.toFixed(1)} cm/360°`,J("set-sens-info").textContent=`${(v*180/Math.PI).toFixed(4)}°/${Mt("sayım","count")}`},l=()=>{this.settings.sensGame=s.value;const v=Number(r.value);v>0&&(this.settings.sensNum=v);const C=Number(a.value);C>=100&&(this.settings.dpi=C),o(),pn(this.settings),this.onSettings(this.settings)};s.onchange=l,r.oninput=l,a.oninput=l,o();const c=["wallrun","dash","slide","slideHop","lean"],h=["crouchToggle","adsToggle","leanToggle","autoSprint"],u=()=>{for(const v of c)J("mech-"+v).checked=this.settings.mech[v];for(const v of h)J("mode-"+v).checked=this.settings.modes[v]};for(const v of c)J("mech-"+v).onchange=C=>{this.settings.mech[v]=C.target.checked,pn(this.settings),this.onSettings(this.settings),this.renderControlsList()};for(const v of h)J("mode-"+v).onchange=C=>{this.settings.modes[v]=C.target.checked,pn(this.settings),this.onSettings(this.settings)};document.querySelectorAll("[data-preset]").forEach(v=>{v.onclick=()=>{this.settings.mech={...yd[v.dataset.preset]},u(),pn(this.settings),this.onSettings(this.settings),this.renderControlsList()}}),u();const d=J("set-learn");d.value=this.settings.learn,d.onchange=()=>{this.settings.learn=d.value,pn(this.settings),this.onSettings(this.settings)};const p=()=>{pn(this.settings),this.applyCrosshair()},g=J("ch-color");g.value=this.settings.ch.color,g.onchange=()=>{this.settings.ch.color=g.value,p()};for(const v of["size","gap","thick"]){const C=J("ch-"+v);C.value=String(this.settings.ch[v]),J("ch-"+v+"-v").textContent=`${C.value}px`,C.oninput=()=>{this.settings.ch[v]=Number(C.value),J("ch-"+v+"-v").textContent=`${C.value}px`,p()}}for(const v of["dot","dynamic","outline"]){const C=J("ch-"+v);C.checked=this.settings.ch[v],C.onchange=()=>{this.settings.ch[v]=C.checked,p()}}this.applyCrosshair();const x=()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})};for(const v of["btn-fs","btn-fs2"])J(v).onclick=C=>{C.stopPropagation(),x()};document.addEventListener("fullscreenchange",()=>this.applyTexts()),J("btn-set2").onclick=v=>{v.stopPropagation(),this.show("settings",!0)},J("btn-keys").onclick=()=>this.openKeys(),J("btn-keys2").onclick=v=>{v.stopPropagation(),this.openKeys()},J("keys-close").onclick=()=>{this.input&&(this.input.capture=null),this.show("keys",!1),this.renderControlsList()},n("set-vol","volume",v=>`${Math.round(v*100)}%`),n("set-shake","shake",v=>v<=0?Mt("Kapalı","Off"):`${Math.round(v*100)}%`),n("set-scale","scale",v=>`${Math.round(v*100)}%`);const m=(v,C)=>{const z=J(v);z.checked=this.settings[C],z.onchange=()=>{this.settings[C]=z.checked,pn(this.settings),this.onSettings(this.settings)}};m("set-live","live"),m("set-fps","fps");const f=J("set-look");f.value=this.settings.look,f.onchange=()=>{this.settings.look=f.value,this.applyCrosshair(),pn(this.settings),this.onSettings(this.settings)};const b=J("set-quality");b.value=this.settings.quality,b.onchange=()=>{this.settings.quality=b.value,pn(this.settings),this.onSettings(this.settings)};const M=(v,C)=>{const z=J(v),T=()=>z.querySelectorAll("button").forEach(I=>I.classList.toggle("on",I.dataset.v===this.settings[C]));z.querySelectorAll("button").forEach(I=>{I.onclick=()=>{this.settings[C]=I.dataset.v,pn(this.settings),T(),this.applyTexts(),this.onSettings(this.settings)}}),T()};M("seg-map","map"),J("btn-board").onclick=()=>this.openBoard("streak"),J("board-close").onclick=()=>this.show("board",!1),document.querySelectorAll("#board-tabs button").forEach(v=>v.onclick=()=>this.openBoard(v.dataset.mode)),J("end-send").onclick=()=>this.sendScore(),J("end-name").addEventListener("keydown",v=>{v.stopPropagation(),v.code==="Enter"&&this.sendScore()}),this.tabify();const _=()=>{for(const v of["board","keys","settings","notebook"])if(!J(v).classList.contains("hidden"))return v==="keys"&&this.input&&(this.input.capture=null),this.show(v,!1),v==="keys"&&this.renderControlsList(),!0;return!1};for(const v of["board","keys","settings","notebook"])J(v).addEventListener("mousedown",C=>{C.target===J(v)&&_()});window.addEventListener("keydown",v=>{this.input?.capture||(v.code==="Escape"&&_(),(v.code==="Enter"||v.code==="NumpadEnter")&&!J("menu").classList.contains("hidden")&&!this.anyModal()&&!(document.activeElement instanceof HTMLButtonElement||document.activeElement instanceof HTMLSelectElement)&&this.onPlay())});const L=J("sel-mode"),A=J("sel-w1"),R=J("sel-w2"),D=()=>{const v=pd();L.innerHTML=jl.map(I=>`<option value="${I.id}">${ie==="tr"?I.tr:I.en}${I.endless&&v[I.id]?` · ${Mt("rekor","best")} ${v[I.id]}`:""}</option>`).join("");const C=za.map(I=>`<option value="${I}">${ie==="tr"?Jn[I].tr:Jn[I].en}</option>`).join("");A.innerHTML=C,R.innerHTML=C,L.value=this.settings.mode,A.value=this.settings.w1,R.value=this.settings.w2;const z=jl.find(I=>I.id===this.settings.mode);J("mode-desc").textContent=ie==="tr"?z.dtr:z.den;const T=this.settings.mode==="rotation";A.disabled=R.disabled=T};this.fillSelects=D;const y=()=>{this.settings.mode=L.value,this.settings.w1=A.value,this.settings.w2=R.value,this.settings.w2===this.settings.w1&&(this.settings.w2=za.find(v=>v!==this.settings.w1)),pn(this.settings),D()};L.onchange=A.onchange=R.onchange=y,D(),M("seg-diff","difficulty")}applyCrosshair(){const t=this.settings.ch,e=J("crosshair");e.style.setProperty("--len",`${t.size}px`),e.style.setProperty("--th",`${t.thick}px`),e.style.setProperty("--col",t.color==="#16150f"&&this.settings.look==="tactical"?"#f6f2e8":t.color),e.style.setProperty("--ol",t.outline?t.color==="#ffffff"?"0 0 0 1px rgba(22,21,15,0.8)":"0 0 0 1px rgba(243,240,232,0.8)":"none"),e.classList.toggle("dot",t.dot)}async openBoard(t){this.show("board",!0),document.querySelectorAll("#board-tabs button").forEach(n=>n.classList.toggle("on",n.dataset.mode===t));const e=J("board-list");e.innerHTML=`<li class="muted">${Mt("Yükleniyor…","Loading…")}</li>`;try{const n=await i_(t),s=pu(),r=l=>ps[l]?ie==="tr"?ps[l].tr:ps[l].en:l,a=l=>l==="easy"?Mt("kolay","easy"):l==="hard"?Mt("zor","hard"):l==="normal"?Mt("normal","normal"):l,o=l=>l.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);e.innerHTML=n.length?n.map((l,c)=>`<li class="${l.name===s?"me":""}"><span class="rk">${c+1}.</span><span>${o(l.name)}</span><span class="meta">${o(r(l.map))} · ${o(a(l.diff))}</span><span class="sc">${l.score}</span></li>`).join(""):`<li class="muted">${Mt("Henüz skor yok. İlk sen ol.","No scores yet. Be the first.")}</li>`}catch{e.innerHTML=`<li class="muted">${Mt("Skor tablosuna bağlanılamadı.","Couldn't reach the leaderboard.")}</li>`}}async sendScore(){const t=this.pending;if(!t)return;const e=J("end-name").value.trim(),n=J("end-msg");if(e.length<2){n.className="end-msg",n.textContent=Mt("En az 2 karakterlik bir isim yaz.","Enter a name of at least 2 characters.");return}const s=`${t.mode}:${t.score}:${e}`;if(s!==this.lastSent){r_(e),J("end-send").disabled=!0,n.className="end-msg",n.textContent=Mt("Gönderiliyor…","Sending…");try{const r=await s_({...t,name:e});this.lastSent=s,n.className="end-msg ok",n.textContent=Mt(`Gönderildi: ${r}. sıradasın.`,`Submitted: you're #${r}.`)}catch(r){n.className="end-msg",n.textContent=r.message||Mt("Gönderilemedi.","Couldn't submit."),J("end-send").disabled=!1}}}prepareSubmit(t,e,n){const s=!!t&&t.endless&&t.score>0;if(this.show("end-submit",s),!s){this.pending=null;return}this.pending={mode:t.mode,score:t.score,map:e,diff:n};const r=J("end-name");r.value=pu(),r.placeholder=Mt("isim","name"),J("end-send").disabled=!1,J("end-msg").className="end-msg",J("end-msg").textContent=""}anyModal(){return["board","keys","settings","notebook"].some(t=>!J(t).classList.contains("hidden"))}tabify(){const t=document.querySelector("#settings .modal-box");if(!t||t.querySelector(".tabs"))return;const e=t.querySelector(".nb-head"),n=[];let s=null;for(const a of Array.from(t.children))a!==e&&(a.tagName==="H3"&&(s=document.createElement("div"),s.className="tab-pane",n.push(s)),s&&s.appendChild(a));const r=document.createElement("div");r.className="tabs",e.after(r),n.forEach((a,o)=>{t.appendChild(a);const l=a.querySelector("h3"),c=document.createElement("button");c.dataset.tr=l.dataset.tr,c.dataset.en=l.dataset.en,c.textContent=l.textContent,c.onclick=()=>{n.forEach((h,u)=>h.classList.toggle("hidden",u!==o)),r.querySelectorAll("button").forEach((h,u)=>h.classList.toggle("on",u===o))},r.appendChild(c),o>0?a.classList.add("hidden"):c.classList.add("on")})}setInput(t){this.input=t,J("keys-reset").onclick=()=>{t.binds=gd(),fu(t.binds),this.renderKeys()},this.renderControlsList()}openKeys(){this.renderKeys(),this.show("keys",!0)}renderKeys(){const t=this.input;if(!t)return;const e={};for(const s of Va)e[t.binds[s.id]]=(e[t.binds[s.id]]||0)+1;const n=J("keys-list");n.innerHTML=Va.map(s=>`<div class="keyrow"><span>${ie==="tr"?s.tr:s.en}</span><button class="keybtn ${e[t.binds[s.id]]>1?"dup":""}" data-act="${s.id}">${Xo(t.binds[s.id],ie)}</button></div>`).join(""),n.querySelectorAll(".keybtn").forEach(s=>{s.onclick=r=>{r.stopPropagation(),s.classList.add("wait"),s.textContent=Mt("tuşa bas…","press a key…"),setTimeout(()=>{t.capture=a=>{a!=="Escape"&&(t.binds[s.dataset.act]=a,fu(t.binds)),this.renderKeys(),this.renderControlsList()}},0)}})}renderControlsList(){const t=this.input;if(!t)return;const e=t.binds,n=a=>Xo(e[a],ie),s=this.settings.mech;J("dash-key").textContent=n("dash");const r=[[`${n("forward")}${n("left")}${n("back")}${n("right")}`,"hareket","move"],[n("sprint"),"koş","sprint"],[n("crouch"),s.slide?"eğil / koşarken kay":"eğil",s.slide?"crouch / slide":"crouch"],[n("jump"),s.wallrun?"zıpla · duvardan sıçra":"zıpla",s.wallrun?"jump · wall-jump":"jump"],[`${n("fire")} / ${n("ads")}`,"ateş / nişan","fire / aim"],[`${n("weapon1")} / ${n("weapon2")}`,"tüfek / pompalı","rifle / shotgun"],[n("reload"),"doldur","reload"],[n("panel"),"Nöbetçi göstergesi","Sentinel panel"]];s.dash&&r.splice(4,0,[n("dash"),"atılma (dash)","dash"]),s.lean&&r.splice(4,0,[`${n("leanL")} / ${n("leanR")}`,"sola / sağa yat","lean left / right"]),J("controls-list").innerHTML=r.map(a=>`<div><kbd>${a[0]}</kbd> <span>${ie==="tr"?a[1]:a[2]}</span></div>`).join("")}damageNumber(t,e,n,s,r){const a=t.clone().project(e);if(a.z>1)return;const o=document.createElement("div");o.className="dn"+(r?" kill":s?" head":""),o.textContent=String(n),o.style.left=`${(a.x+1)/2*100+(Math.random()-.5)*3}%`,o.style.top=`${(1-a.y)/2*100}%`,J("dmgnums").appendChild(o),setTimeout(()=>o.remove(),850)}applyTexts(){document.querySelectorAll("[data-tr]").forEach(s=>{s.textContent=ie==="tr"?s.dataset.tr:s.dataset.en}),J("btn-lang").textContent=ie==="tr"?"EN":"TR",this.fillSelects();const t=!!document.fullscreenElement;document.querySelectorAll(".fs-btn").forEach(s=>s.textContent=t?Mt("Tam ekrandan çık","Exit fullscreen"):Mt("Tam ekran","Fullscreen")),this.renderControlsList(),document.title=Mt("Nöbetçi — Kheshig Studio","Nöbetçi (Sentinel) — Kheshig Studio");const e=ps[this.settings.map];J("map-desc").textContent=ie==="tr"?e.descTr:e.descEn;const n=this.brain.d.rounds;J("menu-memory").textContent=n>0?Mt(`Nöbetçi seni ${n} rauntluk deneyimle hatırlıyor.`,`The Sentinel remembers ${n} rounds against you.`):Mt("Nöbetçi seni henüz tanımıyor.","The Sentinel doesn't know you yet.")}show(t,e){J(t).classList.toggle("hidden",!e)}screen(t){this.show("menu",t==="menu"),this.show("hud",t==="hud"),this.show("end",t==="end"),this.show("card",!1),this.show("pause",!1),t==="menu"&&this.applyTexts()}pause(t){this.show("pause",t)}countdown(t){const e=J("center-msg");t>0?(e.textContent=String(t),e.className="center-msg big",this.msgT=1.1):(e.textContent=Mt("BAŞLA","GO"),e.className="center-msg big",this.msgT=.6)}roundStart(t){this.show("card",!1);const e=J("center-sub");e.textContent=Mt(`RAUNT ${t}`,`ROUND ${t}`),e.classList.remove("hidden"),setTimeout(()=>e.classList.add("hidden"),2600)}hitMarker(t,e){const n=J("hitmarker");n.className="hitmarker",n.offsetWidth,n.className="hitmarker on"+(t?" kill":e?" head":""),this.hitT=t?.6:e?.22:.17}damaged(t){const e=J("dmg");e.style.transform=`translate(-50%,-50%) rotate(${-t*180/Math.PI}deg)`,e.classList.add("on"),this.dmgT=.9,J("vignette").classList.add("on"),setTimeout(()=>J("vignette").classList.remove("on"),140)}roundEnd(t){const e=J("card"),n=t.playerWon===!0?Mt("RAUNDU ALDIN","ROUND WON"):t.playerWon===!1?Mt("NÖBETÇİ ALDI","THE SENTINEL TAKES IT"):Mt("BERABERE","DRAW"),s=t.reason==="time"?Mt("Süre doldu","Time's up"):"",r=ws[t.tactic],a=Ni[t.lane];let o="";t.insights.length?o=`<div class="card-ins-h">${Mt("Nöbetçi şunu fark etti","The Sentinel noticed")}</div>`+t.insights.map(l=>`<div class="ins"><div class="ins-o">${ie==="tr"?l.tr:l.en}</div><div class="ins-r">→ ${ie==="tr"?l.rtr:l.ren}</div></div>`).join(""):o=`<div class="card-ins-h muted">${Mt("Nöbetçi izlemeye devam ediyor…","The Sentinel keeps watching…")}</div>`,e.innerHTML=`
      <div class="card-title ${t.playerWon===!1?"red":""}">${n}</div>
      <div class="card-score"><span>${Mt("Sen","You")} ${t.pScore}</span><span class="dash">—</span><span>${t.bScore} ${Mt("Nöbetçi","Sentinel")}</span></div>
      ${s?`<div class="card-reason">${s}</div>`:""}
      ${t.death?`<div class="death">${Mt("Seni","It hit you from")} <b>${t.death.dist.toFixed(0)} m</b>${Mt("'den","")} ${t.death.head?Mt("<b>kafandan</b> vurdu","<b>in the head</b>"):Mt("vurdu","")}${t.death.predConf>.25?` · ${Mt("hareketini tahmin ediyordu","it was predicting your move")}: <b>${t.death.predV<-.15?"←":t.death.predV>.15?"→":"■"} %${Math.round(t.death.predConf*100)}</b>`:""}${t.death.botHp>0?` · ${Mt("Nöbetçi'nin canı","its health")}: ${Math.ceil(t.death.botHp)}`:""}</div>`:""}
      <div class="card-tac">${Mt("Bu raunt denediği taktik","Tactic it tried")}: <b>${ie==="tr"?r.tr:r.en}</b> · ${ie==="tr"?a.tr:a.en}</div>
      ${o}`,setTimeout(()=>this.show("card",!0),650)}matchEnd(t,e,n,s,r){this.screen("end"),J("end-title").textContent=r&&r.endless?r.newRecord?Mt("Yeni rekor!","New record!"):Mt("Seri bitti","Run over"):t?Mt("Nöbetçi'yi yendin","You beat the Sentinel"):Mt("Nöbetçi kazandı","The Sentinel wins"),J("end-title").className="end-title"+(t?"":" red");const a=e.pShots?Math.round(e.pHits/e.pShots*100):0,o=e.bShots?Math.round(e.bHits/e.bShots*100):0,c=e.roundsBotHitRate.map(h=>Math.round(h*100)).map((h,u)=>`<div class="rb"><div class="rb-bar" style="height:${Math.max(2,h)}%"></div><div class="rb-l">${u+1}</div></div>`).join("");J("end-body").innerHTML=`
      ${r&&r.endless?`<div class="end-score">${r.score} ${Mt("raunt","rounds")}</div>${r.newRecord?`<div class="record">${Mt("YENİ REKOR","NEW RECORD")}</div>`:`<div class="record muted">${Mt("rekor","best")}: ${r.best}</div>`}`:`<div class="end-score">${n} — ${s}</div>`}
      <div class="end-grid">
        <div><b>%${a}</b><span>${Mt("senin isabetin","your accuracy")}</span></div>
        <div><b>${e.pHeads}</b><span>${Mt("göze isabet","eye shots")}</span></div>
        <div><b>%${o}</b><span>${Mt("Nöbetçi'nin isabeti","Sentinel accuracy")}</span></div>
      </div>
      <div class="end-sub">${Mt("Nöbetçi'nin raunt raunt isabeti","Sentinel accuracy per round")}</div>
      <div class="rbars">${c}</div>`}modeBadge(t){const e=J("mode-badge");e.textContent=t,e.classList.toggle("hidden",!t)}frame(t,e,n,s,r,a,o){J("hp-fill").style.width=`${Math.max(0,e.hpPct)}%`,J("hp-num").textContent=String(Math.max(0,Math.ceil(e.hp))),J("ammo").textContent=e.gun.reloading?Mt("DOLDURUYOR","RELOADING"):`${e.gun.ammo} / ${e.gun.mag}`,J("slot-0").classList.toggle("on",e.cur===0),J("slot-1").classList.toggle("on",e.cur===1);const l=x=>e.guns[x]?ie==="tr"?e.guns[x].def.tr.toLocaleUpperCase("tr"):e.guns[x].def.en.toUpperCase():"";J("slot-0-n").textContent=l(0),J("slot-1-n").textContent=l(1),J("slot-1").classList.toggle("hidden",e.guns.length<2),this.show("scope",!!e.gun.def.scope&&e.ads>.85&&e.alive),this.show("dash",e.mech.dash);const c=1-e.dashCd/Ct.dashCooldown;J("dash-fill").style.width=`${Math.round(Math.max(0,Math.min(1,c))*100)}%`,J("dash-fill").parentElement.classList.toggle("ready",c>=1),J("ammo").classList.toggle("low",!e.gun.reloading&&e.gun.ammo<=3),J("score-p").textContent=String(r),J("score-b").textContent=String(a);const h=Math.max(0,Di.roundTime-s);J("timer").textContent=`${Math.floor(h/60)}:${String(Math.floor(h%60)).padStart(2,"0")}`;const u=this.settings.ch,d=u.gap+(u.dynamic?e.spread()*6:0),p=J("crosshair");p.style.setProperty("--gap",`${d}px`);const g=`rotate(${(-e.roll).toFixed(4)}rad)`;if(p.style.transform=g,J("hitmarker").style.transform=g,p.style.opacity=String(Math.max(0,1-e.ads*1.6)*(e.sprinting?.25:1)),this.hitT-=t,this.hitT<=0&&(J("hitmarker").className="hitmarker"),this.dmgT-=t,this.dmgT<=0&&J("dmg").classList.remove("on"),this.msgT-=t,this.msgT<=0&&(J("center-msg").className="center-msg"),J("lowhp").style.opacity=String(e.alive?Math.max(0,(45-e.hpPct)/45)*.8:.9),this.show("live",o),this.liveT-=t,o&&this.liveT<=0){this.liveT=.12;const x=this.brain.predictNext(),m=this.brain.knowledge(),f=this.brain.skill(),b=Fi.map(_=>`<div class="lp-sym"><div class="lp-g">${hr[_]}</div><div class="lp-b"><i style="height:${Math.round(x.p[_]*100)}%"></i></div></div>`).join(""),M=ws[n.tactic];J("live").innerHTML=`
        <div class="lv-h"><span class="eye-dot ${n.sees?"on":""}"></span>${Mt("NÖBETÇİ","SENTINEL")}</div>
        <div class="lv-row"><span>${Mt("Taktik","Tactic")}</span><b>${ie==="tr"?M.tr:M.en} · ${ie==="tr"?Ni[n.lane].tr:Ni[n.lane].en}</b></div>
        <div class="lv-row"><span>${Mt("Şu an","Now")}</span><b>${n.intentLabel(ie)}</b></div>
        <div class="lv-row"><span>${Mt("Sonraki hareketin","Your next move")}</span><b>${Mt("güven","conf.")} %${Math.round(x.conf*100)}</b></div>
        <div class="lp">${b}</div>
        <div class="lv-row"><span>${Mt("Öğrendiği","Learned")}</span><div class="meter"><i style="width:${Math.round(m*100)}%"></i></div></div>
        <div class="lv-row"><span>${Mt("Ustalık","Skill")}</span><div class="meter red"><i style="width:${Math.round(f*100)}%"></i></div></div>
        <div class="lv-k">${this.input?Xo(this.input.binds.panel,ie):"G"}: ${Mt("göstergeyi gizle","hide panel")}</div>`}}openNotebook(){this.renderNotebook(),this.show("notebook",!0)}renderNotebook(){const t=this.brain,e=t.insights();J("nb-list").innerHTML=e.length?e.map(a=>`<li><div>${ie==="tr"?a.tr:a.en}</div><div class="ins-r">→ ${ie==="tr"?a.rtr:a.ren}</div></li>`).join(""):`<li class="muted">${Mt("Henüz bir şey yazmadı. Biraz oyna; seni izliyor.","Nothing written yet. Play a little — it's watching.")}</li>`;const n=t.lanePred(),s=t.laneTotal();J("nb-lanes").innerHTML=["W","C","E"].map(a=>`<div class="nb-bar"><span>${ie==="tr"?Ni[a].tr:Ni[a].en}</span><div class="meter"><i style="width:${s?Math.round(n[a]*100):0}%"></i></div></div>`).join("");const r=Fi.map(a=>{const o=t.symShare(a);return`<div class="nb-sym"><b>${hr[a]}</b><div class="meter"><i style="width:${Math.round(o.share*100)}%"></i></div></div>`}).join("");J("nb-syms").innerHTML=r,J("nb-tac").innerHTML=Ea.map(a=>{const o=t.tacticMean(a);return`<div class="nb-bar"><span>${ie==="tr"?ws[a].tr:ws[a].en}</span><div class="meter red"><i style="width:${Math.round(o*100)}%"></i></div></div>`}).join(""),J("nb-meta").textContent=Mt(`${ps[t.mapId].tr} haritası · ${t.d.rounds} raunt · ${t.d.matches} maç · Sen ${t.d.pWins} – ${t.d.bWins} Nöbetçi · ustalık %${Math.round(t.skill()*100)}`,`${ps[t.mapId].en} map · ${t.d.rounds} rounds · ${t.d.matches} matches · You ${t.d.pWins} – ${t.d.bWins} Sentinel · skill ${Math.round(t.skill()*100)}%`),this.drawMap(J("nb-map"))}drawMap(t){const e=t.getContext("2d"),n=t.width,s=Yi.half,r=n/(2*s);e.fillStyle="#f3f0e8",e.fillRect(0,0,n,n);const a=this.brain.m.heat,o=Ce*Ce,l=new Float32Array(o);let c=0;for(let u=0;u<o;u++)l[u]=a[u]+a[o+u]+a[2*o+u],c=Math.max(c,l[u]);for(let u=0;u<o;u++){if(l[u]<=0||c<=0)continue;const d=Math.pow(l[u]/c,.6)*.75;e.fillStyle=`rgba(138,15,11,${d.toFixed(3)})`;const p=u%Ce*En*r,g=Math.floor(u/Ce)*En*r;e.fillRect(p,g,En*r+.5,En*r+.5)}for(const u of ks)u.style!=="wall"&&(e.fillStyle=u.style==="low"?"rgba(22,21,15,0.35)":u.style==="plat"?"rgba(22,21,15,0.16)":"#16150f",e.fillRect((u.min.x+s)*r,(u.min.z+s)*r,(u.max.x-u.min.x)*r,(u.max.z-u.min.z)*r));const h=this.brain.m.contacts;for(let u=0;u<h.length;u++){if(h[u]<.6)continue;const d=(u%Ce+.5)*En*r,p=(Math.floor(u/Ce)+.5)*En*r;e.strokeStyle="#16150f",e.lineWidth=1.5,e.beginPath(),e.arc(d,p,3+Math.min(9,h[u]*2),0,Math.PI*2),e.stroke()}e.strokeStyle="#16150f",e.lineWidth=2,e.strokeRect(1,1,n-2,n-2),e.fillStyle="#16150f",e.font="11px ui-monospace, monospace",e.fillText(Mt("Nöbetçi","Sentinel"),n/2-18,14),e.fillText(Mt("Sen","You"),n/2-10,n-6)}}xd(ie);const Lc=document.getElementById("c"),xr=new URLSearchParams(location.search),Sd=xr.has("debug"),qi=new Ax;xr.has("fresh")&&qi.reset();const Le=new qx(Lc),wr=new Zx,je=new e_(Lc),ge=a_(),Re=new o_(qi,ge);Re.setInput(je);let Ga=ge.live;const It=new Qx(qi,Le,wr,{hitMarker:(i,t)=>Re.hitMarker(i,t),damageNumber:(i,t,e,n)=>Re.damageNumber(i,Le.camera,t,e,n),damaged:i=>Re.damaged(i),roundStart:i=>Re.roundStart(i),countdown:i=>Re.countdown(i),roundEnd:i=>Re.roundEnd(i),matchEnd:(i,t,e)=>{Re.matchEnd(i,t,It.pScore,It.bScore,e),Re.prepareSubmit(e,It.map,ge.difficulty),Re.fillSelects(),document.pointerLockElement&&document.exitPointerLock()}}),l_={easy:-.2,normal:0,hard:.22};function bd(){It.player.sens=Md(ge),It.player.adsSensMul=ge.adsMul,It.player.mech={...ge.mech},It.bot.mech={...ge.mech},je.modes={...ge.modes},qi.learnSpeed=ge.learn,Le.baseFov=ge.fov,wr.setVolume(ge.volume),Le.shakeMul=ge.shake??1,Ga=ge.live,qi.diffOffset=l_[ge.difficulty]??0,Le.setLook(ge.look),Le.setQuality(ge.quality,ge.scale),document.getElementById("fps").classList.toggle("hidden",!ge.fps),It.phase==="menu"&&It.map!==ge.map&&(It.setMap(ge.map),Ad())}Re.onSettings=bd;function wd(){Le.resize(window.innerWidth,window.innerHeight)}window.addEventListener("resize",wd);wd();let Vi=Sd&&xr.get("auto")?xr.get("auto"):"";Re.onPlay=()=>{wr.unlock(),Re.screen("hud"),je.resetToggles(),It.startMatch(ge.map,ge.mode,[ge.w1,ge.w2]),Vi||je.requestLock()};Re.onResume=()=>{wr.unlock(),je.requestLock()};Re.onReset=()=>qi.reset();Re.onMenu=()=>{It.phase="menu",Re.screen("menu")};je.onKey=i=>{i===je.binds.panel&&(It.phase==="live"||It.phase==="countdown"||It.phase==="roundEnd")&&(Ga=!Ga)};const ar=()=>It.phase==="countdown"||It.phase==="live"||It.phase==="roundEnd";Lc.addEventListener("click",()=>{ar()&&!je.locked&&!Vi&&je.requestLock()});let mu=0,Yo=0,$o=0,qo=0,Ci=[],Zo=0,rc=xr.get("lane")||"W";function Td(i){const t=vd(),e=It.player,n=It.bot;if(It.phase!=="live"||!e.alive)return t;const s=e.eye,r=n.headCenter(),a=n.alive&&mn(s,r);if(Yo=a?Yo+i:0,a&&Yo>.32){const o=new w().subVectors(r,s);o.y-=.35,$o+=((Math.random()-.5)*.09-$o)*Math.min(1,i*3);const l=Math.atan2(-o.x,-o.z)+$o,c=Math.atan2(o.y,Math.hypot(o.x,o.z));let h=l-e.yaw;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;e.yaw+=h*Math.min(1,i*7),e.pitch+=(c-e.pitch)*Math.min(1,i*7),mu+=i;const u=Vi;u==="LR"?t.right=Math.floor(mu/.45)%2===0?-1:1:u==="L"?t.right=-1:u==="R"&&(t.right=1),qo-=i,Math.abs(h)<.05&&(t.fireHeld=!0,qo<=0&&(t.firePressed=!0,qo=.28)),t.ads=!0}else{if(Zo-=i,Zo<=0){Zo=1;const o=rc==="W"?-16:rc==="E"?16:0,l=e.pos.z>10.5?new w(o,0,10):e.pos.z>2?new w(o,0,-2):n.pos.clone();Ci=od(e.pos,l)}for(;Ci.length&&Math.hypot(Ci[0].x-e.pos.x,Ci[0].z-e.pos.z)<.6;)Ci.shift();if(Ci.length){const o=Ci[0];let c=Math.atan2(-(o.x-e.pos.x),-(o.z-e.pos.z))-e.yaw;for(;c>Math.PI;)c-=2*Math.PI;for(;c<-Math.PI;)c+=2*Math.PI;e.yaw+=c*Math.min(1,i*8),e.pitch*=.9,t.fwd=1}}return t}let Ms=0;const Ko=new w,jo=new w;let Jo=0,gu=performance.now(),ga=0,va=0,ac=0;function Ed(i){requestAnimationFrame(Ed);let t=(i-gu)/1e3;gu=i,t>.1&&(t=.1),ga+=t,va++,ga>.5&&(ac=va/ga,ga=0,va=0);const e=ar()&&!je.locked&&!Vi;if(Jo=e?Jo+t:0,Re.pause(Jo>.3),e)Ms=0,je.sample(),Ko.copy(It.player.eye),jo.copy(It.bot.pos);else{Ms+=t;let a=!0;const o=Ms>=Yn?je.sample():vd();for(;Ms>=Yn;){Ko.copy(It.player.eye),jo.copy(It.bot.pos);const l=Vi?Td(Yn):a?o:{...o,lookX:0,lookY:0,firePressed:!1,jumpPressed:!1,crouchPressed:!1,reloadPressed:!1};It.step(Yn,l),Ms-=Yn,a=!1}}const n=It.player,s=1-Ms/Yn;Le.eyeLag.subVectors(Ko,n.eye).multiplyScalar(s),Le.botLag.subVectors(jo,It.bot.pos).multiplyScalar(s),Le.eyeLag.length()>.5&&Le.eyeLag.set(0,0,0),Le.botLag.length()>.5&&Le.botLag.set(0,0,0);const r=Vi||e?0:n.lookScale();if(Le.lookYaw=-je.mouseDX*r,Le.lookPitch=-je.mouseDY*r,ar()&&!n.alive&&It.bot.alive){const a=It.bot.headCenter(),o=n.eye,l=Math.atan2(-(a.x-o.x),-(a.z-o.z)),c=Math.atan2(a.y-o.y,Math.hypot(a.x-o.x,a.z-o.z));let h=l-n.yaw;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;n.yaw+=h*Math.min(1,t*4),n.pitch+=(c-n.pitch)*Math.min(1,t*4)}if(ge.fps&&va===0&&(document.getElementById("fps").textContent=`${Math.round(ac)} FPS`),Le.syncCamera(n,t,i/1e3),Le.updateGun(n,t),Le.updateBot(It.bot,t*It.timeScale),wr.listener(n.eye,n.yaw),ar()){Re.frame(t,n,It.bot,It.roundT,It.pScore,It.bScore,Ga);const a=It.mode;Re.modeBadge(a==="streak"?ie==="tr"?`SERİ ${It.pScore}`:`STREAK ${It.pScore}`:a==="lives"?`${"♥".repeat(Math.max(0,It.lives))}${"♡".repeat(Math.max(0,3-It.lives))} · ${It.pScore}`:a==="oneshot"?ie==="tr"?"TEK MERMİ":"ONE SHOT":a==="rotation"?ie==="tr"?It.player.gun.def.tr.toLocaleUpperCase("tr"):It.player.gun.def.en.toUpperCase():"")}Le.render(t*(ar()?It.timeScale:1))}requestAnimationFrame(Ed);function Ad(){It.player.reset(),It.bot.reset(0),It.player.pos.set(0,0,21),It.player.pitch=-.05}It.setMap(ge.map);Ad();bd();Sd&&(window.__gozcu={game:It,brain:qi,view:Le,ui:Re,input:je,get fps(){return ac},setAuto(i,t){Vi=i,t&&(rc=t)},ff(i){const t=Math.round(i/Yn);for(let e=0;e<t&&!(It.phase==="matchEnd"||It.phase==="menu");e++)It.step(Yn,Td(Yn));return{phase:It.phase,round:It.round,p:It.pScore,b:It.bScore}}});
