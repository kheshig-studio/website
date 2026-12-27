(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mc="170",sf=0,sh=1,rf=2,Sc=1,of=2,jn=3,ai=0,sn=1,Sn=2,Ti=0,Us=1,Ns=2,rh=3,oh=4,af=5,Vi=100,lf=101,cf=102,hf=103,uf=104,df=200,ff=201,pf=202,mf=203,pl=204,ml=205,gf=206,vf=207,xf=208,_f=209,yf=210,Mf=211,Sf=212,bf=213,wf=214,gl=0,vl=1,xl=2,Bs=3,_l=4,yl=5,Ml=6,Sl=7,bc=0,Tf=1,Ef=2,ii=0,Af=1,Rf=2,Cf=3,Hu=4,Pf=5,Lf=6,Df=7,Vu=300,Hs=301,Vs=302,bl=303,wl=304,oa=306,Mr=1e3,$i=1001,Tl=1002,mn=1003,If=1004,kr=1005,Un=1006,da=1007,qi=1008,li=1009,Gu=1010,Wu=1011,Sr=1012,wc=1013,Ji=1014,ti=1015,Cr=1016,Tc=1017,Ec=1018,Gs=1020,Xu=35902,Yu=1021,$u=1022,Nn=1023,qu=1024,Zu=1025,zs=1026,Ws=1027,Ac=1028,Rc=1029,Ku=1030,Cc=1031,Pc=1033,Lo=33776,Do=33777,Io=33778,Uo=33779,El=35840,Al=35841,Rl=35842,Cl=35843,Pl=36196,Ll=37492,Dl=37496,Il=37808,Ul=37809,Nl=37810,zl=37811,kl=37812,Fl=37813,Ol=37814,Bl=37815,Hl=37816,Vl=37817,Gl=37818,Wl=37819,Xl=37820,Yl=37821,No=36492,$l=36494,ql=36495,ju=36283,Zl=36284,Kl=36285,jl=36286,Uf=3200,Nf=3201,Lc=0,zf=1,wi="",qe="srgb",Ys="srgb-linear",aa="linear",pe="srgb",ss=7680,ah=519,kf=512,Ff=513,Of=514,Ju=515,Bf=516,Hf=517,Vf=518,Gf=519,Jl=35044,lh="300 es",ei=2e3,Go=2001;class $s{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zo=Math.PI/180,Ql=180/Math.PI;function si(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Ze(i,t,e){return Math.max(t,Math.min(e,i))}function Wf(i,t){return(i%t+t)%t}function fa(i,t,e){return(1-e)*i+e*t}function On(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function me(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ut{constructor(t=0,e=0){ut.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Zt{constructor(t,e,n,s,r,o,a,l,c){Zt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],g=n[8],x=s[0],m=s[3],f=s[6],T=s[1],b=s[4],y=s[7],R=s[2],C=s[5],P=s[8];return r[0]=o*x+a*T+l*R,r[3]=o*m+a*b+l*C,r[6]=o*f+a*y+l*P,r[1]=c*x+h*T+u*R,r[4]=c*m+h*b+u*C,r[7]=c*f+h*y+u*P,r[2]=d*x+p*T+g*R,r[5]=d*m+p*b+g*C,r[8]=d*f+p*y+g*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=h*o-a*c,d=a*l-h*r,p=c*r-o*l,g=e*u+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return t[0]=u*x,t[1]=(s*c-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=d*x,t[4]=(h*e-s*l)*x,t[5]=(s*r-a*e)*x,t[6]=p*x,t[7]=(n*l-c*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const pa=new Zt;function Qu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Xf(){const i=Wo("canvas");return i.style.display="block",i}const ch={};function ur(i){i in ch||(ch[i]=!0,console.warn(i))}function Yf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function $f(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function qf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ie={enabled:!0,workingColorSpace:Ys,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(i.r=ri(i.r),i.g=ri(i.g),i.b=ri(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(i.r=ks(i.r),i.g=ks(i.g),i.b=ks(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===wi?aa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function ri(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const hh=[.64,.33,.3,.6,.15,.06],uh=[.2126,.7152,.0722],dh=[.3127,.329],fh=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ph=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ie.define({[Ys]:{primaries:hh,whitePoint:dh,transfer:aa,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:uh,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:hh,whitePoint:dh,transfer:pe,toXYZ:fh,fromXYZ:ph,luminanceCoefficients:uh,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}});let rs;class Zf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{rs===void 0&&(rs=Wo("canvas")),rs.width=t.width,rs.height=t.height;const n=rs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=rs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Wo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Kf=0;class td{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=si(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(ma(s[o].image)):r.push(ma(s[o]))}else r=ma(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function ma(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let jf=0;class Qe extends $s{constructor(t=Qe.DEFAULT_IMAGE,e=Qe.DEFAULT_MAPPING,n=$i,s=$i,r=Un,o=qi,a=Nn,l=li,c=Qe.DEFAULT_ANISOTROPY,h=wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=si(),this.name="",this.source=new td(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Vu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Mr:t.x=t.x-Math.floor(t.x);break;case $i:t.x=t.x<0?0:1;break;case Tl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Mr:t.y=t.y-Math.floor(t.y);break;case $i:t.y=t.y<0?0:1;break;case Tl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Qe.DEFAULT_IMAGE=null;Qe.DEFAULT_MAPPING=Vu;Qe.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,s=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],g=l[9],x=l[2],m=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(c+1)/2,y=(p+1)/2,R=(f+1)/2,C=(h+d)/4,P=(u+x)/4,I=(g+m)/4;return b>y&&b>R?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=C/n,r=P/n):y>R?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=C/s,r=I/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=P/r,s=I/r),this.set(n,s,r,e),this}let T=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(d-h)*(d-h));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(u-x)/T,this.z=(d-h)/T,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Jf extends $s{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Qe(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new td(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends Jf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ed extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qf extends Qe{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=$i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bn{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3];const d=r[o+0],p=r[o+1],g=r[o+2],x=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(a===1){t[e+0]=d,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==d||c!==p||h!==g){let m=1-a;const f=l*d+c*p+h*g+u*x,T=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const R=Math.sqrt(b),C=Math.atan2(R,f*T);m=Math.sin(m*C)/R,a=Math.sin(a*C)/R}const y=a*T;if(l=l*m+d*y,c=c*m+p*y,h=h*m+g*y,u=u*m+x*y,m===1-a){const R=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=R,c*=R,h*=R,u*=R}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=a*g+h*u+l*p-c*d,t[e+1]=l*g+h*d+c*u-a*p,t[e+2]=c*g+h*p+a*d-l*u,t[e+3]=h*g-a*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),p=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"YXZ":this._x=d*h*u+c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"ZXY":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u-d*p*g;break;case"ZYX":this._x=d*h*u-c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u+d*p*g;break;case"YZX":this._x=d*h*u+c*p*g,this._y=c*p*u+d*h*g,this._z=c*h*g-d*p*u,this._w=c*h*u-d*p*g;break;case"XZY":this._x=d*h*u-c*p*g,this._y=c*p*u-d*h*g,this._z=c*h*g+d*p*u,this._w=c*h*u+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+a+u;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){const p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){const p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ze(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class A{constructor(t=0,e=0,n=0){A.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(mh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(mh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),h=2*(a*e-r*s),u=2*(r*n-o*e);return this.x=e+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ze(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ga=new A,mh=new bn;class Pr{constructor(t=new A(1/0,1/0,1/0),e=new A(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Rn):Rn.fromBufferAttribute(r,o),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Or.subVectors(this.max,js),os.subVectors(t.a,js),as.subVectors(t.b,js),ls.subVectors(t.c,js),pi.subVectors(as,os),mi.subVectors(ls,as),Ci.subVectors(os,ls);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ci.z,Ci.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ci.z,0,-Ci.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ci.y,Ci.x,0];return!va(e,os,as,ls,Or)||(e=[1,0,0,0,1,0,0,0,1],!va(e,os,as,ls,Or))?!1:(Br.crossVectors(pi,mi),e=[Br.x,Br.y,Br.z],va(e,os,as,ls,Or))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wn=[new A,new A,new A,new A,new A,new A,new A,new A],Rn=new A,Fr=new Pr,os=new A,as=new A,ls=new A,pi=new A,mi=new A,Ci=new A,js=new A,Or=new A,Br=new A,Pi=new A;function va(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Pi.fromArray(i,r);const a=s.x*Math.abs(Pi.x)+s.y*Math.abs(Pi.y)+s.z*Math.abs(Pi.z),l=t.dot(Pi),c=e.dot(Pi),h=n.dot(Pi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const t0=new Pr,Js=new A,xa=new A;class Lr{constructor(t=new A,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):t0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Js.subVectors(t,this.center);const e=Js.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Js,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(xa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Js.copy(t.center).add(xa)),this.expandByPoint(Js.copy(t.center).sub(xa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xn=new A,_a=new A,Hr=new A,gi=new A,ya=new A,Vr=new A,Ma=new A;class Dc{constructor(t=new A,e=new A(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_a.copy(t).add(e).multiplyScalar(.5),Hr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(_a);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Hr),a=gi.dot(this.direction),l=-gi.dot(Hr),c=gi.lengthSq(),h=Math.abs(1-o*o);let u,d,p,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){const x=1/h;u*=x,d*=x,p=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_a).addScaledVector(Hr,d),p}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),s=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(a=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,s,r){ya.subVectors(e,t),Vr.subVectors(n,t),Ma.crossVectors(ya,Vr);let o=this.direction.dot(Ma),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);const l=a*this.direction.dot(Vr.crossVectors(gi,Vr));if(l<0)return null;const c=a*this.direction.dot(ya.cross(gi));if(c<0||l+c>o)return null;const h=-a*gi.dot(Ma);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class he{constructor(t,e,n,s,r,o,a,l,c,h,u,d,p,g,x,m){he.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,h,u,d,p,g,x,m)}set(t,e,n,s,r,o,a,l,c,h,u,d,p,g,x,m){const f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=g,f[11]=x,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new he().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),o=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const d=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=d-x*c,e[9]=-a*l,e[2]=x-d*c,e[6]=g+p*c,e[10]=o*l}else if(t.order==="YXZ"){const d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d+x*a,e[4]=g*a-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-a,e[2]=p*a-g,e[6]=x+d*a,e[10]=o*l}else if(t.order==="ZXY"){const d=l*h,p=l*u,g=c*h,x=c*u;e[0]=d-x*a,e[4]=-o*u,e[8]=g+p*a,e[1]=p+g*a,e[5]=o*h,e[9]=x-d*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const d=o*h,p=o*u,g=a*h,x=a*u;e[0]=l*h,e[4]=g*c-p,e[8]=d*c+x,e[1]=l*u,e[5]=x*c+d,e[9]=p*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=x-d*u,e[8]=g*u+p,e[1]=u,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=p*u+g,e[10]=d-x*u}else if(t.order==="XZY"){const d=o*l,p=o*c,g=a*l,x=a*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+x,e[5]=o*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=a*h,e[10]=x*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(e0,t,n0)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),vi.crossVectors(n,un),vi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),vi.crossVectors(n,un)),vi.normalize(),Gr.crossVectors(un,vi),s[0]=vi.x,s[4]=Gr.x,s[8]=un.x,s[1]=vi.y,s[5]=Gr.y,s[9]=un.y,s[2]=vi.z,s[6]=Gr.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],g=n[2],x=n[6],m=n[10],f=n[14],T=n[3],b=n[7],y=n[11],R=n[15],C=s[0],P=s[4],I=s[8],S=s[12],v=s[1],D=s[5],N=s[9],k=s[13],G=s[2],tt=s[6],X=s[10],K=s[14],H=s[3],at=s[7],ht=s[11],mt=s[15];return r[0]=o*C+a*v+l*G+c*H,r[4]=o*P+a*D+l*tt+c*at,r[8]=o*I+a*N+l*X+c*ht,r[12]=o*S+a*k+l*K+c*mt,r[1]=h*C+u*v+d*G+p*H,r[5]=h*P+u*D+d*tt+p*at,r[9]=h*I+u*N+d*X+p*ht,r[13]=h*S+u*k+d*K+p*mt,r[2]=g*C+x*v+m*G+f*H,r[6]=g*P+x*D+m*tt+f*at,r[10]=g*I+x*N+m*X+f*ht,r[14]=g*S+x*k+m*K+f*mt,r[3]=T*C+b*v+y*G+R*H,r[7]=T*P+b*D+y*tt+R*at,r[11]=T*I+b*N+y*X+R*ht,r[15]=T*S+b*k+y*K+R*mt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],g=t[3],x=t[7],m=t[11],f=t[15];return g*(+r*l*u-s*c*u-r*a*d+n*c*d+s*a*p-n*l*p)+x*(+e*l*p-e*c*d+r*o*d-s*o*p+s*c*h-r*l*h)+m*(+e*c*u-e*a*p-r*o*u+n*o*p+r*a*h-n*c*h)+f*(-s*a*h-e*l*u+e*a*d+s*o*u-n*o*d+n*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],g=t[12],x=t[13],m=t[14],f=t[15],T=u*m*c-x*d*c+x*l*p-a*m*p-u*l*f+a*d*f,b=g*d*c-h*m*c-g*l*p+o*m*p+h*l*f-o*d*f,y=h*x*c-g*u*c+g*a*p-o*x*p-h*a*f+o*u*f,R=g*u*l-h*x*l-g*a*d+o*x*d+h*a*m-o*u*m,C=e*T+n*b+s*y+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return t[0]=T*P,t[1]=(x*d*r-u*m*r-x*s*p+n*m*p+u*s*f-n*d*f)*P,t[2]=(a*m*r-x*l*r+x*s*c-n*m*c-a*s*f+n*l*f)*P,t[3]=(u*l*r-a*d*r-u*s*c+n*d*c+a*s*p-n*l*p)*P,t[4]=b*P,t[5]=(h*m*r-g*d*r+g*s*p-e*m*p-h*s*f+e*d*f)*P,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*f-e*l*f)*P,t[7]=(o*d*r-h*l*r+h*s*c-e*d*c-o*s*p+e*l*p)*P,t[8]=y*P,t[9]=(g*u*r-h*x*r-g*n*p+e*x*p+h*n*f-e*u*f)*P,t[10]=(o*x*r-g*a*r+g*n*c-e*x*c-o*n*f+e*a*f)*P,t[11]=(h*a*r-o*u*r-h*n*c+e*u*c+o*n*p-e*a*p)*P,t[12]=R*P,t[13]=(h*x*s-g*u*s+g*n*d-e*x*d-h*n*m+e*u*m)*P,t[14]=(g*a*s-o*x*s-g*n*l+e*x*l+o*n*m-e*a*m)*P,t[15]=(o*u*s-h*a*s+h*n*l-e*u*l-o*n*d+e*a*d)*P,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,u=a+a,d=r*c,p=r*h,g=r*u,x=o*h,m=o*u,f=a*u,T=l*c,b=l*h,y=l*u,R=n.x,C=n.y,P=n.z;return s[0]=(1-(x+f))*R,s[1]=(p+y)*R,s[2]=(g-b)*R,s[3]=0,s[4]=(p-y)*C,s[5]=(1-(d+f))*C,s[6]=(m+T)*C,s[7]=0,s[8]=(g+b)*P,s[9]=(m-T)*P,s[10]=(1-(d+x))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=cs.set(s[0],s[1],s[2]).length();const o=cs.set(s[4],s[5],s[6]).length(),a=cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Cn.copy(this);const c=1/r,h=1/o,u=1/a;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ei){const l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s);let p,g;if(a===ei)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Go)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ei){const l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(o-r),d=(e+t)*c,p=(n+s)*h;let g,x;if(a===ei)g=(o+r)*u,x=-2*u;else if(a===Go)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cs=new A,Cn=new he,e0=new A(0,0,0),n0=new A(1,1,1),vi=new A,Gr=new A,un=new A,gh=new he,vh=new bn;class gn{constructor(t=0,e=0,n=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ze(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return vh.setFromEuler(this),this.setFromQuaternion(vh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class nd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let i0=0;const xh=new A,hs=new bn,Yn=new he,Wr=new A,Qs=new A,s0=new A,r0=new bn,_h=new A(1,0,0),yh=new A(0,1,0),Mh=new A(0,0,1),Sh={type:"added"},o0={type:"removed"},us={type:"childadded",child:null},Sa={type:"childremoved",child:null};class Ee extends $s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i0++}),this.uuid=si(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new A,e=new gn,n=new bn,s=new A(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new he},normalMatrix:{value:new Zt}}),this.matrix=new he,this.matrixWorld=new he,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.multiply(hs),this}rotateOnWorldAxis(t,e){return hs.setFromAxisAngle(t,e),this.quaternion.premultiply(hs),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(yh,t)}rotateZ(t){return this.rotateOnAxis(Mh,t)}translateOnAxis(t,e){return xh.copy(t).applyQuaternion(this.quaternion),this.position.add(xh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(yh,t)}translateZ(t){return this.translateOnAxis(Mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Wr.copy(t):Wr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(Qs,Wr,this.up):Yn.lookAt(Wr,Qs,this.up),this.quaternion.setFromRotationMatrix(Yn),s&&(Yn.extractRotation(s.matrixWorld),hs.setFromRotationMatrix(Yn),this.quaternion.premultiply(hs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Sh),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(o0),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Sh),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,s0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,r0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Ee.DEFAULT_UP=new A(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Pn=new A,$n=new A,ba=new A,qn=new A,ds=new A,fs=new A,bh=new A,wa=new A,Ta=new A,Ea=new A,Aa=new ve,Ra=new ve,Ca=new ve;class pn{constructor(t=new A,e=new A,n=new A){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Pn.subVectors(t,e),s.cross(Pn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Pn.subVectors(s,e),$n.subVectors(n,e),ba.subVectors(t,e);const o=Pn.dot(Pn),a=Pn.dot($n),l=Pn.dot(ba),c=$n.dot($n),h=$n.dot(ba),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;const d=1/u,p=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,qn.x),l.addScaledVector(o,qn.y),l.addScaledVector(a,qn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Aa.setScalar(0),Ra.setScalar(0),Ca.setScalar(0),Aa.fromBufferAttribute(t,e),Ra.fromBufferAttribute(t,n),Ca.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Aa,r.x),o.addScaledVector(Ra,r.y),o.addScaledVector(Ca,r.z),o}static isFrontFacing(t,e,n,s){return Pn.subVectors(n,e),$n.subVectors(t,e),Pn.cross($n).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Pn.subVectors(this.c,this.b),$n.subVectors(this.a,this.b),Pn.cross($n).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return pn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;ds.subVectors(s,n),fs.subVectors(r,n),wa.subVectors(t,n);const l=ds.dot(wa),c=fs.dot(wa);if(l<=0&&c<=0)return e.copy(n);Ta.subVectors(t,s);const h=ds.dot(Ta),u=fs.dot(Ta);if(h>=0&&u<=h)return e.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return o=l/(l-h),e.copy(n).addScaledVector(ds,o);Ea.subVectors(t,r);const p=ds.dot(Ea),g=fs.dot(Ea);if(g>=0&&p<=g)return e.copy(r);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(fs,a);const m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return bh.subVectors(r,s),a=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(bh,a);const f=1/(m+x+d);return o=x*f,a=d*f,e.copy(n).addScaledVector(ds,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const id={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Xr={h:0,s:0,l:0};function Pa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Bt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=Wf(t,1),e=Ze(e,0,1),n=Ze(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Pa(o,r,t+1/3),this.g=Pa(o,r,t),this.b=Pa(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=qe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){const n=id[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=ks(t.r),this.g=ks(t.g),this.b=ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return ie.fromWorkingColorSpace(Xe.copy(this),t),Math.round(Ze(Xe.r*255,0,255))*65536+Math.round(Ze(Xe.g*255,0,255))*256+Math.round(Ze(Xe.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(Xe.copy(this),e);const n=Xe.r,s=Xe.g,r=Xe.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const h=(a+o)/2;if(a===o)l=0,c=0;else{const u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=qe){ie.fromWorkingColorSpace(Xe.copy(this),t);const e=Xe.r,n=Xe.g,s=Xe.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Xr);const n=fa(xi.h,Xr.h,e),s=fa(xi.s,Xr.s,e),r=fa(xi.l,Xr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Xe=new Bt;Bt.NAMES=id;let a0=0;class ui extends $s{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=si(),this.name="",this.blending=Us,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pl,this.blendDst=ml,this.blendEquation=Vi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Bs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ah,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==pl&&(n.blendSrc=this.blendSrc),this.blendDst!==ml&&(n.blendDst=this.blendDst),this.blendEquation!==Vi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ah&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ge extends ui{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Ie=new A,Yr=new ut;class tn{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Jl,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Yr.fromBufferAttribute(this,e),Yr.applyMatrix3(t),this.setXY(e,Yr.x,Yr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Jl&&(t.usage=this.usage),t}}class sd extends tn{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class rd extends tn{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends tn{constructor(t,e,n){super(new Float32Array(t),e,n)}}let l0=0;const xn=new he,La=new Ee,ps=new A,dn=new Pr,tr=new Pr,Be=new A;class ze extends $s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=si(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Qu(t)?rd:sd)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return La.lookAt(t),La.updateMatrix(),this.applyMatrix4(La.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new A(-1/0,-1/0,-1/0),new A(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Be.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Be),Be.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Be)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new A,1/0);return}if(t){const n=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];tr.setFromBufferAttribute(a),this.morphTargetsRelative?(Be.addVectors(dn.min,tr.min),dn.expandByPoint(Be),Be.addVectors(dn.max,tr.max),dn.expandByPoint(Be)):(dn.expandByPoint(tr.min),dn.expandByPoint(tr.max))}dn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Be));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Be.fromBufferAttribute(a,c),l&&(ps.fromBufferAttribute(t,c),Be.add(ps)),s=Math.max(s,n.distanceToSquared(Be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let I=0;I<n.count;I++)a[I]=new A,l[I]=new A;const c=new A,h=new A,u=new A,d=new ut,p=new ut,g=new ut,x=new A,m=new A;function f(I,S,v){c.fromBufferAttribute(n,I),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,v),d.fromBufferAttribute(r,I),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),g.sub(d);const D=1/(p.x*g.y-g.x*p.y);isFinite(D)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(D),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(D),a[I].add(x),a[S].add(x),a[v].add(x),l[I].add(m),l[S].add(m),l[v].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let I=0,S=T.length;I<S;++I){const v=T[I],D=v.start,N=v.count;for(let k=D,G=D+N;k<G;k+=3)f(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const b=new A,y=new A,R=new A,C=new A;function P(I){R.fromBufferAttribute(s,I),C.copy(R);const S=a[I];b.copy(S),b.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(C,S);const D=y.dot(l[I])<0?-1:1;o.setXYZW(I,b.x,b.y,b.z,D)}for(let I=0,S=T.length;I<S;++I){const v=T[I],D=v.start,N=v.count;for(let k=D,G=D+N;k<G;k+=3)P(t.getX(k+0)),P(t.getX(k+1)),P(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);const s=new A,r=new A,o=new A,a=new A,l=new A,c=new A,h=new A,u=new A;if(t)for(let d=0,p=t.count;d<p;d+=3){const g=t.getX(d+0),x=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Be.fromBufferAttribute(t,e),Be.normalize(),t.setXYZ(e,Be.x,Be.y,Be.z)}toNonIndexed(){function t(a,l){const c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let f=0;f<h;f++)d[g++]=c[p++]}return new tn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){const d=c[h],p=t(d,n);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,h=o.length;c<h;c++){const u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wh=new he,Li=new Dc,$r=new Lr,Th=new A,qr=new A,Zr=new A,Kr=new A,Da=new A,jr=new A,Eh=new A,Jr=new A;class Tt extends Ee{constructor(t=new ze,e=new ge){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){jr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=a[l],u=r[l];h!==0&&(Da.fromBufferAttribute(u,t),o?jr.addScaledVector(Da,h):jr.addScaledVector(Da.sub(e),h))}e.add(jr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(r),Li.copy(t.ray).recast(t.near),!($r.containsPoint(Li.origin)===!1&&(Li.intersectSphere($r,Th)===null||Li.origin.distanceToSquared(Th)>(t.far-t.near)**2))&&(wh.copy(r).invert(),Li.copy(t.ray).applyMatrix4(wh),!(n.boundingBox!==null&&Li.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Li)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=o[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,R=b;y<R;y+=3){const C=a.getX(y),P=a.getX(y+1),I=a.getX(y+2);s=Qr(this,f,t,n,c,h,u,C,P,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const T=a.getX(m),b=a.getX(m+1),y=a.getX(m+2);s=Qr(this,o,t,n,c,h,u,T,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){const m=d[g],f=o[m.materialIndex],T=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=T,R=b;y<R;y+=3){const C=y,P=y+1,I=y+2;s=Qr(this,f,t,n,c,h,u,C,P,I),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,f=x;m<f;m+=3){const T=m,b=m+1,y=m+2;s=Qr(this,o,t,n,c,h,u,T,b,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function c0(i,t,e,n,s,r,o,a){let l;if(t.side===sn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===ai,a),l===null)return null;Jr.copy(a),Jr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Jr);return c<e.near||c>e.far?null:{distance:c,point:Jr.clone(),object:i}}function Qr(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,qr),i.getVertexPosition(l,Zr),i.getVertexPosition(c,Kr);const h=c0(i,t,e,n,qr,Zr,Kr,Eh);if(h){const u=new A;pn.getBarycoord(Eh,qr,Zr,Kr,u),s&&(h.uv=pn.getInterpolatedAttribute(s,a,l,c,u,new ut)),r&&(h.uv1=pn.getInterpolatedAttribute(r,a,l,c,u,new ut)),o&&(h.normal=pn.getInterpolatedAttribute(o,a,l,c,u,new A),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new A,materialIndex:0};pn.getNormal(qr,Zr,Kr,d.normal),h.face=d,h.barycoord=u}return h}class Je extends ze{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],h=[],u=[];let d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function g(x,m,f,T,b,y,R,C,P,I,S){const v=y/P,D=R/I,N=y/2,k=R/2,G=C/2,tt=P+1,X=I+1;let K=0,H=0;const at=new A;for(let ht=0;ht<X;ht++){const mt=ht*D-k;for(let kt=0;kt<tt;kt++){const Qt=kt*v-N;at[x]=Qt*T,at[m]=mt*b,at[f]=G,c.push(at.x,at.y,at.z),at[x]=0,at[m]=0,at[f]=C>0?1:-1,h.push(at.x,at.y,at.z),u.push(kt/P),u.push(1-ht/I),K+=1}}for(let ht=0;ht<I;ht++)for(let mt=0;mt<P;mt++){const kt=d+mt+tt*ht,Qt=d+mt+tt*(ht+1),it=d+(mt+1)+tt*(ht+1),lt=d+(mt+1)+tt*ht;l.push(kt,Qt,lt),l.push(Qt,it,lt),H+=6}a.addGroup(p,H,S),p+=H,d+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Je(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Xs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){const t={};for(let e=0;e<i.length;e++){const n=Xs(i[e]);for(const s in n)t[s]=n[s]}return t}function h0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function od(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const u0={clone:Xs,merge:nn};var d0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ci extends ui{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=d0,this.fragmentShader=f0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Xs(t.uniforms),this.uniformsGroups=h0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ad extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new he,this.projectionMatrix=new he,this.projectionMatrixInverse=new he,this.coordinateSystem=ei}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const _i=new A,Ah=new ut,Rh=new ut;class cn extends ad{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ql*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ql*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Ah,Rh),e.subVectors(Rh,Ah)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ms=-90,gs=1;class p0 extends Ee{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new cn(ms,gs,t,e);s.layers=this.layers,this.add(s);const r=new cn(ms,gs,t,e);r.layers=this.layers,this.add(r);const o=new cn(ms,gs,t,e);o.layers=this.layers,this.add(o);const a=new cn(ms,gs,t,e);a.layers=this.layers,this.add(a);const l=new cn(ms,gs,t,e);l.layers=this.layers,this.add(l);const c=new cn(ms,gs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Go)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class ld extends Qe{constructor(t,e,n,s,r,o,a,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Hs,super(t,e,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class m0 extends Qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ld(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Je(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:sn,blending:Ti});r.uniforms.tEquirect.value=e;const o=new Tt(s,r),a=e.minFilter;return e.minFilter===qi&&(e.minFilter=Un),new p0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Ia=new A,g0=new A,v0=new Zt;class Oi{constructor(t=new A(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ia.subVectors(n,e).cross(g0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ia),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||v0.getNormalMatrix(t),s=this.coplanarPoint(Ia).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new Lr,to=new A;class Ic{constructor(t=new Oi,e=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ei){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],g=s[9],x=s[10],m=s[11],f=s[12],T=s[13],b=s[14],y=s[15];if(n[0].setComponents(l-r,d-c,m-p,y-f).normalize(),n[1].setComponents(l+r,d+c,m+p,y+f).normalize(),n[2].setComponents(l+o,d+h,m+g,y+T).normalize(),n[3].setComponents(l-o,d-h,m-g,y-T).normalize(),n[4].setComponents(l-a,d-u,m-x,y-b).normalize(),e===ei)n[5].setComponents(l+a,d+u,m+x,y+b).normalize();else if(e===Go)n[5].setComponents(a,u,x,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function cd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function x0(i){const t=new WeakMap;function e(a,l){const c=a.array,h=a.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,a),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<u.length;p++){const g=u[d],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,u[d]=x)}u.length=d+1;for(let p=0,g=u.length;p<g;p++){const x=u[p];i.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class wn extends ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=t/a,d=e/l,p=[],g=[],x=[],m=[];for(let f=0;f<h;f++){const T=f*d-o;for(let b=0;b<c;b++){const y=b*u-r;g.push(y,-T,0),x.push(0,0,1),m.push(b/a),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let T=0;T<a;T++){const b=T+c*f,y=T+c*(f+1),R=T+1+c*(f+1),C=T+1+c*f;p.push(b,y,C),p.push(y,R,C)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wn(t.width,t.height,t.widthSegments,t.heightSegments)}}var _0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y0=`#ifdef USE_ALPHAHASH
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
#endif`,M0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,S0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T0=`#ifdef USE_AOMAP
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
#endif`,E0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,A0=`#ifdef USE_BATCHING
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
#endif`,R0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,C0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,P0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,L0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D0=`#ifdef USE_IRIDESCENCE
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
#endif`,I0=`#ifdef USE_BUMPMAP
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
#endif`,U0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,N0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,F0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,O0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,B0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V0=`#define PI 3.141592653589793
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
} // validated`,G0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,W0=`vec3 transformedNormal = objectNormal;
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
#endif`,X0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,q0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Z0="gl_FragColor = linearToOutputTexel( gl_FragColor );",K0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,j0=`#ifdef USE_ENVMAP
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
#endif`,J0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q0=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ep=`#ifdef USE_ENVMAP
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
#endif`,np=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ip=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,op=`#ifdef USE_GRADIENTMAP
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
}`,ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hp=`uniform bool receiveShadow;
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
#endif`,up=`#ifdef USE_ENVMAP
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
#endif`,dp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gp=`PhysicalMaterial material;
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
#endif`,vp=`struct PhysicalMaterial {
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
}`,xp=`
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
#endif`,_p=`#if defined( RE_IndirectDiffuse )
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
#endif`,yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Sp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ep=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ap=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rp=`#if defined( USE_POINTS_UV )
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
#endif`,Cp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ip=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Up=`#ifdef USE_MORPHTARGETS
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
#endif`,Np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Op=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Hp=`#ifdef USE_NORMALMAP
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
#endif`,Vp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Gp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Wp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Kp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,im=`float getShadowMask() {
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
}`,sm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rm=`#ifdef USE_SKINNING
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
#endif`,om=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,am=`#ifdef USE_SKINNING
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
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,um=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dm=`#ifdef USE_TRANSMISSION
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
#endif`,fm=`#ifdef USE_TRANSMISSION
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
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const xm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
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
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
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
}`,Tm=`#if DEPTH_PACKING == 3200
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
}`,Am=`#define DISTANCE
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pm=`uniform float scale;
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
}`,Lm=`uniform vec3 diffuse;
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
}`,Dm=`#include <common>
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
}`,Um=`#define LAMBERT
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
}`,Nm=`#define LAMBERT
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
}`,zm=`#define MATCAP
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
}`,km=`#define MATCAP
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
}`,Fm=`#define NORMAL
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
}`,Om=`#define NORMAL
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
}`,Hm=`#define PHONG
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
}`,Vm=`#define STANDARD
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
}`,Wm=`#define TOON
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
}`,Xm=`#define TOON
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
}`,Ym=`uniform float size;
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
}`,$m=`uniform vec3 diffuse;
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
}`,qm=`#include <common>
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
}`,Zm=`uniform vec3 color;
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
}`,Km=`uniform float rotation;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:_0,alphahash_pars_fragment:y0,alphamap_fragment:M0,alphamap_pars_fragment:S0,alphatest_fragment:b0,alphatest_pars_fragment:w0,aomap_fragment:T0,aomap_pars_fragment:E0,batching_pars_vertex:A0,batching_vertex:R0,begin_vertex:C0,beginnormal_vertex:P0,bsdfs:L0,iridescence_fragment:D0,bumpmap_pars_fragment:I0,clipping_planes_fragment:U0,clipping_planes_pars_fragment:N0,clipping_planes_pars_vertex:z0,clipping_planes_vertex:k0,color_fragment:F0,color_pars_fragment:O0,color_pars_vertex:B0,color_vertex:H0,common:V0,cube_uv_reflection_fragment:G0,defaultnormal_vertex:W0,displacementmap_pars_vertex:X0,displacementmap_vertex:Y0,emissivemap_fragment:$0,emissivemap_pars_fragment:q0,colorspace_fragment:Z0,colorspace_pars_fragment:K0,envmap_fragment:j0,envmap_common_pars_fragment:J0,envmap_pars_fragment:Q0,envmap_pars_vertex:tp,envmap_physical_pars_fragment:up,envmap_vertex:ep,fog_vertex:np,fog_pars_vertex:ip,fog_fragment:sp,fog_pars_fragment:rp,gradientmap_pars_fragment:op,lightmap_pars_fragment:ap,lights_lambert_fragment:lp,lights_lambert_pars_fragment:cp,lights_pars_begin:hp,lights_toon_fragment:dp,lights_toon_pars_fragment:fp,lights_phong_fragment:pp,lights_phong_pars_fragment:mp,lights_physical_fragment:gp,lights_physical_pars_fragment:vp,lights_fragment_begin:xp,lights_fragment_maps:_p,lights_fragment_end:yp,logdepthbuf_fragment:Mp,logdepthbuf_pars_fragment:Sp,logdepthbuf_pars_vertex:bp,logdepthbuf_vertex:wp,map_fragment:Tp,map_pars_fragment:Ep,map_particle_fragment:Ap,map_particle_pars_fragment:Rp,metalnessmap_fragment:Cp,metalnessmap_pars_fragment:Pp,morphinstance_vertex:Lp,morphcolor_vertex:Dp,morphnormal_vertex:Ip,morphtarget_pars_vertex:Up,morphtarget_vertex:Np,normal_fragment_begin:zp,normal_fragment_maps:kp,normal_pars_fragment:Fp,normal_pars_vertex:Op,normal_vertex:Bp,normalmap_pars_fragment:Hp,clearcoat_normal_fragment_begin:Vp,clearcoat_normal_fragment_maps:Gp,clearcoat_pars_fragment:Wp,iridescence_pars_fragment:Xp,opaque_fragment:Yp,packing:$p,premultiplied_alpha_fragment:qp,project_vertex:Zp,dithering_fragment:Kp,dithering_pars_fragment:jp,roughnessmap_fragment:Jp,roughnessmap_pars_fragment:Qp,shadowmap_pars_fragment:tm,shadowmap_pars_vertex:em,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:sm,skinning_pars_vertex:rm,skinning_vertex:om,skinnormal_vertex:am,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:hm,tonemapping_pars_fragment:um,transmission_fragment:dm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:vm,background_vert:xm,background_frag:_m,backgroundCube_vert:ym,backgroundCube_frag:Mm,cube_vert:Sm,cube_frag:bm,depth_vert:wm,depth_frag:Tm,distanceRGBA_vert:Em,distanceRGBA_frag:Am,equirect_vert:Rm,equirect_frag:Cm,linedashed_vert:Pm,linedashed_frag:Lm,meshbasic_vert:Dm,meshbasic_frag:Im,meshlambert_vert:Um,meshlambert_frag:Nm,meshmatcap_vert:zm,meshmatcap_frag:km,meshnormal_vert:Fm,meshnormal_frag:Om,meshphong_vert:Bm,meshphong_frag:Hm,meshphysical_vert:Vm,meshphysical_frag:Gm,meshtoon_vert:Wm,meshtoon_frag:Xm,points_vert:Ym,points_frag:$m,shadow_vert:qm,shadow_frag:Zm,sprite_vert:Km,sprite_frag:jm},xt={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},Fn={basic:{uniforms:nn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:nn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:nn([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:nn([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:nn([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:nn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:nn([xt.points,xt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:nn([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:nn([xt.common,xt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:nn([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:nn([xt.sprite,xt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:nn([xt.common,xt.displacementmap,{referencePosition:{value:new A},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:nn([xt.lights,xt.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Fn.physical={uniforms:nn([Fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};const eo={r:0,b:0,g:0},Ii=new gn,Jm=new he;function Qm(i,t,e,n,s,r,o){const a=new Bt(0);let l=r===!0?0:1,c,h,u=null,d=0,p=null;function g(T){let b=T.isScene===!0?T.background:null;return b&&b.isTexture&&(b=(T.backgroundBlurriness>0?e:t).get(b)),b}function x(T){let b=!1;const y=g(T);y===null?f(a,l):y&&y.isColor&&(f(y,1),b=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,o):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,b){const y=g(b);y&&(y.isCubeTexture||y.mapping===oa)?(h===void 0&&(h=new Tt(new Je(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Xs(Fn.backgroundCube.uniforms),vertexShader:Fn.backgroundCube.vertexShader,fragmentShader:Fn.backgroundCube.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(R,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ii.copy(b.backgroundRotation),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(Ii)),h.material.toneMapped=ie.getTransfer(y.colorSpace)!==pe,(u!==y||d!==y.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Tt(new wn(2,2),new ci({name:"BackgroundMaterial",uniforms:Xs(Fn.background.uniforms),vertexShader:Fn.background.vertexShader,fragmentShader:Fn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=ie.getTransfer(y.colorSpace)!==pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function f(T,b){T.getRGB(eo,od(i)),n.buffers.color.setClear(eo.r,eo.g,eo.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(T,b=1){a.set(T),l=b,f(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,f(a,l)},render:x,addToRenderList:m}}function tg(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,o=!1;function a(v,D,N,k,G){let tt=!1;const X=u(k,N,D);r!==X&&(r=X,c(r.object)),tt=p(v,k,N,G),tt&&g(v,k,N,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,y(v,D,N,k),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function h(v){return i.deleteVertexArray(v)}function u(v,D,N){const k=N.wireframe===!0;let G=n[v.id];G===void 0&&(G={},n[v.id]=G);let tt=G[D.id];tt===void 0&&(tt={},G[D.id]=tt);let X=tt[k];return X===void 0&&(X=d(l()),tt[k]=X),X}function d(v){const D=[],N=[],k=[];for(let G=0;G<e;G++)D[G]=0,N[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:N,attributeDivisors:k,object:v,attributes:{},index:null}}function p(v,D,N,k){const G=r.attributes,tt=D.attributes;let X=0;const K=N.getAttributes();for(const H in K)if(K[H].location>=0){const ht=G[H];let mt=tt[H];if(mt===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(mt=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(mt=v.instanceColor)),ht===void 0||ht.attribute!==mt||mt&&ht.data!==mt.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function g(v,D,N,k){const G={},tt=D.attributes;let X=0;const K=N.getAttributes();for(const H in K)if(K[H].location>=0){let ht=tt[H];ht===void 0&&(H==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),H==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor));const mt={};mt.attribute=ht,ht&&ht.data&&(mt.data=ht.data),G[H]=mt,X++}r.attributes=G,r.attributesNum=X,r.index=k}function x(){const v=r.newAttributes;for(let D=0,N=v.length;D<N;D++)v[D]=0}function m(v){f(v,0)}function f(v,D){const N=r.newAttributes,k=r.enabledAttributes,G=r.attributeDivisors;N[v]=1,k[v]===0&&(i.enableVertexAttribArray(v),k[v]=1),G[v]!==D&&(i.vertexAttribDivisor(v,D),G[v]=D)}function T(){const v=r.newAttributes,D=r.enabledAttributes;for(let N=0,k=D.length;N<k;N++)D[N]!==v[N]&&(i.disableVertexAttribArray(N),D[N]=0)}function b(v,D,N,k,G,tt,X){X===!0?i.vertexAttribIPointer(v,D,N,G,tt):i.vertexAttribPointer(v,D,N,k,G,tt)}function y(v,D,N,k){x();const G=k.attributes,tt=N.getAttributes(),X=D.defaultAttributeValues;for(const K in tt){const H=tt[K];if(H.location>=0){let at=G[K];if(at===void 0&&(K==="instanceMatrix"&&v.instanceMatrix&&(at=v.instanceMatrix),K==="instanceColor"&&v.instanceColor&&(at=v.instanceColor)),at!==void 0){const ht=at.normalized,mt=at.itemSize,kt=t.get(at);if(kt===void 0)continue;const Qt=kt.buffer,it=kt.type,lt=kt.bytesPerElement,Mt=it===i.INT||it===i.UNSIGNED_INT||at.gpuType===wc;if(at.isInterleavedBufferAttribute){const dt=at.data,Ut=dt.stride,Ft=at.offset;if(dt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<H.locationSize;Nt++)f(H.location+Nt,dt.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Nt=0;Nt<H.locationSize;Nt++)m(H.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let Nt=0;Nt<H.locationSize;Nt++)b(H.location+Nt,mt/H.locationSize,it,ht,Ut*lt,(Ft+mt/H.locationSize*Nt)*lt,Mt)}else{if(at.isInstancedBufferAttribute){for(let dt=0;dt<H.locationSize;dt++)f(H.location+dt,at.meshPerAttribute);v.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let dt=0;dt<H.locationSize;dt++)m(H.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let dt=0;dt<H.locationSize;dt++)b(H.location+dt,mt/H.locationSize,it,ht,mt*lt,mt/H.locationSize*dt*lt,Mt)}}else if(X!==void 0){const ht=X[K];if(ht!==void 0)switch(ht.length){case 2:i.vertexAttrib2fv(H.location,ht);break;case 3:i.vertexAttrib3fv(H.location,ht);break;case 4:i.vertexAttrib4fv(H.location,ht);break;default:i.vertexAttrib1fv(H.location,ht)}}}}T()}function R(){I();for(const v in n){const D=n[v];for(const N in D){const k=D[N];for(const G in k)h(k[G].object),delete k[G];delete D[N]}delete n[v]}}function C(v){if(n[v.id]===void 0)return;const D=n[v.id];for(const N in D){const k=D[N];for(const G in k)h(k[G].object),delete k[G];delete D[N]}delete n[v.id]}function P(v){for(const D in n){const N=n[D];if(N[v.id]===void 0)continue;const k=N[v.id];for(const G in k)h(k[G].object),delete k[G];delete N[v.id]}}function I(){S(),o=!0,r!==s&&(r=s,c(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:I,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:x,enableAttribute:m,disableUnusedAttributes:T}}function eg(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function a(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,d){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let x=0;x<u;x++)g+=h[x]*d[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function ng(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Nn&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(P){const I=P===Cr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==li&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==ti&&!I)}function l(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=g>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:T,maxVaryings:b,maxFragmentUniforms:y,vertexTextures:R,maxSamples:C}}function ig(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Oi,a=new Zt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){const g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const T=r?0:n,b=T*4;let y=f.clippingState||null;l.value=y,y=h(g,d,b,p);for(let R=0;R!==b;++R)y[R]=e[R];f.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=T}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,g){const x=u!==null?u.length:0;let m=null;if(x!==0){if(m=l.value,g!==!0||m===null){const f=p+x*4,T=d.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<f)&&(m=new Float32Array(f));for(let b=0,y=p;b!==x;++b,y+=4)o.copy(u[b]).applyMatrix4(T,a),o.normal.toArray(m,y),m[y+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function sg(i){let t=new WeakMap;function e(o,a){return a===bl?o.mapping=Hs:a===wl&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===bl||a===wl)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new m0(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class hd extends ad{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ls=4,Ch=[.125,.215,.35,.446,.526,.582],Gi=20,Ua=new hd,Ph=new Bt;let Na=null,za=0,ka=0,Fa=!1;const Bi=(1+Math.sqrt(5))/2,vs=1/Bi,Lh=[new A(-Bi,vs,0),new A(Bi,vs,0),new A(-vs,0,Bi),new A(vs,0,Bi),new A(0,Bi,-vs),new A(0,Bi,vs),new A(-1,1,-1),new A(1,1,-1),new A(-1,1,1),new A(1,1,1)];class tc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Na=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Na,za,ka),this._renderer.xr.enabled=Fa,t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hs||t.mapping===Vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Na=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Fa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Un,minFilter:Un,generateMipmaps:!1,type:Cr,format:Nn,colorSpace:Ys,depthBuffer:!1},s=Dh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Dh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rg(r)),this._blurMaterial=og(r,t,e)}return s}_compileMaterial(t){const e=new Tt(this._lodPlanes[0],t);this._renderer.compile(e,Ua)}_sceneToCubeUV(t,e,n,s){const a=new cn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ph),h.toneMapping=ii,h.autoClear=!1;const p=new ge({name:"PMREM.Background",side:sn,depthWrite:!1,depthTest:!1}),g=new Tt(new Je,p);let x=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(Ph),x=!0);for(let f=0;f<6;f++){const T=f%3;T===0?(a.up.set(0,l[f],0),a.lookAt(c[f],0,0)):T===1?(a.up.set(0,0,l[f]),a.lookAt(0,c[f],0)):(a.up.set(0,l[f],0),a.lookAt(0,0,c[f]));const b=this._cubeSize;no(s,T*b,f>2?b:0,b,b),h.setRenderTarget(s),x&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Hs||t.mapping===Vs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ih());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Tt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;no(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Ua)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Lh[(s-r-1)%Lh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Tt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Gi-1),x=r/g,m=isFinite(r)?1+Math.floor(h*x):Gi;m>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gi}`);const f=[];let T=0;for(let P=0;P<Gi;++P){const I=P/x,S=Math.exp(-I*I/2);f.push(S),P===0?T+=S:P<m&&(T+=2*S)}for(let P=0;P<f.length;P++)f[P]=f[P]/T;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-n;const y=this._sizeLods[s],R=3*y*(s>b-Ls?s-b+Ls:0),C=4*(this._cubeSize-y);no(e,R,C,3*y,2*y),l.setRenderTarget(e),l.render(u,Ua)}}function rg(i){const t=[],e=[],n=[];let s=i;const r=i-Ls+1+Ch.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Ls?l=Ch[o-i+Ls-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,x=3,m=2,f=1,T=new Float32Array(x*g*p),b=new Float32Array(m*g*p),y=new Float32Array(f*g*p);for(let C=0;C<p;C++){const P=C%3*2/3-1,I=C>2?0:-1,S=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];T.set(S,x*g*C),b.set(d,m*g*C);const v=[C,C,C,C,C,C];y.set(v,f*g*C)}const R=new ze;R.setAttribute("position",new tn(T,x)),R.setAttribute("uv",new tn(b,m)),R.setAttribute("faceIndex",new tn(y,f)),t.push(R),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Dh(i,t,e){const n=new Qi(i,t,e);return n.texture.mapping=oa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function no(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function og(i,t,e){const n=new Float32Array(Gi),s=new A(0,1,0);return new ci({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Ih(){return new ci({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Uc(),fragmentShader:`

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
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Uh(){return new ci({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Uc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ti,depthTest:!1,depthWrite:!1})}function Uc(){return`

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
	`}function ag(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===bl||l===wl,h=l===Hs||l===Vs;if(c||h){let u=t.get(a);const d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new tc(i)),u=c?e.fromEquirectangular(a,u):e.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),u.texture;if(u!==void 0)return u.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new tc(i)),u=c?e.fromEquirectangular(a):e.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,t.set(a,u),a.addEventListener("dispose",r),u.texture):null}}}return a}function s(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function lg(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&ur("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cg(i,t,e,n){const s={},r=new WeakMap;function o(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);for(const g in d.morphAttributes){const x=d.morphAttributes[g];for(let m=0,f=x.length;m<f;m++)t.remove(x[m])}d.removeEventListener("dispose",o),delete s[d.id];const p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const g in d)t.update(d[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const x=p[g];for(let m=0,f=x.length;m<f;m++)t.update(x[m],i.ARRAY_BUFFER)}}function c(u){const d=[],p=u.index,g=u.attributes.position;let x=0;if(p!==null){const T=p.array;x=p.version;for(let b=0,y=T.length;b<y;b+=3){const R=T[b+0],C=T[b+1],P=T[b+2];d.push(R,C,C,P,P,R)}}else if(g!==void 0){const T=g.array;x=g.version;for(let b=0,y=T.length/3-1;b<y;b+=3){const R=b+0,C=b+1,P=b+2;d.push(R,C,C,P,P,R)}}else return;const m=new(Qu(d)?rd:sd)(d,1);m.version=x;const f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){const d=r.get(u);if(d){const p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:a,update:l,getWireframeAttribute:h}}function hg(i,t,e){let n;function s(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,g);let m=0;for(let f=0;f<g;f++)m+=p[f];e.update(m,n,1)}function u(d,p,g,x){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],x[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,x,0,g);let f=0;for(let T=0;T<g;T++)f+=p[T]*x[T];e.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function ug(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function dg(i,t,e){const n=new WeakMap,s=new ve;function r(o,a,l){const c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==u){let v=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var p=v;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],T=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),m===!0&&(y=3);let R=a.attributes.position.count*y,C=1;R>t.maxTextureSize&&(C=Math.ceil(R/t.maxTextureSize),R=t.maxTextureSize);const P=new Float32Array(R*C*4*u),I=new ed(P,R,C,u);I.type=ti,I.needsUpdate=!0;const S=y*4;for(let D=0;D<u;D++){const N=f[D],k=T[D],G=b[D],tt=R*C*4*D;for(let X=0;X<N.count;X++){const K=X*S;g===!0&&(s.fromBufferAttribute(N,X),P[tt+K+0]=s.x,P[tt+K+1]=s.y,P[tt+K+2]=s.z,P[tt+K+3]=0),x===!0&&(s.fromBufferAttribute(k,X),P[tt+K+4]=s.x,P[tt+K+5]=s.y,P[tt+K+6]=s.z,P[tt+K+7]=0),m===!0&&(s.fromBufferAttribute(G,X),P[tt+K+8]=s.x,P[tt+K+9]=s.y,P[tt+K+10]=s.z,P[tt+K+11]=G.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new ut(R,C)},n.set(a,d),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function fg(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class ud extends Qe{constructor(t,e,n,s,r,o,a,l,c,h=zs){if(h!==zs&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===zs&&(n=Ji),n===void 0&&h===Ws&&(n=Gs),super(null,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const dd=new Qe,Nh=new ud(1,1),fd=new ed,pd=new Qf,md=new ld,zh=[],kh=[],Fh=new Float32Array(16),Oh=new Float32Array(9),Bh=new Float32Array(4);function qs(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=zh[s];if(r===void 0&&(r=new Float32Array(s),zh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Fe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Oe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function la(i,t){let e=kh[t];e===void 0&&(e=new Int32Array(t),kh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2fv(this.addr,t),Oe(e,t)}}function gg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Fe(e,t))return;i.uniform3fv(this.addr,t),Oe(e,t)}}function vg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4fv(this.addr,t),Oe(e,t)}}function xg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Bh.set(n),i.uniformMatrix2fv(this.addr,!1,Bh),Oe(e,n)}}function _g(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Oh.set(n),i.uniformMatrix3fv(this.addr,!1,Oh),Oe(e,n)}}function yg(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Fe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Oe(e,t)}else{if(Fe(e,n))return;Fh.set(n),i.uniformMatrix4fv(this.addr,!1,Fh),Oe(e,n)}}function Mg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Sg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2iv(this.addr,t),Oe(e,t)}}function bg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3iv(this.addr,t),Oe(e,t)}}function wg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4iv(this.addr,t),Oe(e,t)}}function Tg(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Eg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Fe(e,t))return;i.uniform2uiv(this.addr,t),Oe(e,t)}}function Ag(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Fe(e,t))return;i.uniform3uiv(this.addr,t),Oe(e,t)}}function Rg(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Fe(e,t))return;i.uniform4uiv(this.addr,t),Oe(e,t)}}function Cg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Nh.compareFunction=Ju,r=Nh):r=dd,e.setTexture2D(t||r,s)}function Pg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||pd,s)}function Lg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||md,s)}function Dg(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||fd,s)}function Ig(i){switch(i){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return vg;case 35674:return xg;case 35675:return _g;case 35676:return yg;case 5124:case 35670:return Mg;case 35667:case 35671:return Sg;case 35668:case 35672:return bg;case 35669:case 35673:return wg;case 5125:return Tg;case 36294:return Eg;case 36295:return Ag;case 36296:return Rg;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Lg;case 36289:case 36303:case 36311:case 36292:return Dg}}function Ug(i,t){i.uniform1fv(this.addr,t)}function Ng(i,t){const e=qs(t,this.size,2);i.uniform2fv(this.addr,e)}function zg(i,t){const e=qs(t,this.size,3);i.uniform3fv(this.addr,e)}function kg(i,t){const e=qs(t,this.size,4);i.uniform4fv(this.addr,e)}function Fg(i,t){const e=qs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Og(i,t){const e=qs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bg(i,t){const e=qs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Hg(i,t){i.uniform1iv(this.addr,t)}function Vg(i,t){i.uniform2iv(this.addr,t)}function Gg(i,t){i.uniform3iv(this.addr,t)}function Wg(i,t){i.uniform4iv(this.addr,t)}function Xg(i,t){i.uniform1uiv(this.addr,t)}function Yg(i,t){i.uniform2uiv(this.addr,t)}function $g(i,t){i.uniform3uiv(this.addr,t)}function qg(i,t){i.uniform4uiv(this.addr,t)}function Zg(i,t,e){const n=this.cache,s=t.length,r=la(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||dd,r[o])}function Kg(i,t,e){const n=this.cache,s=t.length,r=la(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||pd,r[o])}function jg(i,t,e){const n=this.cache,s=t.length,r=la(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||md,r[o])}function Jg(i,t,e){const n=this.cache,s=t.length,r=la(e,s);Fe(n,r)||(i.uniform1iv(this.addr,r),Oe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||fd,r[o])}function Qg(i){switch(i){case 5126:return Ug;case 35664:return Ng;case 35665:return zg;case 35666:return kg;case 35674:return Fg;case 35675:return Og;case 35676:return Bg;case 5124:case 35670:return Hg;case 35667:case 35671:return Vg;case 35668:case 35672:return Gg;case 35669:case 35673:return Wg;case 5125:return Xg;case 36294:return Yg;case 36295:return $g;case 36296:return qg;case 35678:case 36198:case 36298:case 36306:case 35682:return Zg;case 35679:case 36299:case 36307:return Kg;case 35680:case 36300:case 36308:case 36293:return jg;case 36289:case 36303:case 36311:case 36292:return Jg}}class t1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Ig(e.type)}}class e1{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qg(e.type)}}class n1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const Oa=/(\w+)(\])?(\[|\.)?/g;function Hh(i,t){i.seq.push(t),i.map[t.id]=t}function i1(i,t,e){const n=i.name,s=n.length;for(Oa.lastIndex=0;;){const r=Oa.exec(n),o=Oa.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Hh(e,c===void 0?new t1(a,i,t):new e1(a,i,t));break}else{let u=e.map[a];u===void 0&&(u=new n1(a),Hh(e,u)),e=u}}}class ko{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);i1(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function Vh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const s1=37297;let r1=0;function o1(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Gh=new Zt;function a1(i){ie._getMatrix(Gh,ie.workingColorSpace,i);const t=`mat3( ${Gh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case aa:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Wh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+o1(i.getShaderSource(t),o)}else return s}function l1(i,t){const e=a1(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function c1(i,t){let e;switch(t){case Af:e="Linear";break;case Rf:e="Reinhard";break;case Cf:e="Cineon";break;case Hu:e="ACESFilmic";break;case Lf:e="AgX";break;case Df:e="Neutral";break;case Pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const io=new A;function h1(){ie.getLuminanceCoefficients(io);const i=io.x.toFixed(4),t=io.y.toFixed(4),e=io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u1(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(dr).join(`
`)}function d1(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function f1(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function dr(i){return i!==""}function Xh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Yh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const p1=/^[ \t]*#include +<([\w\d./]+)>/gm;function ec(i){return i.replace(p1,g1)}const m1=new Map;function g1(i,t){let e=Jt[t];if(e===void 0){const n=m1.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ec(e)}const v1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $h(i){return i.replace(v1,x1)}function x1(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function qh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function _1(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Sc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===of?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function y1(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hs:case Vs:t="ENVMAP_TYPE_CUBE";break;case oa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function M1(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vs:t="ENVMAP_MODE_REFRACTION";break}return t}function S1(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bc:t="ENVMAP_BLENDING_MULTIPLY";break;case Tf:t="ENVMAP_BLENDING_MIX";break;case Ef:t="ENVMAP_BLENDING_ADD";break}return t}function b1(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function w1(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=_1(e),c=y1(e),h=M1(e),u=S1(e),d=b1(e),p=u1(e),g=d1(r),x=s.createProgram();let m,f,T=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(dr).join(`
`),f.length>0&&(f+=`
`)):(m=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(dr).join(`
`),f=[qh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ii?"#define TONE_MAPPING":"",e.toneMapping!==ii?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ii?c1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,l1("linearToOutputTexel",e.outputColorSpace),h1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(dr).join(`
`)),o=ec(o),o=Xh(o,e),o=Yh(o,e),a=ec(a),a=Xh(a,e),a=Yh(a,e),o=$h(o),a=$h(a),e.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=T+m+o,y=T+f+a,R=Vh(s,s.VERTEX_SHADER,b),C=Vh(s,s.FRAGMENT_SHADER,y);s.attachShader(x,R),s.attachShader(x,C),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function P(D){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(x).trim(),k=s.getShaderInfoLog(R).trim(),G=s.getShaderInfoLog(C).trim();let tt=!0,X=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,R,C);else{const K=Wh(s,R,"vertex"),H=Wh(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+K+`
`+H)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(k===""||G==="")&&(X=!1);X&&(D.diagnostics={runnable:tt,programLog:N,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:f}})}s.deleteShader(R),s.deleteShader(C),I=new ko(s,x),S=f1(s,x)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let S;this.getAttributes=function(){return S===void 0&&P(this),S};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,s1)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=r1++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=R,this.fragmentShader=C,this}let T1=0;class E1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new A1(t),e.set(t,n)),n}}class A1{constructor(t){this.id=T1++,this.code=t,this.usedTimes=0}}function R1(i,t,e,n,s,r,o){const a=new nd,l=new E1,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,v,D,N,k){const G=N.fog,tt=k.geometry,X=S.isMeshStandardMaterial?N.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||X),H=K&&K.mapping===oa?K.image.height:null,at=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const ht=tt.morphAttributes.position||tt.morphAttributes.normal||tt.morphAttributes.color,mt=ht!==void 0?ht.length:0;let kt=0;tt.morphAttributes.position!==void 0&&(kt=1),tt.morphAttributes.normal!==void 0&&(kt=2),tt.morphAttributes.color!==void 0&&(kt=3);let Qt,it,lt,Mt;if(at){const de=Fn[at];Qt=de.vertexShader,it=de.fragmentShader}else Qt=S.vertexShader,it=S.fragmentShader,l.update(S),lt=l.getVertexShaderID(S),Mt=l.getFragmentShaderID(S);const dt=i.getRenderTarget(),Ut=i.state.buffers.depth.getReversed(),Ft=k.isInstancedMesh===!0,Nt=k.isBatchedMesh===!0,Kt=!!S.map,_=!!S.matcap,U=!!K,E=!!S.aoMap,W=!!S.lightMap,V=!!S.bumpMap,$=!!S.normalMap,Z=!!S.displacementMap,st=!!S.emissiveMap,q=!!S.metalnessMap,w=!!S.roughnessMap,M=S.anisotropy>0,z=S.clearcoat>0,Y=S.dispersion>0,et=S.iridescence>0,Q=S.sheen>0,gt=S.transmission>0,pt=M&&!!S.anisotropyMap,vt=z&&!!S.clearcoatMap,Ot=z&&!!S.clearcoatNormalMap,ct=z&&!!S.clearcoatRoughnessMap,_t=et&&!!S.iridescenceMap,Ht=et&&!!S.iridescenceThicknessMap,Gt=Q&&!!S.sheenColorMap,At=Q&&!!S.sheenRoughnessMap,ne=!!S.specularMap,jt=!!S.specularColorMap,xe=!!S.specularIntensityMap,F=gt&&!!S.transmissionMap,yt=gt&&!!S.thicknessMap,nt=!!S.gradientMap,ot=!!S.alphaMap,wt=S.alphaTest>0,St=!!S.alphaHash,$t=!!S.extensions;let Ae=ii;S.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ae=i.toneMapping);const Ge={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:Qt,fragmentShader:it,defines:S.defines,customVertexShaderID:lt,customFragmentShaderID:Mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&k._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&k.instanceColor!==null,instancingMorph:Ft&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:Ys,alphaToCoverage:!!S.alphaToCoverage,map:Kt,matcap:_,envMap:U,envMapMode:U&&K.mapping,envMapCubeUVHeight:H,aoMap:E,lightMap:W,bumpMap:V,normalMap:$,displacementMap:d&&Z,emissiveMap:st,normalMapObjectSpace:$&&S.normalMapType===zf,normalMapTangentSpace:$&&S.normalMapType===Lc,metalnessMap:q,roughnessMap:w,anisotropy:M,anisotropyMap:pt,clearcoat:z,clearcoatMap:vt,clearcoatNormalMap:Ot,clearcoatRoughnessMap:ct,dispersion:Y,iridescence:et,iridescenceMap:_t,iridescenceThicknessMap:Ht,sheen:Q,sheenColorMap:Gt,sheenRoughnessMap:At,specularMap:ne,specularColorMap:jt,specularIntensityMap:xe,transmission:gt,transmissionMap:F,thicknessMap:yt,gradientMap:nt,opaque:S.transparent===!1&&S.blending===Us&&S.alphaToCoverage===!1,alphaMap:ot,alphaTest:wt,alphaHash:St,combine:S.combine,mapUv:Kt&&x(S.map.channel),aoMapUv:E&&x(S.aoMap.channel),lightMapUv:W&&x(S.lightMap.channel),bumpMapUv:V&&x(S.bumpMap.channel),normalMapUv:$&&x(S.normalMap.channel),displacementMapUv:Z&&x(S.displacementMap.channel),emissiveMapUv:st&&x(S.emissiveMap.channel),metalnessMapUv:q&&x(S.metalnessMap.channel),roughnessMapUv:w&&x(S.roughnessMap.channel),anisotropyMapUv:pt&&x(S.anisotropyMap.channel),clearcoatMapUv:vt&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Ot&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ct&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ht&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:At&&x(S.sheenRoughnessMap.channel),specularMapUv:ne&&x(S.specularMap.channel),specularColorMapUv:jt&&x(S.specularColorMap.channel),specularIntensityMapUv:xe&&x(S.specularIntensityMap.channel),transmissionMapUv:F&&x(S.transmissionMap.channel),thicknessMapUv:yt&&x(S.thicknessMap.channel),alphaMapUv:ot&&x(S.alphaMap.channel),vertexTangents:!!tt.attributes.tangent&&($||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!tt.attributes.color&&tt.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!tt.attributes.uv&&(Kt||ot),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ut,skinning:k.isSkinnedMesh===!0,morphTargets:tt.morphAttributes.position!==void 0,morphNormals:tt.morphAttributes.normal!==void 0,morphColors:tt.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:kt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ae,decodeVideoTexture:Kt&&S.map.isVideoTexture===!0&&ie.getTransfer(S.map.colorSpace)===pe,decodeVideoTextureEmissive:st&&S.emissiveMap.isVideoTexture===!0&&ie.getTransfer(S.emissiveMap.colorSpace)===pe,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Sn,flipSided:S.side===sn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:$t&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&S.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function f(S){const v=[];if(S.shaderID?v.push(S.shaderID):(v.push(S.customVertexShaderID),v.push(S.customFragmentShaderID)),S.defines!==void 0)for(const D in S.defines)v.push(D),v.push(S.defines[D]);return S.isRawShaderMaterial===!1&&(T(v,S),b(v,S),v.push(i.outputColorSpace)),v.push(S.customProgramCacheKey),v.join()}function T(S,v){S.push(v.precision),S.push(v.outputColorSpace),S.push(v.envMapMode),S.push(v.envMapCubeUVHeight),S.push(v.mapUv),S.push(v.alphaMapUv),S.push(v.lightMapUv),S.push(v.aoMapUv),S.push(v.bumpMapUv),S.push(v.normalMapUv),S.push(v.displacementMapUv),S.push(v.emissiveMapUv),S.push(v.metalnessMapUv),S.push(v.roughnessMapUv),S.push(v.anisotropyMapUv),S.push(v.clearcoatMapUv),S.push(v.clearcoatNormalMapUv),S.push(v.clearcoatRoughnessMapUv),S.push(v.iridescenceMapUv),S.push(v.iridescenceThicknessMapUv),S.push(v.sheenColorMapUv),S.push(v.sheenRoughnessMapUv),S.push(v.specularMapUv),S.push(v.specularColorMapUv),S.push(v.specularIntensityMapUv),S.push(v.transmissionMapUv),S.push(v.thicknessMapUv),S.push(v.combine),S.push(v.fogExp2),S.push(v.sizeAttenuation),S.push(v.morphTargetsCount),S.push(v.morphAttributeCount),S.push(v.numDirLights),S.push(v.numPointLights),S.push(v.numSpotLights),S.push(v.numSpotLightMaps),S.push(v.numHemiLights),S.push(v.numRectAreaLights),S.push(v.numDirLightShadows),S.push(v.numPointLightShadows),S.push(v.numSpotLightShadows),S.push(v.numSpotLightShadowsWithMaps),S.push(v.numLightProbes),S.push(v.shadowMapType),S.push(v.toneMapping),S.push(v.numClippingPlanes),S.push(v.numClipIntersection),S.push(v.depthPacking)}function b(S,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const v=g[S.type];let D;if(v){const N=Fn[v];D=u0.clone(N.uniforms)}else D=S.uniforms;return D}function R(S,v){let D;for(let N=0,k=h.length;N<k;N++){const G=h[N];if(G.cacheKey===v){D=G,++D.usedTimes;break}}return D===void 0&&(D=new w1(i,v,S,r),h.push(D)),D}function C(S){if(--S.usedTimes===0){const v=h.indexOf(S);h[v]=h[h.length-1],h.pop(),S.destroy()}}function P(S){l.remove(S)}function I(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:h,dispose:I}}function C1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function P1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Zh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Kh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,g,x,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=g,f.renderOrder=u.renderOrder,f.z=x,f.group=m),t++,f}function a(u,d,p,g,x,m){const f=o(u,d,p,g,x,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,g,x,m){const f=o(u,d,p,g,x,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||P1),n.length>1&&n.sort(d||Zh),s.length>1&&s.sort(d||Zh)}function h(){for(let u=t,d=i.length;u<d;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:h,sort:c}}function L1(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Kh,i.set(n,[o])):s>=r.length?(o=new Kh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function D1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new A,color:new Bt};break;case"SpotLight":e={position:new A,direction:new A,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new A,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new A,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new A,halfWidth:new A,halfHeight:new A};break}return i[t.id]=e,e}}}function I1(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let U1=0;function N1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function z1(i){const t=new D1,e=I1(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new A);const s=new A,r=new he,o=new he;function a(c){let h=0,u=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,f=0,T=0,b=0,y=0,R=0,C=0,P=0;c.sort(N1);for(let S=0,v=c.length;S<v;S++){const D=c[S],N=D.color,k=D.intensity,G=D.distance,tt=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=N.r*k,u+=N.g*k,d+=N.b*k;else if(D.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(D.sh.coefficients[X],k);P++}else if(D.isDirectionalLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const K=D.shadow,H=e.get(D);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=tt,n.directionalShadowMatrix[p]=D.shadow.matrix,T++}n.directional[p]=X,p++}else if(D.isSpotLight){const X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(N).multiplyScalar(k),X.distance=G,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,n.spot[x]=X;const K=D.shadow;if(D.map&&(n.spotLightMap[R]=D.map,R++,K.updateMatrices(D),D.castShadow&&C++),n.spotLightMatrix[x]=K.matrix,D.castShadow){const H=e.get(D);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=tt,y++}x++}else if(D.isRectAreaLight){const X=t.get(D);X.color.copy(N).multiplyScalar(k),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),n.rectArea[m]=X,m++}else if(D.isPointLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const K=D.shadow,H=e.get(D);H.shadowIntensity=K.intensity,H.shadowBias=K.bias,H.shadowNormalBias=K.normalBias,H.shadowRadius=K.radius,H.shadowMapSize=K.mapSize,H.shadowCameraNear=K.camera.near,H.shadowCameraFar=K.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=D.shadow.matrix,b++}n.point[g]=X,g++}else if(D.isHemisphereLight){const X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(k),X.groundColor.copy(D.groundColor).multiplyScalar(k),n.hemi[f]=X,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==p||I.pointLength!==g||I.spotLength!==x||I.rectAreaLength!==m||I.hemiLength!==f||I.numDirectionalShadows!==T||I.numPointShadows!==b||I.numSpotShadows!==y||I.numSpotMaps!==R||I.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=f,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=y+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,I.directionalLength=p,I.pointLength=g,I.spotLength=x,I.rectAreaLength=m,I.hemiLength=f,I.numDirectionalShadows=T,I.numPointShadows=b,I.numSpotShadows=y,I.numSpotMaps=R,I.numLightProbes=P,n.version=U1++)}function l(c,h){let u=0,d=0,p=0,g=0,x=0;const m=h.matrixWorldInverse;for(let f=0,T=c.length;f<T;f++){const b=c[f];if(b.isDirectionalLight){const y=n.directional[u];y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(b.isSpotLight){const y=n.spot[p];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const y=n.rectArea[g];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),o.identity(),r.copy(b.matrixWorld),r.premultiply(m),o.extractRotation(r),y.halfWidth.set(b.width*.5,0,0),y.halfHeight.set(0,b.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(b.matrixWorld),y.position.applyMatrix4(m),d++}else if(b.isHemisphereLight){const y=n.hemi[x];y.direction.setFromMatrixPosition(b.matrixWorld),y.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:n}}function jh(i){const t=new z1(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function k1(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new jh(i),t.set(s,[a])):r>=o.length?(a=new jh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class F1 extends ui{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class O1 extends ui{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,H1=`uniform sampler2D shadow_pass;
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
}`;function V1(i,t,e){let n=new Ic;const s=new ut,r=new ut,o=new ve,a=new F1({depthPacking:Nf}),l=new O1,c={},h=e.maxTextureSize,u={[ai]:sn,[sn]:ai,[Sn]:Sn},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:B1,fragmentShader:H1}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new Tt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let f=this.type;this.render=function(C,P,I){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||C.length===0)return;const S=i.getRenderTarget(),v=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Ti),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const k=f!==jn&&this.type===jn,G=f===jn&&this.type!==jn;for(let tt=0,X=C.length;tt<X;tt++){const K=C[tt],H=K.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);const at=H.getFrameExtents();if(s.multiply(at),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/at.x),s.x=r.x*at.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/at.y),s.y=r.y*at.y,H.mapSize.y=r.y)),H.map===null||k===!0||G===!0){const mt=this.type!==jn?{minFilter:mn,magFilter:mn}:{};H.map!==null&&H.map.dispose(),H.map=new Qi(s.x,s.y,mt),H.map.texture.name=K.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();const ht=H.getViewportCount();for(let mt=0;mt<ht;mt++){const kt=H.getViewport(mt);o.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),N.viewport(o),H.updateMatrices(K,mt),n=H.getFrustum(),y(P,I,H.camera,K,this.type)}H.isPointLightShadow!==!0&&this.type===jn&&T(H,I),H.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(S,v,D)};function T(C,P){const I=t.update(x);d.defines.VSM_SAMPLES!==C.blurSamples&&(d.defines.VSM_SAMPLES=C.blurSamples,p.defines.VSM_SAMPLES=C.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Qi(s.x,s.y)),d.uniforms.shadow_pass.value=C.map.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(P,null,I,d,x,null),p.uniforms.shadow_pass.value=C.mapPass.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(P,null,I,p,x,null)}function b(C,P,I,S){let v=null;const D=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(D!==void 0)v=D;else if(v=I.isPointLight===!0?l:a,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const N=v.uuid,k=P.uuid;let G=c[N];G===void 0&&(G={},c[N]=G);let tt=G[k];tt===void 0&&(tt=v.clone(),G[k]=tt,P.addEventListener("dispose",R)),v=tt}if(v.visible=P.visible,v.wireframe=P.wireframe,S===jn?v.side=P.shadowSide!==null?P.shadowSide:P.side:v.side=P.shadowSide!==null?P.shadowSide:u[P.side],v.alphaMap=P.alphaMap,v.alphaTest=P.alphaTest,v.map=P.map,v.clipShadows=P.clipShadows,v.clippingPlanes=P.clippingPlanes,v.clipIntersection=P.clipIntersection,v.displacementMap=P.displacementMap,v.displacementScale=P.displacementScale,v.displacementBias=P.displacementBias,v.wireframeLinewidth=P.wireframeLinewidth,v.linewidth=P.linewidth,I.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const N=i.properties.get(v);N.light=I}return v}function y(C,P,I,S,v){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&v===jn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const k=t.update(C),G=C.material;if(Array.isArray(G)){const tt=k.groups;for(let X=0,K=tt.length;X<K;X++){const H=tt[X],at=G[H.materialIndex];if(at&&at.visible){const ht=b(C,at,S,v);C.onBeforeShadow(i,C,P,I,k,ht,H),i.renderBufferDirect(I,null,k,ht,C,H),C.onAfterShadow(i,C,P,I,k,ht,H)}}}else if(G.visible){const tt=b(C,G,S,v);C.onBeforeShadow(i,C,P,I,k,tt,null),i.renderBufferDirect(I,null,k,tt,C,null),C.onAfterShadow(i,C,P,I,k,tt,null)}}const N=C.children;for(let k=0,G=N.length;k<G;k++)y(N[k],P,I,S,v)}function R(C){C.target.removeEventListener("dispose",R);for(const I in c){const S=c[I],v=C.target.uuid;v in S&&(S[v].dispose(),delete S[v])}}}const G1={[gl]:vl,[xl]:Ml,[_l]:Sl,[Bs]:yl,[vl]:gl,[Ml]:xl,[Sl]:_l,[yl]:Bs};function W1(i,t){function e(){let F=!1;const yt=new ve;let nt=null;const ot=new ve(0,0,0,0);return{setMask:function(wt){nt!==wt&&!F&&(i.colorMask(wt,wt,wt,wt),nt=wt)},setLocked:function(wt){F=wt},setClear:function(wt,St,$t,Ae,Ge){Ge===!0&&(wt*=Ae,St*=Ae,$t*=Ae),yt.set(wt,St,$t,Ae),ot.equals(yt)===!1&&(i.clearColor(wt,St,$t,Ae),ot.copy(yt))},reset:function(){F=!1,nt=null,ot.set(-1,0,0,0)}}}function n(){let F=!1,yt=!1,nt=null,ot=null,wt=null;return{setReversed:function(St){if(yt!==St){const $t=t.get("EXT_clip_control");yt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT);const Ae=wt;wt=null,this.setClear(Ae)}yt=St},getReversed:function(){return yt},setTest:function(St){St?dt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(St){nt!==St&&!F&&(i.depthMask(St),nt=St)},setFunc:function(St){if(yt&&(St=G1[St]),ot!==St){switch(St){case gl:i.depthFunc(i.NEVER);break;case vl:i.depthFunc(i.ALWAYS);break;case xl:i.depthFunc(i.LESS);break;case Bs:i.depthFunc(i.LEQUAL);break;case _l:i.depthFunc(i.EQUAL);break;case yl:i.depthFunc(i.GEQUAL);break;case Ml:i.depthFunc(i.GREATER);break;case Sl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ot=St}},setLocked:function(St){F=St},setClear:function(St){wt!==St&&(yt&&(St=1-St),i.clearDepth(St),wt=St)},reset:function(){F=!1,nt=null,ot=null,wt=null,yt=!1}}}function s(){let F=!1,yt=null,nt=null,ot=null,wt=null,St=null,$t=null,Ae=null,Ge=null;return{setTest:function(de){F||(de?dt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(de){yt!==de&&!F&&(i.stencilMask(de),yt=de)},setFunc:function(de,En,Vn){(nt!==de||ot!==En||wt!==Vn)&&(i.stencilFunc(de,En,Vn),nt=de,ot=En,wt=Vn)},setOp:function(de,En,Vn){(St!==de||$t!==En||Ae!==Vn)&&(i.stencilOp(de,En,Vn),St=de,$t=En,Ae=Vn)},setLocked:function(de){F=de},setClear:function(de){Ge!==de&&(i.clearStencil(de),Ge=de)},reset:function(){F=!1,yt=null,nt=null,ot=null,wt=null,St=null,$t=null,Ae=null,Ge=null}}}const r=new e,o=new n,a=new s,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,T=null,b=null,y=null,R=null,C=null,P=new Bt(0,0,0),I=0,S=!1,v=null,D=null,N=null,k=null,G=null;const tt=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,K=0;const H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(H)[1]),X=K>=1):H.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),X=K>=2);let at=null,ht={};const mt=i.getParameter(i.SCISSOR_BOX),kt=i.getParameter(i.VIEWPORT),Qt=new ve().fromArray(mt),it=new ve().fromArray(kt);function lt(F,yt,nt,ot){const wt=new Uint8Array(4),St=i.createTexture();i.bindTexture(F,St),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let $t=0;$t<nt;$t++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,ot,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(yt+$t,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return St}const Mt={};Mt[i.TEXTURE_2D]=lt(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=lt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=lt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=lt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Bs),V(!1),$(sh),dt(i.CULL_FACE),E(Ti);function dt(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function Ut(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function Ft(F,yt){return u[F]!==yt?(i.bindFramebuffer(F,yt),u[F]=yt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=yt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=yt),!0):!1}function Nt(F,yt){let nt=p,ot=!1;if(F){nt=d.get(yt),nt===void 0&&(nt=[],d.set(yt,nt));const wt=F.textures;if(nt.length!==wt.length||nt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,$t=wt.length;St<$t;St++)nt[St]=i.COLOR_ATTACHMENT0+St;nt.length=wt.length,ot=!0}}else nt[0]!==i.BACK&&(nt[0]=i.BACK,ot=!0);ot&&i.drawBuffers(nt)}function Kt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}const _={[Vi]:i.FUNC_ADD,[lf]:i.FUNC_SUBTRACT,[cf]:i.FUNC_REVERSE_SUBTRACT};_[hf]=i.MIN,_[uf]=i.MAX;const U={[df]:i.ZERO,[ff]:i.ONE,[pf]:i.SRC_COLOR,[pl]:i.SRC_ALPHA,[yf]:i.SRC_ALPHA_SATURATE,[xf]:i.DST_COLOR,[gf]:i.DST_ALPHA,[mf]:i.ONE_MINUS_SRC_COLOR,[ml]:i.ONE_MINUS_SRC_ALPHA,[_f]:i.ONE_MINUS_DST_COLOR,[vf]:i.ONE_MINUS_DST_ALPHA,[Mf]:i.CONSTANT_COLOR,[Sf]:i.ONE_MINUS_CONSTANT_COLOR,[bf]:i.CONSTANT_ALPHA,[wf]:i.ONE_MINUS_CONSTANT_ALPHA};function E(F,yt,nt,ot,wt,St,$t,Ae,Ge,de){if(F===Ti){x===!0&&(Ut(i.BLEND),x=!1);return}if(x===!1&&(dt(i.BLEND),x=!0),F!==af){if(F!==m||de!==S){if((f!==Vi||y!==Vi)&&(i.blendEquation(i.FUNC_ADD),f=Vi,y=Vi),de)switch(F){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ns:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case oh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}T=null,b=null,R=null,C=null,P.set(0,0,0),I=0,m=F,S=de}return}wt=wt||yt,St=St||nt,$t=$t||ot,(yt!==f||wt!==y)&&(i.blendEquationSeparate(_[yt],_[wt]),f=yt,y=wt),(nt!==T||ot!==b||St!==R||$t!==C)&&(i.blendFuncSeparate(U[nt],U[ot],U[St],U[$t]),T=nt,b=ot,R=St,C=$t),(Ae.equals(P)===!1||Ge!==I)&&(i.blendColor(Ae.r,Ae.g,Ae.b,Ge),P.copy(Ae),I=Ge),m=F,S=!1}function W(F,yt){F.side===Sn?Ut(i.CULL_FACE):dt(i.CULL_FACE);let nt=F.side===sn;yt&&(nt=!nt),V(nt),F.blending===Us&&F.transparent===!1?E(Ti):E(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),o.setFunc(F.depthFunc),o.setTest(F.depthTest),o.setMask(F.depthWrite),r.setMask(F.colorWrite);const ot=F.stencilWrite;a.setTest(ot),ot&&(a.setMask(F.stencilWriteMask),a.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),a.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),st(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function V(F){v!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),v=F)}function $(F){F!==sf?(dt(i.CULL_FACE),F!==D&&(F===sh?i.cullFace(i.BACK):F===rf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),D=F}function Z(F){F!==N&&(X&&i.lineWidth(F),N=F)}function st(F,yt,nt){F?(dt(i.POLYGON_OFFSET_FILL),(k!==yt||G!==nt)&&(i.polygonOffset(yt,nt),k=yt,G=nt)):Ut(i.POLYGON_OFFSET_FILL)}function q(F){F?dt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function w(F){F===void 0&&(F=i.TEXTURE0+tt-1),at!==F&&(i.activeTexture(F),at=F)}function M(F,yt,nt){nt===void 0&&(at===null?nt=i.TEXTURE0+tt-1:nt=at);let ot=ht[nt];ot===void 0&&(ot={type:void 0,texture:void 0},ht[nt]=ot),(ot.type!==F||ot.texture!==yt)&&(at!==nt&&(i.activeTexture(nt),at=nt),i.bindTexture(F,yt||Mt[F]),ot.type=F,ot.texture=yt)}function z(){const F=ht[at];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function gt(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ot(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ct(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ht(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(F){Qt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Qt.copy(F))}function At(F){it.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),it.copy(F))}function ne(F,yt){let nt=c.get(yt);nt===void 0&&(nt=new WeakMap,c.set(yt,nt));let ot=nt.get(F);ot===void 0&&(ot=i.getUniformBlockIndex(yt,F.name),nt.set(F,ot))}function jt(F,yt){const ot=c.get(yt).get(F);l.get(yt)!==ot&&(i.uniformBlockBinding(yt,ot,F.__bindingPointIndex),l.set(yt,ot))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},at=null,ht={},u={},d=new WeakMap,p=[],g=null,x=!1,m=null,f=null,T=null,b=null,y=null,R=null,C=null,P=new Bt(0,0,0),I=0,S=!1,v=null,D=null,N=null,k=null,G=null,Qt.set(0,0,i.canvas.width,i.canvas.height),it.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Ut,bindFramebuffer:Ft,drawBuffers:Nt,useProgram:Kt,setBlending:E,setMaterial:W,setFlipSided:V,setCullFace:$,setLineWidth:Z,setPolygonOffset:st,setScissorTest:q,activeTexture:w,bindTexture:M,unbindTexture:z,compressedTexImage2D:Y,compressedTexImage3D:et,texImage2D:_t,texImage3D:Ht,updateUBOMapping:ne,uniformBlockBinding:jt,texStorage2D:Ot,texStorage3D:ct,texSubImage2D:Q,texSubImage3D:gt,compressedTexSubImage2D:pt,compressedTexSubImage3D:vt,scissor:Gt,viewport:At,reset:xe}}function Jh(i,t,e,n){const s=X1(n);switch(e){case Yu:return i*t;case qu:return i*t;case Zu:return i*t*2;case Ac:return i*t/s.components*s.byteLength;case Rc:return i*t/s.components*s.byteLength;case Ku:return i*t*2/s.components*s.byteLength;case Cc:return i*t*2/s.components*s.byteLength;case $u:return i*t*3/s.components*s.byteLength;case Nn:return i*t*4/s.components*s.byteLength;case Pc:return i*t*4/s.components*s.byteLength;case Lo:case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Io:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Al:case Cl:return Math.max(i,16)*Math.max(t,8)/4;case El:case Rl:return Math.max(i,8)*Math.max(t,8)/2;case Pl:case Ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ul:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case kl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ol:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Gl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Yl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case No:case $l:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case ju:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Kl:case jl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function X1(i){switch(i){case li:case Gu:return{byteLength:1,components:1};case Sr:case Wu:case Cr:return{byteLength:2,components:1};case Tc:case Ec:return{byteLength:2,components:4};case Ji:case wc:case ti:return{byteLength:4,components:1};case Xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Y1(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ut,h=new WeakMap;let u;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,M){return p?new OffscreenCanvas(w,M):Wo("canvas")}function x(w,M,z){let Y=1;const et=q(w);if((et.width>z||et.height>z)&&(Y=z/Math.max(et.width,et.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const Q=Math.floor(Y*et.width),gt=Math.floor(Y*et.height);u===void 0&&(u=g(Q,gt));const pt=M?g(Q,gt):u;return pt.width=Q,pt.height=gt,pt.getContext("2d").drawImage(w,0,0,Q,gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+Q+"x"+gt+")."),pt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function T(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,M,z,Y,et=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let Q=M;if(M===i.RED&&(z===i.FLOAT&&(Q=i.R32F),z===i.HALF_FLOAT&&(Q=i.R16F),z===i.UNSIGNED_BYTE&&(Q=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.R8UI),z===i.UNSIGNED_SHORT&&(Q=i.R16UI),z===i.UNSIGNED_INT&&(Q=i.R32UI),z===i.BYTE&&(Q=i.R8I),z===i.SHORT&&(Q=i.R16I),z===i.INT&&(Q=i.R32I)),M===i.RG&&(z===i.FLOAT&&(Q=i.RG32F),z===i.HALF_FLOAT&&(Q=i.RG16F),z===i.UNSIGNED_BYTE&&(Q=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RG8UI),z===i.UNSIGNED_SHORT&&(Q=i.RG16UI),z===i.UNSIGNED_INT&&(Q=i.RG32UI),z===i.BYTE&&(Q=i.RG8I),z===i.SHORT&&(Q=i.RG16I),z===i.INT&&(Q=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),z===i.UNSIGNED_INT&&(Q=i.RGB32UI),z===i.BYTE&&(Q=i.RGB8I),z===i.SHORT&&(Q=i.RGB16I),z===i.INT&&(Q=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),z===i.UNSIGNED_INT&&(Q=i.RGBA32UI),z===i.BYTE&&(Q=i.RGBA8I),z===i.SHORT&&(Q=i.RGBA16I),z===i.INT&&(Q=i.RGBA32I)),M===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),M===i.RGBA){const gt=et?aa:ie.getTransfer(Y);z===i.FLOAT&&(Q=i.RGBA32F),z===i.HALF_FLOAT&&(Q=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Q=gt===pe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function y(w,M){let z;return w?M===null||M===Ji||M===Gs?z=i.DEPTH24_STENCIL8:M===ti?z=i.DEPTH32F_STENCIL8:M===Sr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ji||M===Gs?z=i.DEPTH_COMPONENT24:M===ti?z=i.DEPTH_COMPONENT32F:M===Sr&&(z=i.DEPTH_COMPONENT16),z}function R(w,M){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==mn&&w.minFilter!==Un?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function C(w){const M=w.target;M.removeEventListener("dispose",C),I(M),M.isVideoTexture&&h.delete(M)}function P(w){const M=w.target;M.removeEventListener("dispose",P),v(M)}function I(w){const M=n.get(w);if(M.__webglInit===void 0)return;const z=w.source,Y=d.get(z);if(Y){const et=Y[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(w),Object.keys(Y).length===0&&d.delete(z)}n.remove(w)}function S(w){const M=n.get(w);i.deleteTexture(M.__webglTexture);const z=w.source,Y=d.get(z);delete Y[M.__cacheKey],o.memory.textures--}function v(w){const M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(M.__webglFramebuffer[Y]))for(let et=0;et<M.__webglFramebuffer[Y].length;et++)i.deleteFramebuffer(M.__webglFramebuffer[Y][et]);else i.deleteFramebuffer(M.__webglFramebuffer[Y]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Y])}else{if(Array.isArray(M.__webglFramebuffer))for(let Y=0;Y<M.__webglFramebuffer.length;Y++)i.deleteFramebuffer(M.__webglFramebuffer[Y]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Y=0;Y<M.__webglColorRenderbuffer.length;Y++)M.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Y]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const z=w.textures;for(let Y=0,et=z.length;Y<et;Y++){const Q=n.get(z[Y]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),o.memory.textures--),n.remove(z[Y])}n.remove(w)}let D=0;function N(){D=0}function k(){const w=D;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),D+=1,w}function G(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function tt(w,M){const z=n.get(w);if(w.isVideoTexture&&Z(w),w.isRenderTargetTexture===!1&&w.version>0&&z.__version!==w.version){const Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{it(z,w,M);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function X(w,M){const z=n.get(w);if(w.version>0&&z.__version!==w.version){it(z,w,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function K(w,M){const z=n.get(w);if(w.version>0&&z.__version!==w.version){it(z,w,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function H(w,M){const z=n.get(w);if(w.version>0&&z.__version!==w.version){lt(z,w,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}const at={[Mr]:i.REPEAT,[$i]:i.CLAMP_TO_EDGE,[Tl]:i.MIRRORED_REPEAT},ht={[mn]:i.NEAREST,[If]:i.NEAREST_MIPMAP_NEAREST,[kr]:i.NEAREST_MIPMAP_LINEAR,[Un]:i.LINEAR,[da]:i.LINEAR_MIPMAP_NEAREST,[qi]:i.LINEAR_MIPMAP_LINEAR},mt={[kf]:i.NEVER,[Gf]:i.ALWAYS,[Ff]:i.LESS,[Ju]:i.LEQUAL,[Of]:i.EQUAL,[Vf]:i.GEQUAL,[Bf]:i.GREATER,[Hf]:i.NOTEQUAL};function kt(w,M){if(M.type===ti&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Un||M.magFilter===da||M.magFilter===kr||M.magFilter===qi||M.minFilter===Un||M.minFilter===da||M.minFilter===kr||M.minFilter===qi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,at[M.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,at[M.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,at[M.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,ht[M.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,ht[M.minFilter]),M.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,mt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===mn||M.minFilter!==kr&&M.minFilter!==qi||M.type===ti&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Qt(w,M){let z=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",C));const Y=M.source;let et=d.get(Y);et===void 0&&(et={},d.set(Y,et));const Q=G(M);if(Q!==w.__cacheKey){et[Q]===void 0&&(et[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[Q].usedTimes++;const gt=et[w.__cacheKey];gt!==void 0&&(et[w.__cacheKey].usedTimes--,gt.usedTimes===0&&S(M)),w.__cacheKey=Q,w.__webglTexture=et[Q].texture}return z}function it(w,M,z){let Y=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Y=i.TEXTURE_3D);const et=Qt(w,M),Q=M.source;e.bindTexture(Y,w.__webglTexture,i.TEXTURE0+z);const gt=n.get(Q);if(Q.version!==gt.__version||et===!0){e.activeTexture(i.TEXTURE0+z);const pt=ie.getPrimaries(ie.workingColorSpace),vt=M.colorSpace===wi?null:ie.getPrimaries(M.colorSpace),Ot=M.colorSpace===wi||pt===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot);let ct=x(M.image,!1,s.maxTextureSize);ct=st(M,ct);const _t=r.convert(M.format,M.colorSpace),Ht=r.convert(M.type);let Gt=b(M.internalFormat,_t,Ht,M.colorSpace,M.isVideoTexture);kt(Y,M);let At;const ne=M.mipmaps,jt=M.isVideoTexture!==!0,xe=gt.__version===void 0||et===!0,F=Q.dataReady,yt=R(M,ct);if(M.isDepthTexture)Gt=y(M.format===Ws,M.type),xe&&(jt?e.texStorage2D(i.TEXTURE_2D,1,Gt,ct.width,ct.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ct.width,ct.height,0,_t,Ht,null));else if(M.isDataTexture)if(ne.length>0){jt&&xe&&e.texStorage2D(i.TEXTURE_2D,yt,Gt,ne[0].width,ne[0].height);for(let nt=0,ot=ne.length;nt<ot;nt++)At=ne[nt],jt?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,At.width,At.height,_t,Ht,At.data):e.texImage2D(i.TEXTURE_2D,nt,Gt,At.width,At.height,0,_t,Ht,At.data);M.generateMipmaps=!1}else jt?(xe&&e.texStorage2D(i.TEXTURE_2D,yt,Gt,ct.width,ct.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ct.width,ct.height,_t,Ht,ct.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ct.width,ct.height,0,_t,Ht,ct.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){jt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Gt,ne[0].width,ne[0].height,ct.depth);for(let nt=0,ot=ne.length;nt<ot;nt++)if(At=ne[nt],M.format!==Nn)if(_t!==null)if(jt){if(F)if(M.layerUpdates.size>0){const wt=Jh(At.width,At.height,M.format,M.type);for(const St of M.layerUpdates){const $t=At.data.subarray(St*wt/At.data.BYTES_PER_ELEMENT,(St+1)*wt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,St,At.width,At.height,1,_t,$t)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,At.width,At.height,ct.depth,_t,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Gt,At.width,At.height,ct.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else jt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,At.width,At.height,ct.depth,_t,Ht,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Gt,At.width,At.height,ct.depth,0,_t,Ht,At.data)}else{jt&&xe&&e.texStorage2D(i.TEXTURE_2D,yt,Gt,ne[0].width,ne[0].height);for(let nt=0,ot=ne.length;nt<ot;nt++)At=ne[nt],M.format!==Nn?_t!==null?jt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,At.width,At.height,_t,At.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Gt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):jt?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,At.width,At.height,_t,Ht,At.data):e.texImage2D(i.TEXTURE_2D,nt,Gt,At.width,At.height,0,_t,Ht,At.data)}else if(M.isDataArrayTexture)if(jt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,yt,Gt,ct.width,ct.height,ct.depth),F)if(M.layerUpdates.size>0){const nt=Jh(ct.width,ct.height,M.format,M.type);for(const ot of M.layerUpdates){const wt=ct.data.subarray(ot*nt/ct.data.BYTES_PER_ELEMENT,(ot+1)*nt/ct.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ot,ct.width,ct.height,1,_t,Ht,wt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ct.width,ct.height,ct.depth,_t,Ht,ct.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ct.width,ct.height,ct.depth,0,_t,Ht,ct.data);else if(M.isData3DTexture)jt?(xe&&e.texStorage3D(i.TEXTURE_3D,yt,Gt,ct.width,ct.height,ct.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ct.width,ct.height,ct.depth,_t,Ht,ct.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ct.width,ct.height,ct.depth,0,_t,Ht,ct.data);else if(M.isFramebufferTexture){if(xe)if(jt)e.texStorage2D(i.TEXTURE_2D,yt,Gt,ct.width,ct.height);else{let nt=ct.width,ot=ct.height;for(let wt=0;wt<yt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Gt,nt,ot,0,_t,Ht,null),nt>>=1,ot>>=1}}else if(ne.length>0){if(jt&&xe){const nt=q(ne[0]);e.texStorage2D(i.TEXTURE_2D,yt,Gt,nt.width,nt.height)}for(let nt=0,ot=ne.length;nt<ot;nt++)At=ne[nt],jt?F&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,_t,Ht,At):e.texImage2D(i.TEXTURE_2D,nt,Gt,_t,Ht,At);M.generateMipmaps=!1}else if(jt){if(xe){const nt=q(ct);e.texStorage2D(i.TEXTURE_2D,yt,Gt,nt.width,nt.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,_t,Ht,ct)}else e.texImage2D(i.TEXTURE_2D,0,Gt,_t,Ht,ct);m(M)&&f(Y),gt.__version=Q.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function lt(w,M,z){if(M.image.length!==6)return;const Y=Qt(w,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+z);const Q=n.get(et);if(et.version!==Q.__version||Y===!0){e.activeTexture(i.TEXTURE0+z);const gt=ie.getPrimaries(ie.workingColorSpace),pt=M.colorSpace===wi?null:ie.getPrimaries(M.colorSpace),vt=M.colorSpace===wi||gt===pt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Ot=M.isCompressedTexture||M.image[0].isCompressedTexture,ct=M.image[0]&&M.image[0].isDataTexture,_t=[];for(let ot=0;ot<6;ot++)!Ot&&!ct?_t[ot]=x(M.image[ot],!0,s.maxCubemapSize):_t[ot]=ct?M.image[ot].image:M.image[ot],_t[ot]=st(M,_t[ot]);const Ht=_t[0],Gt=r.convert(M.format,M.colorSpace),At=r.convert(M.type),ne=b(M.internalFormat,Gt,At,M.colorSpace),jt=M.isVideoTexture!==!0,xe=Q.__version===void 0||Y===!0,F=et.dataReady;let yt=R(M,Ht);kt(i.TEXTURE_CUBE_MAP,M);let nt;if(Ot){jt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,ne,Ht.width,Ht.height);for(let ot=0;ot<6;ot++){nt=_t[ot].mipmaps;for(let wt=0;wt<nt.length;wt++){const St=nt[wt];M.format!==Nn?Gt!==null?jt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,St.width,St.height,Gt,St.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,ne,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):jt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,0,0,St.width,St.height,Gt,At,St.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt,ne,St.width,St.height,0,Gt,At,St.data)}}}else{if(nt=M.mipmaps,jt&&xe){nt.length>0&&yt++;const ot=q(_t[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,yt,ne,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ct){jt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,_t[ot].width,_t[ot].height,Gt,At,_t[ot].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,_t[ot].width,_t[ot].height,0,Gt,At,_t[ot].data);for(let wt=0;wt<nt.length;wt++){const $t=nt[wt].image[ot].image;jt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,$t.width,$t.height,Gt,At,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,ne,$t.width,$t.height,0,Gt,At,$t.data)}}else{jt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Gt,At,_t[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,ne,Gt,At,_t[ot]);for(let wt=0;wt<nt.length;wt++){const St=nt[wt];jt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,0,0,Gt,At,St.image[ot]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,wt+1,ne,Gt,At,St.image[ot])}}}m(M)&&f(i.TEXTURE_CUBE_MAP),Q.__version=et.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Mt(w,M,z,Y,et,Q){const gt=r.convert(z.format,z.colorSpace),pt=r.convert(z.type),vt=b(z.internalFormat,gt,pt,z.colorSpace),Ot=n.get(M),ct=n.get(z);if(ct.__renderTarget=M,!Ot.__hasExternalTextures){const _t=Math.max(1,M.width>>Q),Ht=Math.max(1,M.height>>Q);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,Q,vt,_t,Ht,M.depth,0,gt,pt,null):e.texImage2D(et,Q,vt,_t,Ht,0,gt,pt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),$(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,et,ct.__webglTexture,0,V(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,et,ct.__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(w,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,w),M.depthBuffer){const Y=M.depthTexture,et=Y&&Y.isDepthTexture?Y.type:null,Q=y(M.stencilBuffer,et),gt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=V(M);$(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pt,Q,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,pt,Q,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Q,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,w)}else{const Y=M.textures;for(let et=0;et<Y.length;et++){const Q=Y[et],gt=r.convert(Q.format,Q.colorSpace),pt=r.convert(Q.type),vt=b(Q.internalFormat,gt,pt,Q.colorSpace),Ot=V(M);z&&$(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,vt,M.width,M.height):$(M)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ot,vt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,vt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ut(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(M.depthTexture);Y.__renderTarget=M,(!Y.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),tt(M.depthTexture,0);const et=Y.__webglTexture,Q=V(M);if(M.depthTexture.format===zs)$(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(M.depthTexture.format===Ws)$(M)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ft(w){const M=n.get(w),z=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const Y=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Y){const et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Y.removeEventListener("dispose",et)};Y.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=Y}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Ut(M.__webglFramebuffer,w)}else if(z){M.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Y]),M.__webglDepthbuffer[Y]===void 0)M.__webglDepthbuffer[Y]=i.createRenderbuffer(),dt(M.__webglDepthbuffer[Y],w,!1);else{const et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=M.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,Q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),dt(M.__webglDepthbuffer,w,!1);else{const Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(w,M,z){const Y=n.get(w);M!==void 0&&Mt(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ft(w)}function Kt(w){const M=w.texture,z=n.get(w),Y=n.get(M);w.addEventListener("dispose",P);const et=w.textures,Q=w.isWebGLCubeRenderTarget===!0,gt=et.length>1;if(gt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=M.version,o.memory.textures++),Q){z.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[pt]=[];for(let vt=0;vt<M.mipmaps.length;vt++)z.__webglFramebuffer[pt][vt]=i.createFramebuffer()}else z.__webglFramebuffer[pt]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let pt=0;pt<M.mipmaps.length;pt++)z.__webglFramebuffer[pt]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(gt)for(let pt=0,vt=et.length;pt<vt;pt++){const Ot=n.get(et[pt]);Ot.__webglTexture===void 0&&(Ot.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&$(w)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let pt=0;pt<et.length;pt++){const vt=et[pt];z.__webglColorRenderbuffer[pt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[pt]);const Ot=r.convert(vt.format,vt.colorSpace),ct=r.convert(vt.type),_t=b(vt.internalFormat,Ot,ct,vt.colorSpace,w.isXRRenderTarget===!0),Ht=V(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ht,_t,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pt,i.RENDERBUFFER,z.__webglColorRenderbuffer[pt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(z.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),kt(i.TEXTURE_CUBE_MAP,M);for(let pt=0;pt<6;pt++)if(M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)Mt(z.__webglFramebuffer[pt][vt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,vt);else Mt(z.__webglFramebuffer[pt],w,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);m(M)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(gt){for(let pt=0,vt=et.length;pt<vt;pt++){const Ot=et[pt],ct=n.get(Ot);e.bindTexture(i.TEXTURE_2D,ct.__webglTexture),kt(i.TEXTURE_2D,Ot),Mt(z.__webglFramebuffer,w,Ot,i.COLOR_ATTACHMENT0+pt,i.TEXTURE_2D,0),m(Ot)&&f(i.TEXTURE_2D)}e.unbindTexture()}else{let pt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(pt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(pt,Y.__webglTexture),kt(pt,M),M.mipmaps&&M.mipmaps.length>0)for(let vt=0;vt<M.mipmaps.length;vt++)Mt(z.__webglFramebuffer[vt],w,M,i.COLOR_ATTACHMENT0,pt,vt);else Mt(z.__webglFramebuffer,w,M,i.COLOR_ATTACHMENT0,pt,0);m(M)&&f(pt),e.unbindTexture()}w.depthBuffer&&Ft(w)}function _(w){const M=w.textures;for(let z=0,Y=M.length;z<Y;z++){const et=M[z];if(m(et)){const Q=T(w),gt=n.get(et).__webglTexture;e.bindTexture(Q,gt),f(Q),e.unbindTexture()}}}const U=[],E=[];function W(w){if(w.samples>0){if($(w)===!1){const M=w.textures,z=w.width,Y=w.height;let et=i.COLOR_BUFFER_BIT;const Q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(w),pt=M.length>1;if(pt)for(let vt=0;vt<M.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let vt=0;vt<M.length;vt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),pt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[vt]);const Ot=n.get(M[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ot,0)}i.blitFramebuffer(0,0,z,Y,0,0,z,Y,et,i.NEAREST),l===!0&&(U.length=0,E.length=0,U.push(i.COLOR_ATTACHMENT0+vt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(U.push(Q),E.push(Q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,E)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,U))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pt)for(let vt=0;vt<M.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[vt]);const Ot=n.get(M[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Ot,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const M=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function V(w){return Math.min(s.maxSamples,w.samples)}function $(w){const M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Z(w){const M=o.render.frame;h.get(w)!==M&&(h.set(w,M),w.update())}function st(w,M){const z=w.colorSpace,Y=w.format,et=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||z!==Ys&&z!==wi&&(ie.getTransfer(z)===pe?(Y!==Nn||et!==li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function q(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=N,this.setTexture2D=tt,this.setTexture2DArray=X,this.setTexture3D=K,this.setTextureCube=H,this.rebindTextures=Nt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=_,this.updateMultisampleRenderTarget=W,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=$}function $1(i,t){function e(n,s=wi){let r;const o=ie.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===Tc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ec)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Xu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gu)return i.BYTE;if(n===Wu)return i.SHORT;if(n===Sr)return i.UNSIGNED_SHORT;if(n===wc)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Cr)return i.HALF_FLOAT;if(n===Yu)return i.ALPHA;if(n===$u)return i.RGB;if(n===Nn)return i.RGBA;if(n===qu)return i.LUMINANCE;if(n===Zu)return i.LUMINANCE_ALPHA;if(n===zs)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===Ac)return i.RED;if(n===Rc)return i.RED_INTEGER;if(n===Ku)return i.RG;if(n===Cc)return i.RG_INTEGER;if(n===Pc)return i.RGBA_INTEGER;if(n===Lo||n===Do||n===Io||n===Uo)if(o===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Uo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===El||n===Al||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===El)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Rl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Pl||n===Ll||n===Dl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Pl||n===Ll)return o===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Dl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Il||n===Ul||n===Nl||n===zl||n===kl||n===Fl||n===Ol||n===Bl||n===Hl||n===Vl||n===Gl||n===Wl||n===Xl||n===Yl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Il)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ul)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===zl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===kl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Fl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ol)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Hl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Vl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Gl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Yl)return o===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===$l||n===ql)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return o===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===$l)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ju||n===Zl||n===Kl||n===jl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class q1 extends cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class te extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Z1={type:"move"};class Ba{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new A,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new A),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new A,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new A),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const x of t.hand.values()){const m=e.getJointPose(x,n),f=this._getHandJoint(c,x);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Z1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const K1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,j1=`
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

}`;class J1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Qe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new ci({vertexShader:K1,fragmentShader:j1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Tt(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q1 extends $s{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,g=null;const x=new J1,m=e.getContextAttributes();let f=null,T=null;const b=[],y=[],R=new ut;let C=null;const P=new cn;P.viewport=new ve;const I=new cn;I.viewport=new ve;const S=[P,I],v=new q1;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(it){let lt=b[it];return lt===void 0&&(lt=new Ba,b[it]=lt),lt.getTargetRaySpace()},this.getControllerGrip=function(it){let lt=b[it];return lt===void 0&&(lt=new Ba,b[it]=lt),lt.getGripSpace()},this.getHand=function(it){let lt=b[it];return lt===void 0&&(lt=new Ba,b[it]=lt),lt.getHandSpace()};function k(it){const lt=y.indexOf(it.inputSource);if(lt===-1)return;const Mt=b[lt];Mt!==void 0&&(Mt.update(it.inputSource,it.frame,c||o),Mt.dispatchEvent({type:it.type,data:it.inputSource}))}function G(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",tt);for(let it=0;it<b.length;it++){const lt=y[it];lt!==null&&(y[it]=null,b[it].disconnect(lt))}D=null,N=null,x.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,T=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(it){r=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(it){a=it,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(it){c=it},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(it){if(s=it,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",G),s.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0){const lt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new Qi(p.framebufferWidth,p.framebufferHeight,{format:Nn,type:li,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let lt=null,Mt=null,dt=null;m.depth&&(dt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=m.stencil?Ws:zs,Mt=m.stencil?Gs:Ji);const Ut={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Ut),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),T=new Qi(d.textureWidth,d.textureHeight,{format:Nn,type:li,depthTexture:new ud(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Qt.setContext(s),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function tt(it){for(let lt=0;lt<it.removed.length;lt++){const Mt=it.removed[lt],dt=y.indexOf(Mt);dt>=0&&(y[dt]=null,b[dt].disconnect(Mt))}for(let lt=0;lt<it.added.length;lt++){const Mt=it.added[lt];let dt=y.indexOf(Mt);if(dt===-1){for(let Ft=0;Ft<b.length;Ft++)if(Ft>=y.length){y.push(Mt),dt=Ft;break}else if(y[Ft]===null){y[Ft]=Mt,dt=Ft;break}if(dt===-1)break}const Ut=b[dt];Ut&&Ut.connect(Mt)}}const X=new A,K=new A;function H(it,lt,Mt){X.setFromMatrixPosition(lt.matrixWorld),K.setFromMatrixPosition(Mt.matrixWorld);const dt=X.distanceTo(K),Ut=lt.projectionMatrix.elements,Ft=Mt.projectionMatrix.elements,Nt=Ut[14]/(Ut[10]-1),Kt=Ut[14]/(Ut[10]+1),_=(Ut[9]+1)/Ut[5],U=(Ut[9]-1)/Ut[5],E=(Ut[8]-1)/Ut[0],W=(Ft[8]+1)/Ft[0],V=Nt*E,$=Nt*W,Z=dt/(-E+W),st=Z*-E;if(lt.matrixWorld.decompose(it.position,it.quaternion,it.scale),it.translateX(st),it.translateZ(Z),it.matrixWorld.compose(it.position,it.quaternion,it.scale),it.matrixWorldInverse.copy(it.matrixWorld).invert(),Ut[10]===-1)it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse);else{const q=Nt+Z,w=Kt+Z,M=V-st,z=$+(dt-st),Y=_*Kt/w*q,et=U*Kt/w*q;it.projectionMatrix.makePerspective(M,z,Y,et,q,w),it.projectionMatrixInverse.copy(it.projectionMatrix).invert()}}function at(it,lt){lt===null?it.matrixWorld.copy(it.matrix):it.matrixWorld.multiplyMatrices(lt.matrixWorld,it.matrix),it.matrixWorldInverse.copy(it.matrixWorld).invert()}this.updateCamera=function(it){if(s===null)return;let lt=it.near,Mt=it.far;x.texture!==null&&(x.depthNear>0&&(lt=x.depthNear),x.depthFar>0&&(Mt=x.depthFar)),v.near=I.near=P.near=lt,v.far=I.far=P.far=Mt,(D!==v.near||N!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),D=v.near,N=v.far),P.layers.mask=it.layers.mask|2,I.layers.mask=it.layers.mask|4,v.layers.mask=P.layers.mask|I.layers.mask;const dt=it.parent,Ut=v.cameras;at(v,dt);for(let Ft=0;Ft<Ut.length;Ft++)at(Ut[Ft],dt);Ut.length===2?H(v,P,I):v.projectionMatrix.copy(P.projectionMatrix),ht(it,v,dt)};function ht(it,lt,Mt){Mt===null?it.matrix.copy(lt.matrixWorld):(it.matrix.copy(Mt.matrixWorld),it.matrix.invert(),it.matrix.multiply(lt.matrixWorld)),it.matrix.decompose(it.position,it.quaternion,it.scale),it.updateMatrixWorld(!0),it.projectionMatrix.copy(lt.projectionMatrix),it.projectionMatrixInverse.copy(lt.projectionMatrixInverse),it.isPerspectiveCamera&&(it.fov=Ql*2*Math.atan(1/it.projectionMatrix.elements[5]),it.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(it){l=it,d!==null&&(d.fixedFoveation=it),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=it)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let mt=null;function kt(it,lt){if(h=lt.getViewerPose(c||o),g=lt,h!==null){const Mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(T,p.framebuffer),t.setRenderTarget(T));let dt=!1;Mt.length!==v.cameras.length&&(v.cameras.length=0,dt=!0);for(let Ft=0;Ft<Mt.length;Ft++){const Nt=Mt[Ft];let Kt=null;if(p!==null)Kt=p.getViewport(Nt);else{const U=u.getViewSubImage(d,Nt);Kt=U.viewport,Ft===0&&(t.setRenderTargetTextures(T,U.colorTexture,d.ignoreDepthValues?void 0:U.depthStencilTexture),t.setRenderTarget(T))}let _=S[Ft];_===void 0&&(_=new cn,_.layers.enable(Ft),_.viewport=new ve,S[Ft]=_),_.matrix.fromArray(Nt.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.projectionMatrix.fromArray(Nt.projectionMatrix),_.projectionMatrixInverse.copy(_.projectionMatrix).invert(),_.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Ft===0&&(v.matrix.copy(_.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),dt===!0&&v.cameras.push(_)}const Ut=s.enabledFeatures;if(Ut&&Ut.includes("depth-sensing")){const Ft=u.getDepthInformation(Mt[0]);Ft&&Ft.isValid&&Ft.texture&&x.init(t,Ft,s.renderState)}}for(let Mt=0;Mt<b.length;Mt++){const dt=y[Mt],Ut=b[Mt];dt!==null&&Ut!==void 0&&Ut.update(dt,lt,c||o)}mt&&mt(it,lt),lt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:lt}),g=null}const Qt=new cd;Qt.setAnimationLoop(kt),this.setAnimationLoop=function(it){mt=it},this.dispose=function(){}}}const Ui=new gn,tv=new he;function ev(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,od(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,T,b,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(r(m,f),g(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),x(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?l(m,f,T,b):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===sn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===sn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const T=t.get(f),b=T.envMap,y=T.envMapRotation;b&&(m.envMap.value=b,Ui.copy(y),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),m.envMapRotation.value.setFromMatrix4(tv.makeRotationFromEuler(Ui)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,T,b){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*T,m.scale.value=b*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,T){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===sn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,f){f.matcap&&(m.matcap.value=f.matcap)}function x(m,f){const T=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function nv(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(T,b){const y=b.program;n.uniformBlockBinding(T,y)}function c(T,b){let y=s[T.id];y===void 0&&(g(T),y=h(T),s[T.id]=y,T.addEventListener("dispose",m));const R=b.program;n.updateUBOMapping(T,R);const C=t.render.frame;r[T.id]!==C&&(d(T),r[T.id]=C)}function h(T){const b=u();T.__bindingPointIndex=b;const y=i.createBuffer(),R=T.__size,C=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,R,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,y),y}function u(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(T){const b=s[T.id],y=T.uniforms,R=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let C=0,P=y.length;C<P;C++){const I=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,v=I.length;S<v;S++){const D=I[S];if(p(D,C,S,R)===!0){const N=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let G=0;for(let tt=0;tt<k.length;tt++){const X=k[tt],K=x(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,N+G,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,G),G+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,D.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,b,y,R){const C=T.value,P=b+"_"+y;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{const I=R[P];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return R[P]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function g(T){const b=T.uniforms;let y=0;const R=16;for(let P=0,I=b.length;P<I;P++){const S=Array.isArray(b[P])?b[P]:[b[P]];for(let v=0,D=S.length;v<D;v++){const N=S[v],k=Array.isArray(N.value)?N.value:[N.value];for(let G=0,tt=k.length;G<tt;G++){const X=k[G],K=x(X),H=y%R,at=H%K.boundary,ht=H+at;y+=at,ht!==0&&R-ht<K.storage&&(y+=R-ht),N.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=K.storage}}}const C=y%R;return C>0&&(y+=R-C),T.__size=y,T.__cache={},this}function x(T){const b={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(b.boundary=4,b.storage=4):T.isVector2?(b.boundary=8,b.storage=8):T.isVector3||T.isColor?(b.boundary=16,b.storage=12):T.isVector4?(b.boundary=16,b.storage=16):T.isMatrix3?(b.boundary=48,b.storage=48):T.isMatrix4?(b.boundary=64,b.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),b}function m(T){const b=T.target;b.removeEventListener("dispose",m);const y=o.indexOf(b.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(const T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:l,update:c,dispose:f}}class iv{constructor(t={}){const{canvas:e=Xf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const g=new Uint32Array(4),x=new Int32Array(4);let m=null,f=null;const T=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=qe,this.toneMapping=ii,this.toneMappingExposure=1;const y=this;let R=!1,C=0,P=0,I=null,S=-1,v=null;const D=new ve,N=new ve;let k=null;const G=new Bt(0);let tt=0,X=e.width,K=e.height,H=1,at=null,ht=null;const mt=new ve(0,0,X,K),kt=new ve(0,0,X,K);let Qt=!1;const it=new Ic;let lt=!1,Mt=!1;const dt=new he,Ut=new he,Ft=new A,Nt=new ve,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let _=!1;function U(){return I===null?H:1}let E=n;function W(L,O){return e.getContext(L,O)}try{const L={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Mc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",St,!1),E===null){const O="webgl2";if(E=W(O,L),E===null)throw W(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let V,$,Z,st,q,w,M,z,Y,et,Q,gt,pt,vt,Ot,ct,_t,Ht,Gt,At,ne,jt,xe,F;function yt(){V=new lg(E),V.init(),jt=new $1(E,V),$=new ng(E,V,t,jt),Z=new W1(E,V),$.reverseDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),st=new ug(E),q=new C1,w=new Y1(E,V,Z,q,$,jt,st),M=new sg(y),z=new ag(y),Y=new x0(E),xe=new tg(E,Y),et=new cg(E,Y,st,xe),Q=new fg(E,et,Y,st),Gt=new dg(E,$,w),ct=new ig(q),gt=new R1(y,M,z,V,$,xe,ct),pt=new ev(y,q),vt=new L1,Ot=new k1(V),Ht=new Qm(y,M,z,Z,Q,p,l),_t=new V1(y,Q,$),F=new nv(E,st,$,Z),At=new eg(E,V,st),ne=new hg(E,V,st),st.programs=gt.programs,y.capabilities=$,y.extensions=V,y.properties=q,y.renderLists=vt,y.shadowMap=_t,y.state=Z,y.info=st}yt();const nt=new Q1(y,E);this.xr=nt,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){const L=V.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){const L=V.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(L){L!==void 0&&(H=L,this.setSize(X,K,!1))},this.getSize=function(L){return L.set(X,K)},this.setSize=function(L,O,j=!0){if(nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=L,K=O,e.width=Math.floor(L*H),e.height=Math.floor(O*H),j===!0&&(e.style.width=L+"px",e.style.height=O+"px"),this.setViewport(0,0,L,O)},this.getDrawingBufferSize=function(L){return L.set(X*H,K*H).floor()},this.setDrawingBufferSize=function(L,O,j){X=L,K=O,H=j,e.width=Math.floor(L*j),e.height=Math.floor(O*j),this.setViewport(0,0,L,O)},this.getCurrentViewport=function(L){return L.copy(D)},this.getViewport=function(L){return L.copy(mt)},this.setViewport=function(L,O,j,J){L.isVector4?mt.set(L.x,L.y,L.z,L.w):mt.set(L,O,j,J),Z.viewport(D.copy(mt).multiplyScalar(H).round())},this.getScissor=function(L){return L.copy(kt)},this.setScissor=function(L,O,j,J){L.isVector4?kt.set(L.x,L.y,L.z,L.w):kt.set(L,O,j,J),Z.scissor(N.copy(kt).multiplyScalar(H).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(L){Z.setScissorTest(Qt=L)},this.setOpaqueSort=function(L){at=L},this.setTransparentSort=function(L){ht=L},this.getClearColor=function(L){return L.copy(Ht.getClearColor())},this.setClearColor=function(){Ht.setClearColor.apply(Ht,arguments)},this.getClearAlpha=function(){return Ht.getClearAlpha()},this.setClearAlpha=function(){Ht.setClearAlpha.apply(Ht,arguments)},this.clear=function(L=!0,O=!0,j=!0){let J=0;if(L){let B=!1;if(I!==null){const ft=I.texture.format;B=ft===Pc||ft===Cc||ft===Rc}if(B){const ft=I.texture.type,bt=ft===li||ft===Ji||ft===Sr||ft===Gs||ft===Tc||ft===Ec,Lt=Ht.getClearColor(),Dt=Ht.getClearAlpha(),Xt=Lt.r,qt=Lt.g,It=Lt.b;bt?(g[0]=Xt,g[1]=qt,g[2]=It,g[3]=Dt,E.clearBufferuiv(E.COLOR,0,g)):(x[0]=Xt,x[1]=qt,x[2]=It,x[3]=Dt,E.clearBufferiv(E.COLOR,0,x))}else J|=E.COLOR_BUFFER_BIT}O&&(J|=E.DEPTH_BUFFER_BIT),j&&(J|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),vt.dispose(),Ot.dispose(),q.dispose(),M.dispose(),z.dispose(),Q.dispose(),xe.dispose(),F.dispose(),gt.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Kc),nt.removeEventListener("sessionend",jc),Ri.stop()};function ot(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const L=st.autoReset,O=_t.enabled,j=_t.autoUpdate,J=_t.needsUpdate,B=_t.type;yt(),st.autoReset=L,_t.enabled=O,_t.autoUpdate=j,_t.needsUpdate=J,_t.type=B}function St(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function $t(L){const O=L.target;O.removeEventListener("dispose",$t),Ae(O)}function Ae(L){Ge(L),q.remove(L)}function Ge(L){const O=q.get(L).programs;O!==void 0&&(O.forEach(function(j){gt.releaseProgram(j)}),L.isShaderMaterial&&gt.releaseShaderCache(L))}this.renderBufferDirect=function(L,O,j,J,B,ft){O===null&&(O=Kt);const bt=B.isMesh&&B.matrixWorld.determinant()<0,Lt=tf(L,O,j,J,B);Z.setMaterial(J,bt);let Dt=j.index,Xt=1;if(J.wireframe===!0){if(Dt=et.getWireframeAttribute(j),Dt===void 0)return;Xt=2}const qt=j.drawRange,It=j.attributes.position;let se=qt.start*Xt,_e=(qt.start+qt.count)*Xt;ft!==null&&(se=Math.max(se,ft.start*Xt),_e=Math.min(_e,(ft.start+ft.count)*Xt)),Dt!==null?(se=Math.max(se,0),_e=Math.min(_e,Dt.count)):It!=null&&(se=Math.max(se,0),_e=Math.min(_e,It.count));const ye=_e-se;if(ye<0||ye===1/0)return;xe.setup(B,J,Lt,j,Dt);let rn,le=At;if(Dt!==null&&(rn=Y.get(Dt),le=ne,le.setIndex(rn)),B.isMesh)J.wireframe===!0?(Z.setLineWidth(J.wireframeLinewidth*U()),le.setMode(E.LINES)):le.setMode(E.TRIANGLES);else if(B.isLine){let zt=J.linewidth;zt===void 0&&(zt=1),Z.setLineWidth(zt*U()),B.isLineSegments?le.setMode(E.LINES):B.isLineLoop?le.setMode(E.LINE_LOOP):le.setMode(E.LINE_STRIP)}else B.isPoints?le.setMode(E.POINTS):B.isSprite&&le.setMode(E.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)le.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(V.get("WEBGL_multi_draw"))le.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const zt=B._multiDrawStarts,Gn=B._multiDrawCounts,ce=B._multiDrawCount,An=Dt?Y.get(Dt).bytesPerElement:1,is=q.get(J).currentProgram.getUniforms();for(let hn=0;hn<ce;hn++)is.setValue(E,"_gl_DrawID",hn),le.render(zt[hn]/An,Gn[hn])}else if(B.isInstancedMesh)le.renderInstances(se,ye,B.count);else if(j.isInstancedBufferGeometry){const zt=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Gn=Math.min(j.instanceCount,zt);le.renderInstances(se,ye,Gn)}else le.render(se,ye)};function de(L,O,j){L.transparent===!0&&L.side===Sn&&L.forceSinglePass===!1?(L.side=sn,L.needsUpdate=!0,zr(L,O,j),L.side=ai,L.needsUpdate=!0,zr(L,O,j),L.side=Sn):zr(L,O,j)}this.compile=function(L,O,j=null){j===null&&(j=L),f=Ot.get(j),f.init(O),b.push(f),j.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),L!==j&&L.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();const J=new Set;return L.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const ft=B.material;if(ft)if(Array.isArray(ft))for(let bt=0;bt<ft.length;bt++){const Lt=ft[bt];de(Lt,j,B),J.add(Lt)}else de(ft,j,B),J.add(ft)}),b.pop(),f=null,J},this.compileAsync=function(L,O,j=null){const J=this.compile(L,O,j);return new Promise(B=>{function ft(){if(J.forEach(function(bt){q.get(bt).currentProgram.isReady()&&J.delete(bt)}),J.size===0){B(L);return}setTimeout(ft,10)}V.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let En=null;function Vn(L){En&&En(L)}function Kc(){Ri.stop()}function jc(){Ri.start()}const Ri=new cd;Ri.setAnimationLoop(Vn),typeof self<"u"&&Ri.setContext(self),this.setAnimationLoop=function(L){En=L,nt.setAnimationLoop(L),L===null?Ri.stop():Ri.start()},nt.addEventListener("sessionstart",Kc),nt.addEventListener("sessionend",jc),this.render=function(L,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(O),O=nt.getCamera()),L.isScene===!0&&L.onBeforeRender(y,L,O,I),f=Ot.get(L,b.length),f.init(O),b.push(f),Ut.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),it.setFromProjectionMatrix(Ut),Mt=this.localClippingEnabled,lt=ct.init(this.clippingPlanes,Mt),m=vt.get(L,T.length),m.init(),T.push(m),nt.enabled===!0&&nt.isPresenting===!0){const ft=y.xr.getDepthSensingMesh();ft!==null&&ua(ft,O,-1/0,y.sortObjects)}ua(L,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(at,ht),_=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,_&&Ht.addToRenderList(m,L),this.info.render.frame++,lt===!0&&ct.beginShadows();const j=f.state.shadowsArray;_t.render(j,L,O),lt===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,B=m.transmissive;if(f.setupLights(),O.isArrayCamera){const ft=O.cameras;if(B.length>0)for(let bt=0,Lt=ft.length;bt<Lt;bt++){const Dt=ft[bt];Qc(J,B,L,Dt)}_&&Ht.render(L);for(let bt=0,Lt=ft.length;bt<Lt;bt++){const Dt=ft[bt];Jc(m,L,Dt,Dt.viewport)}}else B.length>0&&Qc(J,B,L,O),_&&Ht.render(L),Jc(m,L,O);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),L.isScene===!0&&L.onAfterRender(y,L,O),xe.resetDefaultState(),S=-1,v=null,b.pop(),b.length>0?(f=b[b.length-1],lt===!0&&ct.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function ua(L,O,j,J){if(L.visible===!1)return;if(L.layers.test(O.layers)){if(L.isGroup)j=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(O);else if(L.isLight)f.pushLight(L),L.castShadow&&f.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||it.intersectsSprite(L)){J&&Nt.setFromMatrixPosition(L.matrixWorld).applyMatrix4(Ut);const bt=Q.update(L),Lt=L.material;Lt.visible&&m.push(L,bt,Lt,j,Nt.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||it.intersectsObject(L))){const bt=Q.update(L),Lt=L.material;if(J&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),Nt.copy(L.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Nt.copy(bt.boundingSphere.center)),Nt.applyMatrix4(L.matrixWorld).applyMatrix4(Ut)),Array.isArray(Lt)){const Dt=bt.groups;for(let Xt=0,qt=Dt.length;Xt<qt;Xt++){const It=Dt[Xt],se=Lt[It.materialIndex];se&&se.visible&&m.push(L,bt,se,j,Nt.z,It)}}else Lt.visible&&m.push(L,bt,Lt,j,Nt.z,null)}}const ft=L.children;for(let bt=0,Lt=ft.length;bt<Lt;bt++)ua(ft[bt],O,j,J)}function Jc(L,O,j,J){const B=L.opaque,ft=L.transmissive,bt=L.transparent;f.setupLightsView(j),lt===!0&&ct.setGlobalState(y.clippingPlanes,j),J&&Z.viewport(D.copy(J)),B.length>0&&Nr(B,O,j),ft.length>0&&Nr(ft,O,j),bt.length>0&&Nr(bt,O,j),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Qc(L,O,j,J){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[J.id]===void 0&&(f.state.transmissionRenderTarget[J.id]=new Qi(1,1,{generateMipmaps:!0,type:V.has("EXT_color_buffer_half_float")||V.has("EXT_color_buffer_float")?Cr:li,minFilter:qi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const ft=f.state.transmissionRenderTarget[J.id],bt=J.viewport||D;ft.setSize(bt.z,bt.w);const Lt=y.getRenderTarget();y.setRenderTarget(ft),y.getClearColor(G),tt=y.getClearAlpha(),tt<1&&y.setClearColor(16777215,.5),y.clear(),_&&Ht.render(j);const Dt=y.toneMapping;y.toneMapping=ii;const Xt=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),f.setupLightsView(J),lt===!0&&ct.setGlobalState(y.clippingPlanes,J),Nr(L,j,J),w.updateMultisampleRenderTarget(ft),w.updateRenderTargetMipmap(ft),V.has("WEBGL_multisampled_render_to_texture")===!1){let qt=!1;for(let It=0,se=O.length;It<se;It++){const _e=O[It],ye=_e.object,rn=_e.geometry,le=_e.material,zt=_e.group;if(le.side===Sn&&ye.layers.test(J.layers)){const Gn=le.side;le.side=sn,le.needsUpdate=!0,th(ye,j,J,rn,le,zt),le.side=Gn,le.needsUpdate=!0,qt=!0}}qt===!0&&(w.updateMultisampleRenderTarget(ft),w.updateRenderTargetMipmap(ft))}y.setRenderTarget(Lt),y.setClearColor(G,tt),Xt!==void 0&&(J.viewport=Xt),y.toneMapping=Dt}function Nr(L,O,j){const J=O.isScene===!0?O.overrideMaterial:null;for(let B=0,ft=L.length;B<ft;B++){const bt=L[B],Lt=bt.object,Dt=bt.geometry,Xt=J===null?bt.material:J,qt=bt.group;Lt.layers.test(j.layers)&&th(Lt,O,j,Dt,Xt,qt)}}function th(L,O,j,J,B,ft){L.onBeforeRender(y,O,j,J,B,ft),L.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),B.onBeforeRender(y,O,j,J,L,ft),B.transparent===!0&&B.side===Sn&&B.forceSinglePass===!1?(B.side=sn,B.needsUpdate=!0,y.renderBufferDirect(j,O,J,B,L,ft),B.side=ai,B.needsUpdate=!0,y.renderBufferDirect(j,O,J,B,L,ft),B.side=Sn):y.renderBufferDirect(j,O,J,B,L,ft),L.onAfterRender(y,O,j,J,B,ft)}function zr(L,O,j){O.isScene!==!0&&(O=Kt);const J=q.get(L),B=f.state.lights,ft=f.state.shadowsArray,bt=B.state.version,Lt=gt.getParameters(L,B.state,ft,O,j),Dt=gt.getProgramCacheKey(Lt);let Xt=J.programs;J.environment=L.isMeshStandardMaterial?O.environment:null,J.fog=O.fog,J.envMap=(L.isMeshStandardMaterial?z:M).get(L.envMap||J.environment),J.envMapRotation=J.environment!==null&&L.envMap===null?O.environmentRotation:L.envMapRotation,Xt===void 0&&(L.addEventListener("dispose",$t),Xt=new Map,J.programs=Xt);let qt=Xt.get(Dt);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===bt)return nh(L,Lt),qt}else Lt.uniforms=gt.getUniforms(L),L.onBeforeCompile(Lt,y),qt=gt.acquireProgram(Lt,Dt),Xt.set(Dt,qt),J.uniforms=Lt.uniforms;const It=J.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(It.clippingPlanes=ct.uniform),nh(L,Lt),J.needsLights=nf(L),J.lightsStateVersion=bt,J.needsLights&&(It.ambientLightColor.value=B.state.ambient,It.lightProbe.value=B.state.probe,It.directionalLights.value=B.state.directional,It.directionalLightShadows.value=B.state.directionalShadow,It.spotLights.value=B.state.spot,It.spotLightShadows.value=B.state.spotShadow,It.rectAreaLights.value=B.state.rectArea,It.ltc_1.value=B.state.rectAreaLTC1,It.ltc_2.value=B.state.rectAreaLTC2,It.pointLights.value=B.state.point,It.pointLightShadows.value=B.state.pointShadow,It.hemisphereLights.value=B.state.hemi,It.directionalShadowMap.value=B.state.directionalShadowMap,It.directionalShadowMatrix.value=B.state.directionalShadowMatrix,It.spotShadowMap.value=B.state.spotShadowMap,It.spotLightMatrix.value=B.state.spotLightMatrix,It.spotLightMap.value=B.state.spotLightMap,It.pointShadowMap.value=B.state.pointShadowMap,It.pointShadowMatrix.value=B.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function eh(L){if(L.uniformsList===null){const O=L.currentProgram.getUniforms();L.uniformsList=ko.seqWithValue(O.seq,L.uniforms)}return L.uniformsList}function nh(L,O){const j=q.get(L);j.outputColorSpace=O.outputColorSpace,j.batching=O.batching,j.batchingColor=O.batchingColor,j.instancing=O.instancing,j.instancingColor=O.instancingColor,j.instancingMorph=O.instancingMorph,j.skinning=O.skinning,j.morphTargets=O.morphTargets,j.morphNormals=O.morphNormals,j.morphColors=O.morphColors,j.morphTargetsCount=O.morphTargetsCount,j.numClippingPlanes=O.numClippingPlanes,j.numIntersection=O.numClipIntersection,j.vertexAlphas=O.vertexAlphas,j.vertexTangents=O.vertexTangents,j.toneMapping=O.toneMapping}function tf(L,O,j,J,B){O.isScene!==!0&&(O=Kt),w.resetTextureUnits();const ft=O.fog,bt=J.isMeshStandardMaterial?O.environment:null,Lt=I===null?y.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ys,Dt=(J.isMeshStandardMaterial?z:M).get(J.envMap||bt),Xt=J.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,qt=!!j.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),It=!!j.morphAttributes.position,se=!!j.morphAttributes.normal,_e=!!j.morphAttributes.color;let ye=ii;J.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(ye=y.toneMapping);const rn=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,le=rn!==void 0?rn.length:0,zt=q.get(J),Gn=f.state.lights;if(lt===!0&&(Mt===!0||L!==v)){const vn=L===v&&J.id===S;ct.setState(J,L,vn)}let ce=!1;J.version===zt.__version?(zt.needsLights&&zt.lightsStateVersion!==Gn.state.version||zt.outputColorSpace!==Lt||B.isBatchedMesh&&zt.batching===!1||!B.isBatchedMesh&&zt.batching===!0||B.isBatchedMesh&&zt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&zt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&zt.instancing===!1||!B.isInstancedMesh&&zt.instancing===!0||B.isSkinnedMesh&&zt.skinning===!1||!B.isSkinnedMesh&&zt.skinning===!0||B.isInstancedMesh&&zt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&zt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&zt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&zt.instancingMorph===!1&&B.morphTexture!==null||zt.envMap!==Dt||J.fog===!0&&zt.fog!==ft||zt.numClippingPlanes!==void 0&&(zt.numClippingPlanes!==ct.numPlanes||zt.numIntersection!==ct.numIntersection)||zt.vertexAlphas!==Xt||zt.vertexTangents!==qt||zt.morphTargets!==It||zt.morphNormals!==se||zt.morphColors!==_e||zt.toneMapping!==ye||zt.morphTargetsCount!==le)&&(ce=!0):(ce=!0,zt.__version=J.version);let An=zt.currentProgram;ce===!0&&(An=zr(J,O,B));let is=!1,hn=!1,Zs=!1;const Me=An.getUniforms(),zn=zt.uniforms;if(Z.useProgram(An.program)&&(is=!0,hn=!0,Zs=!0),J.id!==S&&(S=J.id,hn=!0),is||v!==L){Z.buffers.depth.getReversed()?(dt.copy(L.projectionMatrix),$f(dt),qf(dt),Me.setValue(E,"projectionMatrix",dt)):Me.setValue(E,"projectionMatrix",L.projectionMatrix),Me.setValue(E,"viewMatrix",L.matrixWorldInverse);const di=Me.map.cameraPosition;di!==void 0&&di.setValue(E,Ft.setFromMatrixPosition(L.matrixWorld)),$.logarithmicDepthBuffer&&Me.setValue(E,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Me.setValue(E,"isOrthographic",L.isOrthographicCamera===!0),v!==L&&(v=L,hn=!0,Zs=!0)}if(B.isSkinnedMesh){Me.setOptional(E,B,"bindMatrix"),Me.setOptional(E,B,"bindMatrixInverse");const vn=B.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Me.setValue(E,"boneTexture",vn.boneTexture,w))}B.isBatchedMesh&&(Me.setOptional(E,B,"batchingTexture"),Me.setValue(E,"batchingTexture",B._matricesTexture,w),Me.setOptional(E,B,"batchingIdTexture"),Me.setValue(E,"batchingIdTexture",B._indirectTexture,w),Me.setOptional(E,B,"batchingColorTexture"),B._colorsTexture!==null&&Me.setValue(E,"batchingColorTexture",B._colorsTexture,w));const Ks=j.morphAttributes;if((Ks.position!==void 0||Ks.normal!==void 0||Ks.color!==void 0)&&Gt.update(B,j,An),(hn||zt.receiveShadow!==B.receiveShadow)&&(zt.receiveShadow=B.receiveShadow,Me.setValue(E,"receiveShadow",B.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(zn.envMap.value=Dt,zn.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&O.environment!==null&&(zn.envMapIntensity.value=O.environmentIntensity),hn&&(Me.setValue(E,"toneMappingExposure",y.toneMappingExposure),zt.needsLights&&ef(zn,Zs),ft&&J.fog===!0&&pt.refreshFogUniforms(zn,ft),pt.refreshMaterialUniforms(zn,J,H,K,f.state.transmissionRenderTarget[L.id]),ko.upload(E,eh(zt),zn,w)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(ko.upload(E,eh(zt),zn,w),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Me.setValue(E,"center",B.center),Me.setValue(E,"modelViewMatrix",B.modelViewMatrix),Me.setValue(E,"normalMatrix",B.normalMatrix),Me.setValue(E,"modelMatrix",B.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const vn=J.uniformsGroups;for(let di=0,fi=vn.length;di<fi;di++){const ih=vn[di];F.update(ih,An),F.bind(ih,An)}}return An}function ef(L,O){L.ambientLightColor.needsUpdate=O,L.lightProbe.needsUpdate=O,L.directionalLights.needsUpdate=O,L.directionalLightShadows.needsUpdate=O,L.pointLights.needsUpdate=O,L.pointLightShadows.needsUpdate=O,L.spotLights.needsUpdate=O,L.spotLightShadows.needsUpdate=O,L.rectAreaLights.needsUpdate=O,L.hemisphereLights.needsUpdate=O}function nf(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(L,O,j){q.get(L.texture).__webglTexture=O,q.get(L.depthTexture).__webglTexture=j;const J=q.get(L);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=j===void 0,J.__autoAllocateDepthBuffer||V.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(L,O){const j=q.get(L);j.__webglFramebuffer=O,j.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(L,O=0,j=0){I=L,C=O,P=j;let J=!0,B=null,ft=!1,bt=!1;if(L){const Dt=q.get(L);if(Dt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(E.FRAMEBUFFER,null),J=!1;else if(Dt.__webglFramebuffer===void 0)w.setupRenderTarget(L);else if(Dt.__hasExternalTextures)w.rebindTextures(L,q.get(L.texture).__webglTexture,q.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){const It=L.depthTexture;if(Dt.__boundDepthTexture!==It){if(It!==null&&q.has(It)&&(L.width!==It.image.width||L.height!==It.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(L)}}const Xt=L.texture;(Xt.isData3DTexture||Xt.isDataArrayTexture||Xt.isCompressedArrayTexture)&&(bt=!0);const qt=q.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(qt[O])?B=qt[O][j]:B=qt[O],ft=!0):L.samples>0&&w.useMultisampledRTT(L)===!1?B=q.get(L).__webglMultisampledFramebuffer:Array.isArray(qt)?B=qt[j]:B=qt,D.copy(L.viewport),N.copy(L.scissor),k=L.scissorTest}else D.copy(mt).multiplyScalar(H).floor(),N.copy(kt).multiplyScalar(H).floor(),k=Qt;if(Z.bindFramebuffer(E.FRAMEBUFFER,B)&&J&&Z.drawBuffers(L,B),Z.viewport(D),Z.scissor(N),Z.setScissorTest(k),ft){const Dt=q.get(L.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+O,Dt.__webglTexture,j)}else if(bt){const Dt=q.get(L.texture),Xt=O||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,Dt.__webglTexture,j||0,Xt)}S=-1},this.readRenderTargetPixels=function(L,O,j,J,B,ft,bt){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt){Z.bindFramebuffer(E.FRAMEBUFFER,Lt);try{const Dt=L.texture,Xt=Dt.format,qt=Dt.type;if(!$.textureFormatReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=L.width-J&&j>=0&&j<=L.height-B&&E.readPixels(O,j,J,B,jt.convert(Xt),jt.convert(qt),ft)}finally{const Dt=I!==null?q.get(I).__webglFramebuffer:null;Z.bindFramebuffer(E.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(L,O,j,J,B,ft,bt){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=q.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&bt!==void 0&&(Lt=Lt[bt]),Lt){const Dt=L.texture,Xt=Dt.format,qt=Dt.type;if(!$.textureFormatReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=L.width-J&&j>=0&&j<=L.height-B){Z.bindFramebuffer(E.FRAMEBUFFER,Lt);const It=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,It),E.bufferData(E.PIXEL_PACK_BUFFER,ft.byteLength,E.STREAM_READ),E.readPixels(O,j,J,B,jt.convert(Xt),jt.convert(qt),0);const se=I!==null?q.get(I).__webglFramebuffer:null;Z.bindFramebuffer(E.FRAMEBUFFER,se);const _e=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await Yf(E,_e,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,It),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,ft),E.deleteBuffer(It),E.deleteSync(_e),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(L,O=null,j=0){L.isTexture!==!0&&(ur("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,L=arguments[1]);const J=Math.pow(2,-j),B=Math.floor(L.image.width*J),ft=Math.floor(L.image.height*J),bt=O!==null?O.x:0,Lt=O!==null?O.y:0;w.setTexture2D(L,0),E.copyTexSubImage2D(E.TEXTURE_2D,j,0,0,bt,Lt,B,ft),Z.unbindTexture()},this.copyTextureToTexture=function(L,O,j=null,J=null,B=0){L.isTexture!==!0&&(ur("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,L=arguments[1],O=arguments[2],B=arguments[3]||0,j=null);let ft,bt,Lt,Dt,Xt,qt,It,se,_e;const ye=L.isCompressedTexture?L.mipmaps[B]:L.image;j!==null?(ft=j.max.x-j.min.x,bt=j.max.y-j.min.y,Lt=j.isBox3?j.max.z-j.min.z:1,Dt=j.min.x,Xt=j.min.y,qt=j.isBox3?j.min.z:0):(ft=ye.width,bt=ye.height,Lt=ye.depth||1,Dt=0,Xt=0,qt=0),J!==null?(It=J.x,se=J.y,_e=J.z):(It=0,se=0,_e=0);const rn=jt.convert(O.format),le=jt.convert(O.type);let zt;O.isData3DTexture?(w.setTexture3D(O,0),zt=E.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(w.setTexture2DArray(O,0),zt=E.TEXTURE_2D_ARRAY):(w.setTexture2D(O,0),zt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,O.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,O.unpackAlignment);const Gn=E.getParameter(E.UNPACK_ROW_LENGTH),ce=E.getParameter(E.UNPACK_IMAGE_HEIGHT),An=E.getParameter(E.UNPACK_SKIP_PIXELS),is=E.getParameter(E.UNPACK_SKIP_ROWS),hn=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,ye.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ye.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Dt),E.pixelStorei(E.UNPACK_SKIP_ROWS,Xt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,qt);const Zs=L.isDataArrayTexture||L.isData3DTexture,Me=O.isDataArrayTexture||O.isData3DTexture;if(L.isRenderTargetTexture||L.isDepthTexture){const zn=q.get(L),Ks=q.get(O),vn=q.get(zn.__renderTarget),di=q.get(Ks.__renderTarget);Z.bindFramebuffer(E.READ_FRAMEBUFFER,vn.__webglFramebuffer),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,di.__webglFramebuffer);for(let fi=0;fi<Lt;fi++)Zs&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,q.get(L).__webglTexture,B,qt+fi),L.isDepthTexture?(Me&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,q.get(O).__webglTexture,B,_e+fi),E.blitFramebuffer(Dt,Xt,ft,bt,It,se,ft,bt,E.DEPTH_BUFFER_BIT,E.NEAREST)):Me?E.copyTexSubImage3D(zt,B,It,se,_e+fi,Dt,Xt,ft,bt):E.copyTexSubImage2D(zt,B,It,se,_e+fi,Dt,Xt,ft,bt);Z.bindFramebuffer(E.READ_FRAMEBUFFER,null),Z.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else Me?L.isDataTexture||L.isData3DTexture?E.texSubImage3D(zt,B,It,se,_e,ft,bt,Lt,rn,le,ye.data):O.isCompressedArrayTexture?E.compressedTexSubImage3D(zt,B,It,se,_e,ft,bt,Lt,rn,ye.data):E.texSubImage3D(zt,B,It,se,_e,ft,bt,Lt,rn,le,ye):L.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,B,It,se,ft,bt,rn,le,ye.data):L.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,B,It,se,ye.width,ye.height,rn,ye.data):E.texSubImage2D(E.TEXTURE_2D,B,It,se,ft,bt,rn,le,ye);E.pixelStorei(E.UNPACK_ROW_LENGTH,Gn),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,ce),E.pixelStorei(E.UNPACK_SKIP_PIXELS,An),E.pixelStorei(E.UNPACK_SKIP_ROWS,is),E.pixelStorei(E.UNPACK_SKIP_IMAGES,hn),B===0&&O.generateMipmaps&&E.generateMipmap(zt),Z.unbindTexture()},this.copyTextureToTexture3D=function(L,O,j=null,J=null,B=0){return L.isTexture!==!0&&(ur("WebGLRenderer: copyTextureToTexture3D function signature has changed."),j=arguments[0]||null,J=arguments[1]||null,L=arguments[2],O=arguments[3],B=arguments[4]||0),ur('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(L,O,j,J,B)},this.initRenderTarget=function(L){q.get(L).__webglFramebuffer===void 0&&w.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?w.setTextureCube(L,0):L.isData3DTexture?w.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?w.setTexture2DArray(L,0):w.setTexture2D(L,0),Z.unbindTexture()},this.resetState=function(){C=0,P=0,I=null,Z.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}class Nc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Bt(t),this.near=e,this.far=n}clone(){return new Nc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class nc extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class sv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Jl,this.updateRanges=[],this.version=0,this.uuid=si()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=si()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const en=new A;class Xo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyMatrix4(t),this.setXYZ(e,en.x,en.y,en.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.applyNormalMatrix(t),this.setXYZ(e,en.x,en.y,en.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)en.fromBufferAttribute(this,e),en.transformDirection(t),this.setXYZ(e,en.x,en.y,en.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=me(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),n=me(n,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Xo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class gd extends ui{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let xs;const er=new A,_s=new A,ys=new A,Ms=new ut,nr=new ut,vd=new he,so=new A,ir=new A,ro=new A,Qh=new ut,Ha=new ut,tu=new ut;class rv extends Ee{constructor(t=new gd){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new ze;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sv(e,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new Xo(n,3,0,!1)),xs.setAttribute("uv",new Xo(n,2,3,!1))}this.geometry=xs,this.material=t,this.center=new ut(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),vd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ys.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-ys.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;oo(so.set(-.5,-.5,0),ys,o,_s,s,r),oo(ir.set(.5,-.5,0),ys,o,_s,s,r),oo(ro.set(.5,.5,0),ys,o,_s,s,r),Qh.set(0,0),Ha.set(1,0),tu.set(1,1);let a=t.ray.intersectTriangle(so,ir,ro,!1,er);if(a===null&&(oo(ir.set(-.5,.5,0),ys,o,_s,s,r),Ha.set(0,1),a=t.ray.intersectTriangle(so,ro,ir,!1,er),a===null))return;const l=t.ray.origin.distanceTo(er);l<t.near||l>t.far||e.push({distance:l,point:er.clone(),uv:pn.getInterpolation(er,so,ir,ro,Qh,Ha,tu,new ut),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function oo(i,t,e,n,s,r){Ms.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(nr.x=r*Ms.x-s*Ms.y,nr.y=s*Ms.x+r*Ms.y):nr.copy(Ms),i.copy(t),i.x+=nr.x,i.y+=nr.y,i.applyMatrix4(vd)}class ov extends Qe{constructor(t=null,e=1,n=1,s,r,o,a,l,c=mn,h=mn,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class br extends ui{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Yo=new A,$o=new A,eu=new he,sr=new Dc,ao=new Lr,Va=new A,nu=new A;class av extends Ee{constructor(t=new ze,e=new br){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Yo.fromBufferAttribute(e,s-1),$o.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Yo.distanceTo($o);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ao.copy(n.boundingSphere),ao.applyMatrix4(s),ao.radius+=r,t.ray.intersectsSphere(ao)===!1)return;eu.copy(s).invert(),sr.copy(t.ray).applyMatrix4(eu);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const f=h.getX(x),T=h.getX(x+1),b=lo(this,t,sr,l,f,T);b&&e.push(b)}if(this.isLineLoop){const x=h.getX(g-1),m=h.getX(p),f=lo(this,t,sr,l,x,m);f&&e.push(f)}}else{const p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){const f=lo(this,t,sr,l,x,x+1);f&&e.push(f)}if(this.isLineLoop){const x=lo(this,t,sr,l,g-1,p);x&&e.push(x)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function lo(i,t,e,n,s,r){const o=i.geometry.attributes.position;if(Yo.fromBufferAttribute(o,s),$o.fromBufferAttribute(o,r),e.distanceSqToSegment(Yo,$o,Va,nu)>n)return;Va.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Va);if(!(l<t.near||l>t.far))return{distance:l,point:nu.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const iu=new A,su=new A;class ic extends av{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)iu.fromBufferAttribute(e,s),su.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+iu.distanceTo(su);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class xd extends ui{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ru=new he,sc=new Dc,co=new Lr,ho=new A;class lv extends Ee{constructor(t=new ze,e=new xd){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),co.copy(n.boundingSphere),co.applyMatrix4(s),co.radius+=r,t.ray.intersectsSphere(co)===!1)return;ru.copy(s).invert(),sc.copy(t.ray).applyMatrix4(ru);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let g=d,x=p;g<x;g++){const m=c.getX(g);ho.fromBufferAttribute(u,m),ou(ho,m,l,s,t,e,this)}}else{const d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let g=d,x=p;g<x;g++)ho.fromBufferAttribute(u,g),ou(ho,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ou(i,t,e,n,s,r,o){const a=sc.distanceSqToPoint(i);if(a<e){const l=new A;sc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Dr extends Qe{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new ut:new A);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new A,s=[],r=[],o=[],a=new A,l=new he;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new A)}r[0]=new A,o[0]=new A;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Ze(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ze(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class zc extends Hn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new ut){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class cv extends zc{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function kc(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let d=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;d*=h,p*=h,s(o,a,d,p)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const uo=new A,Ga=new kc,Wa=new kc,Xa=new kc;class hv extends Hn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new A){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(uo.subVectors(s[0],s[1]).add(s[0]),c=uo);const u=s[a%r],d=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(uo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=uo),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),p),x=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Ga.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,x,m),Wa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,x,m),Xa.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,x,m)}else this.curveType==="catmullrom"&&(Ga.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Wa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Xa.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Ga.calc(l),Wa.calc(l),Xa.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new A().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function au(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function uv(i,t){const e=1-i;return e*e*t}function dv(i,t){return 2*(1-i)*i*t}function fv(i,t){return i*i*t}function gr(i,t,e,n){return uv(i,t)+dv(i,e)+fv(i,n)}function pv(i,t){const e=1-i;return e*e*e*t}function mv(i,t){const e=1-i;return 3*e*e*i*t}function gv(i,t){return 3*(1-i)*i*i*t}function vv(i,t){return i*i*i*t}function vr(i,t,e,n,s){return pv(i,t)+mv(i,e)+gv(i,n)+vv(i,s)}class _d extends Hn{constructor(t=new ut,e=new ut,n=new ut,s=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,s.x,r.x,o.x,a.x),vr(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class xv extends Hn{constructor(t=new A,e=new A,n=new A,s=new A){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,s.x,r.x,o.x,a.x),vr(t,s.y,r.y,o.y,a.y),vr(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class yd extends Hn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class _v extends Hn{constructor(t=new A,e=new A){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new A){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new A){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Md extends Hn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(t,s.x,r.x,o.x),gr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Fc extends Hn{constructor(t=new A,e=new A,n=new A){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new A){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(gr(t,s.x,r.x,o.x),gr(t,s.y,r.y,o.y),gr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sd extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(au(a,l.x,c.x,h.x,u.x),au(a,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ut().fromArray(s))}return this}}var qo=Object.freeze({__proto__:null,ArcCurve:cv,CatmullRomCurve3:hv,CubicBezierCurve:_d,CubicBezierCurve3:xv,EllipseCurve:zc,LineCurve:yd,LineCurve3:_v,QuadraticBezierCurve:Md,QuadraticBezierCurve3:Fc,SplineCurve:Sd});class yv extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){const h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new qo[s.type]().fromJSON(s))}return this}}class rc extends yv{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new yd(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new Md(this.currentPoint.clone(),new ut(t,e),new ut(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new _d(this.currentPoint.clone(),new ut(t,e),new ut(n,s),new ut(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Sd(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){const c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){const c=new zc(t,e,n,s,r,o,a,l);if(this.curves.length>0){const u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);const h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class ni extends ze{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new A,h=new ut;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const p=n+u/e*s;c.x=t*Math.cos(p),c.y=t*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ni(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Tn extends ze{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],u=[],d=[],p=[];let g=0;const x=[],m=n/2;let f=0;T(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(p,2));function T(){const y=new A,R=new A;let C=0;const P=(e-t)/n;for(let I=0;I<=r;I++){const S=[],v=I/r,D=v*(e-t)+t;for(let N=0;N<=s;N++){const k=N/s,G=k*l+a,tt=Math.sin(G),X=Math.cos(G);R.x=D*tt,R.y=-v*n+m,R.z=D*X,u.push(R.x,R.y,R.z),y.set(tt,P,X).normalize(),d.push(y.x,y.y,y.z),p.push(k,1-v),S.push(g++)}x.push(S)}for(let I=0;I<s;I++)for(let S=0;S<r;S++){const v=x[S][I],D=x[S+1][I],N=x[S+1][I+1],k=x[S][I+1];(t>0||S!==0)&&(h.push(v,D,k),C+=3),(e>0||S!==r-1)&&(h.push(D,N,k),C+=3)}c.addGroup(f,C,0),f+=C}function b(y){const R=g,C=new ut,P=new A;let I=0;const S=y===!0?t:e,v=y===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*v,0),d.push(0,v,0),p.push(.5,.5),g++;const D=g;for(let N=0;N<=s;N++){const G=N/s*l+a,tt=Math.cos(G),X=Math.sin(G);P.x=S*X,P.y=m*v,P.z=S*tt,u.push(P.x,P.y,P.z),d.push(0,v,0),C.x=tt*.5+.5,C.y=X*.5*v+.5,p.push(C.x,C.y),g++}for(let N=0;N<s;N++){const k=R+N,G=D+N;y===!0?h.push(G,G+1,k):h.push(G+1,G,k),I+=3}c.addGroup(f,I,y===!0?1:2),f+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Tn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Oc extends Tn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Oc(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ir extends ze{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(T){const b=new A,y=new A,R=new A;for(let C=0;C<e.length;C+=3)p(e[C+0],b),p(e[C+1],y),p(e[C+2],R),l(b,y,R,T)}function l(T,b,y,R){const C=R+1,P=[];for(let I=0;I<=C;I++){P[I]=[];const S=T.clone().lerp(y,I/C),v=b.clone().lerp(y,I/C),D=C-I;for(let N=0;N<=D;N++)N===0&&I===C?P[I][N]=S:P[I][N]=S.clone().lerp(v,N/D)}for(let I=0;I<C;I++)for(let S=0;S<2*(C-I)-1;S++){const v=Math.floor(S/2);S%2===0?(d(P[I][v+1]),d(P[I+1][v]),d(P[I][v])):(d(P[I][v+1]),d(P[I+1][v+1]),d(P[I+1][v]))}}function c(T){const b=new A;for(let y=0;y<r.length;y+=3)b.x=r[y+0],b.y=r[y+1],b.z=r[y+2],b.normalize().multiplyScalar(T),r[y+0]=b.x,r[y+1]=b.y,r[y+2]=b.z}function h(){const T=new A;for(let b=0;b<r.length;b+=3){T.x=r[b+0],T.y=r[b+1],T.z=r[b+2];const y=m(T)/2/Math.PI+.5,R=f(T)/Math.PI+.5;o.push(y,1-R)}g(),u()}function u(){for(let T=0;T<o.length;T+=6){const b=o[T+0],y=o[T+2],R=o[T+4],C=Math.max(b,y,R),P=Math.min(b,y,R);C>.9&&P<.1&&(b<.2&&(o[T+0]+=1),y<.2&&(o[T+2]+=1),R<.2&&(o[T+4]+=1))}}function d(T){r.push(T.x,T.y,T.z)}function p(T,b){const y=T*3;b.x=t[y+0],b.y=t[y+1],b.z=t[y+2]}function g(){const T=new A,b=new A,y=new A,R=new A,C=new ut,P=new ut,I=new ut;for(let S=0,v=0;S<r.length;S+=9,v+=6){T.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),y.set(r[S+6],r[S+7],r[S+8]),C.set(o[v+0],o[v+1]),P.set(o[v+2],o[v+3]),I.set(o[v+4],o[v+5]),R.copy(T).add(b).add(y).divideScalar(3);const D=m(R);x(C,v+0,T,D),x(P,v+2,b,D),x(I,v+4,y,D)}}function x(T,b,y,R){R<0&&T.x===1&&(o[b]=T.x-1),y.x===0&&y.z===0&&(o[b]=R/2/Math.PI+.5)}function m(T){return Math.atan2(T.z,-T.x)}function f(T){return Math.atan2(-T.y,Math.sqrt(T.x*T.x+T.z*T.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ir(t.vertices,t.indices,t.radius,t.details)}}const fo=new A,po=new A,Ya=new A,mo=new pn;class oc extends ze{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(zo*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:x,b:m,c:f}=mo;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),f.fromBufferAttribute(a,c[2]),mo.getNormal(Ya),u[0]=`${Math.round(x.x*s)},${Math.round(x.y*s)},${Math.round(x.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(f.x*s)},${Math.round(f.y*s)},${Math.round(f.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let T=0;T<3;T++){const b=(T+1)%3,y=u[T],R=u[b],C=mo[h[T]],P=mo[h[b]],I=`${y}_${R}`,S=`${R}_${y}`;S in d&&d[S]?(Ya.dot(d[S].normal)<=r&&(p.push(C.x,C.y,C.z),p.push(P.x,P.y,P.z)),d[S]=null):I in d||(d[I]={index0:c[T],index1:c[b],normal:Ya.clone()})}}for(const g in d)if(d[g]){const{index0:x,index1:m}=d[g];fo.fromBufferAttribute(a,x),po.fromBufferAttribute(a,m),p.push(fo.x,fo.y,fo.z),p.push(po.x,po.y,po.z)}this.setAttribute("position",new ue(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class ac extends rc{constructor(t){super(t),this.uuid=si(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new rc().fromJSON(s))}return this}}const Mv={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=bd(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,l,c,h,u,d,p;if(n&&(r=Ev(i,t,r,e)),i.length>80*e){a=c=i[0],l=h=i[1];for(let g=e;g<s;g+=e)u=i[g],d=i[g+1],u<a&&(a=u),d<l&&(l=d),u>c&&(c=u),d>h&&(h=d);p=Math.max(c-a,h-l),p=p!==0?32767/p:0}return wr(r,o,e,a,l,p,0),o}};function bd(i,t,e,n,s){let r,o;if(s===kv(i,t,e,n)>0)for(r=t;r<e;r+=n)o=lu(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=lu(r,i[r],i[r+1],o);return o&&ca(o,o.next)&&(Er(o),o=o.next),o}function ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ca(e,e.next)||Te(e.prev,e,e.next)===0)){if(Er(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function wr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Lv(i,n,s,r);let a=i,l,c;for(;i.prev!==i.next;){if(l=i.prev,c=i.next,r?bv(i,n,s,r):Sv(i)){t.push(l.i/e|0),t.push(i.i/e|0),t.push(c.i/e|0),Er(i),i=c.next,a=c.next;continue}if(i=c,i===a){o?o===1?(i=wv(ts(i),t,e),wr(i,t,e,n,s,r,2)):o===2&&Tv(i,t,e,n,s,r):wr(ts(i),t,e,n,s,r,1);break}}}function Sv(i){const t=i.prev,e=i,n=i.next;if(Te(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,c=n.y,h=s<r?s<o?s:o:r<o?r:o,u=a<l?a<c?a:c:l<c?l:c,d=s>r?s>o?s:o:r>o?r:o,p=a>l?a>c?a:c:l>c?l:c;let g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=p&&Ds(s,a,r,l,o,c,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function bv(i,t,e,n){const s=i.prev,r=i,o=i.next;if(Te(s,r,o)>=0)return!1;const a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,d=o.y,p=a<l?a<c?a:c:l<c?l:c,g=h<u?h<d?h:d:u<d?u:d,x=a>l?a>c?a:c:l>c?l:c,m=h>u?h>d?h:d:u>d?u:d,f=lc(p,g,t,e,n),T=lc(x,m,t,e,n);let b=i.prevZ,y=i.nextZ;for(;b&&b.z>=f&&y&&y.z<=T;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Ds(a,h,l,u,c,d,b.x,b.y)&&Te(b.prev,b,b.next)>=0||(b=b.prevZ,y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ds(a,h,l,u,c,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;b&&b.z>=f;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==s&&b!==o&&Ds(a,h,l,u,c,d,b.x,b.y)&&Te(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;y&&y.z<=T;){if(y.x>=p&&y.x<=x&&y.y>=g&&y.y<=m&&y!==s&&y!==o&&Ds(a,h,l,u,c,d,y.x,y.y)&&Te(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wv(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!ca(s,r)&&wd(s,n,n.next,r)&&Tr(s,r)&&Tr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Er(n),Er(n.next),n=i=r),n=n.next}while(n!==i);return ts(n)}function Tv(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Uv(o,a)){let l=Td(o,a);o=ts(o,o.next),l=ts(l,l.next),wr(o,t,e,n,s,r,0),wr(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Ev(i,t,e,n){const s=[];let r,o,a,l,c;for(r=0,o=t.length;r<o;r++)a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,c=bd(i,a,l,n,!1),c===c.next&&(c.steiner=!0),s.push(Iv(c));for(s.sort(Av),r=0;r<s.length;r++)e=Rv(s[r],e);return e}function Av(i,t){return i.x-t.x}function Rv(i,t){const e=Cv(i,t);if(!e)return t;const n=Td(e,i);return ts(n,n.next),ts(e,e.next)}function Cv(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,l=s.x,c=s.y;let h=1/0,u;e=s;do r>=e.x&&e.x>=l&&r!==e.x&&Ds(o<c?r:n,o,l,c,o<c?n:r,o,e.x,e.y)&&(u=Math.abs(o-e.y)/(r-e.x),Tr(e,i)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&Pv(s,e)))&&(s=e,h=u)),e=e.next;while(e!==a);return s}function Pv(i,t){return Te(i.prev,i,t.prev)<0&&Te(t.next,i,i.next)<0}function Lv(i,t,e,n){let s=i;do s.z===0&&(s.z=lc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Dv(s)}function Dv(i){let t,e,n,s,r,o,a,l,c=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<c&&(a++,n=n.nextZ,!!n);t++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,c*=2}while(o>1);return i}function lc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Iv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Ds(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Uv(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Nv(i,t)&&(Tr(i,t)&&Tr(t,i)&&zv(i,t)&&(Te(i.prev,i,t.prev)||Te(i,t.prev,t))||ca(i,t)&&Te(i.prev,i,i.next)>0&&Te(t.prev,t,t.next)>0)}function Te(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ca(i,t){return i.x===t.x&&i.y===t.y}function wd(i,t,e,n){const s=vo(Te(i,t,e)),r=vo(Te(i,t,n)),o=vo(Te(e,n,i)),a=vo(Te(e,n,t));return!!(s!==r&&o!==a||s===0&&go(i,e,t)||r===0&&go(i,n,t)||o===0&&go(e,i,n)||a===0&&go(e,t,n))}function go(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vo(i){return i>0?1:i<0?-1:0}function Nv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&wd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Tr(i,t){return Te(i.prev,i,i.next)<0?Te(i,t,i.next)>=0&&Te(i,i.prev,t)>=0:Te(i,t,i.prev)<0||Te(i,i.next,t)<0}function zv(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Td(i,t){const e=new cc(i.i,i.x,i.y),n=new cc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function lu(i,t,e,n){const s=new cc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Er(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function cc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function kv(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class xr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return xr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];cu(t),hu(n,t);let o=t.length;e.forEach(cu);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,hu(n,e[l]);const a=Mv.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}}function cu(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function hu(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Zo extends ze{constructor(t=new ac([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){const c=t[a];o(c)}this.setAttribute("position",new ue(s,3)),this.setAttribute("uv",new ue(r,2)),this.computeVertexNormals();function o(a){const l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:p-.1,x=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const f=e.extrudePath,T=e.UVGenerator!==void 0?e.UVGenerator:Fv;let b,y=!1,R,C,P,I;f&&(b=f.getSpacedPoints(h),y=!0,d=!1,R=f.computeFrenetFrames(h,!1),C=new A,P=new A,I=new A),d||(m=0,p=0,g=0,x=0);const S=a.extractPoints(c);let v=S.shape;const D=S.holes;if(!xr.isClockWise(v)){v=v.reverse();for(let _=0,U=D.length;_<U;_++){const E=D[_];xr.isClockWise(E)&&(D[_]=E.reverse())}}const k=xr.triangulateShape(v,D),G=v;for(let _=0,U=D.length;_<U;_++){const E=D[_];v=v.concat(E)}function tt(_,U,E){return U||console.error("THREE.ExtrudeGeometry: vec does not exist"),_.clone().addScaledVector(U,E)}const X=v.length,K=k.length;function H(_,U,E){let W,V,$;const Z=_.x-U.x,st=_.y-U.y,q=E.x-_.x,w=E.y-_.y,M=Z*Z+st*st,z=Z*w-st*q;if(Math.abs(z)>Number.EPSILON){const Y=Math.sqrt(M),et=Math.sqrt(q*q+w*w),Q=U.x-st/Y,gt=U.y+Z/Y,pt=E.x-w/et,vt=E.y+q/et,Ot=((pt-Q)*w-(vt-gt)*q)/(Z*w-st*q);W=Q+Z*Ot-_.x,V=gt+st*Ot-_.y;const ct=W*W+V*V;if(ct<=2)return new ut(W,V);$=Math.sqrt(ct/2)}else{let Y=!1;Z>Number.EPSILON?q>Number.EPSILON&&(Y=!0):Z<-Number.EPSILON?q<-Number.EPSILON&&(Y=!0):Math.sign(st)===Math.sign(w)&&(Y=!0),Y?(W=-st,V=Z,$=Math.sqrt(M)):(W=Z,V=st,$=Math.sqrt(M/2))}return new ut(W/$,V/$)}const at=[];for(let _=0,U=G.length,E=U-1,W=_+1;_<U;_++,E++,W++)E===U&&(E=0),W===U&&(W=0),at[_]=H(G[_],G[E],G[W]);const ht=[];let mt,kt=at.concat();for(let _=0,U=D.length;_<U;_++){const E=D[_];mt=[];for(let W=0,V=E.length,$=V-1,Z=W+1;W<V;W++,$++,Z++)$===V&&($=0),Z===V&&(Z=0),mt[W]=H(E[W],E[$],E[Z]);ht.push(mt),kt=kt.concat(mt)}for(let _=0;_<m;_++){const U=_/m,E=p*Math.cos(U*Math.PI/2),W=g*Math.sin(U*Math.PI/2)+x;for(let V=0,$=G.length;V<$;V++){const Z=tt(G[V],at[V],W);dt(Z.x,Z.y,-E)}for(let V=0,$=D.length;V<$;V++){const Z=D[V];mt=ht[V];for(let st=0,q=Z.length;st<q;st++){const w=tt(Z[st],mt[st],W);dt(w.x,w.y,-E)}}}const Qt=g+x;for(let _=0;_<X;_++){const U=d?tt(v[_],kt[_],Qt):v[_];y?(P.copy(R.normals[0]).multiplyScalar(U.x),C.copy(R.binormals[0]).multiplyScalar(U.y),I.copy(b[0]).add(P).add(C),dt(I.x,I.y,I.z)):dt(U.x,U.y,0)}for(let _=1;_<=h;_++)for(let U=0;U<X;U++){const E=d?tt(v[U],kt[U],Qt):v[U];y?(P.copy(R.normals[_]).multiplyScalar(E.x),C.copy(R.binormals[_]).multiplyScalar(E.y),I.copy(b[_]).add(P).add(C),dt(I.x,I.y,I.z)):dt(E.x,E.y,u/h*_)}for(let _=m-1;_>=0;_--){const U=_/m,E=p*Math.cos(U*Math.PI/2),W=g*Math.sin(U*Math.PI/2)+x;for(let V=0,$=G.length;V<$;V++){const Z=tt(G[V],at[V],W);dt(Z.x,Z.y,u+E)}for(let V=0,$=D.length;V<$;V++){const Z=D[V];mt=ht[V];for(let st=0,q=Z.length;st<q;st++){const w=tt(Z[st],mt[st],W);y?dt(w.x,w.y+b[h-1].y,b[h-1].x+E):dt(w.x,w.y,u+E)}}}it(),lt();function it(){const _=s.length/3;if(d){let U=0,E=X*U;for(let W=0;W<K;W++){const V=k[W];Ut(V[2]+E,V[1]+E,V[0]+E)}U=h+m*2,E=X*U;for(let W=0;W<K;W++){const V=k[W];Ut(V[0]+E,V[1]+E,V[2]+E)}}else{for(let U=0;U<K;U++){const E=k[U];Ut(E[2],E[1],E[0])}for(let U=0;U<K;U++){const E=k[U];Ut(E[0]+X*h,E[1]+X*h,E[2]+X*h)}}n.addGroup(_,s.length/3-_,0)}function lt(){const _=s.length/3;let U=0;Mt(G,U),U+=G.length;for(let E=0,W=D.length;E<W;E++){const V=D[E];Mt(V,U),U+=V.length}n.addGroup(_,s.length/3-_,1)}function Mt(_,U){let E=_.length;for(;--E>=0;){const W=E;let V=E-1;V<0&&(V=_.length-1);for(let $=0,Z=h+m*2;$<Z;$++){const st=X*$,q=X*($+1),w=U+W+st,M=U+V+st,z=U+V+q,Y=U+W+q;Ft(w,M,z,Y)}}}function dt(_,U,E){l.push(_),l.push(U),l.push(E)}function Ut(_,U,E){Nt(_),Nt(U),Nt(E);const W=s.length/3,V=T.generateTopUV(n,s,W-3,W-2,W-1);Kt(V[0]),Kt(V[1]),Kt(V[2])}function Ft(_,U,E,W){Nt(_),Nt(U),Nt(W),Nt(U),Nt(E),Nt(W);const V=s.length/3,$=T.generateSideWallUV(n,s,V-6,V-3,V-2,V-1);Kt($[0]),Kt($[1]),Kt($[3]),Kt($[1]),Kt($[2]),Kt($[3])}function Nt(_){s.push(l[_*3+0]),s.push(l[_*3+1]),s.push(l[_*3+2])}function Kt(_){r.push(_.x),r.push(_.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ov(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qo[s.type]().fromJSON(s)),new Zo(n,t.options)}}const Fv={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new ut(r,o),new ut(a,l),new ut(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],p=t[s*3+1],g=t[s*3+2],x=t[r*3],m=t[r*3+1],f=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new ut(o,1-l),new ut(c,1-u),new ut(d,1-g),new ut(x,1-f)]:[new ut(a,1-l),new ut(h,1-u),new ut(p,1-g),new ut(m,1-f)]}};function Ov(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Ko extends Ir{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Ko(t.radius,t.detail)}}class jo extends Ir{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new jo(t.radius,t.detail)}}class fn extends ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const h=[],u=new A,d=new A,p=[],g=[],x=[],m=[];for(let f=0;f<=n;f++){const T=[],b=f/n;let y=0;f===0&&o===0?y=.5/e:f===n&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){const C=R/e;u.x=-t*Math.cos(s+C*r)*Math.sin(o+b*a),u.y=t*Math.cos(o+b*a),u.z=t*Math.sin(s+C*r)*Math.sin(o+b*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),x.push(d.x,d.y,d.z),m.push(C+y,1-b),T.push(c++)}h.push(T)}for(let f=0;f<n;f++)for(let T=0;T<e;T++){const b=h[f][T+1],y=h[f][T],R=h[f+1][T],C=h[f+1][T+1];(f!==0||o>0)&&p.push(b,y,C),(f!==n-1||l<Math.PI)&&p.push(y,R,C)}this.setIndex(p),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(x,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new fn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Bc extends Ir{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bc(t.radius,t.detail)}}class Hc extends ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],h=new A,u=new A,d=new A;for(let p=0;p<=n;p++)for(let g=0;g<=s;g++){const x=g/s*r,m=p/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(x),u.y=(t+e*Math.cos(m))*Math.sin(x),u.z=e*Math.sin(m),a.push(u.x,u.y,u.z),h.x=t*Math.cos(x),h.y=t*Math.sin(x),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(p/n)}for(let p=1;p<=n;p++)for(let g=1;g<=s;g++){const x=(s+1)*p+g-1,m=(s+1)*(p-1)+g-1,f=(s+1)*(p-1)+g,T=(s+1)*p+g;o.push(x,m,T),o.push(m,f,T)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Vc extends ze{constructor(t=new Fc(new A(-1,-1,0),new A(-1,1,0),new A(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new A,l=new A,c=new ut;let h=new A;const u=[],d=[],p=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new ue(u,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(p,2));function x(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),T(),f()}function m(b){h=t.getPointAt(b/e,h);const y=o.normals[b],R=o.binormals[b];for(let C=0;C<=s;C++){const P=C/s*Math.PI*2,I=Math.sin(P),S=-Math.cos(P);l.x=S*y.x+I*R.x,l.y=S*y.y+I*R.y,l.z=S*y.z+I*R.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}function f(){for(let b=1;b<=e;b++)for(let y=1;y<=s;y++){const R=(s+1)*(b-1)+(y-1),C=(s+1)*b+(y-1),P=(s+1)*b+y,I=(s+1)*(b-1)+y;g.push(R,C,I),g.push(C,P,I)}}function T(){for(let b=0;b<=e;b++)for(let y=0;y<=s;y++)c.x=b/e,c.y=y/s,p.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Vc(new qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Jo extends ui{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Zi extends ui{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lc,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Gc extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class uu extends Gc{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const $a=new he,du=new A,fu=new A;class Ed{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.map=null,this.mapPass=null,this.matrix=new he,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ic,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;du.setFromMatrixPosition(t.matrixWorld),e.position.copy(du),fu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fu),e.updateMatrixWorld(),$a.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix($a),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply($a)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const pu=new he,rr=new A,qa=new A;class Bv extends Ed{constructor(){super(new cn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ut(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new A(1,0,0),new A(-1,0,0),new A(0,0,1),new A(0,0,-1),new A(0,1,0),new A(0,-1,0)],this._cubeUps=[new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,1,0),new A(0,0,1),new A(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),rr.setFromMatrixPosition(t.matrixWorld),n.position.copy(rr),qa.copy(n.position),qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(qa),n.updateMatrixWorld(),s.makeTranslation(-rr.x,-rr.y,-rr.z),pu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pu)}}class hc extends Gc{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Bv}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Hv extends Ed{constructor(){super(new hd(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mu extends Gc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Hv}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mc);const be={paper:15986920,paperShade:15130832,ink:1447183,red:9047819,redHot:13639706},Bn={half:22},Pt={radius:.34,standHeight:1.75,crouchHeight:1.1,slideHeight:.95,walk:6.4,sprint:9.2,crouch:3.4,ads:4.4,groundAccel:85,airAccel:20,friction:11,overspeedDecel:9,maxSpeed:16,jumpVel:7,gravity:21,stepHeight:.42,slideSpeed:12.4,slideBonus:.9,slideTime:1.05,slideFriction:2.4,slideCooldown:.3,coyote:.1,dashSpeed:15,dashTime:.16,dashCooldown:2.2,wallrunTime:1.4,wallrunGravity:4,wallrunMinSpeed:9,wallJumpOut:7,wallJumpUp:7.2,maxHp:100},Si={offset:.46,roll:.26,speed:10,drop:.07,moveMul:.72,gunShift:.018},Ye={punchBack:.3,punchFov:55,punchRoll:.6,punchDamp:14,shakeDecay:2.6,shakeAmp:.08,shakeRoll:1.6,landDip:.11,jumpDip:.025,hitPush:.12,headSnap:.35,muzzleLight:3.2,shellDelay:.32},oi={rifle:{id:"rifle",auto:!0,fireInterval:.095,mag:28,reload:1.85,headDmg:46,bodyDmg:23,pellets:1,falloffStart:30,falloffEnd:60,minDmgMul:.75,hipSpread:2,adsSpread:.14,moveSpread:1.4,airSpread:4,slideSpread:2.6,recoil:.62,recoilYaw:.22,adsZoom:.68,adsTime:.17,range:90,tr:"Tüfek",en:"Rifle"},shotgun:{id:"shotgun",auto:!1,fireInterval:.72,mag:6,reload:2.1,headDmg:22,bodyDmg:15,pellets:9,falloffStart:6,falloffEnd:20,minDmgMul:.2,hipSpread:5.2,adsSpread:3.6,moveSpread:.6,airSpread:1.2,slideSpread:.4,recoil:4.2,recoilYaw:.5,adsZoom:.85,adsTime:.14,range:45,tr:"Pompalı",en:"Shotgun"},sniper:{id:"sniper",auto:!1,fireInterval:1.25,mag:5,reload:2.6,headDmg:150,bodyDmg:60,pellets:1,falloffStart:200,falloffEnd:300,minDmgMul:1,hipSpread:7,adsSpread:.02,moveSpread:3.2,airSpread:9,slideSpread:6,recoil:3.5,recoilYaw:.4,adsZoom:.28,adsTime:.3,range:140,swapTime:.5,scope:!0,tr:"Keskin nişancı",en:"Sniper"},pistol:{id:"pistol",auto:!1,fireInterval:.15,mag:12,reload:1.3,headDmg:50,bodyDmg:25,pellets:1,falloffStart:20,falloffEnd:45,minDmgMul:.7,hipSpread:1.1,adsSpread:.25,moveSpread:.8,airSpread:2.5,slideSpread:1.5,recoil:1.3,recoilYaw:.3,adsZoom:.85,adsTime:.12,range:70,swapTime:.18,tr:"Tabanca",en:"Pistol"},smg:{id:"smg",auto:!0,fireInterval:.065,mag:32,reload:1.7,headDmg:30,bodyDmg:15,pellets:1,falloffStart:12,falloffEnd:32,minDmgMul:.6,hipSpread:1.6,adsSpread:.45,moveSpread:.5,airSpread:2,slideSpread:1,recoil:.45,recoilYaw:.3,adsZoom:.8,adsTime:.13,range:60,swapTime:.25,tr:"SMG",en:"SMG"},burst:{id:"burst",auto:!1,fireInterval:.34,mag:24,reload:2,headDmg:54,bodyDmg:27,pellets:1,falloffStart:40,falloffEnd:80,minDmgMul:.8,hipSpread:1.8,adsSpread:.1,moveSpread:1.4,airSpread:4,slideSpread:2.6,recoil:.7,recoilYaw:.15,adsZoom:.62,adsTime:.18,range:100,burst:3,burstGap:.065,tr:"Burst tüfek",en:"Burst rifle"}},Qo=["rifle","burst","smg","shotgun","sniper","pistol"],uc=[{id:"classic",tr:"Klasik",en:"Classic",dtr:"5 raundu ilk alan kazanır.",den:"First to 5 rounds.",endless:!1},{id:"streak",tr:"Sonsuz: Seri",en:"Endless: Streak",dtr:"Kaybedene kadar devam. Her galibiyette Nöbetçi bir kademe zorlaşır.",den:"Go until you lose a round. The Sentinel gets harder with every win.",endless:!0},{id:"lives",tr:"Sonsuz: 3 can",en:"Endless: 3 lives",dtr:"3 hakkın var; kaybedilen raunt bir can götürür. Skor: kazanılan raunt.",den:"3 lives; each lost round costs one. Score: rounds won.",endless:!0},{id:"oneshot",tr:"Tek mermi",en:"One shot",dtr:"Tek isabet öldürür, ikiniz için de. 5 raundu ilk alan kazanır.",den:"One hit kills, for both of you. First to 5.",endless:!1},{id:"rotation",tr:"Silah rotasyonu",en:"Weapon rotation",dtr:"Her raunt rastgele bir silah, ikiniz de aynısıyla. 5 raundu ilk alan kazanır.",den:"A random weapon each round, the same for both. First to 5.",endless:!1}],Ne={radius:.38,height:1.9,eye:1.66,headR:.25,run:7.8,walk:5,fov:115,hearSprint:15,perceptionLag:.2},Hi={winRounds:5,roundTime:90,countdown:3,roundEnd:4.2},Qn=1/120,hi=[];function we(i,t,e,n,s,r="paper",o=0){hi.push({min:new A(i-e/2,o,t-n/2),max:new A(i+e/2,o+s,t+n/2),style:r})}function Yt(i,t,e,n,s,r="paper"){we(i,t,e,n,s,r),we(i,-t,e,n,s,r)}const Pe=Bn.half,Ss={avlu:{tr:"Avlu",en:"Courtyard",descTr:"Üç koridor, alçak siperler. Klasik.",descEn:"Three lanes, low cover. Classic."},kanal:{tr:"Kanal",en:"Canal",descTr:"Uzun, yüksek duvarlar: duvar koşusu için.",descEn:"Long, tall walls: built for wall-running."},kule:{tr:"Kule",en:"Tower",descTr:"Ortada merdivenle çıkılan kule, yanlarda balkonlar. Yüksek zemin kimde?",descEn:"A central tower reached by stairs, balconies on the sides. Who holds high ground?"}};let Ad="avlu",Ar=9.5;function Wc(i){we(0,-Pe-.5,2*Pe+2,1,i,"wall"),we(0,Pe+.5,2*Pe+2,1,i,"wall"),we(-Pe-.5,0,1,2*Pe+2,i,"wall"),we(Pe+.5,0,1,2*Pe+2,i,"wall")}function Vv(){Wc(5),Yt(-6.25,12.5,6.5,1,3),Yt(6.25,12.5,6.5,1,3),Yt(-9.5,8,1,8,3),Yt(9.5,8,1,8,3),we(0,0,2.6,2.6,3.6,"ink"),Yt(0,6,4,.8,1,"low"),we(-4.5,0,1.5,1.5,1,"low"),we(4.5,0,1.5,1.5,1,"low"),we(-16,0,2,4,2.6,"ink"),Yt(-19,7,2,2,1,"low"),Yt(-13,9,1.5,1.5,2.2),we(17,0,.8,6,1,"low"),Yt(14,6,2.5,2,2.6),Yt(20,10,2,2,1,"low"),Yt(-15,17,2,2,1,"low"),Yt(15,17,2,2,1,"low"),Yt(-5.5,16.5,3,1,1,"low"),Yt(-18.6,16,1.6,1.6,2),Yt(-17,16,1.6,1.6,1,"low"),Yt(18.6,19.5,1.6,1.6,2),Ar=9.5,Ur.push(Ve(-14.2,-3.2,-16,10,"W"),Ve(-12,-10.6,-18,6,"W"),Ve(-19.5,-9.2,-18,8,"W"),Ve(2.2,-2.2,0,11,"C"),Ve(-2.2,-2.2,0,11,"C"),Ve(1.5,-7.2,0,12,"C"),Ve(14,-7.6,16,8,"E"),Ve(18.6,-4.2,18,10,"E"),Ve(20.5,-12,17,6,"E"))}function Gv(){Wc(6.5),Yt(-8.5,9.5,.8,13,4.6,"ink"),Yt(8.5,9.5,.8,13,4.6,"ink"),Yt(-3.6,8,1.4,1.4,4.2),Yt(3.6,8,1.4,1.4,4.2),Yt(0,12.5,4.5,.8,1,"low"),we(0,0,3.2,1,1.1,"low"),we(-4.5,0,1.4,2.4,2.4),we(4.5,0,1.4,2.4,2.4),Yt(0,4.5,1.2,1.2,1,"low"),we(-15.5,0,.8,12,4.2),Yt(-19.5,10.5,2,2,1,"low"),Yt(-12,10,1.6,1.6,2.4),we(-12,0,1.4,1.4,1,"low"),Yt(13.5,3.5,3.4,.8,4.2),Yt(18.5,9.5,3.4,.8,4.2),we(19,0,1,3.2,1,"low"),Yt(12.5,12.5,1.6,1.6,1,"low"),Yt(0,17,6,.8,2.6),Yt(-13,18.5,2,2,1,"low"),Yt(13,18.5,2,2,1,"low"),Yt(-19,18,1.6,1.6,2),Yt(-17.4,18,1.6,1.6,1,"low"),Ar=8.5,Ur.push(Ve(-13.5,-6.8,-12,10,"W"),Ve(-17.5,-7.5,-18,9,"W"),Ve(-11,-11.8,-14,6,"W"),Ve(-2.2,-9.3,0,12,"C"),Ve(2.2,-9.3,0,12,"C"),Ve(0,-1.4,0,12,"C"),Ve(13.5,-5,15,8,"E"),Ve(19.5,-11,18,6,"E"),Ve(16,-2.2,12,9,"E"))}function Za(i,t,e,n,s,r=.4,o=.6,a=!0){const l=Math.round(s/r);for(let c=1;c<l;c++){const h=s-c*r,u=t+e*(c-.5)*o;a?Yt(i,u,n,o,h,"plat"):we(i,u,n,o,h,"plat")}}function Wv(){Wc(7),we(0,0,8,8,2.8,"plat"),Za(2.6,4,1,2.2,2.8),Yt(-.8,2.6,3.2,.6,1,"low"),we(-2.6,0,1,1,2,"paper",2.8),we(2.4,0,1.6,.6,1,"low",2.8),we(-19.5,0,5,14,2.2,"plat"),we(19.5,0,5,14,2.2,"plat"),Za(-19.5,7,1,2.2,2.2),Za(19.5,7,1,2.2,2.2),Yt(-18,2.5,.5,2.4,.9,"low"),Yt(18,2.5,.5,2.4,.9,"low"),Yt(-9.5,9,1,6,3),Yt(9.5,9,1,6,3),Yt(-13,3.5,1.6,1.6,1,"low"),Yt(13,3.5,1.6,1.6,1,"low"),Yt(-5.5,11,2,1.2,1,"low"),Yt(6,12.5,1.4,1.4,2.4,"ink"),Yt(0,16.2,6,.8,2.4),Yt(-12,18,2,2,1,"low"),Yt(12,18,2,2,1,"low"),Ar=9;const i=(t,e,n,s,r,o)=>({p:new A(t,0,e),look:new A(n,s,r),lane:o});Ur.push(i(-.8,-3.4,0,1.4,12,"C"),i(1.8,-3.2,-6,1.4,12,"C"),i(-3,-6.5,0,4.2,6,"C"),i(-19.5,-5.5,-14,1.4,10,"W"),i(-13.5,-6,-19,3.6,8,"W"),i(-12.5,-12,-16,1.4,6,"W"),i(19.5,-5.5,14,1.4,10,"E"),i(13.5,-6,19,3.6,8,"E"),i(12.5,-12,16,1.4,6,"E"))}const Ei=hi,Xv=new A(0,0,20),Yv=new A(0,0,-20);function Rd(i){Ad=i,hi.length=0,Ur.length=0,i==="kanal"?Gv():i==="kule"?Wv():Vv(),$v()}function dc(i,t,e,n,s=2){const r=n+.14;let o=null,a=1/0;for(const l of hi){if(l.style==="plat"||l.max.y-t<s||l.min.y>t+1)continue;const c=e>l.min.z-.05&&e<l.max.z+.05,h=i>l.min.x-.05&&i<l.max.x+.05;if(c){const u=l.min.x-i,d=i-l.max.x;u>=0&&u<r&&u<a&&(a=u,o=new A(-1,0,0)),d>=0&&d<r&&d<a&&(a=d,o=new A(1,0,0))}if(h){const u=l.min.z-e,d=e-l.max.z;u>=0&&u<r&&u<a&&(a=u,o=new A(0,0,-1)),d>=0&&d<r&&d<a&&(a=d,o=new A(0,0,1))}}return o}function ta(i,t,e,n){let s=0,r=n,o=-1,a=0;for(let l=0;l<3;l++){const c=l===0?i.x:l===1?i.y:i.z,h=l===0?t.x:l===1?t.y:t.z,u=l===0?e.min.x:l===1?e.min.y:e.min.z,d=l===0?e.max.x:l===1?e.max.y:e.max.z;if(Math.abs(h)<1e-9){if(c<u||c>d)return null}else{const p=1/h;let g=(u-c)*p,x=(d-c)*p,m=-1;if(g>x){const f=g;g=x,x=f,m=1}if(g>s&&(s=g,o=l,a=m),x<r&&(r=x),s>r)return null}}return o<0?null:{t:s,axis:o,sign:a}}function fc(i,t,e){let n=null,s=e;for(const r of hi){const o=ta(i,t,r,s);if(o&&o.t<s){s=o.t;const a=new A;o.axis===0?a.x=o.sign:o.axis===1?a.y=o.sign:a.z=o.sign,n={t:o.t,normal:a,box:r}}}if(t.y<-1e-6){const r=-i.y/t.y;r>0&&r<s&&(n={t:r,normal:new A(0,1,0),box:null})}return n}const xo=new A;function an(i,t){xo.subVectors(t,i);const e=xo.length();if(e<1e-4)return!0;xo.divideScalar(e);for(const n of hi)if(ta(i,xo,n,e))return!1;return!0}function gu(i,t,e,n,s){const r=i.x-e.x,o=i.y-e.y,a=i.z-e.z,l=r*t.x+o*t.y+a*t.z,c=r*r+o*o+a*a-n*n,h=l*l-c;if(h<0)return null;const u=-l-Math.sqrt(h);return u<0||u>s?null:u}function fr(i,t,e,n,s){for(const r of hi)if(i+n>r.min.x+1e-4&&i-n<r.max.x-1e-4&&e+n>r.min.z+1e-4&&e-n<r.max.z-1e-4&&t+s>r.min.y+1e-4&&t<r.max.y-1e-4)return r;return null}function pc(i,t,e,n,s,r,o){let a=!1;for(const h of[0,2]){const u=(h===0?t.x:t.z)*e;if(u===0)continue;h===0?i.x+=u:i.z+=u;const d=fr(i.x,i.y,i.z,n,s);if(d){const p=d.max.y-i.y;if(r&&p>0&&p<=o&&!fr(i.x,d.max.y+.001,i.z,n,s)){i.y=d.max.y+.001;continue}h===0?(i.x=u>0?d.min.x-n-.001:d.max.x+n+.001,t.x=0):(i.z=u>0?d.min.z-n-.001:d.max.z+n+.001,t.z=0),a=!0}}let l=!1;i.y+=t.y*e;const c=fr(i.x,i.y,i.z,n,s);return c&&(t.y<=0?(i.y=c.max.y,l=!0):i.y=c.min.y-s-.001,t.y=0),i.y<=0&&(i.y=0,t.y<0&&(t.y=0),l=!0),!l&&t.y<=0&&(i.y<.002||fr(i.x,i.y-.02,i.z,n,s))&&(l=!0),{grounded:l,hitWall:a}}const es=.5,ae=Math.round(2*Pe/es),Cd=new Uint8Array(ae*ae),ea=new Float32Array(ae*ae),Xc=.45;function $v(){for(let t=0;t<ae;t++)for(let e=0;e<ae;e++){const n=-Pe+(t+.5)*es,s=-Pe+(e+.5)*es;let r=0;for(const a of hi)a.style==="plat"&&n>a.min.x&&n<a.max.x&&s>a.min.z&&s<a.max.z&&(r=Math.max(r,a.max.y));ea[e*ae+t]=r;let o=0;if(Math.abs(n)>Pe-.5||Math.abs(s)>Pe-.5)o=1;else for(const a of hi)if(!(a.max.y<=r+.4||a.min.y>=r+1.8)&&!(a.style==="plat"&&a.max.y<=r+Xc)&&n>a.min.x-.5&&n<a.max.x+.5&&s>a.min.z-.5&&s<a.max.z+.5){o=1;break}Cd[e*ae+t]=o}}function vu(i,t){const[e,n]=na(i,t);return ea[n*ae+e]}function na(i,t){const e=Math.max(0,Math.min(ae-1,Math.floor((i+Pe)/es))),n=Math.max(0,Math.min(ae-1,Math.floor((t+Pe)/es)));return[e,n]}function qv(i,t){return new A(-Pe+(i+.5)*es,0,-Pe+(t+.5)*es)}function Fs(i,t){return i<0||t<0||i>=ae||t>=ae?!0:Cd[t*ae+i]===1}function Fo(i,t){const[e,n]=na(i,t);return!Fs(e,n)}function xu(i,t){if(!Fs(i,t))return[i,t];for(let e=1;e<12;e++)for(let n=-e;n<=e;n++)for(let s=-e;s<=e;s++)if(Math.max(Math.abs(n),Math.abs(s))===e&&!Fs(i+n,t+s))return[i+n,t+s];return[i,t]}function Zv(i,t){const e=t.x-i.x,n=t.z-i.z,s=Math.hypot(e,n),r=Math.ceil(s/.2);let o=vu(i.x,i.z);for(let a=1;a<=r;a++){const l=a/r,c=i.x+e*l,h=i.z+n*l;if(!Fo(c,h))return!1;const u=vu(c,h);if(u-o>Xc)return!1;o=u}return!0}const or=new Float32Array(ae*ae),Ka=new Int32Array(ae*ae),_o=new Uint8Array(ae*ae);function Pd(i,t){const[e,n]=xu(...na(i.x,i.z)),[s,r]=xu(...na(t.x,t.z)),o=n*ae+e,a=r*ae+s;or.fill(1/0),Ka.fill(-1),_o.fill(0);const l=[],c=(f,T)=>{l.push([f,T]);let b=l.length-1;for(;b>0;){const y=b-1>>1;if(l[y][0]<=l[b][0])break;[l[y],l[b]]=[l[b],l[y]],b=y}},h=()=>{const f=l[0],T=l.pop();if(l.length){l[0]=T;let b=0;for(;;){const y=2*b+1,R=y+1;let C=b;if(y<l.length&&l[y][0]<l[C][0]&&(C=y),R<l.length&&l[R][0]<l[C][0]&&(C=R),C===b)break;[l[C],l[b]]=[l[b],l[C]],b=C}}return f},u=f=>{const T=f%ae,b=f/ae|0,y=Math.abs(T-s),R=Math.abs(b-r);return Math.max(y,R)+.414*Math.min(y,R)};or[o]=0,c(u(o),o);let d=!1;for(;l.length;){const[,f]=h();if(_o[f])continue;if(_o[f]=1,f===a){d=!0;break}const T=f%ae,b=f/ae|0;for(let y=-1;y<=1;y++)for(let R=-1;R<=1;R++){if(!y&&!R)continue;const C=T+y,P=b+R;if(Fs(C,P))continue;const I=ea[P*ae+C]-ea[b*ae+T];if(I>Xc||y&&R&&(Fs(T+y,b)||Fs(T,b+R)))continue;const S=P*ae+C;if(_o[S])continue;const v=or[f]+(y&&R?1.414:1)+(I<-.6?2:0);v<or[S]&&(or[S]=v,Ka[S]=f,c(v+u(S),S))}}if(!d)return[t.clone()];const p=[];for(let f=a;f!==-1;f=Ka[f])p.push(qv(f%ae,f/ae|0));p.reverse();const g=[];let x=i.clone(),m=0;for(;m<p.length;){let f=m;for(let T=p.length-1;T>m;T--)if(Zv(x,p[T])){f=T;break}g.push(p[f]),x=p[f],m=f+1}return g}function Yc(i){return i<-Ar?"W":i>Ar?"E":"C"}function Kv(i,t){if(t>13)return{tr:"kendi avlun",en:"your yard"};if(t<-13)return{tr:"Nöbetçi'nin avlusu",en:"the Sentinel's yard"};const e=Yc(i),n=e==="W"?"batı koridoru":e==="E"?"doğu koridoru":"orta koridor",s=e==="W"?"west lane":e==="E"?"east lane":"middle lane",r=t>4?["güney ucu","south end"]:t<-4?["kuzey ucu","north end"]:["ortası","middle"];return{tr:`${n} ${r[0]}`,en:`${s}, ${r[1]}`}}const Wi={W:{tr:"batı koridoru",en:"west lane"},C:{tr:"orta koridor",en:"middle lane"},E:{tr:"doğu koridoru",en:"east lane"}};function Ve(i,t,e,n,s){return{p:new A(i,0,t),look:new A(e,1.4,n),lane:s}}const Ur=[],In=2,De=Math.round(2*Pe/In);function _u(i,t){const e=Math.max(0,Math.min(De-1,Math.floor((i+Pe)/In)));return Math.max(0,Math.min(De-1,Math.floor((t+Pe)/In)))*De+e}function ar(i){const t=i%De,e=i/De|0;return new A(-Pe+(t+.5)*In,0,-Pe+(e+.5)*In)}Rd("avlu");const Xi=["L","R","S","J","C"],Oo=["HOLD","FLANK","RUSH"],ja="gozcu.defter.v1",jv=3;function Ld(){return{heat:new Array(jv*De*De).fill(0),lanes:{W:0,C:0,E:0},contacts:new Array(De*De).fill(0)}}function yo(){return{v:2,rounds:0,matches:0,pWins:0,bWins:0,lossStreak:0,adapt:0,maps:{avlu:Ld()},weapon:{rifleShots:0,shotShots:0,shotDist:0,rifleDist:0},ngram:{},fireDelay:{sum:0,n:0},predAcc:.5,retreat:{yes:0,n:0},repeek:{yes:0,n:0},lean:{yes:0,n:0},tactics:{HOLD:{a:1,b:1},FLANK:{a:1,b:1},RUSH:{a:1,b:1}},shown:{}}}const Is={HOLD:{tr:"Pusu",en:"Ambush"},FLANK:{tr:"Kuşatma",en:"Flank"},RUSH:{tr:"Baskın",en:"Rush"}},_r={L:"←",R:"→",S:"■",J:"⤒",C:"⤓"};function yu(i){const t=i-.3333333333333333,e=1/Math.sqrt(9*t);for(;;){let n,s;do{const o=Math.random(),a=Math.random();n=Math.sqrt(-2*Math.log(o+1e-12))*Math.cos(2*Math.PI*a),s=1+e*n}while(s<=0);s=s*s*s;const r=Math.random();if(r<1-.0331*n*n*n*n||Math.log(r)<.5*n*n+t*(1-s+Math.log(s)))return t*s}}function Jv(i,t){const e=yu(i),n=yu(t);return e/(e+n)}class Qv{constructor(){this.d=yo(),this.hist=[],this.persist=!0,this.skillOverride=null,this.learnOff=!1,this.learnSpeed="normal",this.mapId="avlu",this.diffOffset=0,this.modeBonus=null,this.wk="",this.load()}get f(){return this.learnSpeed==="slow"?.8:this.learnSpeed==="fast"?.22:.4}minT(){return Math.max(2,Math.round(4*this.f))}minN(){return Math.max(2,Math.round(3*this.f))}skillRounds(){return this.learnSpeed==="slow"?20:this.learnSpeed==="fast"?4:9}decay(){return this.learnSpeed==="slow"?.94:this.learnSpeed==="fast"?.85:.9}setWeapon(t){const e=t==="rifle"?"":t+":";e!==this.wk&&(this.wk=e,this.hist=[])}get m(){var t,e;return(t=this.d.maps)[e=this.mapId]||(t[e]=Ld())}setMap(t){this.mapId=t}recordWeaponUse(t,e){const n=this.d.weapon;t==="shotgun"?(n.shotShots+=1,n.shotDist+=Math.min(e,40)):(n.rifleShots+=1,n.rifleDist+=Math.min(e,60))}weaponHabit(){const t=this.d.weapon,e=t.rifleShots+t.shotShots*4;return{shotShare:e?t.shotShots*4/e:0,shotAvg:t.shotShots?t.shotDist/t.shotShots:0,rifleAvg:t.rifleShots?t.rifleDist/t.rifleShots:0,n:e}}load(){try{const t=localStorage.getItem(ja);if(!t)return;const e=JSON.parse(t);if(e&&e.v===2&&(this.d={...yo(),...e}),this.d.lean||(this.d.lean={yes:0,n:0}),typeof this.d.predAcc!="number")this.d.predAcc=.5;else if(e&&e.v===1){const{heat:n,lanes:s,contacts:r,...o}=e;this.d={...yo(),...o,v:2,maps:{avlu:{heat:n,lanes:s,contacts:r}}}}}catch{}}save(){if(this.persist)try{const t=n=>n.map(s=>Math.round(s*100)/100),e={};for(const n in this.d.maps)e[n]={...this.d.maps[n],heat:t(this.d.maps[n].heat),contacts:t(this.d.maps[n].contacts)};localStorage.setItem(ja,JSON.stringify({...this.d,maps:e}))}catch{}}reset(){this.d=yo(),this.hist=[];try{localStorage.removeItem(ja)}catch{}}recordPosition(t,e,n,s){this.m.heat[n*De*De+_u(t,e)]+=s}recordLane(t){this.m.lanes[t]+=1}recordContact(t,e){this.m.contacts[_u(t,e)]+=1}recordFireDelay(t){this.d.fireDelay.sum+=Math.min(t,2.5),this.d.fireDelay.n+=1}recordRetreat(t){this.d.retreat.n+=1,t&&(this.d.retreat.yes+=1)}recordLean(t){this.d.lean.n+=1,t&&(this.d.lean.yes+=1)}leanRate(){const t=this.d.lean;return t.n>=this.minN()?t.yes/t.n:null}recordRepeek(t){this.d.repeek.n+=1,t&&(this.d.repeek.yes+=1)}resetHistory(){this.hist=[]}pushSym(t){if(t==="L"||t==="R"||t==="S"){const s=this.rawLateral();if(s.conf>.05){const r=s.v<-.3?"L":s.v>.3?"R":"S";this.d.predAcc=this.d.predAcc*.93+(r===t?.07:0)}}const e=this.hist,n=s=>{var o,a;const r=(o=this.d.ngram)[a=this.wk+s]||(o[a]={});r[t]=(r[t]||0)+1};n(""),e.length>=1&&n(e[e.length-1]),e.length>=2&&n(e[e.length-2]+e[e.length-1]),e.push(t),e.length>8&&e.shift()}dist(t){const e=this.d.ngram[this.wk+t]||{};let n=0;for(const r of Xi)n+=e[r]||0;const s={};for(const r of Xi)s[r]=n>0?(e[r]||0)/n:.2;return{p:s,total:n}}predictNext(){const t=this.hist;if(t.length>=2){const n=this.dist(t[t.length-2]+t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(14*this.f)),order:3}}if(t.length>=1){const n=this.dist(t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(18*this.f))*.85,order:2}}const e=this.dist("");return{p:e.p,conf:Math.min(1,e.total/(30*this.f))*.6,order:1}}distFor(t){if(t.length>=2){const n=this.dist(t[t.length-2]+t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(14*this.f))}}if(t.length>=1){const n=this.dist(t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(18*this.f))*.85}}const e=this.dist("");return{p:e.p,conf:Math.min(1,e.total/(30*this.f))*.6}}predTrust(){return Math.max(.1,Math.min(1,(this.d.predAcc-.35)/.4))}expectedLateral(){if(this.learnOff)return{v:0,conf:0};const t=this.rawLateral();return{v:t.v,conf:t.conf*this.predTrust()}}rawLateral(){const t=this.hist,e=this.distFor(t),n=e.p.R-e.p.L;let s=0;for(const o of Xi){if(e.p[o]<.02)continue;const a=this.distFor([...t,o]);s+=e.p[o]*(a.p.R-a.p.L)}const r=.5*(n+s);return{v:r,conf:e.conf*(.4+.6*Math.abs(r))}}lanePred(){const t=this.m.lanes,e=t.W+t.C+t.E+1.5;return{W:(t.W+.5)/e,C:(t.C+.5)/e,E:(t.E+.5)/e}}laneTotal(){const t=this.m.lanes;return t.W+t.C+t.E}heatGuess(t,e){const n=t*De*De;let s=0;const r=[];for(let a=0;a<De*De;a++){const l=this.m.heat[n+a];if(l>.05){const c=ar(a);if(c.z>13.5||e&&e(c))continue;r.push([a,l*l]),s+=l*l}}if(!r.length)return null;let o=Math.random()*s;for(const[a,l]of r)if(o-=l,o<=0)return ar(a);return ar(r[r.length-1][0])}bestContactFrom(t,e){let n=null;for(let s=0;s<this.m.contacts.length;s++){const r=this.m.contacts[s];if(r<.8)continue;const o=ar(s),a=o.distanceTo(t);if(a>34||a<3)continue;const l=r/(1+a*.03);n&&l<=n.w||(o.y=1.4,e(o)&&(n={p:o,w:l}))}return n}retreatRate(){const t=this.d.retreat;return t.n>=this.minN()?t.yes/t.n:null}repeekRate(){const t=this.d.repeek;return t.n>=this.minN()?t.yes/t.n:null}avgFireDelay(){const t=this.d.fireDelay;return t.n>=this.minN()?t.sum/t.n:null}symShare(t){const{p:e,total:n}=this.dist("");return{share:n?e[t]:0,total:n}}skill(){return this.skillOverride!==null?this.skillOverride:Math.max(.08,Math.min(1,this.rawSkill()))}rawSkill(){return this.modeBonus!==null?.25+this.diffOffset+this.modeBonus:.28+.27*Math.min(1,this.d.rounds/this.skillRounds())+this.diffOffset+this.d.adapt}overdrive(){return this.skillOverride!==null||this.modeBonus===null?0:Math.max(0,Math.min(1,(this.rawSkill()-1)/.6))}knowledge(){const t=Math.min(1,this.laneTotal()/(6*this.f)),e=Math.min(1,this.dist("").total/(60*this.f)),n=Math.min(1,this.m.contacts.reduce((r,o)=>r+o,0)/(8*this.f)),s=Math.min(1,(this.d.retreat.n+this.d.repeek.n+this.d.fireDelay.n+this.d.lean.n)/(12*this.f));return(t+e+n+s)/4}chooseTactic(){let t="HOLD",e=-1;const n=this.avgFireDelay();for(const s of Oo){const{a:r,b:o}=this.d.tactics[s];let a=Jv(r,o);s==="RUSH"&&n!==null&&n>.7&&(a+=.08),s==="HOLD"&&this.laneTotal()>=3&&(a+=.05),a>e&&(e=a,t=s)}return t}tacticMean(t){const{a:e,b:n}=this.d.tactics[t];return e/(e+n)}rewardTactic(t,e){for(const n of Oo){const s=this.d.tactics[n];s.a=1+(s.a-1)*this.decay(),s.b=1+(s.b-1)*this.decay()}this.d.tactics[t].a+=e,this.d.tactics[t].b+=1-e}endRound(t){this.d.rounds+=1,this.modeBonus===null&&t!==null&&(this.d.adapt=Math.max(-.25,Math.min(.3,this.d.adapt+(t?.05:-.06)))),t===!0?(this.d.pWins++,this.d.lossStreak=0):t===!1&&(this.d.bWins++,this.d.lossStreak++);const e=this.decay();for(let s=0;s<this.m.heat.length;s++)this.m.heat[s]*=e;for(let s=0;s<this.m.contacts.length;s++)this.m.contacts[s]*=e;for(const s of["W","C","E"])this.m.lanes[s]*=e;const n=this.d.weapon;n.rifleShots*=.95,n.rifleDist*=.95,n.shotShots*=.95,n.shotDist*=.95;for(const s in this.d.ngram){const r=this.d.ngram[s];for(const o of Xi)r[o]&&(r[o]=r[o]*.95)}this.save()}endMatch(){this.d.matches+=1,this.save()}insights(){const t=[],e=C=>`%${Math.round(C*100)}`,n=C=>`${Math.round(C*100)}%`,s=this.laneTotal();if(s>=Math.max(1.2,2.5*this.f)){const C=this.lanePred(),P=Object.keys(C).sort((I,S)=>C[S]-C[I])[0];C[P]>=.5&&t.push({id:"lane-"+P,strength:C[P]*Math.min(1,s/5),tr:`Çoğunlukla ${Wi[P].tr} üzerinden geliyorsun (${e(C[P])}).`,en:`You usually come through the ${Wi[P].en} (${n(C[P])}).`,rtr:"O koridora pusu kuruyorum.",ren:"I'm setting an ambush there."})}const r=this.symShare("L"),o=this.symShare("R"),a=r.share+o.share;if(r.total>=12*this.f&&a>.25){const C=r.share/a,P=C>=.5?"L":"R",I=Math.max(C,1-C);I>=.6&&t.push({id:"strafe-"+P,strength:(I-.4)*1.4*Math.min(1,r.total/(30*this.f)),tr:`Çatışmada ${e(I)} ${P==="L"?"sola":"sağa"} kaçıyorsun.`,en:`In a fight you dodge ${P==="L"?"left":"right"} ${n(I)} of the time.`,rtr:"Nişanımı o yöne kaydırıyorum.",ren:"I'm leading my aim that way."})}let l="",c=0,h="S",u=0;for(const C in this.d.ngram){if(!C.startsWith(this.wk))continue;const P=C.slice(this.wk.length);if(P.length!==2||P.includes(":"))continue;const{p:I,total:S}=this.dist(P);if(!(S<Math.max(3,5*this.f)))for(const v of Xi)(v==="L"||v==="R")&&I[v]>c&&!(P[0]===v&&P[1]===v)&&(c=I[v],l=P,h=v,u=S)}if(c>=.65&&l){const C=l.split("").map(P=>_r[P]).join(" ");t.push({id:"rhythm-"+l+h,strength:(c-.4)*1.5*Math.min(1,u/(10*this.f)),tr:`${C} hareketinden sonra ${e(c)} ${_r[h]} yapıyorsun.`,en:`After ${C} you go ${_r[h]} ${n(c)} of the time.`,rtr:"Ritmini okuyup bir adım önüne nişan alıyorum.",ren:"I read your rhythm and aim one step ahead."})}let d=-1,p=0,g=0;for(let C=0;C<this.m.contacts.length;C++)g+=this.m.contacts[C],this.m.contacts[C]>p&&(p=this.m.contacts[C],d=C);if(d>=0&&p>=1.8){const C=ar(d),P=Kv(C.x,C.z);t.push({id:"contact-"+d,strength:Math.min(1,p/Math.max(3,g*.6)),tr:`Karşıma genelde ${P.tr} tarafından çıkıyorsun.`,en:`You usually show up from the ${P.en}.`,rtr:"O açıyı önceden tutuyorum.",ren:"I pre-aim that angle now."})}const x=this.avgFireDelay();x!==null&&(x<.4?t.push({id:"fire-fast",strength:.55,tr:`Beni görür görmez ateş ediyorsun (ort. ${x.toFixed(2)} sn).`,en:`You shoot the moment you see me (avg ${x.toFixed(2)} s).`,rtr:"Açıkta daha kısa kalıp siper değiştiriyorum.",ren:"I stay exposed for less time and swap cover."}):x>.7&&t.push({id:"fire-slow",strength:.55,tr:`Ateş etmeden önce bekliyorsun (ort. ${x.toFixed(2)} sn).`,en:`You wait before shooting (avg ${x.toFixed(2)} s).`,rtr:"Daha sık üstüne yürüyorum.",ren:"I push you more often."}));const m=this.retreatRate();m!==null&&(m>=.6?t.push({id:"retreat-yes",strength:m*Math.min(1,this.d.retreat.n/5),tr:`Yaralanınca geri çekiliyorsun (${e(m)}).`,en:`You fall back when hurt (${n(m)}).`,rtr:"Kaçtığında peşine düşüyorum.",ren:"When you run, I chase."}):m<=.3&&t.push({id:"retreat-no",strength:(1-m)*.8*Math.min(1,this.d.retreat.n/5),tr:"Yaralı olsan da geri adım atmıyorsun.",en:"You don't back off even when hurt.",rtr:"Yaralıyken seninle kafa kafaya girmiyorum.",ren:"I won't trade with you while I'm hurt."}));const f=this.repeekRate();f!==null&&f>=.55&&t.push({id:"repeek",strength:f*Math.min(1,this.d.repeek.n/5),tr:`Siperden hep aynı yerden tekrar çıkıyorsun (${e(f)}).`,en:`You re-peek from the same spot (${n(f)}).`,rtr:"O köşeye nişan alıp bekliyorum.",ren:"I hold that corner and wait."});const T=this.symShare("C"),b=this.symShare("J");T.total>=15*this.f&&T.share>=.22&&t.push({id:"crouch",strength:T.share*1.5,tr:`Çatışmada sık sık eğilip kayıyorsun (${e(T.share)}).`,en:`You crouch and slide a lot in fights (${n(T.share)}).`,rtr:"Nişanımı aşağıda tutuyorum.",ren:"I keep my aim low."}),b.total>=15*this.f&&b.share>=.18&&t.push({id:"jump",strength:b.share*1.6,tr:`Çatışmada çok zıplıyorsun (${e(b.share)}).`,en:`You jump a lot in fights (${n(b.share)}).`,rtr:"Düştüğün yere nişan alıyorum.",ren:"I aim where you'll land."});const y=this.leanRate();y!==null&&y>=.35&&t.push({id:"lean",strength:Math.min(1,y*1.2),tr:`Köşelerden yatarak bakıyorsun (${e(y)}).`,en:`You peek corners by leaning (${n(y)}).`,rtr:"Köşeleri kafa hizasında tutuyorum.",ren:"I hold corners at head height."});const R=this.weaponHabit();if(R.n>=30*this.f&&(R.shotShare>=.35&&R.shotAvg<12?t.push({id:"weapon-shotgun",strength:Math.min(1,R.shotShare*1.2),tr:`Yakına gelince pompalıya geçiyorsun (ort. ${R.shotAvg.toFixed(0)} m).`,en:`You switch to the shotgun up close (avg ${R.shotAvg.toFixed(0)} m).`,rtr:"Mesafemi koruyorum.",ren:"I keep my distance."}):R.shotShare<.15&&R.rifleAvg>18&&t.push({id:"weapon-longrange",strength:.5,tr:`Tüfekle uzaktan oynuyorsun (ort. ${R.rifleAvg.toFixed(0)} m).`,en:`You play long range with the rifle (avg ${R.rifleAvg.toFixed(0)} m).`,rtr:"Siperden siper üstüne yürüyorum.",ren:"I close in cover to cover."})),this.d.rounds>=Math.max(2,4*this.f)){const C=[...Oo].sort((I,S)=>this.tacticMean(S)-this.tacticMean(I))[0],P=this.tacticMean(C);P>=.55&&t.push({id:"tactic-"+C,strength:(P-.4)*1.2,tr:`Sana karşı en iyi işleyen taktiğim: ${Is[C].tr} (${e(P)}).`,en:`My best tactic against you: ${Is[C].en} (${n(P)}).`,rtr:"Onu daha sık deneyeceğim.",ren:"I'll use it more often."})}return t.sort((C,P)=>P.strength-C.strength)}freshInsights(t=2){const s=this.insights().filter(r=>r.strength>=.3).filter(r=>this.d.shown[r.id]===void 0||r.strength-this.d.shown[r.id]>=.15).slice(0,t);for(const r of s)this.d.shown[r.id]=r.strength;return s}}const lr=new A;function _n(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;lr.copy(t),lr[n]=0,lr.normalize();const c=.5*o/(o+a),h=1-lr.angleTo(i)/l;return Math.sign(lr[e])===1?h*c:a/(o+a)+c+c*(1-h)}class tx extends Je{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new A,l=new A,c=new A(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,p=h.length/6,g=new A,x=.5/s;for(let m=0,f=0;m<h.length;m+=3,f+=2)switch(a.fromArray(h,m),l.copy(a),l.x-=Math.sign(l.x)*x,l.y-=Math.sign(l.y)*x,l.z-=Math.sign(l.z)*x,l.normalize(),h[m+0]=c.x*Math.sign(a.x)+l.x*r,h[m+1]=c.y*Math.sign(a.y)+l.y*r,h[m+2]=c.z*Math.sign(a.z)+l.z*r,u[m+0]=l.x,u[m+1]=l.y,u[m+2]=l.z,Math.floor(m/p)){case 0:g.set(1,0,0),d[f+0]=_n(g,l,"z","y",r,n),d[f+1]=1-_n(g,l,"y","z",r,e);break;case 1:g.set(-1,0,0),d[f+0]=1-_n(g,l,"z","y",r,n),d[f+1]=1-_n(g,l,"y","z",r,e);break;case 2:g.set(0,1,0),d[f+0]=1-_n(g,l,"x","z",r,t),d[f+1]=_n(g,l,"z","x",r,n);break;case 3:g.set(0,-1,0),d[f+0]=1-_n(g,l,"x","z",r,t),d[f+1]=1-_n(g,l,"z","x",r,n);break;case 4:g.set(0,0,1),d[f+0]=1-_n(g,l,"x","y",r,t),d[f+1]=1-_n(g,l,"y","x",r,e);break;case 5:g.set(0,0,-1),d[f+0]=_n(g,l,"x","y",r,t),d[f+1]=1-_n(g,l,"y","x",r,e);break}}}function yr(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new ze;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0;const u=[];for(let d=0;d<i.length;++d){const p=i[d].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Mu(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in o){const u=o[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const p=[];for(let x=0;x<o[h].length;++x)p.push(o[h][x][d]);const g=Mu(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Mu(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new tn(o,e,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){const x=h.getComponent(d,g);a.setComponent(d+u,g,x)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ex=new A(0,1,0);class $e{constructor(){this.parts=new Map}add(t,e,n,s=0,r=0,o=0){const a=n.index?n.toNonIndexed():n;for(const d of Object.keys(a.attributes))d!=="position"&&d!=="normal"&&a.deleteAttribute(d);a.clearGroups(),a.translate(s,r,o);const l=new Bt(e),c=a.attributes.position.count,h=new Float32Array(c*3);for(let d=0;d<c;d++)h.set([l.r,l.g,l.b],d*3);a.setAttribute("color",new tn(h,3));const u=this.parts.get(t)??[];return u.push(a),this.parts.set(t,u),this}box(t,e,n,s,r,o=0,a=0,l=0,c=0,h=.0035){const u=new tx(n,s,r,Math.max(n,s,r)>.09?2:1,Math.min(h,n/2.2,s/2.2,r/2.2));return c&&u.rotateX(c),this.add(t,e,u,o,a,l)}cyl(t,e,n,s,r,o,a,l=n,c=18){const h=new Tn(l,n,s,c);return h.rotateX(-Math.PI/2),this.add(t,e,h,r,o,a)}prof(t,e,n,s,r=.004,o=0){const a=new ac(n.map(([c,h])=>new ut(c,h))),l=new Zo(a,{depth:s-2*r,bevelEnabled:!0,bevelSize:r,bevelOffset:-r,bevelThickness:r,bevelSegments:2,curveSegments:6});return l.translate(0,0,-(s-2*r)/2),l.rotateY(-Math.PI/2),this.add(t,e,l,o,0,0)}frame(t,e,n,s,r,o,a,l){const c=(p,g,x,m)=>{p.moveTo(-g+m,-x),p.lineTo(g-m,-x),p.quadraticCurveTo(g,-x,g,-x+m),p.lineTo(g,x-m),p.quadraticCurveTo(g,x,g-m,x),p.lineTo(-g+m,x),p.quadraticCurveTo(-g,x,-g,x-m),p.lineTo(-g,-x+m),p.quadraticCurveTo(-g,-x,-g+m,-x)},h=new ac,u=new rc;c(h,n/2,s/2,.012),c(u,n/2-r,s/2-r,.008),h.holes.push(u);const d=new Zo(h,{depth:o,bevelEnabled:!1,curveSegments:5});return this.add(t,e,d,0,a,l-o/2)}limb(t,e,n,s,r,o=r,a=10,l=!0){const c=new A(...n),h=new A(...s),u=h.clone().sub(c),d=u.length(),p=new Tn(o,r,d,a,1,!!l);return p.applyQuaternion(new bn().setFromUnitVectors(ex,u.normalize())),this.add(t,e,p,(n[0]+s[0])/2,(n[1]+s[1])/2,(n[2]+s[2])/2),l&&(this.add(t,e,new fn(r,a,6),...n),this.add(t,e,new fn(o,a,6),...s)),this}chain(t,e,n,s,r=s,o=9){for(let a=0;a<n.length-1;a++){const l=c=>s+(r-s)*(c/(n.length-1));this.limb(t,e,n[a],n[a+1],l(a),l(a+1),o)}return this}ball(t,e,n,s,r,o,a=o,l=o){const c=new fn(1,16,12);return c.scale(o,a,l),this.add(t,e,c,n,s,r)}build(t){const e=new te;for(const[n,s]of this.parts)e.add(new Tt(yr(s,!1),t[n]));return e}merged(){return yr([...this.parts.values()].flat(),!1)}}const Wt=2830131,Re=1382169,Zn=2171943,ke=5791331,Ja=5527359,nx=8022090,Su=7161126,bu=11569726;function wu(i,t,e,n){i.box("metal",Wt,.02,.01,t-e,0,n,(t+e)/2,0,.001);for(let s=t-.008;s>e;s-=.019)i.box("metal",Wt,.026,.006,.011,0,n+.006,s,0,.0012)}function Mo(i,t=0){i.chain("poly",Re,[[0,-.046,t+.018],[0,-.076,t+.024],[0,-.082,t+.045],[0,-.076,t+.072],[0,-.055,t+.082]],.0042,.0042,6),i.chain("metal",ke,[[0,-.04,t+.05],[0,-.056,t+.047],[0,-.068,t+.041]],.0032,.0028,6)}const Ni=(i,t,e,n=.027,s=.0042)=>i.limb("metal",ke,[-n,t,e],[n,t,e],s,s,8,!1),Qa=(i,t,e=0)=>{i.prof("poly",t,[[.076+e,-.036],[.12+e,-.036],[.124+e,-.06],[.152+e,-.142],[.146+e,-.153],[.108+e,-.15],[.101+e,-.138],[.093+e,-.1],[.08+e,-.07]],.036,.009);for(let n=0;n<5;n++)i.box("poly",Re,.0372,.0028,.022,0,-.082-n*.012,.117+e+n*.004,0,.001)};function So(i,t,e,n,s){i.cyl("metal",Wt,t,s,0,e,n);for(let r=0;r<3;r++)i.cyl("metal",Re,t+6e-4,.006,0,e,n-s*.32+r*s*.24);i.cyl("metal",328965,t*.55,.002,0,e,n-s/2-4e-4)}function Dd(i){const t=new $e,e=new $e,n=new $e,s=new $e,r={body:t,mag:e,magPos:[0,-.06,-.06],bolt:n,boltPos:[.035,.02,.06],pump:null,pumpPos:[0,-.012,-.31],grip:[0,-.1,.113],guard:{p:[0,0,-.3],hw:.033,hh:.036},muzzle:[0,.012,-.69],dot:null},o=a=>{t.prof("poly",a,[[.17,.004],[.172,-.028],[.08,-.044],[.026,-.046],[.006,-.064],[-.106,-.064],[-.116,-.034],[-.17,-.03],[-.17,.004]],.05,.005),t.prof("metal",Wt,[[.172,.002],[.17,.03],[.15,.042],[-.17,.042],[-.17,.002]],.046,.006),t.box("metal",ke,.004,.02,.07,.0225,.018,-.03,0,.001),t.box("metal",Wt,.008,.026,.02,.025,.018,.018,0,.002),t.limb("metal",ke,[-.024,-.016,.088],[-.03,-.016,.088],.0075,.0075,10),t.box("metal",ke,.004,.006,.026,-.031,-.013,.078,.2,.0015),t.box("metal",Wt,.006,.026,.012,-.027,-.006,-.004,0,.002),Ni(t,-.018,.13),Ni(t,-.018,-.14),Ni(t,-.028,.045,.0262,.003),Mo(t)};if(i==="rifle"){o(Zn),Qa(t,Zn),wu(t,.15,-.43,.046),t.cyl("poly",Zn,.037,.268,0,.004,-.305,.034,8);for(const a of[-1,1])for(let l=0;l<4;l++)t.box("poly",789774,.006,.013,.042,a*.0325,.006,-.215-l*.058,0,.002);t.box("metal",Wt,.022,.012,.09,0,-.036,-.38,0,.002),t.cyl("metal",Wt,.0098,.2,0,.012,-.53),t.box("metal",Wt,.022,.034,.03,0,.022,-.475),So(t,.016,.012,-.655,.07),t.cyl("metal",Wt,.0165,.15,0,.01,.235),t.prof("poly",Zn,[[.2,.034],[.3,.038],[.392,.034],[.392,-.09],[.365,-.092],[.32,-.046],[.235,-.022],[.2,-.016]],.036,.007),t.box("poly",Re,.038,.13,.014,0,-.028,.398,0,.005),t.box("poly",789774,.0375,.012,.05,0,-.004,.33,0,.003),t.box("metal",Wt,.034,.018,.056,0,.061,-.02),t.frame("metal",Re,.064,.062,.0065,.056,.098,-.02),t.limb("metal",ke,[.031,.084,-.02],[.039,.084,-.02],.008,.008,12),r.dot={p:[0,.098,-.05],r:.0026},e.prof("poly",Re,[[.034,.02],[-.036,.02],[-.037,-.05],[-.046,-.1],[-.064,-.152],[.004,-.17],[.024,-.11],[.033,-.05]],.03,.004);for(let a=0;a<4;a++)e.box("poly",3356218,.0315,.0035,.05,0,-.045-a*.026,-.004-a*.0055,.12+a*.07,.001);e.box("poly",Wt,.034,.012,.078,0,-.163,-.03,.27),n.box("metal",ke,.02,.009,.012,-.006).limb("metal",ke,[0,0,0],[.007,0,.002],.004,.005)}else if(i==="burst"){o(Ja),Qa(t,Zn),r.magPos=[0,-.06,-.05],t.prof("poly",Ja,[[-.165,.036],[-.455,.028],[-.47,.015],[-.47,-.02],[-.45,-.034],[-.165,-.042]],.058,.011);for(const a of[-1,1])for(let l=0;l<6;l++)t.box("poly",1316111,.005,.03,.008,a*.0275,0,-.2-l*.042,.35,.0015);t.cyl("metal",Wt,.0105,.18,0,.012,-.56),So(t,.0155,.012,-.665,.06),t.frame("metal",Wt,.058,.064,.0068,.17,.075,-.02),wu(t,.06,-.1,.108),t.box("metal",Wt,.016,.028,.012,0,.044,-.44),t.prof("poly",Ja,[[.165,.026],[.39,.022],[.39,-.082],[.36,-.082],[.17,-.032]],.04,.008),t.box("poly",Re,.042,.11,.014,0,-.03,.395,0,.005),r.dot={p:[0,.075,-.1],r:.003},r.muzzle=[0,.012,-.7],e.prof("metal",Wt,[[.033,.02],[-.034,.02],[-.042,-.06],[-.056,-.122],[.01,-.134],[.026,-.06]],.03,.003),e.box("poly",Re,.034,.01,.074,0,-.128,-.023,.18),n.box("metal",ke,.02,.009,.012,-.006).limb("metal",ke,[0,0,0],[.007,0,.002],.004,.005)}else if(i==="smg"){t.prof("metal",Wt,[[.13,.036],[.12,.044],[-.13,.044],[-.13,-.036],[0,-.044],[.13,-.04]],.05,.007),t.prof("poly",Zn,[[0,-.03],[-.085,-.03],[-.082,-.09],[-.018,-.09]],.044,.005),Mo(t,-.02),Qa(t,Zn,-.03),t.cyl("poly",Zn,.029,.15,0,0,-.2,.026,10);for(const a of[-1,1])for(let l=0;l<3;l++)t.box("poly",789774,.005,.012,.026,a*.0255,.004,-.155-l*.04,0,.002);t.cyl("metal",Wt,.011,.08,0,.01,-.3),So(t,.0155,.01,-.34,.05),t.box("metal",ke,.004,.018,.05,.0245,.018,-.03,0,.001),Ni(t,-.02,.1,.0265),Ni(t,-.02,-.1,.0265);for(const a of[-1,1])t.chain("metal",Wt,[[a*.02,.01,.12],[a*.02,.008,.31],[a*.016,-.05,.325]],.005,.005,8);t.box("poly",Re,.05,.085,.014,0,-.02,.334,0,.005),t.frame("metal",Wt,.036,.034,.005,.012,.064,.08);for(const a of[-1,1])t.box("metal",Wt,.004,.034,.012,a*.012,.056,-.24,0,.001);t.box("metal",Wt,.028,.014,.016,0,.036,-.24),t.box("metal",Wt,.005,.03,.008,0,.052,-.24,0,.001),r.dot={p:[0,.07,-.24],r:.0032},r.magPos=[0,-.06,-.05],r.boltPos=[.033,.02,0],r.grip=[0,-.1,.083],r.guard={p:[0,-.002,-.2],hw:.027,hh:.028},r.muzzle=[0,.01,-.37],e.box("metal",Re,.026,.2,.046,0,-.09,0,0,.004);for(let a=0;a<5;a++)e.box("metal",bu,.0268,.005,.006,0,-.06-a*.025,.012,0,.001);e.box("poly",Wt,.032,.014,.054,0,-.192,0),n.box("metal",ke,.018,.012,.018)}else if(i==="pistol"){t.prof("poly",Zn,[[.055,.008],[-.15,.008],[-.15,-.012],[-.045,-.02],[0,-.022],[.018,-.1],[.026,-.128],[.07,-.122],[.064,-.09],[.05,-.03],[.062,-.008]],.032,.006),t.chain("poly",Re,[[0,-.018,-.062],[0,-.05,-.056],[0,-.056,-.03],[0,-.05,.002]],.0045,.0045,6),t.chain("metal",ke,[[0,-.018,-.022],[0,-.042,-.03]],.0034,.003,6);for(let a=0;a<5;a++)t.box("poly",Re,.0335,.003,.026,0,-.045-a*.013,.036+a*.0045,0,.001);r.boltPos=[0,.03,-.06],n.prof("metal",Wt,[[.1,-.02],[.1,.014],[.092,.021],[-.095,.021],[-.1,.012],[-.1,-.02]],.034,.005);for(let a=0;a<6;a++)n.box("metal",Re,.0346,.026,.003,0,0,.045+a*.008,.15,.001);n.box("metal",ke,.004,.014,.036,.0155,.008,-.012,0,.001);for(const a of[-1,1])n.box("metal",Wt,.006,.012,.008,a*.0085,.0265,.09,0,.001);n.box("metal",Wt,.005,.01,.01,0,.0225,-.088,0,.001),n.cyl("metal",ke,.0075,.006,0,.002,-.102),n.cyl("metal",328965,.005,.0065,0,.002,-.1025),r.dot={p:[0,.058,-.15],r:.003},r.magPos=[0,-.04,.03],r.grip=[0,-.07,.045],r.muzzle=[0,.03,-.17],e.box("metal",Wt,.022,.1,.036,0,-.035,.012,-.18),e.box("poly",Re,.033,.012,.05,0,-.094,.022,-.1)}else if(i==="sniper"){t.prof("metal",Wt,[[.2,.03],[.19,.038],[-.21,.038],[-.21,-.012],[.2,-.012]],.046,.008),t.prof("poly",nx,[[.49,.03],[.32,.034],[.27,0],[.2,-.004],[-.47,-.002],[-.48,-.03],[-.4,-.046],[-.1,-.052],[.02,-.052],[.08,-.046],[.098,-.09],[.118,-.15],[.158,-.148],[.146,-.08],[.19,-.052],[.4,-.09],[.49,-.1]],.046,.01),Mo(t),t.box("poly",Re,.048,.138,.016,0,-.034,.496,0,.005),t.box("poly",5720367,.05,.018,.13,0,.037,.4,0,.007),t.cyl("metal",Wt,.0165,.5,0,.015,-.45,.0115),t.cyl("metal",Wt,.0115,.24,0,.015,-.8),So(t,.018,.015,-.95,.09),t.cyl("metal",Re,.0165,.3,0,.088,-.02,.0165,20),t.cyl("metal",Re,.017,.05,0,.088,-.16,.029,20).cyl("metal",Re,.029,.075,0,.088,-.222,.03,20),t.cyl("metal",Re,.025,.07,0,.088,.14,.022,20).cyl("poly",Wt,.0265,.02,0,.088,.165,.0265,20),t.cyl("metal",3806482,.026,.002,0,.088,-.2602,.026,20),t.limb("metal",Wt,[0,.1,-.01],[0,.118,-.01],.012,.012,14).limb("metal",Wt,[.014,.088,-.01],[.032,.088,-.01],.011,.011,14);for(const a of[-.09,.065])t.box("metal",Wt,.026,.03,.022,0,.056,a),t.cyl("metal",Wt,.0205,.02,0,.088,a);for(const a of[-1,1])t.limb("metal",Wt,[a*.02,-.05,-.43],[a*.022,-.052,-.24],.006,.005,8);r.boltPos=[.045,.02,.08],r.magPos=[0,-.06,-.04],r.guard={p:[0,-.02,-.3],hw:.026,hh:.034},r.muzzle=[0,.015,-1],e.box("metal",Re,.034,.07,.085,0,-.022,0),e.box("poly",Wt,.037,.01,.09,0,-.057,0),n.limb("metal",ke,[-.03,0,0],[.008,-.002,.004],.007,.006).limb("metal",ke,[.008,-.002,.004],[.034,-.016,.012],.0055).ball("poly",Re,.038,-.018,.013,.0125)}else{r.mag=null,r.bolt=null,r.pump=s,t.prof("metal",Wt,[[.15,.024],[.12,.044],[-.15,.044],[-.15,-.042],[.06,-.044],[.15,-.034]],.054,.008),t.box("metal",ke,.004,.024,.075,.0265,.012,-.04,0,.001),t.box("metal",789774,.034,.004,.09,0,-.0445,-.05,0,.001),Ni(t,-.02,.06,.0285),Ni(t,-.02,.1,.0285),Mo(t,.004),t.cyl("metal",Wt,.0155,.58,0,.022,-.44),t.cyl("metal",328965,.0115,.002,0,.022,-.7305),t.cyl("metal",Wt,.0135,.47,0,-.016,-.385),t.cyl("metal",ke,.0155,.025,0,-.016,-.625),t.box("metal",Wt,.02,.056,.016,0,.003,-.56),t.box("metal",Wt,.004,.012,.012,0,.0385,-.715,0,.001),t.prof("poly",Su,[[.13,.022],[.17,.014],[.24,.004],[.4,0],[.4,-.115],[.37,-.115],[.23,-.075],[.18,-.09],[.158,-.148],[.114,-.15],[.1,-.1],[.085,-.04]],.042,.011),t.box("poly",Re,.044,.122,.016,0,-.057,.405,0,.005);for(let a=0;a<4;a++)t.limb("poly",9248534,[-.034,-.016,-.07+a*.027],[-.034,.022,-.07+a*.027],.0095,.0095,10,!1),t.limb("metal",bu,[-.034,-.03,-.07+a*.027],[-.034,-.016,-.07+a*.027],.01,.01,10,!1);r.dot={p:[0,.043,-.715],r:.0042},r.muzzle=[0,.022,-.74],r.guard={p:[0,0,0],hw:.03,hh:.03},s.cyl("poly",Su,.031,.17,0,0,0,.029,12);for(let a=0;a<7;a++)s.cyl("poly",3941395,.0318,.004,0,0,-.06+a*.02,.0318,12);s.cyl("metal",Wt,.0325,.008,0,0,.082).cyl("metal",Wt,.0315,.008,0,0,-.082)}return r}const Ke=3092786,$c=1513498,ix=5199942,Tu=4410172;function qc(i,t,e){const n=s=>[t[0]+(e[0]-t[0])*s,t[1]+(e[1]-t[1])*s,t[2]+(e[2]-t[2])*s];i.limb("glove",Ke,n(-.03),n(.16),.027,.032,14),i.limb("glove",$c,n(.06),n(.11),.0325,.0335,14,!1),i.limb("cloth",Tu,n(.14),n(.18),.0395,.0405,16,!1);for(let s=0;s<6;s++){const r=.17+s*.14,o=.037+s*.0045;i.limb("cloth",s%2?Tu:ix,n(r),n(r+.14),o+(s%2?.0025:0),o+.0045+(s%2?0:.002),16)}}function sx(){const i=new $e;return[.026,.004,-.017].forEach((t,e)=>{const n=.0118-e*8e-4;i.chain("glove",Ke,[[.026,t,.026],[.034,t,-.014],[.014,t-.001,-.04],[-.016,t-.002,-.038],[-.029,t-.003,-.014]],n,n*.88),i.ball("glove",$c,.036,t,-.014,.0105,.0095,.012)}),i.chain("glove",Ke,[[.026,.045,.018],[.034,.052,-.026],[.022,.05,-.052],[.004,.044,-.056]],.0115,.0095),i.ball("glove",Ke,.024,.012,.028,.02,.046,.034),i.ball("glove",Ke,.004,.026,.042,.026,.032,.02),i.chain("glove",Ke,[[.008,.044,.044],[-.02,.055,.032],[-.03,.05,.004],[-.031,.044,-.018]],.0145,.0105),i.limb("glove",Ke,[.014,0,.045],[.026,-.03,.085],.03,.027,14),qc(i,[.026,-.03,.085],[.09,-.2,.42]),i}function rx(i,t){const e=new $e;return[-.036,-.013,.01,.032].forEach((n,s)=>{const r=.0112-(s===3?.0012:0);e.chain("glove",Ke,[[-.004,-t-.014,n],[i*.75,-t-.012,n-.002],[i+.012,-t*.3,n-.004],[i+.008,t*.55,n-.005]],r,r*.88)}),e.ball("glove",Ke,-.012,-t-.016,.004,.033,.016,.047),e.ball("glove",Ke,-i*.75,-t*.75-.01,.022,.017,.022,.034),e.chain("glove",Ke,[[-i*.7,-t*.9-.006,.028],[-i-.011,-t*.35,.006],[-i-.011,t*.18,-.026],[-i-.007,t*.35,-.05]],.0145,.0105),e.box("glove",$c,.03,.008,.05,-.012,-t-.031,-.004,0,.004),e.limb("glove",Ke,[-.018,-t-.016,.035],[-.042,-t-.045,.085],.028,.027,14),qc(e,[-.042,-t-.045,.085],[-.17,-t-.25,.43]),e}function ox(){const i=new $e;return[.016,-.005,-.026].forEach(t=>i.chain("glove",Ke,[[-.036,t,.018],[-.036,t,-.03],[-.012,t-.002,-.057],[.022,t-.003,-.056],[.044,t-.004,-.032]],.0115,.01)),i.ball("glove",Ke,-.037,.004,.016,.017,.04,.036),i.chain("glove",Ke,[[-.034,.03,.03],[-.037,.05,-.002],[-.031,.054,-.036]],.0145,.0105),i.limb("glove",Ke,[-.036,-.012,.036],[-.052,-.045,.08],.028,.027,14),qc(i,[-.052,-.045,.08],[-.2,-.24,.4]),i}function Eu(i,t,e,n=0){return i.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLp = position;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vLp;
        float h31(vec3 p){ p = fract(p * vec3(0.1031, 0.103, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
        float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f);
          return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
                     mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z); }`).replace("#include <color_fragment>",`#include <color_fragment>
        diffuseColor.rgb *= 1.0 + ${e.toFixed(3)} * (n3(vLp * ${t.toFixed(1)}) - 0.5) * 2.0;
        ${n?`{ float a = n3(vLp * ${n.toFixed(1)} + 7.0), b2 = n3(vLp * ${(n*1.7).toFixed(1)} + 31.0);
          diffuseColor.rgb *= a > 0.56 ? vec3(0.52, 0.5, 0.45) : (b2 > 0.6 ? vec3(1.45, 1.35, 1.1) : vec3(1.0)); }`:""}`)},i.customProgramCacheKey=()=>`grain${t}|${e}|${n}`,i}function ax(){const i=(t,e)=>new Jo({vertexColors:!0,roughness:t,metalness:e});return{metal:i(.38,.65),poly:i(.62,.05),glove:Eu(i(.78,0),520,.22),cloth:Eu(i(.95,0),600,.2,34)}}let bo=null;function Id(i){if(!bo){const n=document.createElement("canvas");n.width=n.height=128;const s=n.getContext("2d");s.translate(64,64);const r=s.createRadialGradient(0,0,0,0,0,62);r.addColorStop(0,"rgba(255,250,225,1)"),r.addColorStop(.22,"rgba(255,205,110,0.95)"),r.addColorStop(.55,"rgba(255,120,30,0.4)"),r.addColorStop(1,"rgba(200,50,10,0)"),s.fillStyle=r,s.beginPath();for(let o=0;o<20;o++){const a=o/20*Math.PI*2,l=o%2?20:o%4?42:62;s.lineTo(Math.cos(a)*l,Math.sin(a)*l)}s.fill(),bo=new Dr(n),bo.colorSpace=qe}const t=new ge({map:bo,color:new Bt(2.4,2,1.6),transparent:!0,blending:Ns,depthWrite:!1,side:Sn,fog:!1}),e=new te;e.add(new Tt(new wn(i*3.4,i*3.4),t));for(const n of[0,Math.PI/2]){const s=new wn(i*5,i*1.7);s.rotateY(Math.PI/2),s.rotateZ(n),s.translate(0,0,-i*1.1),e.add(new Tt(s,t))}return e}const Vt=(i=0,t=0,e=0)=>new A(i,t,e),bs=["head","neck","shL","shR","elL","elR","haL","haR","hipL","hipR","knL","knR","ftL","ftR"],mc=.43,Ud=.42,Bo=.29,Ki=.27,tl=.86,gc=i=>Math.max(0,Math.min(1,i)),Nd=i=>{const t=gc(i);return t*t*(3-2*t)},yi=(i,t,e)=>Nd((i-t)/(e-t)),lx=i=>Math.atan2(Math.sin(i),Math.cos(i)),Mi=6122092,el=5003355,yn=2831416,cr=8221526,Ln=1513755,nl=2762274,il=4674650;function cx(){const i=new $e;i.limb("cloth",Mi,[0,.01,0],[0,-mc,0],.092,.068,14);for(let u=0;u<3;u++)i.limb("cloth",el,[0,-.1-u*.11,0],[0,-.125-u*.11,0],.092-u*.006,.09-u*.006,14,!1);const t=new $e;t.limb("cloth",Mi,[0,.01,0],[0,-mc,0],.092,.068,14),t.box("cloth",Ln,.05,.17,.1,.095,-.17,0,0,.015).box("cloth",yn,.03,.07,.045,.1,-.07,.035,.3,.01),t.limb("cloth",cr,[0,-.2,0],[0,-.23,0],.088,.087,14,!1);const e=new $e;e.limb("cloth",Mi,[0,0,0],[0,-.25,.008],.069,.058,14),e.limb("cloth",nl,[0,-.22,.008],[0,-Ud,0],.062,.052,14),e.box("cloth",yn,.115,.13,.045,0,-.005,-.058,0,.022).box("cloth",3753034,.08,.05,.02,0,-.005,-.082,0,.01);const n=new $e;n.box("cloth",nl,.1,.075,.17,0,-.018,-.03,0,.03).box("cloth",nl,.096,.055,.13,0,-.03,-.125,.06,.026).box("cloth",Ln,.104,.022,.27,0,-.062,-.055,0,.008);const s=new $e;s.ball("cloth",Mi,0,-.01,.005,.165,.115,.115),s.limb("cloth",Ln,[0,.05,0],[0,.095,0],.158,.158,18,!1);for(const[u,d]of[[-.15,.04],[.15,.05],[-.08,.13],[.07,.14]])s.box("cloth",cr,.075,.105,.06,u,.035,d,0,.015);const r=new $e,o=new Tn(.175,.145,.42,18);o.scale(1,1,.68),r.add("cloth",Mi,o,0,-.25,0),r.ball("cloth",Mi,0,-.07,.005,.2,.09,.105),r.limb("cloth",el,[0,.09,-.012],[0,-.05,0],.062,.078,12),r.box("cloth",yn,.3,.33,.075,0,-.22,-.115,.04,.03).box("cloth",yn,.31,.35,.07,0,-.21,.115,-.04,.03);for(const u of[-1,1])r.box("cloth",yn,.055,.02,.2,u*.1,-.016,0,0,.008),r.box("cloth",yn,.05,.13,.17,u*.155,-.31,0,0,.015);for(const u of[-.09,0,.09])r.box("cloth",cr,.08,.125,.045,u,-.315,-.165,0,.012),r.box("cloth",Ln,.056,.035,.026,u,-.245,-.165,0,.006);for(let u=0;u<3;u++)r.box("cloth",3753034,.27,.014,.01,0,-.115-u*.035,-.155,0,.003);r.box("cloth",Ln,.055,.1,.035,-.11,-.13,-.165,0,.008).limb("cloth",Ln,[-.125,-.08,-.165],[-.135,.1,-.13],.005,.003,6),r.box("cloth",cr,.24,.28,.1,0,-.2,.195,0,.035).box("cloth",el,.19,.11,.05,0,-.26,.255,0,.02);const a=new $e;a.limb("cloth",Mi,[0,0,0],[0,-Bo,0],.07,.053,12),a.box("cloth",yn,.125,.12,.13,0,-.05,0,0,.045);const l=new $e;l.limb("cloth",Mi,[0,0,0],[0,-Ki+.05,0],.054,.042,12),l.ball("cloth",yn,0,0,.022,.05,.06,.04),l.limb("cloth",Ln,[0,-Ki+.055,0],[0,-Ki+.015,0],.044,.042,12),l.ball("cloth",Ln,0,-Ki-.02,0,.043,.052,.036);const c=new $e;c.ball("cloth",Ln,0,-.035,-.01,.105,.13,.12);const h=new fn(1,26,16,0,Math.PI*2,0,1.62);h.scale(.148,.15,.172),c.add("cloth",il,h,0,.04,.008),c.box("cloth",il,.27,.035,.09,0,.048,-.135,.12,.014).box("cloth",il,.23,.1,.1,0,-.005,.1,0,.04);for(const u of[-1,1])c.limb("cloth",Ln,[u*.115,-.02,.01],[u*.158,-.02,.01],.048,.042,16),c.box("cloth",yn,.012,.03,.13,u*.147,.065,0,0,.004),c.chain("cloth",cr,[[u*.12,.01,-.05],[u*.095,-.1,-.06],[0,-.145,-.08]],.007,.007,6);c.box("cloth",yn,.05,.05,.02,0,.1,-.155,-.3,.006),c.box("cloth",yn,.19,.075,.06,0,-.005,-.11,0,.026).box("cloth",yn,.1,.075,.06,0,-.085,-.105,.2,.026);for(const u of[-1,1])c.limb("cloth",Ln,[u*.05,-.09,-.11],[u*.088,-.105,-.145],.03,.032,14);return c.cyl("cloth",723981,.046,.035,0,-.002,-.15,.042,20),{thighL:i.merged(),thighR:t.merged(),shin:e.merged(),foot:n.merged(),pelvis:s.merged(),torso:r.merged(),uarm:a.merged(),farm:l.merged(),head:c.merged()}}class hx{constructor(){this.root=new te,this.mat=new Jo({vertexColors:!0,roughness:.82,metalness:.02}),this.eyeMat=new ge({color:new Bt(1.9,.07,.03),fog:!1}),this.bones={},this.guns=new Map,this.gunId="rifle",this.gun=new te,this.flash=Id(.08),this.flashT=0,this.j=Object.fromEntries(bs.map(c=>[c,Vt()])),this.prev=Object.fromEntries(bs.map(c=>[c,Vt()])),this.phase=0,this.run=0,this.aimW=0,this.kick=0,this.lastAmmo=99,this.time=0,this.moveDir=Vt(0,0,-1),this.lookF=Vt(0,0,-1),this.bodyF=Vt(0,0,-1),this.hit=Vt(),this.dead=!1,this.deadT=0,this.sticks=[],this.gunV=Vt(),this.gunW=Vt(),this.muzzle=Vt(),this.flashK=0,this.blobs=[],this.acc=0,this.ground=0,this.mat.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float rim = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.6); totalEmissiveRadiance += vec3(0.32, 0.5, 0.58) * rim * 0.28; }`)};const t=cx(),e=(c,h)=>{const u=new Tt(h,this.mat);u.frustumCulled=!1,this.bones[c]=u,this.root.add(u)};e("torso",t.torso),e("pelvis",t.pelvis),e("head",t.head),e("thL",t.thighL),e("thR",t.thighR);for(const c of["L","R"])e("sh"+c,t.shin),e("ft"+c,t.foot),e("ua"+c,t.uarm),e("fa"+c,t.farm);const n=new Tt(new ni(.033,20),this.eyeMat);n.position.set(0,-.002,-.1685),n.rotation.y=Math.PI,this.bones.head.add(n),this.flash.visible=!1,this.gun.add(this.flash),this.gun.scale.setScalar(tl),this.root.add(this.gun);const s=document.createElement("canvas");s.width=s.height=64;const r=s.getContext("2d"),o=r.createRadialGradient(32,32,0,32,32,32);o.addColorStop(0,"rgba(0,0,0,1)"),o.addColorStop(.4,"rgba(0,0,0,0.55)"),o.addColorStop(1,"rgba(0,0,0,0)"),r.fillStyle=o,r.fillRect(0,0,64,64);const a=new wn(1,1),l=new Dr(s);a.rotateX(-Math.PI/2);for(let c=0;c<3;c++){const h=new Tt(a,new ge({map:l,transparent:!0,opacity:.6,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));h.renderOrder=4,this.root.add(h),this.blobs.push(h)}}shade(t){const e=this.j,n=(e.hipL.x+e.hipR.x+e.neck.x)/3,s=(e.hipL.z+e.hipR.z+e.neck.z)/3,r=(a,l,c,h,u,d)=>{const p=this.blobs[a],g=Math.max(0,h-t);p.position.set(l,t+.012,c),p.scale.setScalar(u*(1+g*.6)),p.material.opacity=d/(1+g*2.2)},o=Math.min(e.hipL.y,e.neck.y);r(0,n,s,o-.12,1.15,.95),r(1,e.ftL.x,e.ftL.z,e.ftL.y-.07,.46,.75),r(2,e.ftR.x,e.ftR.z,e.ftR.y-.07,.46,.75)}set glow(t){this.mat.emissive.setRGB(t*.22,t*.02,0)}setGun(t){this.gunId=t;let e=this.guns.get(t);if(!e){const n=Dd(t),s=new te,r=(o,a)=>{if(!o)return null;const l=new Tt(o.merged(),this.mat);return l.position.set(...a),s.add(l),l};r(n.body,[0,0,0]),r(n.bolt,n.boltPos),r(n.pump,n.pumpPos),e={g:s,mag:r(n.mag,n.magPos),m:n},this.guns.set(t,e),this.gun.add(s)}for(const[n,s]of this.guns)s.g.visible=n===t;return e}reset(){this.dead=!1,this.eyeMat.color.setRGB(1.9,.07,.03),this.lastAmmo=99,this.kick=this.flashT=this.flashK=this.aimW=this.run=0,this.flash.visible=!1,this.hit.set(0,0,0)}ik(t,e,n,s,r,o){const a=Vt().subVectors(e,t),l=Math.max(.05,Math.min(a.length(),n+s-.002));a.normalize();const c=(n*n-s*s+l*l)/(2*l),h=Math.sqrt(Math.max(0,n*n-c*c)),u=r.clone().addScaledVector(a,-r.dot(a)).normalize();return o.copy(t).addScaledVector(a,c).addScaledVector(u,h)}place(t,e,n,s){const r=n.clone().normalize(),o=s.clone().negate();o.addScaledVector(r,-o.dot(r)),o.lengthSq()<1e-6&&o.set(r.y,-r.x,.01).addScaledVector(r,0),o.normalize();const a=Vt().crossVectors(r,o).normalize();o.crossVectors(a,r),t.position.copy(e),t.quaternion.setFromRotationMatrix(new he().makeBasis(a,r,o))}update(t,e,n,s,r,o,a){if(this.time+=e,!t.alive){this.dead||this.collapse(t,a),this.fall(e);return}if(e>0)for(const V of bs)this.prev[V].copy(this.j[V]);const l=this.j,c=t.pos.clone().add(n).add(s),h=Vt(-Math.sin(t.aimYaw),0,-Math.cos(t.aimYaw)),u=Vt(Math.cos(t.aimYaw),0,-Math.sin(t.aimYaw)),d=gc(t.low),p=Math.hypot(t.vel.x,t.vel.z);p>.4&&this.moveDir.lerp(Vt(t.vel.x/p,0,t.vel.z/p),Math.min(1,e*12)).normalize(),this.run+=(gc(p/7.8)-this.run)*Math.min(1,e*10);const g=this.run,x=this.moveDir,m=lx(t.aimYaw-t.yaw),f=t.yaw+m*.35,T=t.yaw+m*.8,b=Vt(-Math.sin(f),0,-Math.cos(f)),y=Vt(Math.cos(f),0,-Math.sin(f)),R=Vt(-Math.sin(T-.28),0,-Math.cos(T-.28));this.bodyF.copy(b),this.phase+=p*e*(3.1-g*.9);const C=this.phase,P=Math.min(1,p/1.6)*(1-d),I=Math.abs(Math.sin(C))*.035*g*P,S=Math.sin(this.time*1.8)*.004;l.head.copy(c).addScaledVector(u,.48*t.lean),l.head.y+=Ne.eye-.7*d-Math.abs(t.lean)*.06,this.hit.set(a.x,0,a.z).multiplyScalar(Math.min(.09,Math.hypot(r.x,r.y)*.3)),l.neck.copy(l.head).addScaledVector(h,-.02).add(this.hit),l.neck.y-=.175-S;const v=c.clone().addScaledVector(u,.1*t.lean).addScaledVector(x,-.13*g*(1-d)+.42*d).addScaledVector(this.hit,-.5);v.y+=(.93-I)*(1-d)+.3*d;const D=Vt().subVectors(l.neck,v).normalize();v.copy(l.neck).addScaledVector(D,-.53);const N=Vt().crossVectors(R,D).normalize(),k=Math.sin(C)*.03*g*P;l.shL.copy(l.neck).addScaledVector(N,-.19).addScaledVector(D,-.075).addScaledVector(R,k),l.shR.copy(l.neck).addScaledVector(N,.19).addScaledVector(D,-.075).addScaledVector(R,-k),l.hipL.copy(v).addScaledVector(y,-.095),l.hipR.copy(v).addScaledVector(y,.095),l.hipL.y-=.03,l.hipR.y-=.03;const G=t.wallT>0?.28:0,tt=[["ftL","hipL","knL",-1,0],["ftR","hipR","knR",1,Math.PI]],X=[];for(const[V,$,Z,st,q]of tt){const w=Math.cos(C+q),M=Math.max(0,Math.sin(C+q)),z=.17+g*.24,Y=c.clone().addScaledVector(y,st*(.12-.03*g)).addScaledVector(x,(-w*z-.1*g)*P);if(Y.addScaledVector(b,(st<0?.13:-.12)*(1-P)).addScaledVector(u,.06*t.lean),Y.y+=.075+M*(.07+.24*g)*P,d>0){const Q=c.clone().addScaledVector(x,st<0?1.12:.62).addScaledVector(y,st*.13);Q.y+=st<0?.11:.09,Y.lerp(Q,d)}G&&Y.addScaledVector(t.wallN,-G),l[V].copy(Y);const et=b.clone().addScaledVector(y,st*.18);d>0&&(et.y+=d*1.4),this.ik(l[$],Y,mc,Ud,et,l[Z]),X.push(-M*.5*(w>0?1.2:-.5)*P*(.4+g))}const K=this.setGun(t.gun.def.id),H=t.gun.reloading?1-t.gun.reloadT/t.gun.reloadTime:-1;t.gun.ammo<this.lastAmmo&&this.lastAmmo<99&&(this.kick=1,this.flashT=.045,this.flash.rotation.z=Math.random()*6),this.lastAmmo=t.gun.ammo,this.kick*=Math.exp(-e*14);const at=t.sees||t.state==="combat"||t.state==="hold"?1:0;this.aimW+=(at-this.aimW)*Math.min(1,e*9);const ht=Nd(this.aimW)*(H>=0?1-.55*yi(H,0,.12)*(1-yi(H,.88,1)):1),mt=H>=0?yi(H,0,.12)*(1-yi(H,.88,1)):0,kt=t.aimYaw+(1-ht)*.6,Qt=t.aimPitch-(1-ht)*.62+this.kick*.05+mt*.25,it=new bn().setFromEuler(new gn(Qt,kt,mt*.5,"YXZ")),lt=this.gunId==="pistol",Mt=l.head.clone().addScaledVector(h,lt?.42:.24).addScaledVector(u,.05);Mt.y-=lt?.13:.18,Mt.y+=Math.sin(t.aimPitch)*.25;const Ut=l.neck.clone().addScaledVector(R,.25).addScaledVector(N,.12).addScaledVector(D,-.27-I*.6).lerp(Mt,ht).addScaledVector(h,-.045*this.kick),Ft=V=>Vt(...V).multiplyScalar(tl).applyQuaternion(it);this.gun.quaternion.copy(it),this.gun.position.copy(Ut).sub(Ft(K.m.grip));const Nt=V=>Ft(V).add(this.gun.position);l.haR.copy(Nt([.015,K.m.grip[1],K.m.grip[2]+.03]));const Kt=K.m.guard,_=Kt.p[2]+(K.m.pump?K.m.pumpPos[2]:0),U=Nt(lt?[-.03,-.09,.03]:[-.012,Kt.p[1]-Kt.hh-.02,_+.02]);if(K.mag&&K.mag.position.set(...K.m.magPos),H>=0){const V=v.clone().addScaledVector(y,-.17).addScaledVector(b,.14);V.y+=.05;const $=Nt([-.02,K.m.magPos[1]-.09,K.m.magPos[2]]),Z=yi(H,.14,.34)*(1-yi(H,.42,.6)),st=yi(H,.02,.12)*(1-yi(H,.68,.84)),q=U.clone().lerp($.clone().lerp(V,Z),st);if(K.mag&&Z>0){const w=Vt().subVectors(q,$).applyQuaternion(it.clone().invert()).divideScalar(tl);K.mag.position.add(w)}l.haL.copy(q)}else l.haL.copy(U);this.armIk(l,D,N),this.flashT-=e,this.flash.visible=this.flashT>0,this.flashK=Math.max(0,this.flashT/.045),this.flash.position.set(...K.m.muzzle),this.muzzle.copy(Nt(K.m.muzzle));const E=t.aimPitch*.8+o;this.lookF.set(-Math.sin(t.aimYaw)*Math.cos(E),Math.sin(E),-Math.cos(t.aimYaw)*Math.cos(E));const W=Vt(0,1,0).addScaledVector(u,t.lean*.25-.1*ht*(lt?0:1)).addScaledVector(h,-Math.sin(E));this.pose(R,b,this.lookF,W,X),this.ground=t.wallT>0?0:Math.max(0,t.pos.y),this.shade(this.ground)}armIk(t,e,n){const s=e.clone().negate();for(const[r,o,a,l]of[["shL","elL","haL",-1],["shR","elR","haR",1]]){const c=Vt().subVectors(t[a],t[r]);c.length()>Bo+Ki&&t[r].addScaledVector(c.normalize(),Math.min(.09,Vt().subVectors(t[a],t[r]).length()-Bo-Ki)),this.ik(t[r],t[a],Bo,Ki,s.clone().addScaledVector(n,l*.55),t[o])}}pose(t,e,n,s,r){const o=this.j,a=this.bones,l=Vt().addVectors(o.hipL,o.hipR).multiplyScalar(.5);l.y+=.03;const c=Vt().subVectors(o.neck,l);this.place(a.torso,o.neck,c,t),this.place(a.pelvis,l,c.clone().normalize().add(Vt(0,.8,0)),e),this.place(a.head,o.head,s,n),["L","R"].forEach((h,u)=>{const d=o["hip"+h],p=o["kn"+h],g=o["ft"+h];this.place(a["th"+h],d,Vt().subVectors(d,p),e);const x=Vt().subVectors(p,g);this.place(a["sh"+h],p,x,e.clone().addScaledVector(Vt().subVectors(p,d).normalize(),.3));const m=Vt(0,1,0).lerp(x.clone().normalize(),this.dead?.75:.12),f=e.clone();f.y+=Math.sin(r[u]??0),r[u]&&m.addScaledVector(e,-Math.sin(r[u])),this.place(a["ft"+h],g,m,f);const T=o["sh"+h],b=o["el"+h],y=o["ha"+h];this.place(a["ua"+h],T,Vt().subVectors(T,b),t),this.place(a["fa"+h],b,Vt().subVectors(b,y),Vt().subVectors(y,T).add(t))})}collapse(t,e){this.dead=!0,this.deadT=0,this.flash.visible=!1,this.flashK=0;const n=this.j,s=this.prev,r=.75+Math.random()*.5,o=(Math.random()-.5)*1.6,a=Vt(-e.z,0,e.x),l={head:2.6,neck:2.5,shL:2.4+o,shR:2.4-o,hipL:1,hipR:1,elL:2,elR:2,haL:1.6,haR:1.6,knL:.2,knR:-.3};for(const h of bs){const u=t.vel.clone().multiplyScalar(.8).addScaledVector(e,(l[h]??0)*r).addScaledVector(a,o*(h==="head"||h==="neck"?.5:.2));u.y=h==="knL"||h==="knR"?.4:0,s[h].copy(n[h]).addScaledVector(u,-.008333333333333333)}const c=[["head","neck"],["head","shL"],["head","shR"],["neck","shL"],["neck","shR"],["shL","shR"],["neck","hipL"],["neck","hipR"],["shL","hipL"],["shR","hipR"],["shL","hipR"],["shR","hipL"],["hipL","hipR"],["shL","elL"],["elL","haL"],["shR","elR"],["elR","haR"],["hipL","knL"],["knL","ftL"],["hipR","knR"],["knR","ftR"],["knL","knR",.17],["ftL","ftR",.18],["hipL","ftL",.45],["hipR","ftR",.45],["shL","haL",.26],["shR","haR",.26],["neck","knL",.5],["neck","knR",.5],["head","hipL",.93*n.head.distanceTo(n.hipL)],["head","hipR",.93*n.head.distanceTo(n.hipR)],["haL","hipL",.2],["haR","hipR",.2]];this.sticks=c.map(([h,u,d])=>({a:n[h],b:n[u],pa:h,pb:u,L:d??n[h].distanceTo(n[u]),min:d!==void 0})),this.gunV.copy(t.vel).multiplyScalar(.6).addScaledVector(e,1.2).add(Vt((Math.random()-.5)*1.2,1.3,(Math.random()-.5)*1.2)),this.gunW.set((Math.random()-.5)*7,(Math.random()-.5)*6,(Math.random()-.5)*9),this.acc=0}solid(t,e,n,s){t.y<n&&(t.y=n,e&&(e.x+=(t.x-e.x)*s,e.z+=(t.z-e.z)*s));for(const r of Ei){if(t.x<r.min.x-n||t.x>r.max.x+n||t.z<r.min.z-n||t.z>r.max.z+n||t.y<r.min.y-n||t.y>r.max.y+n)continue;const o=[t.x-r.min.x+n,r.max.x+n-t.x,t.z-r.min.z+n,r.max.z+n-t.z,r.max.y+n-t.y],a=o.indexOf(Math.min(...o));a===0?t.x-=o[0]:a===1?t.x+=o[1]:a===2?t.z-=o[2]:a===3?t.z+=o[3]:t.y+=o[4],e&&e.lerp(t,s)}}fall(t){const e=this.j,n=this.prev,s=1/120;this.acc=Math.min(this.acc+t,.1),this.deadT+=t;const r=Math.max(.04,1-this.deadT*1.4)*(this.deadT<.7&&Math.sin(this.deadT*55)<-.2?.3:1);if(this.eyeMat.color.setRGB(1.9*r,.07*r,.03*r),this.deadT<5)for(;this.acc>=s;){this.acc-=s;for(const m of bs){const f=e[m],T=n[m],b=f.x,y=f.y,R=f.z,C=.994;f.set(b+(b-T.x)*C,y+(y-T.y)*C-9.8*s*s,R+(R-T.z)*C),T.set(b,y,R)}for(let m=0;m<5;m++){for(const f of this.sticks){const T=f.b.x-f.a.x,b=f.b.y-f.a.y,y=f.b.z-f.a.z,R=Math.hypot(T,b,y)||1e-5;if(f.min&&R>=f.L)continue;const C=(R-f.L)/R*(f.min?.25:.5);f.a.x+=T*C,f.a.y+=b*C,f.a.z+=y*C,f.b.x-=T*C,f.b.y-=b*C,f.b.z-=y*C}for(const f of bs)this.solid(e[f],m===4?n[f]:null,f==="head"?.14:f==="neck"||f.startsWith("hip")||f.startsWith("sh")?.12:.065,.35)}const p=this.gun;this.gunV.y-=9.8*s,p.position.addScaledVector(this.gunV,s);const g=this.gunW.length();g>.01&&p.quaternion.premultiply(new bn().setFromAxisAngle(this.gunW.clone().divideScalar(g),g*s));const x=p.position.clone();if(this.solid(p.position,null,.04,0),!x.equals(p.position)){this.gunV.multiplyScalar(.8),this.gunV.y=Math.abs(this.gunV.y)<.6?0:Math.abs(this.gunV.y)*.25,this.gunW.multiplyScalar(.8);const m=Vt(0,0,-1).applyQuaternion(p.quaternion);m.y=0,m.lengthSq()<.01&&m.set(1,0,0),m.normalize();const f=Vt(1,0,0).applyQuaternion(p.quaternion).y>=0?1:-1,T=Vt(0,f,0),b=m.clone().negate(),y=Vt().crossVectors(b,T);p.quaternion.slerp(new bn().setFromRotationMatrix(new he().makeBasis(T,y,b)),.16)}}const o=Vt().addVectors(e.hipL,e.hipR).multiplyScalar(.5),a=Vt().subVectors(e.neck,o).normalize(),l=Vt().subVectors(e.shR,e.shL),c=Vt().subVectors(e.hipR,e.hipL),h=Vt().crossVectors(a,l).normalize(),u=Vt().crossVectors(a,c).normalize(),d=Vt().subVectors(e.head,e.neck).normalize().lerp(a,.4);this.pose(h,u,h.clone().lerp(this.lookF,Math.max(0,.6-this.deadT*2)),d,[]),this.shade(this.ground)}}class ux extends nc{constructor(){super();const t=new Je;t.deleteAttribute("uv");const e=new Jo({side:sn}),n=new Jo,s=new hc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const r=new Tt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Tt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Tt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new Tt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new Tt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const h=new Tt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const u=new Tt(t,n);u.position.set(-2.193,-.369,-5.547),u.rotation.set(0,.516,0),u.scale.set(3.875,3.487,2.986),this.add(u);const d=new Tt(t,ws(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const p=new Tt(t,ws(50));p.position.set(-16.109,18.021,-8.207),p.scale.set(.1,2.425,2.751),this.add(p);const g=new Tt(t,ws(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);const x=new Tt(t,ws(43));x.position.set(-.462,8.89,14.52),x.scale.set(4.38,5.441,.088),this.add(x);const m=new Tt(t,ws(20));m.position.set(3.235,11.486,-12.541),m.scale.set(2.5,2,.1),this.add(m);const f=new Tt(t,ws(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ws(i){const t=new ge;return t.color.setScalar(i),t}const zd=["A","B","C","volt","cabinet","gauges","vent","grate","papers","cdoors","drip","arrow","exting","number","exit","stain"],Se=256,kn=4;function dx(i){const t=zd.indexOf(i),e=t%kn,n=Math.floor(t/kn),s=3/(Se*kn);return[e/kn+s,1-(n+1)/kn+s,(e+1)/kn-s,1-n/kn-s]}let Au=99;const fe=()=>(Au=Au*16807%2147483647)/2147483647;function fx(){const i=document.createElement("canvas");i.width=i.height=Se*kn;const t=i.getContext("2d"),e=(c,h,u,d,p)=>{t.fillStyle=p,t.fillRect(c,h,u,d)},n=(c,h,u,d,p,g="bold")=>{t.fillStyle=p,t.font=`${g} ${d}px Bahnschrift, "Arial Narrow", Arial, sans-serif`,t.textAlign="center",t.textBaseline="middle",t.fillText(c,h,u)},s=(c,h)=>{t.globalCompositeOperation="destination-out";for(let u=0;u<c;u++)t.globalAlpha=.25+fe()*.6,t.beginPath(),t.ellipse(fe()*Se,fe()*Se,fe()*h+.6,fe()*h*.6+.6,fe()*3,0,7),t.fill();t.globalAlpha=1,t.globalCompositeOperation="source-over"},r=(c,h,u,d,p)=>{const g=t.createRadialGradient(c,h,0,c,h,u);g.addColorStop(0,`rgba(${d},${p})`),g.addColorStop(.6,`rgba(${d},${p*.6})`),g.addColorStop(1,`rgba(${d},0)`),t.fillStyle=g,t.fillRect(c-u,h-u,u*2,u*2)},o={A:()=>a("A"),B:()=>a("B"),C:()=>a("C"),volt:()=>{t.lineJoin="round",t.beginPath(),t.moveTo(128,26),t.lineTo(236,216),t.lineTo(20,216),t.closePath(),t.fillStyle="#d9a62a",t.strokeStyle="#191713",t.lineWidth=14,t.fill(),t.stroke(),t.beginPath(),t.moveTo(140,72),t.lineTo(98,146),t.lineTo(126,146),t.lineTo(112,200),t.lineTo(160,124),t.lineTo(131,124),t.closePath(),t.fillStyle="#191713",t.fill(),s(26,5)},cabinet:()=>{e(0,0,Se,Se,"#7e8880");for(const c of[8,132]){e(c,8,116,240,"#8f9990"),t.strokeStyle="rgba(15,17,15,0.9)",t.lineWidth=4,t.strokeRect(c,8,116,240),e(c+3,11,110,3,"rgba(255,255,255,0.25)");for(let h=0;h<6;h++)e(c+20,26+h*9,76,5,"#23282a"),e(c+20,31+h*9,76,2,"rgba(255,255,255,0.22)");for(let h=0;h<4;h++)e(c+20,200+h*9,76,5,"#23282a")}e(108,120,10,40,"#1b1e1e"),e(138,120,10,40,"#1b1e1e"),e(30,100,50,30,"#c9c3ae");for(let c=0;c<3;c++)e(35,107+c*7,40-c*8,2,"#444");t.beginPath(),t.moveTo(190,98),t.lineTo(210,134),t.lineTo(170,134),t.closePath(),t.fillStyle="#d9a62a",t.fill(),e(188,110,4,13,"#191713"),e(188,126,4,4,"#191713");for(let c=0;c<26;c++)r(fe()*Se,200+fe()*60,6+fe()*22,"90,50,26",.25);for(let c=0;c<30;c++)r(fe()*Se,fe()*Se,10+fe()*40,"20,22,20",.1)},gauges:()=>{e(6,6,244,244,"#3c4444"),t.strokeStyle="#15181a",t.lineWidth=6,t.strokeRect(6,6,244,244);for(const[c,h,u]of[[52,58,.6],[128,58,2.1],[204,58,1.2]]){t.beginPath(),t.arc(c,h,30,0,7),t.fillStyle="#d8d2bd",t.fill(),t.lineWidth=5,t.strokeStyle="#121414",t.stroke();for(let d=0;d<9;d++){const p=2.4+d*.56;t.lineWidth=2,t.beginPath(),t.moveTo(c+Math.cos(p)*20,h+Math.sin(p)*20),t.lineTo(c+Math.cos(p)*25,h+Math.sin(p)*25),t.stroke()}t.strokeStyle="#a11a10",t.lineWidth=3,t.beginPath(),t.moveTo(c,h),t.lineTo(c+Math.cos(2.4+u)*21,h+Math.sin(2.4+u)*21),t.stroke()}e(24,104,100,56,"#0f1a16"),t.strokeStyle="#5fae86",t.lineWidth=2,t.beginPath();for(let c=0;c<92;c++)t.lineTo(28+c,132+Math.sin(c*.2)*12*Math.sin(c*.045));t.stroke();for(let c=0;c<2;c++)for(let h=0;h<5;h++)t.beginPath(),t.arc(146+h*21,116+c*28,7,0,7),t.fillStyle=["#a8291c","#c49a35","#4f8a55","#6b706c","#c49a35"][(h+c*2)%5],t.fill();for(let c=0;c<6;c++)e(28+c*36,182,22,46,"#1a1d1e"),e(33+c*36,c%3?188:206,12,16,"#b3aea0")},vent:()=>{e(4,4,248,248,"#4d5554"),e(16,16,224,224,"#0e1010");for(let c=0;c<9;c++)e(16,20+c*25,224,13,"#69726f"),e(16,20+c*25,224,3,"#98a09c");for(const c of[10,246])for(const h of[10,246])t.beginPath(),t.arc(c,h,3,0,7),t.fillStyle="#141616",t.fill();for(let c=0;c<12;c++)r(fe()*Se,fe()*Se,10+fe()*30,"80,46,24",.22)},grate:()=>{e(0,0,Se,Se,"#090b0b");for(let c=0;c<16;c++)e(c*16,0,6,Se,"#4c5352"),e(c*16,0,2,Se,"#7c8582");for(const c of[0,124,246])e(0,c,Se,10,"#565e5c"),e(0,c,Se,2,"#87908d")},papers:()=>{e(8,20,240,200,"#6d5233"),t.strokeStyle="#33261a",t.lineWidth=8,t.strokeRect(8,20,240,200);for(const[c,h,u,d,p,g]of[[26,38,56,74,-.04,0],[92,34,72,54,.03,1],[176,40,54,72,-.02,0],[30,124,74,76,.03,2],[118,104,50,66,-.05,0],[178,126,54,74,.05,0]]){if(t.save(),t.translate(c+u/2,h+d/2),t.rotate(p),e(-u/2,-d/2,u,d,g===1?"#c9b67c":"#d5cfbd"),g===2)t.strokeStyle="#3f5f78",t.lineWidth=2,t.strokeRect(-u/2+8,-d/2+8,u-16,d-16),t.strokeRect(-12,-d/2+20,24,24),t.beginPath(),t.moveTo(-u/2+8,14),t.lineTo(4,14),t.moveTo(16,14),t.lineTo(u/2-8,14),t.stroke();else for(let x=0;x<d/9-2;x++)e(-u/2+7,-d/2+9+x*8,(u-14)*(.55+fe()*.45),2,"rgba(40,38,34,0.65)");t.beginPath(),t.arc(0,-d/2+4,3,0,7),t.fillStyle="#a1291c",t.fill(),t.restore()}},cdoors:()=>{e(126,6,5,244,"rgba(8,10,10,0.95)");for(const c of[42,92,164,214]){e(c-4,4,9,248,"#5d6666"),e(c-4,4,3,248,"#a3adab");for(const h of[18,112,220])e(c-10,h,21,14,"#343b3c")}for(const c of[66,188])e(c-28,146,56,8,"#79827f"),e(c-5,140,10,22,"#272c2d");e(140,40,14,60,"rgba(225,220,205,0.75)");for(let c=0;c<18;c++)r(fe()*Se,fe()*Se,6+fe()*20,"112,58,24",.3)},drip:()=>{for(let c=0;c<46;c++){const h=fe()<.6?70+fe()*50:30+fe()*196,u=40+fe()*fe()*210,d=3+fe()*13,p=fe()<.5?"92,54,28":"30,27,21";for(let g=0;g<u;g+=3){const x=1-g/u,m=d*(.35+.65*x),f=h+Math.sin(g*.03+c)*1.6;for(const[T,b]of[[1,.035],[.6,.05],[.28,.06]])t.fillStyle=`rgba(${p},${b*x*Math.min(1,g/14+.25)*1.5})`,t.fillRect(f-m*T/2,g,m*T,3)}}},arrow:()=>{t.fillStyle="#fff",t.beginPath(),t.moveTo(128,14),t.lineTo(214,112),t.lineTo(158,112),t.lineTo(158,242),t.lineTo(98,242),t.lineTo(98,112),t.lineTo(42,112),t.closePath(),t.fill(),s(150,9)},exting:()=>{e(40,14,176,228,"#9c1e14"),t.strokeStyle="#e6dfcf",t.lineWidth=6,t.strokeRect(52,26,152,204),t.fillStyle="#e6dfcf",t.fillRect(104,96,50,112),t.fillRect(118,74,22,24),t.fillRect(96,66,58,10),t.fillRect(84,76,10,60),s(24,5)},number:()=>{n("KH 0714",128,92,62,"#e9e4d5"),n("22G1",72,150,40,"#e9e4d5");for(let c=0;c<4;c++)e(130,136+c*10,100-c*16,4,"#e9e4d5");s(150,5)},exit:()=>{e(6,74,244,108,"#1f6b45"),n("ÇIKIŞ",98,130,62,"#e6efe4"),t.fillStyle="#e6efe4",t.beginPath(),t.moveTo(236,128),t.lineTo(206,102),t.lineTo(206,119),t.lineTo(180,119),t.lineTo(180,137),t.lineTo(206,137),t.lineTo(206,154),t.closePath(),t.fill()},stain:()=>{for(let c=0;c<26;c++){const h=fe()*6.28,u=fe()*62;r(128+Math.cos(h)*u,128+Math.sin(h)*u,14+fe()*42,"22,19,15",.085)}}};function a(c){n(c,128,138,230,"#fff"),e(120,0,9,Se,"rgba(0,0,0,0)"),t.globalCompositeOperation="destination-out",t.fillRect(122,0,10,Se),t.globalCompositeOperation="source-over",s(170,8)}zd.forEach((c,h)=>{t.save(),t.translate(h%kn*Se,Math.floor(h/kn)*Se),t.beginPath(),t.rect(0,0,Se,Se),t.clip(),o[c](),t.restore()});const l=new Dr(i);return l.colorSpace=qe,l.anisotropy=4,l}const ha={avlu:{warm:[1,.72,.43],cool:[.72,.9,.95],floor:[.93,.93,.95],wall:[1,.97,.92],wain:[.42,.55,.47],stripe:[.28,.035,.02],ceil:[1,.96,.92],line:[.85,.62,.12],boxes:[[1,1,1],[2.3,.85,.6],[1.15,1.25,.8]],wet:.3,drip:.25,hum:.4},kanal:{warm:[.86,.95,.92],cool:[1,.74,.44],floor:[.68,.88,1],wall:[.68,.92,1.18],wain:[.17,.42,.54],stripe:[.75,.74,.68],ceil:[.62,.95,1.15],line:[.8,.82,.78],boxes:[[.8,1.25,1.45],[.95,1.1,1.1],[.8,1.25,1.45]],wet:.62,drip:1,hum:.25},kule:{warm:[1,.83,.62],cool:[.62,.8,1],floor:[.98,.94,.92],wall:[.96,.98,1.06],wain:[.62,.3,.2],stripe:[.05,.05,.05],ceil:[.95,.95,1],line:[.85,.62,.12],boxes:[[1.5,1.35,1.1],[2.1,1.1,.5],[1.2,1.2,1.2]],wet:.16,drip:.12,hum:1}},ln=128,ia=Bn.half*2,Ru=new Map,wo=(i,t,e)=>{const n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)};function Cu(i,t,e){const n=Math.floor(i),s=Math.floor(t);let r=i-n,o=t-s;r=r*r*(3-2*r),o=o*o*(3-2*o);const a=wo(n,s,e),l=wo(n+1,s,e),c=wo(n,s+1,e),h=wo(n+1,s+1,e);return a+(l-a)*r+(c-a)*o+(a-l-c+h)*r*o}function kd(i){let t=Ru.get(i);if(t)return t;t=new Float32Array(ln*ln);const e=i==="avlu"?3:i==="kanal"?11:23,n=new Float32Array(t.length);for(let o=0;o<ln;o++)for(let a=0;a<ln;a++){const l=a/ln*ia,c=o/ln*ia;n[o*ln+a]=Cu(l/4.2,c/4.2,e)*.68+Cu(l/1.5,c/1.5,e+5)*.32}const r=Float32Array.from(n).sort()[Math.min(t.length-1,Math.floor((1-ha[i].wet*.6)*t.length))];for(let o=0;o<t.length;o++){const a=Math.min(1,Math.max(0,(n[o]-r+.03)/.09));t[o]=a*a*(3-2*a)}return Ru.set(i,t),t}function px(i,t,e){const n=Math.floor((t+Bn.half)/ia*ln),s=Math.floor((e+Bn.half)/ia*ln);return n<0||s<0||n>=ln||s>=ln?0:kd(i)[s*ln+n]}const ee=Bn.half,Yi={lamp:30,ambient:.17,fog:2760985,fogNear:14,fogFar:72,exposure:1.25};let sl=7;const Rt=()=>(sl=sl*16807%2147483647,sl/2147483647);function Ue(i,t,e,n,s,r,o){for(let a=0;a<e;a++){const l=Rt()*t,c=Rt()*t,h=n+Rt()*(s-n),u=o*(.4+Rt()*.6);for(const d of[-t,0,t])for(const p of[-t,0,t]){if(l+d+h<0||l+d-h>t||c+p+h<0||c+p-h>t)continue;const g=i.createRadialGradient(l+d,c+p,0,l+d,c+p,h);g.addColorStop(0,`rgba(${r},${u})`),g.addColorStop(1,`rgba(${r},0)`),i.fillStyle=g,i.fillRect(l+d-h,c+p-h,h*2,h*2)}}}function Dn(i,t,e){const n=i.getImageData(0,0,t,t);for(let s=0;s<n.data.length;s+=4){const r=(Rt()-.5)*e;n.data[s]+=r,n.data[s+1]+=r,n.data[s+2]+=r}i.putImageData(n,0,0)}function To(i,t,e,n){i.strokeStyle=n;for(let s=0;s<e;s++){let r=t*(.15+Rt()*.7),o=t*(.15+Rt()*.7);const a=Rt()*6.28;let l=a;i.lineWidth=.5+Rt()*.9,i.beginPath(),i.moveTo(r,o);for(let c=0;c<14;c++)l=a+(Rt()-.5)*1.7,r=Math.max(4,Math.min(t-4,r+Math.cos(l)*9)),o=Math.max(4,Math.min(t-4,o+Math.sin(l)*9)),i.lineTo(r,o);i.stroke()}}function on(i,t){const e=document.createElement("canvas");e.width=e.height=i;const n=e.getContext("2d",{willReadFrequently:!0});t(n,i);const s=new Dr(e);return s.wrapS=s.wrapT=Mr,s.colorSpace=qe,s.anisotropy=4,s}const Kn=(i,t,e)=>{i.fillStyle=e,i.fillRect(0,0,t,t)},mx={plaster:()=>on(1024,(i,t)=>{Kn(i,t,"#aea08a"),Ue(i,t,60,60,240,"128,110,86",.26),Ue(i,t,50,40,180,"206,194,170",.24);for(let e=0;e<5;e++){const n=90+Rt()*(t-180),s=90+Rt()*(t-180),r=10+Rt()*Rt()*62;i.beginPath();for(let o=0;o<18;o++){const a=o/18*6.283,l=r*(.65+Rt()*.55);i.lineTo(n+Math.cos(a)*l*1.4,s+Math.sin(a)*l)}i.closePath(),i.fillStyle="#857a69",i.fill(),i.strokeStyle="rgba(60,46,30,0.55)",i.lineWidth=2.5,i.stroke()}To(i,t,12,"rgba(62,46,30,0.55)"),Dn(i,t,20)}),panel:()=>on(1024,(i,t)=>{Kn(i,t,"#a39a88"),Ue(i,t,70,50,200,"112,102,84",.28),Ue(i,t,40,30,150,"192,184,166",.24);for(let e=0;e<4;e++){const n=e*256;i.fillStyle="rgba(44,38,28,0.65)",i.fillRect(n,0,4,t),i.fillRect(0,n,t,4),i.fillStyle="rgba(230,222,204,0.22)",i.fillRect(n+4,0,2,t),i.fillRect(0,n+4,t,2);for(let s=0;s<4;s++)for(const[r,o]of[[52,52],[204,52],[52,204],[204,204]])i.beginPath(),i.arc(n+r,s*256+o,7,0,7),i.fillStyle="rgba(38,32,24,0.75)",i.fill()}To(i,t,9,"rgba(48,40,28,0.5)"),Dn(i,t,18)}),floor:()=>on(1024,(i,t)=>{Kn(i,t,"#7c786f"),Ue(i,t,90,40,220,"62,58,52",.2),Ue(i,t,60,20,120,"158,152,140",.16);for(let e=0;e<9e3;e++){const n=Rt()<.5?40:190;i.fillStyle=`rgba(${n},${n-4},${n-10},${.05+Rt()*.16})`,i.fillRect(Rt()*t,Rt()*t,1+Rt()*2.4,1+Rt()*2.4)}for(let e=0;e<2;e++)i.fillStyle="rgba(30,25,18,0.7)",i.fillRect(e*512,0,5,t),i.fillRect(0,e*512,t,5);Ue(i,t,7,26,80,"26,23,19",.4),i.strokeStyle="rgba(34,30,26,0.12)";for(let e=0;e<18;e++){const n=60+Rt()*(t-160),s=60+Rt()*(t-160);i.lineWidth=1+Rt()*4,i.beginPath(),i.moveTo(n,s),i.quadraticCurveTo(n+30,s+Rt()*40-20,n+40+Rt()*60,s+Rt()*60-30),i.stroke()}To(i,t,9,"rgba(24,20,14,0.5)"),Dn(i,t,26)}),concrete:()=>on(512,(i,t)=>{Kn(i,t,"#99907f"),Ue(i,t,50,30,130,"90,80,64",.34),Ue(i,t,30,20,80,"196,188,170",.24),To(i,t,6,"rgba(40,34,24,0.55)"),Dn(i,t,26)}),crate:()=>on(512,(i,t)=>{for(let n=0;n<6;n++){const s=n*t/6,r=88+Rt()*26;i.fillStyle=`rgb(${r+38},${r+4},${r-34})`,i.fillRect(0,s,t,t/6),i.strokeStyle="rgba(48,30,14,0.28)";for(let o=0;o<9;o++){const a=s+Rt()*(t/6);i.lineWidth=.8+Rt(),i.beginPath(),i.moveTo(0,a),i.bezierCurveTo(t*.3,a+Rt()*10-5,t*.7,a+Rt()*10-5,t,a),i.stroke()}i.fillStyle="rgba(22,13,6,0.85)",i.fillRect(0,s-3,t,6)}const e=58;i.fillStyle="#8d6a42",i.strokeStyle="rgba(24,14,6,0.9)",i.lineWidth=5;for(const[n,s,r,o]of[[0,0,t,e],[0,t-e,t,e],[0,e,e,t-2*e],[t-e,e,e,t-2*e]])i.fillRect(n,s,r,o),i.strokeRect(n,s,r,o);i.fillStyle="#2b2119";for(const n of[20,40,t-40,t-20])for(const s of[20,40,t-40,t-20])i.beginPath(),i.arc(n,s,4,0,7),i.fill();i.save(),i.translate(t/2,t/2),i.fillStyle="rgba(28,20,12,0.62)",i.font="bold 62px Consolas, monospace",i.textAlign="center",i.fillText("KH-07",0,20),i.restore(),Ue(i,t,16,40,140,"30,18,8",.34),Dn(i,t,20)}),metal:()=>on(512,(i,t)=>{for(let e=0;e<t;e++){const s=58+Math.sin(e/t*Math.PI*2*8)*20;i.fillStyle=`rgb(${s*.72},${s*.95},${s*.98})`,i.fillRect(e,0,1,t)}Ue(i,t,26,14,70,"120,62,26",.42),Ue(i,t,26,30,110,"14,16,16",.4),Dn(i,t,16)}),ceiling:()=>on(512,(i,t)=>{Kn(i,t,"#3c362c");for(let e=0;e<8;e++)i.fillStyle="rgba(16,13,9,0.4)",i.fillRect(e*64,0,10,t),i.fillStyle="rgba(150,136,108,0.08)",i.fillRect(e*64+10,0,6,t);Ue(i,t,24,60,160,"18,14,9",.25),Dn(i,t,12)}),door:()=>on(512,(i,t)=>{Kn(i,t,"#4d5a58"),Ue(i,t,30,30,140,"26,32,32",.4),i.strokeStyle="rgba(14,16,16,0.85)",i.lineWidth=8,i.strokeRect(12,12,t-24,t-24),i.beginPath(),i.moveTo(t/2,12),i.lineTo(t/2,t-12),i.stroke();for(const e of[90,t/2+70])i.fillStyle="#1a1d1c",i.fillRect(e,80,96,130),i.fillStyle="rgba(255,190,110,0.32)",i.fillRect(e+8,88,80,114);i.fillStyle="#b9b4a6",i.fillRect(t/2-46,t*.55,30,12),i.fillRect(t/2+16,t*.55,30,12),Ue(i,t,14,20,60,"122,64,28",.35),Dn(i,t,14)}),hazard:()=>on(256,(i,t)=>{Kn(i,t,"#c1902a"),i.fillStyle="#1b1814";for(let e=-2;e<5;e++)i.beginPath(),i.moveTo(e*64,t),i.lineTo(e*64+32,t),i.lineTo(e*64+32+t,0),i.lineTo(e*64+t,0),i.fill();Ue(i,t,24,10,60,"40,30,16",.45),Dn(i,t,24)}),carton:()=>on(256,(i,t)=>{Kn(i,t,"#a67c4d"),Ue(i,t,16,20,90,"120,84,46",.3),i.fillStyle="rgba(214,190,146,0.6)",i.fillRect(t/2-16,0,32,t),i.strokeStyle="rgba(50,32,14,0.75)",i.lineWidth=5,i.strokeRect(0,0,t,t),i.fillStyle="rgba(225,218,200,0.85)",i.fillRect(24,150,74,52),i.fillStyle="rgba(40,34,26,0.8)";for(let e=0;e<16;e++)i.fillRect(30+e*4,158,e%3?1.5:3,24);i.fillRect(30,188,44,4),Dn(i,t,14)}),prop:()=>on(256,(i,t)=>{Kn(i,t,"#dcdcd8"),Ue(i,t,24,20,90,"120,116,106",.25),Ue(i,t,12,6,26,"104,62,34",.4),Dn(i,t,14)}),decal:()=>fx(),fence:()=>on(256,(i,t)=>{i.clearRect(0,0,t,t),i.strokeStyle="#a9a492",i.lineWidth=5;for(let e=-4;e<9;e++)i.beginPath(),i.moveTo(e*64,0),i.lineTo(e*64+t,t),i.moveTo(e*64,t),i.lineTo(e*64+t,0),i.stroke()})},Jn={uFloor:{value:new A(1,1,1)},uWall:{value:new A(1,1,1)},uWain:{value:new A(1,1,1)},uStripe:{value:new A(1,1,1)},uWarm:{value:new A(1,1,1)},uCool:{value:new A(1,1,1)},uLampY:{value:5},uWet:{value:null}};function gx(i){const t=mx[i]?.()??null,n={steel:3356730,pipe:7616288}[i]??16777215,s=new Zi({color:n,map:t});t&&(i==="panel"||i==="plaster"||i==="crate")&&(s.bumpMap=t,s.bumpScale=i==="crate"?3:2),i==="decal"&&(s.transparent=!0,s.depthWrite=!1,s.polygonOffset=!0,s.polygonOffsetFactor=-2,s.polygonOffsetUnits=-2),i==="fence"&&(s.alphaTest=.4,s.side=Sn);const r=i==="plaster"||i==="panel";return s.onBeforeCompile=o=>{Object.assign(o.uniforms,Jn),o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 bake; attribute vec3 tint; varying vec3 vBake; varying vec3 vTint; varying vec3 vWp;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vBake = bake; vTint = tint; vWp = position;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vBake; varying vec3 vTint; varying vec3 vWp;
uniform vec3 uFloor, uWall, uWain, uStripe, uWarm, uCool; uniform float uLampY; uniform sampler2D uWet;
float gWet = 0.0;`).replace("#include <map_fragment>",`#include <map_fragment>
        ${r?`{ // alt yarısı boyalı duvar + yere yakın kir
          float e = smoothstep(1.17, 1.19, vWp.y + (diffuseColor.r - 0.4) * 0.05);
          diffuseColor.rgb = mix(diffuseColor.rgb * uWain, diffuseColor.rgb * uWall, e);
          float ln = 1.0 - smoothstep(0.02, 0.028, abs(vWp.y - 1.2));
          diffuseColor.rgb = mix(diffuseColor.rgb, uStripe, ln * 0.85);
        }`:""}
        diffuseColor.rgb *= vTint;
        ${i==="floor"?`{ // su birikintisi: kenarı pütürlü, içi koyu
          float w = texture2D(uWet, vWp.xz / 44.0 + 0.5).r;
          gWet = smoothstep(0.32, 0.62, w + (diffuseColor.g - 0.19) * 0.9);
          diffuseColor.rgb *= uFloor * mix(1.0, 0.4, max(gWet, w * 0.6));
        }`:""}
        ${i!=="floor"&&i!=="ceiling"&&i!=="decal"?"diffuseColor.rgb *= 1.0 - 0.45 * exp(-max(vWp.y, 0.0) * 5.0);":""}`).replace("#include <lights_fragment_maps>",`#include <lights_fragment_maps>
        { // pişmiş ışık + kabartmanın ışığa tepkisi
          vec3 upV = normalize((viewMatrix * vec4(0.25, 1.0, 0.35, 0.0)).xyz);
          float rel = 1.0 + 1.6 * dot(normal - nonPerturbedNormal, upV);
          irradiance += vBake * PI * clamp(rel, 0.35, 1.9);
        }`),i==="floor"&&(o.fragmentShader=o.fragmentShader.replace("#include <opaque_fragment>",`{
          vec3 V = normalize(cameraPosition - vWp);
          float grit = (diffuseColor.g - 0.1) * (1.0 - gWet);
          vec3 R = vec3(-V.x + grit * 0.12, V.y, -V.z + grit * 0.12);
          float t = (uLampY - vWp.y) / max(R.y, 0.03);
          vec2 h = vWp.xz + R.xz * t;
          float ix = clamp(floor(h.x / 15.5 + 0.5), -1.0, 1.0);
          float iz = h.y < -11.5 ? 0.0 : h.y < 0.0 ? 1.0 : h.y < 11.5 ? 2.0 : 3.0;
          vec2 l = vec2(ix * 15.5, iz < 0.5 ? -17.0 : iz < 1.5 ? -6.0 : iz < 2.5 ? 6.0 : 17.0);
          float n = ix + 1.0;
          vec3 lc = abs(mod(n + iz, 4.0) - 3.0) < 0.5 ? uCool : uWarm;
          lc *= abs(mod(n * 3.0 + iz, 5.0) - 2.0) < 0.5 ? 0.55 : 1.0;
          vec2 dv = h - l;
          float d2 = dot(dv, dv);
          float F = 0.03 + 0.97 * pow(1.0 - V.y, 5.0);
          float lit = smoothstep(0.02, 0.5, dot(vBake, vec3(0.4))); // duvar arkasında parlamasın
          vec3 dry = lc * exp(-d2 / (5.0 + t * 0.7)) * (0.05 + F * 0.55);
          vec3 wet = lc * (exp(-d2 * 7.0) * 3.0 + exp(-d2 * 0.45) * 0.3 + exp(-d2 * 0.06) * 0.07) * (0.25 + F * 0.75);
          // suda görünen çevre: yatay bakışta aydınlık duvarlar, dik bakışta karanlık tavan
          wet += mix(uWall * vec3(0.34, 0.29, 0.22), vec3(0.05, 0.045, 0.04), smoothstep(0.04, 0.4, R.y)) * (0.12 + F * 0.88);
          outgoingLight = mix(outgoingLight, outgoingLight * (1.0 - F * 0.7), gWet) + mix(dry, wet, gWet) * (0.25 + 0.75 * lit);
        }
        #include <opaque_fragment>`))},s.customProgramCacheKey=()=>"bake-"+i,s}const Pu=(()=>{const i=[];for(let t=0;t<12;t++){const e=(t+.5)/12,n=t*2.39996,s=Math.sqrt(e);i.push(new A(Math.cos(n)*s,Math.sqrt(1-e),Math.sin(n)*s))}return i})();class vx{constructor(t){this.lamps=t,this.a=new A,this.b=new A,this.t=new A,this.s=new A,this.jit=[new A(.35,0,.2),new A(-.35,0,-.2),new A(.1,0,-.4)]}at(t,e,n){const s=this.a.copy(t).addScaledVector(e,.04);this.t.set(e.y>.9||e.y<-.9?1:-e.z,0,e.y>.9||e.y<-.9?0:e.x).normalize(),this.s.crossVectors(e,this.t);let r=0;for(const l of Pu)this.b.copy(s).addScaledVector(this.t,l.x*1.8).addScaledVector(e,l.y*1.8).addScaledVector(this.s,l.z*1.8),this.b.y<0?r+=.35:an(s,this.b)&&(r+=1);const o=r/Pu.length,a=Yi.ambient*(.25+.75*o);n.setRGB(a*1,a*.86,a*.72);for(const l of this.lamps){this.b.subVectors(l.p,s);const c=this.b.lengthSq(),h=l.fill?9:19;if(c>h*h)continue;const u=Math.sqrt(c),d=(this.b.dot(e)/u+.18)/1.18;if(d<=0)continue;let p=0;if(l.fill)p=an(s,l.p)?3:0;else for(const x of this.jit)this.b.copy(l.p).add(x),an(s,this.b)&&p++;const g=l.power*Yi.lamp*(p/3+.05)*d*(.4+.6*o)/(c+5)*(1-u/h);n.r+=l.c.r*g,n.g+=l.c.g*g,n.b+=l.c.b*g}}}let rl={};const xx=i=>rl[i]??(rl[i]=gx(i));let Eo=null,Lu=null,Du=null;const Iu=new Map,Uu=new Map;function _x(i,t){const e=ha[i];Jn.uFloor.value.fromArray(e.floor),Jn.uWall.value.fromArray(e.wall),Jn.uWain.value.fromArray(e.wain),Jn.uStripe.value.fromArray(e.stripe),Jn.uWarm.value.fromArray(e.warm),Jn.uCool.value.fromArray(e.cool),Jn.uLampY.value=t-1.1;let n=Uu.get(i);n||(n=new ov(Uint8Array.from(kd(i),s=>s*255),ln,ln,Ac),n.magFilter=n.minFilter=Un,n.needsUpdate=!0,Uu.set(i,n)),Jn.uWet.value=n}function yx(i){let t=5;for(const _ of Ei)t=Math.max(t,_.max.y);_x(i,t+1.4);const e=Iu.get(i);if(e)return e;const n=ha[i];let s=5;for(const _ of Ei)s=Math.max(s,_.max.y);const r=s+1.4,o=[],a=new Bt(...n.warm),l=new Bt(...n.cool);[-15.5,0,15.5].forEach((_,U)=>[-17,-6,6,17].forEach((E,W)=>{const V=(U+W)%4===3?l:a;o.push({p:new A(_,r-1.1,E),c:V,power:(U*3+W)%5===2?.55:1})}));const c=r-2.35,h=[];for(const _ of[-1,1]){for(const U of[-19,-9.4,-1.2,11.2])h.push({x:_*(ee-.02),z:U*_,nx:-_,nz:0});for(const U of[-16.5,-5,5.5])h.push({x:U*_,z:_*(ee-.02),nx:0,nz:-_})}const u=new Bt(.45,.68,1),d=new vx([...o,...h.map(_=>({p:new A(_.x+_.nx*1.6,c,_.z+_.nz*1.6),c:u,power:.2,fill:!0}))]),p={},g=new Bt,x=new A,m=new A,f=[1,1,1];let T=f;const b=(_,U)=>{const E=U.attributes.position,W=U.attributes.normal,V=new Float32Array(E.count*3),$=new Float32Array(E.count*3);for(let Z=0;Z<E.count;Z++)d.at(x.fromBufferAttribute(E,Z),m.fromBufferAttribute(W,Z),g),V.set([g.r,g.g,g.b],Z*3),$.set(T,Z*3);U.setAttribute("tint",new tn($,3)),U.setAttribute("bake",new tn(V,3)),(p[_]||(p[_]=[])).push(U)},y=(_,U,E,W,V,$)=>{const Z=E.length(),st=W.length(),q=Math.max(1,Math.ceil(Z/$)),w=Math.max(1,Math.ceil(st/$)),M=new wn(1,1,q,w),z=new A().crossVectors(E,W).normalize(),Y=M.attributes.position,et=M.attributes.normal,Q=M.attributes.uv;for(let gt=0;gt<Y.count;gt++){const pt=Y.getX(gt)+.5,vt=Y.getY(gt)+.5,Ot=U.x+E.x*pt+W.x*vt,ct=U.y+E.y*pt+W.y*vt,_t=U.z+E.z*pt+W.z*vt;Y.setXYZ(gt,Ot,ct,_t),et.setXYZ(gt,z.x,z.y,z.z),V>0&&(Math.abs(z.y)>.5?Q.setXY(gt,Ot/V,_t/V):Q.setXY(gt,(Math.abs(z.x)>.5?_t:Ot)/V,ct/V))}b(_,M)},R=(_,U,E)=>new A(_,U,E),C=(_,U,E,W,V,$=_)=>{const Z=E.x-U.x,st=E.y-U.y,q=E.z-U.z,w=ee+.01;E.x<w&&y(_,R(E.x,U.y,E.z),R(0,0,-q),R(0,st,0),W,V),U.x>-w&&y(_,R(U.x,U.y,U.z),R(0,0,q),R(0,st,0),W,V),E.z<w&&y(_,R(U.x,U.y,E.z),R(Z,0,0),R(0,st,0),W,V),U.z>-w&&y(_,R(E.x,U.y,U.z),R(-Z,0,0),R(0,st,0),W,V),U.x>-w&&E.x<w&&U.z>-w&&E.z<w&&(y($,R(U.x,E.y,E.z),R(Z,0,0),R(0,0,-q),W,V),U.y>.05&&y(_,R(U.x,U.y,U.z),R(Z,0,0),R(0,0,q),W,V))},P=(_,U,E,W,V,$,Z,st=0)=>C(_,R(U-V/2,E-$/2,W-Z/2),R(U+V/2,E+$/2,W+Z/2),st,2),I=(_,U,E,W,V,$,Z=f)=>{const st=Math.max(1,Math.ceil(V/.8)),q=Math.max(1,Math.ceil($/.8)),w=new wn(1,1,st,q),M=new A().crossVectors(E,W).normalize(),[z,Y,et,Q]=dx(_),gt=w.attributes.position,pt=w.attributes.normal,vt=w.attributes.uv;for(let Ot=0;Ot<gt.count;Ot++){const ct=gt.getX(Ot),_t=gt.getY(Ot);gt.setXYZ(Ot,U.x+E.x*ct*V+W.x*_t*$+M.x*.008,U.y+E.y*ct*V+W.y*_t*$+M.y*.008,U.z+E.z*ct*V+W.z*_t*$+M.z*.008),pt.setXYZ(Ot,M.x,M.y,M.z),vt.setXY(Ot,z+(ct+.5)*(et-z),Y+(_t+.5)*(Q-Y))}T=Z,b("decal",w),T=f},S=R(0,1,0),v=(_,U,E,W,V,$=0,Z=f,st=0)=>I(_,R(U,st,E),R(Math.cos($),0,-Math.sin($)),R(-Math.sin($),0,-Math.cos($)),W,V,Z),D=(_,U)=>{T=_,U(),T=f},N=(_,U)=>{const E=(_.min.x+_.max.x)/2,W=(_.min.z+_.max.z)/2,V=_.max.x-_.min.x,$=_.max.z-_.min.z;return[{c:R(E,U,_.max.z),r:R(1,0,0),len:V},{c:R(E,U,_.min.z),r:R(-1,0,0),len:V},{c:R(_.max.x,U,W),r:R(0,0,-1),len:$},{c:R(_.min.x,U,W),r:R(0,0,1),len:$}]};y("floor",R(-ee,0,ee),R(2*ee,0,0),R(0,0,-2*ee),5,.4),D(n.ceil,()=>y("ceiling",R(-ee,r,-ee),R(2*ee,0,0),R(0,0,2*ee),4,1.1));const k=_=>Math.floor(Math.abs(_.min.x+_.max.x)*7+Math.abs(_.min.z+_.max.z)*13),G=["A","B","C"],tt=(_,U,E)=>{const W=(_.max.y-_.min.y)/U;T=E;for(let V=0;V<U;V++)C("crate",R(_.min.x,_.min.y+V*W,_.min.z),R(_.max.x,_.min.y+(V+1)*W,_.max.z),0,.35);T=f;for(const V of[_.min.x,_.max.x])for(const $ of[_.min.z,_.max.z])for(let Z=0;Z<U;Z++)for(const st of[_.min.y+Z*W+.07,_.min.y+(Z+1)*W-.07])P("steel",V-Math.sign(V-(_.min.x+_.max.x)/2)*.05,st,$-Math.sign($-(_.min.z+_.max.z)/2)*.05,.12,.14,.12)},X=_=>{const U=_.max.x-_.min.x,E=_.max.z-_.min.z,W=_.min.y+.14;D([.05,.045,.04],()=>C("prop",R(_.min.x+.05,_.min.y,_.min.z+.05),R(_.max.x-.05,W,_.max.z-.05),1,.6)),D([.5,.36,.2],()=>{for(const M of[.05,.5,.95])C("prop",R(_.min.x,_.min.y,_.min.z+E*M-.05),R(_.max.x,_.min.y+.1,_.min.z+E*M+.05),1,.6);C("prop",R(_.min.x,_.min.y+.1,_.min.z),R(_.max.x,W,_.max.z),1,.6)});const V=Math.max(1,Math.round(U/.75)),$=Math.max(1,Math.round(E/.75)),Z=Math.max(1,Math.round((_.max.y-W)/.45)),st=U/V,q=E/$,w=(_.max.y-W)/Z;for(let M=0;M<V;M++)for(let z=0;z<$;z++)for(let Y=0;Y<Z;Y++){if(M>0&&M<V-1&&z>0&&z<$-1&&Y<Z-1)continue;const et=.006,Q=.85+(M*5+z*3+Y*7)%5*.06;T=[Q,Q*.98,Q*.94],C("carton",R(_.min.x+M*st+et,W+Y*w,_.min.z+z*q+et),R(_.min.x+(M+1)*st-et,W+(Y+1)*w-et,_.min.z+(z+1)*q-et),0,.6)}T=f};for(const _ of Ei){const U=_.max.x-_.min.x,E=_.max.z-_.min.z,W=_.max.y-_.min.y,V=k(_),$=(_.min.x+_.max.x)/2,Z=(_.min.z+_.max.z)/2;if(_.style==="wall")C("plaster",_.min,_.max.clone().setY(r),4,.45);else if(_.style==="low"&&U<2.6&&E<2.6&&U>1.1&&E>1.1)V%3===1?X(_):tt(_,1,V%3===0?f:[.5,.74,.5]);else if(_.style==="low"){C("concrete",_.min,_.max,2,.35);const st=.006,q=_.max.y-.17;C("hazard",R(_.min.x-st,q,_.min.z-st),R(_.max.x+st,q+.13,_.max.z+st),.5,.5);for(const w of N(_,_.min.y+.42))w.len>1.5&&I("drip",w.c.clone().setY(q-.32),w.r,S,Math.min(w.len,2),.64)}else if(_.style==="ink"){const st=Math.max(U,E)>1.8;T=n.boxes[V%n.boxes.length],C("metal",_.min,_.max,2,.4),T=f;const q=.018;for(const w of[_.min.y+.07,_.max.y-.07])C("steel",R(_.min.x-q,w-.07,_.min.z-q),R(_.max.x+q,w+.07,_.max.z+q),0,.6);for(const w of[_.min.x+.045,_.max.x-.045])for(const M of[_.min.z+.045,_.max.z-.045])P("steel",w,_.min.y+W/2,M,.12,W,.12);if(Math.min(U,E)<1){const w=Math.round(E/3.2);for(let M=1;M<w;M++)P("steel",$,_.min.y+W/2,_.min.z+E*M/w,U+.03,W,.14);for(const M of N(_,2.5))M.len>3&&(I(G[$<0?0:2],M.c.clone().add(R(0,0,M.len*.17)),M.r,S,1.3,1.3,[.75,.75,.7]),I("drip",M.c.clone().add(R(0,1.1,-M.len*.3)),M.r,S,2.4,1.8))}else if(st)for(const w of N(_,_.min.y+W/2))(U===E?Math.abs(w.r.x)>.5:w.len===Math.min(U,E))?I("cdoors",w.c,w.r,S,w.len-.2,W-.3):I("number",w.c.clone().setY(_.min.y+W*.72),w.r,S,1.3,1.3);else for(const w of N(_,_.min.y+1.35))I("volt",w.c,w.r,S,.5,.5)}else if(_.style==="plat"){if(C("concrete",_.min,_.max,2,.45),W>.3&&U>1.5&&E<.8&&D([.75,.52,.1],()=>P("prop",$,_.max.y-.02,Z,U+.02,.05,E+.02,1)),Math.max(U,E)>6){C("hazard",R(_.min.x-.012,_.max.y-.2,_.min.z-.012),R(_.max.x+.012,_.max.y-.04,_.max.z+.012),.5,.6),y("concrete",R(_.min.x-.012,_.max.y+.002,_.max.z+.012),R(U+2*.012,0,0),R(0,0,-E-2*.012),2,.6);for(const w of N(_,1.25))if(!(w.len<6)){for(const[M,z,Y]of[[-.34,"vent",1.1],[-.12,"gauges",1],[.1,"volt",.6],[.34,"vent",1.1]])(Math.abs(w.r.x)<.5||M<0)&&I(z,w.c.clone().addScaledVector(w.r,w.len*M),w.r,S,Y,Y);I("drip",w.c.clone().setY(_.max.y-.9),w.r,S,w.len*.9,1.4)}}}else if(U<1.75&&E<1.75&&W<2.7)if(W===2&&U>1.5)tt(_,2,V%2?[.5,.74,.5]:f);else{D([.42,.47,.43],()=>C("prop",_.min,_.max,1.5,.45));for(const st of N(_,_.min.y+W/2+.03))I("cabinet",st.c,st.r,S,st.len-.06,W-.16);C("steel",R(_.min.x-.02,_.min.y,_.min.z-.02),R(_.max.x+.02,_.min.y+.1,_.max.z+.02),0,.6)}else if(Math.min(U,E)>1.7){D([.62,.42,.12],()=>C("prop",_.min,_.max,1.5,.4));const st=.03;for(const q of[_.min.y+.1,_.max.y-.06])C("steel",R(_.min.x-st,q-.1,_.min.z-st),R(_.max.x+st,q+.06,_.max.z+st),0,.6);for(const q of N(_,_.min.y+1.35))I("vent",q.c.clone().addScaledVector(q.r,-q.len*.22).setY(_.min.y+.95),q.r,S,q.len*.42,1.2),I("gauges",q.c.clone().addScaledVector(q.r,q.len*.24).setY(_.min.y+1.5),q.r,S,.75,.75),I("volt",q.c.clone().addScaledVector(q.r,q.len*.24).setY(_.min.y+.8),q.r,S,.36,.36)}else{C("panel",_.min,_.max,4,.4);const st=.025;C("steel",R(_.min.x-st,_.min.y,_.min.z-st),R(_.max.x+st,_.min.y+.14,_.max.z+st),0,.6),C("concrete",R(_.min.x-.05,_.max.y-.1,_.min.z-.05),R(_.max.x+.05,_.max.y+.012,_.max.z+.05),2,.6);const q=$<-9?0:$>9?2:1;if(Math.max(U,E)<2){C("hazard",R(_.min.x-.012,.16,_.min.z-.012),R(_.max.x+.012,.95,_.max.z+.012),.8,.5);for(const w of N(_,2.1))I(G[q],w.c,w.r,S,.8,.8,[.16,.15,.13])}else for(const w of N(_,1.9)){if(w.len<3){w.len>1.2&&I("papers",w.c.clone().setY(1.6),w.r,S,.95,.95);continue}const M=(et,Q,gt,pt,vt,Ot=f)=>I(Q,w.c.clone().addScaledVector(w.r,w.len*et).setY(gt),w.r,S,pt,vt,Ot);M(.32,G[q],W-.95,1.25,1.25,[.16,.15,.13]),M(-.2,"drip",W-.95,2.2,1.7),M(-.36,V%2?"papers":"gauges",1.6,.9,.9),w.len>6&&(M(.08,"vent",.62,.8,.6),M(.08,"volt",1.65,.45,.45));const z=w.c.clone().addScaledVector(w.r,-w.len*.36),Y=R(-w.r.z,0,w.r.x).multiplyScalar(-.03);P("steel",z.x+Y.x*-1,(W+2.05)/2,z.z+Y.z*-1,.05,W-2.05,.05)}}}const K=(_,U,E,W,V,$,Z)=>{const q=new Tn(U,U,E,10,Math.max(1,Math.ceil(E/1.2)),!0).toNonIndexed();Z==="x"&&q.rotateZ(Math.PI/2),Z==="z"&&q.rotateX(Math.PI/2),q.translate(W,V,$);const w=[];for(let M=0;M<q.attributes.position.count;M++)w.push(M);q.setIndex(w),b(_,q)},H=2*ee-.2;for(const _ of[-1,1]){K("pipe",.11,H,_*(ee-.2),r-1,0,"z"),K("steel",.07,H,_*(ee-.16),r-1.35,0,"z"),K("pipe",.09,H,0,r-1.15,_*(ee-.18),"x");for(const U of[-14,-4.5,7,16]){K("steel",.055,r-1,_*(ee-.1),(r-1)/2,U,"y");for(let E=1;E<r-1;E+=1.4)P("steel",_*(ee-.06),E,U,.12,.05,.2)}P("steel",_*8,r-.55,0,.9,.6,2*ee-1);for(let U=-20;U<=20;U+=4)P("steel",_*8,r-.55,U,.98,.68,.09);for(const U of[0,13*_]){const E=_*(ee-.03);P("steel",U,1.32,E,2.5,2.64,.07);const W=R(-_*2.2,0,0);y("door",R(U+_*1.1,.02,_*(ee-.075)),W,R(0,2.45,0),0,.5)}for(const[U,E]of[[-9.5,.7],[-8.65,.7],[-7.9,.45],[11.5,.9]])P("steel",_*(ee-.09),1.75,U*_,.18,.95,E),P("hazard",_*(ee-.187),2.05,U*_,.01,.14,.14),K("steel",.025,r-3.3,_*(ee-.08),2.2+(r-3.3)/2,U*_,"y");for(const U of[2,14]){const E=_*(ee-.07);y("fence",R(E,.1,U+1.6*_),R(0,0,-3.2*_),R(0,2.5,0),.6,.6);for(const W of[-1.6,0,1.6])K("steel",.03,2.6,E,1.3,U+W,"y");K("steel",.03,3.2,E,2.6,U,"z")}}for(const _ of[-1,1]){const U=_*ee,E=R(0,0,_),W=_*ee,V=R(-_,0,0),$=(q,w,M,z,Y,et=f)=>I(q,R(U-_*.004,M,w),E,S,z,Y,et),Z=(q,w,M,z,Y,et=f)=>I(q,R(w,M,W-_*.004),V,S,z,Y,et);$(_<0?"A":"C",9.2,2.6,1.7,1.7,[.14,.13,.12]),$(_<0?"A":"C",-13*_-3*_,2.6,1.7,1.7,[.14,.13,.12]),$("papers",5.2*_,1.7,1.2,1.2),$("vent",-2.6,.7,.9,.7),$("gauges",-11.6*_,1.7,.9,.9),Z("exit",0,2.95,1,1),Z("exit",13*_,2.95,1,1),Z("papers",3.2*_,1.7,1.3,1.3),Z("volt",16.2*_,1.8,.5,.5),Z("B",-6*_,2.5,1.7,1.7,[.14,.13,.12]);for(const q of[-19,-10,-1,8,17])$("drip",q,r-2.6,3,2.6),Z("drip",q+1.5,r-2.6,3,2.6);for(const[q,w,M]of[[U-_*.08,3.9*_,1],[-3.4*_,W-_*.08,0]]){D([.55,.05,.035],()=>P("prop",q,1.35,w,M?.16:.72,.8,M?.72:.16,1));const z=M?R(q-_*.08,1.38,w):R(q,1.38,w-_*.08);I("exting",z,M?E:V,S,.5,.5);const Y=M?U-_*.1:q-_*.8,et=M?w+_*.8:W-_*.1;D([.6,.05,.035],()=>K("prop",.075,.46,Y,1.05,et,"y")),P("steel",Y,1.32,et,.07,.1,.07)}for(const q of[-10.5,6.5])D([.62,.6,.54],()=>{for(let w=0;w<12;w++)P("prop",q*_+(w-5.5)*.12,.48,W-_*.07,.085,.62,.1,1)}),K("pipe",.025,1.7,q*_,.2,W-_*.06,"x");const st=-13.6*_;D([.2,.225,.22],()=>{for(let q=0;q<15;q++)P("prop",st,.12+q*.215,W-_*.03,4,.19,.06+q%2*.02,1)}),P("steel",st,3.42,W-_*.1,4.5,.36,.2);for(const q of[-1,1])P("hazard",st+q*2.12,1.62,W-_*.05,.2,3.24,.1,.5)}{const _=n.line,U=($,Z,st,q)=>{const w=Math.hypot(st-$,q-Z),M=Math.max(1,Math.round(w/1.6));D(_,()=>{for(let z=0;z<M;z++){const Y=(z+.03+Rt()*.05)/M,et=(z+.93+Rt()*.05)/M,Q=$+(st-$)*Y,gt=Z+(q-Z)*Y,pt=$+(st-$)*et,vt=Z+(q-Z)*et;Math.abs(st-$)>Math.abs(q-Z)?y("prop",R(Math.min(Q,pt),.006,gt+.05),R(Math.abs(pt-Q),0,0),R(0,0,-.1),1,.6):y("prop",R(Q-.05,.006,Math.max(gt,vt)),R(.1,0,0),R(0,0,-Math.abs(vt-gt)),1,.6)}})};for(const $ of[-1,1]){U(-20.5,14.3*$,20.5,14.3*$);for(const st of[-10.9,10.9])U(st,13.9*$,st,.4*$);v("arrow",-15.5,11.5*$,.9,1.5,$>0?0:Math.PI,_),v("arrow",15.5,11.5*$,.9,1.5,$>0?0:Math.PI,_),v("B",0,10.4*$,1.9,1.9,$>0?0:Math.PI,_),v("A",-18.6,13*$,1.7,1.7,$>0?0:Math.PI,_),v("C",18.6,13*$,1.7,1.7,$>0?0:Math.PI,_);const Z=i==="kanal"?[-10.6,10.6,0]:[-11.8,11.8];for(const st of Z)for(let q=0;q<(i==="kanal"?7:2);q++)v("grate",st,(2.2+q*1.7)*$,.55,1.1)}for(let $=0;$<26;$++)v("stain",(Rt()-.5)*40,(Rt()-.5)*40,1+Rt()*2.4,1+Rt()*2.4,Rt()*6);const E=new he,W=new bn,V=new gn;for(let $=0;$<150;$++){const Z=Rt()<.6,st=Rt()<.5?-1:1,q=(Rt()-.5)*42;let w=Z?st*(ee-.1-Rt()*.7):(Rt()-.5)*42,M=Z?q:(Rt()-.5)*42;Z&&Rt()<.5&&([w,M]=[M,w]);const z=$%7===0,Y=.015+Rt()*.035,et=z?new Je(.21,.004,.29):new Je(Y*2,Y*1.4,Y*1.7);V.set(z?0:Rt()*.6,Rt()*6.3,z?0:Rt()*.6),et.applyMatrix4(E.compose(R(w,z?.012:Y*.6,M),W.setFromEuler(V),R(1,1,1)));const Q=.3+Rt()*.3;T=z?[.8,.77,.68]:[Q,Q*.95,Q*.86],b("prop",et)}T=f}for(let _=0;_<9;_++){const U=-ee+3+Math.floor(Rt()*7)*5.6,E=(Rt()-.5)*34,W=3+Rt()*4,V=.35+Rt()*.6,$=r-.3,Z=new Fc(R(E,$,U),R(E+W/2,$-V*2,U+.4),R(E+W,$,U));D([.03,.03,.032],()=>b("prop",new Vc(Z,10,.022,5)))}if(i==="kanal")for(const _ of[-1,1]){D([.12,.3,.36],()=>K("prop",.38,H,_*13,r-1.75,0,"z"));for(let U=-20;U<=20;U+=5)K("steel",.44,.16,_*13,r-1.75,U,"z"),P("steel",_*13,r-.7,U,.06,1.4,.06)}for(let _=-ee+3;_<ee;_+=5.6)P("steel",0,r-.12,_,2*ee,.24,.12),P("steel",0,r-.25,_,2*ee,.04,.34);const at=new te;for(const _ in p){const U=p[_],E=new Tt(yr(U,!1),xx(_));U.forEach(W=>W.dispose()),E.receiveShadow=_==="floor"||_==="crate"||_==="concrete",E.renderOrder=_==="decal"?4:_==="ceiling"?3:_==="floor"?2:_==="plaster"?1:0,E.matrixAutoUpdate=!1,E.name=_,at.add(E)}Eo||(Eo=on(128,(_,U)=>{const E=_.createRadialGradient(U/2,U/2,0,U/2,U/2,U/2);E.addColorStop(0,"rgba(255,255,255,1)"),E.addColorStop(.25,"rgba(255,255,255,0.28)"),E.addColorStop(1,"rgba(255,255,255,0)"),_.fillStyle=E,_.fillRect(0,0,U,U)}));const ht=new Oc(.42,.3,16,1,!0),mt=new fn(.13,12,8),kt=new Tn(.3,2.3,r-1.4,24,1,!0),Qt=new Zi({color:2896687,side:Sn,emissive:1708554}),it=[];for(const _ of o){const U=new Tt(ht,Qt);U.position.copy(_.p).y+=.12;const E=new Tt(new Tn(.012,.012,1),Qt);E.position.copy(_.p).y+=.7;const W=new Tt(mt,new ge({color:_.c.clone().multiplyScalar(3.2*_.power),fog:!1}));W.position.copy(_.p);const V=new rv(new gd({map:Eo,color:_.c,opacity:.55*_.power,blending:Ns,depthWrite:!1,fog:!1}));V.position.copy(_.p).y-=.05,V.scale.setScalar(2.4);const $=new ci({transparent:!0,depthWrite:!1,blending:Ns,side:ai,uniforms:{c:{value:_.c.clone().multiplyScalar(.16*_.power)}},vertexShader:"varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vP=p.xyz; vN=normalMatrix*normal; gl_Position=projectionMatrix*p; }",fragmentShader:"uniform vec3 c; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ float f=pow(abs(dot(normalize(vN),normalize(-vP))),2.2); gl_FragColor=vec4(c*f*vU.y*vU.y*smoothstep(1.,4.,-vP.z),1.); }"}),Z=new Tt(kt,$);Z.position.copy(_.p).y-=(r-1.4)/2-.1,at.add(U,E,W,V,Z),_.power<1&&it.push({b:W.material,h:V.material,c:W.material.color.clone(),o:.55*_.power})}Lu??(Lu=new ge({map:on(256,(_,U)=>{const E=_.createLinearGradient(0,0,0,U);E.addColorStop(0,"#5f86ab"),E.addColorStop(1,"#2c4460"),_.fillStyle=E,_.fillRect(0,0,U,U),Ue(_,U,40,20,90,"18,26,36",.35);for(let W=0;W<8;W++)_.fillStyle=`rgba(${Rt()<.5?"10,14,20":"150,185,210"},${.2+Rt()*.3})`,_.fillRect(Math.floor(Rt()*4)*64,Math.floor(Rt()*3)*85,64,85);_.fillStyle="#12161a";for(let W=0;W<=4;W++)_.fillRect(W*64-4,0,8,U);for(let W=0;W<=3;W++)_.fillRect(0,W*85.3-4,U,8)})}));const lt=[];for(const _ of h){const U=new wn(2.7,1.25);U.rotateY(Math.atan2(_.nx,_.nz)),U.translate(_.x+_.nx*.01,c,_.z+_.nz*.01),lt.push(U)}at.add(new Tt(yr(lt,!1),Lu));const Mt=[];Du??(Du=(()=>{const _=[];for(let U=0;U<5;U++){const E=new Je(.2,.5,.02);E.rotateY(.5),E.translate(0,.3,0),E.rotateZ(U/5*Math.PI*2),_.push(E)}return yr(_,!1)})());for(const _ of[-1,1])for(const U of[-10.8,10.2]){const E=_*(ee-.05),W=new Tt(new ni(.62,24),new ge({color:3493996}));W.position.set(U*_,c,E+_*.03),W.rotation.y=_>0?Math.PI:0;const V=new Tt(new Hc(.64,.07,6,24),Qt);V.position.set(U*_,c,E);const $=new Tt(Du,new ge({color:724239}));$.position.set(U*_,c,E-_*.02),Mt.push($),at.add(W,V,$)}const dt=420,Ut=new Float32Array(dt*3);for(let _=0;_<dt;_++)Ut.set([(Rt()-.5)*2*ee,Rt()*(r-1),(Rt()-.5)*2*ee],_*3);const Ft=new ze;Ft.setAttribute("position",new tn(Ut,3));const Nt=new lv(Ft,new xd({map:Eo,color:16767392,size:.045,transparent:!0,opacity:.5,depthWrite:!1,blending:Ns}));Nt.frustumCulled=!1,at.add(Nt);const Kt={group:at,update(_){Nt.position.set(Math.sin(_*.11)*.8,Math.sin(_*.17)*.25,Math.cos(_*.09)*.8),Mt.forEach((U,E)=>U.rotation.z=_*(E%2?2.2:-1.5)),it.forEach((U,E)=>{const V=(_*.23+E*.37)%1>.94?Math.sin(_*90+E)>0?1:.35:1;U.b.color.copy(U.c).multiplyScalar(V),U.h.opacity=U.o*V})}};return Iu.set(i,Kt),Kt}const Ts=.6,Ho=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Ao=(i,t,e)=>i<t||i>e?0:Math.sin((i-t)/(e-t)*Math.PI),He=(i,t,e)=>Ho((i-t)/(e-t));class Mx{constructor(){this.group=new te,this.kick=0,this.flashT=0,this.pumpT=0,this.swayX=0,this.swayY=0,this.boltT=0,this.idleT=0,this.kickSide=0,this.sightV=new A,this.airY=0,this.cur="rifle",this.mInk=new Zi({color:be.ink}),this.mDark=new Zi({color:2894370}),this.mPaper=new Zi({color:be.paper}),this.mShade=new Zi({color:13617074}),this.mRed=new ge({color:be.redHot}),this.eLight=new br({color:9406842}),this.eInk=new br({color:be.ink}),this.inkObjs=[],this.tacObjs=[],this.tac=!1,this.scoped=!1,this.rigs={rifle:this.buildRifle(),shotgun:this.buildShotgun(),sniper:this.buildSniper(),smg:this.buildSmg(),burst:this.buildBurst(),pistol:this.buildPistol()};for(const t in this.rigs){const e=this.rigs[t];this.group.add(e.root),e.root.visible=t==="rifle"}}setLook(t){this.tac=t,t&&!this.tacObjs.length&&this.buildTactical();for(const e of this.inkObjs)e.visible=!t;for(const e of this.tacObjs)e.visible=t;for(const e in this.rigs){const n=this.rigs[e].flash;n.material.visible=!t}}buildTactical(){const t=ax(),e=new ge({color:new Bt(1.7,.03,.02)}),n=new ge({color:10473688,transparent:!0,opacity:.07,depthWrite:!1});for(const s in this.rigs){const r=this.rigs[s],o=new Set([r.flash]);r.root.traverse(a=>{(a.isMesh||a.isLineSegments)&&!o.has(a)&&this.inkObjs.push(a)})}for(const s in this.rigs){const r=s,o=this.rigs[r],a=o.model=Dd(r),l=(d,p,g)=>{if(!d||!p)return;const x=d.build(t);return p.add(x),this.tacObjs.push(x),x};l(a.body,o.root),l(a.mag,o.mag);const c=o.bolt?this.carrier(o.root,o.bolt):null;c&&(o.bolt=c),l(a.bolt,o.bolt),l(a.pump,o.pump);const h=(d,p,g,x)=>{const m=l(x,d),f=d.quaternion.clone().invert();m.position.set(...p).sub(d.position).applyQuaternion(f),m.quaternion.copy(f).multiply(new bn().setFromAxisAngle(new A(1,0,0),g))};if(h(o.handR,a.grip,r==="pistol"?-.2:-.32,sx()),r==="pistol"?h(o.handL,a.grip,-.1,ox()):h(o.handL,a.guard.p,0,rx(a.guard.hw,a.guard.hh)),a.dot){const d=new Tt(new fn(a.dot.r,10,8),e);d.position.set(...a.dot.p),o.root.add(d),this.tacObjs.push(d)}if(r==="rifle"){const d=new Tt(new wn(.052,.05),n);d.position.set(0,o.sightY,0),o.root.add(d),this.tacObjs.push(d)}const u=Id(r==="shotgun"||r==="sniper"?.075:r==="pistol"?.042:.052);o.flash.add(u),this.tacObjs.push(u)}}carrier(t,e){const n=new te;return n.position.copy(e.position),e.parent.add(n),n.add(e),e.position.set(0,0,0),n}finish(t,e,n,s){const r=new Ee;r.position.set(0,s.muzzleY??.012,s.muzzleZ),n.add(r);const o=this.hand(e,0,-.1,.1,1);o.rotation.x=-.3;let a=s.handL;a||(a=this.hand(e,-.02,-.04,-.28,-1),a.rotation.set(.1,.2,-.5));const l=this.flashMesh(n,s.muzzleZ-.03,s.flash??.05);return e.scale.setScalar(Ts),{magY:s.mag?.position.y,magZ:s.mag?.position.z,boltZ:s.bolt?.position.z,id:t,root:e,mag:s.mag,pump:null,handR:o,handRHome:o.position.clone(),model:null,handL:a,handLHome:a.position.clone(),bolt:s.bolt,muzzle:r,flash:l,sightY:s.sightY,sightZ:s.sightZ??0,hip:s.hip,kickZ:s.kickZ,kickRot:s.kickRot}}buildSniper(){const t=new te,e=new te;t.add(e),this.box(e,.06,.08,.42,0,0,0,this.mInk),this.box(e,.058,.07,.3,0,-.005,-.34,this.mShade),this.cyl(e,.012,.52,0,.015,-.68,this.mInk),this.box(e,.03,.03,.08,0,.015,-.95,this.mInk),this.cyl(e,.028,.3,0,.088,-.03,this.mInk,10),this.cyl(e,.034,.05,0,.088,-.19,this.mInk,10),this.cyl(e,.032,.04,0,.088,.13,this.mInk,10),this.box(e,.02,.03,.03,0,.055,-.08,this.mDark,!1),this.box(e,.02,.03,.03,0,.055,.05,this.mDark,!1);const n=new Tt(new ni(.026,14),new ge({color:8330520}));n.position.set(0,.088,-.216),n.rotation.y=Math.PI,e.add(n);const s=this.box(e,.05,.014,.014,.045,.02,.08,this.mShade);this.box(e,.022,.022,.022,.07,.02,.08,this.mInk,!1);const r=new te;return r.position.set(0,-.06,-.04),this.box(r,.04,.07,.08,0,-.03,0,this.mDark),e.add(r),this.box(e,.04,.11,.05,0,-.08,.12,this.mInk,!0,-.32),this.box(e,.05,.09,.3,0,-.03,.34,this.mShade,!0,.05),this.box(e,.054,.12,.03,0,-.04,.49,this.mInk),this.finish("sniper",t,e,{mag:r,bolt:s,muzzleZ:-1,muzzleY:.015,sightY:.088,hip:new A(.14,-.14,-.4),kickZ:.08,kickRot:.14,flash:.07})}buildSmg(){const t=new te,e=new te;t.add(e),this.box(e,.055,.085,.26,0,0,0,this.mInk),this.box(e,.05,.05,.14,0,-.005,-.2,this.mDark),this.cyl(e,.011,.1,0,.01,-.31,this.mInk);for(let o=0;o<3;o++)this.box(e,.052,.008,.02,0,0,-.15-o*.035,this.mShade,!1);const n=new te;n.position.set(0,-.06,-.05),this.box(n,.03,.2,.05,0,-.09,0,this.mDark),this.box(n,.032,.012,.052,0,-.19,0,this.mShade,!1),e.add(n),this.box(e,.038,.1,.045,0,-.08,.08,this.mInk,!0,-.3),this.box(e,.012,.012,.22,.02,0,.22,this.mInk,!1),this.box(e,.012,.012,.22,-.02,0,.22,this.mInk,!1),this.box(e,.05,.07,.02,0,-.02,.33,this.mInk),this.box(e,.02,.03,.012,0,.055,.08,this.mInk,!1),this.box(e,.008,.03,.01,0,.055,-.24,this.mInk,!1);const s=new Tt(new fn(.004,6,5),this.mRed);s.position.set(0,.07,-.24),e.add(s);const r=this.box(e,.012,.018,.03,.033,.02,0,this.mShade);return this.finish("smg",t,e,{mag:n,bolt:r,muzzleZ:-.37,sightY:.07,sightZ:-.24,hip:new A(.13,-.13,-.36),kickZ:.015,kickRot:.03})}buildBurst(){const t=new te,e=new te;t.add(e),this.box(e,.06,.085,.36,0,0,0,this.mInk),this.box(e,.062,.075,.3,0,-.005,-.32,this.mShade);for(let o=0;o<5;o++)this.box(e,.064,.006,.012,0,.02,-.21-o*.05,this.mInk,!1);this.cyl(e,.011,.18,0,.012,-.56,this.mInk),this.box(e,.026,.026,.05,0,.012,-.66,this.mInk),this.box(e,.012,.05,.18,.022,.07,-.02,this.mInk),this.box(e,.012,.05,.18,-.022,.07,-.02,this.mInk),this.box(e,.056,.012,.18,0,.1,-.02,this.mInk);const n=new Tt(new fn(.0035,6,5),this.mRed);n.position.set(0,.075,-.1),e.add(n);const s=new te;s.position.set(0,-.06,-.05),this.box(s,.036,.13,.065,0,-.06,0,this.mDark,!0,.18),e.add(s),this.box(e,.04,.11,.05,0,-.08,.1,this.mInk,!0,-.32),this.box(e,.045,.075,.22,0,-.015,.28,this.mInk);const r=this.box(e,.012,.018,.04,.035,.02,.06,this.mShade);return this.finish("burst",t,e,{mag:s,bolt:r,muzzleZ:-.7,sightY:.075,sightZ:-.1,hip:new A(.135,-.13,-.4),kickZ:.02,kickRot:.04})}buildPistol(){const t=new te,e=new te;t.add(e);const n=this.box(e,.036,.042,.2,0,.03,-.06,this.mInk);this.box(e,.034,.03,.15,0,-.005,-.04,this.mDark);for(let a=0;a<4;a++)this.box(e,.038,.03,.006,0,.032,0+a*.012,this.mShade,!1);this.box(e,.014,.012,.01,0,.056,.03,this.mInk,!1);const s=new Tt(new fn(.004,6,5),this.mRed);s.position.set(0,.058,-.15),e.add(s);const r=new te;r.position.set(0,-.04,.03),this.box(r,.032,.11,.05,0,-.04,0,this.mInk,!0,-.25),e.add(r);const o=this.hand(t,-.025,-.11,.06,-1);return o.rotation.set(-.3,.3,-.2),this.finish("pistol",t,e,{mag:r,bolt:n,muzzleZ:-.17,muzzleY:.03,sightY:.058,sightZ:-.15,hip:new A(.11,-.12,-.32),kickZ:.03,kickRot:.12,flash:.04,handL:o})}box(t,e,n,s,r,o,a,l,c=!0,h=0){const u=new Je(e,n,s),d=new Tt(u,l);if(d.position.set(r,o,a),d.rotation.x=h,t.add(d),c){const p=new ic(new oc(u,25),l===this.mPaper||l===this.mShade?this.eInk:this.eLight);d.add(p)}return d}cyl(t,e,n,s,r,o,a,l=8){const c=new Tn(e,e,n,l);c.rotateX(Math.PI/2);const h=new Tt(c,a);h.position.set(s,r,o),t.add(h);const u=new ic(new oc(c,30),this.eLight);return h.add(u),h}hand(t,e,n,s,r){const o=new te;o.position.set(e,n,s),this.box(o,.055,.05,.075,0,0,0,this.mPaper),this.box(o,.05,.016,.05,-.022*r,.03,-.005,this.mPaper);const a=this.box(o,.065,.065,.32,.02*r,-.05,.19,this.mShade,!0,.35);return a.rotation.y=-.18*r,this.box(o,.068,.02,.02,0,0,.05,this.mInk,!1),t.add(o),o}flashMesh(t,e,n){const s=new Tt(new jo(n,0),new ge({color:be.paper}));s.position.set(0,.012,e),s.scale.set(1,1,1.8),s.visible=!1,t.add(s);const r=new Tt(new jo(n*.5,0),new ge({color:be.redHot}));return s.add(r),s}buildRifle(){const t=new te,e=new te;t.add(e),this.box(e,.058,.08,.34,0,0,0,this.mInk),this.box(e,.05,.03,.3,0,-.045,-.02,this.mDark),this.box(e,.034,.012,.36,0,.047,-.03,this.mDark);for(let d=0;d<7;d++)this.box(e,.038,.006,.012,0,.056,-.18+d*.045,this.mInk,!1);this.box(e,.056,.066,.27,0,0,-.305,this.mDark);for(let d=0;d<4;d++)this.box(e,.058,.012,.03,0,0,-.22-d*.055,this.mShade,!1);this.cyl(e,.011,.2,0,.012,-.53,this.mInk),this.box(e,.028,.028,.065,0,.012,-.645,this.mInk);for(let d=0;d<2;d++)this.box(e,.03,.006,.01,0,.022,-.63-d*.025,this.mShade,!1);const n=new Ee;n.position.set(0,.012,-.69),e.add(n);const s=new te;s.position.set(0,-.06,-.06),this.box(s,.036,.09,.07,0,-.04,0,this.mDark,!0,.12),this.box(s,.036,.08,.066,0,-.115,-.018,this.mDark,!0,.32),this.box(s,.038,.012,.072,0,-.158,-.032,this.mShade,!1,.32),e.add(s),this.box(e,.04,.11,.05,0,-.08,.1,this.mInk,!0,-.32),this.box(e,.04,.06,.2,0,-.012,.27,this.mDark),this.box(e,.046,.1,.03,0,-.03,.38,this.mInk),this.box(e,.03,.025,.12,0,.03,.25,this.mInk);const r=this.box(e,.012,.018,.04,.035,.02,.06,this.mShade),o=.098,a=new te;a.position.set(0,o,-.02),this.box(a,.05,.008,.07,0,.028,0,this.mInk),this.box(a,.05,.008,.07,0,-.028,0,this.mInk),this.box(a,.008,.06,.07,.024,0,0,this.mInk),this.box(a,.008,.06,.07,-.024,0,0,this.mInk),this.box(a,.03,.02,.05,0,-.045,0,this.mDark);const l=new Tt(new fn(.0032,8,6),this.mRed);l.position.set(0,0,-.03),a.add(l),e.add(a);const c=this.hand(t,0,-.1,.1,1);c.rotation.x=-.3;const h=this.hand(t,-.02,-.04,-.3,-1);h.rotation.set(.1,.2,-.5);const u=this.flashMesh(e,-.72,.05);return t.scale.setScalar(Ts),{id:"rifle",root:t,mag:s,pump:null,handR:c,handRHome:c.position.clone(),model:null,handL:h,handLHome:h.position.clone(),bolt:r,muzzle:n,flash:u,sightY:o,sightZ:-.05,hip:new A(.135,-.13,-.4),kickZ:.025,kickRot:.05}}buildShotgun(){const t=new te,e=new te;t.add(e),this.box(e,.064,.085,.3,0,0,0,this.mInk),this.box(e,.066,.02,.06,0,0,-.05,this.mShade,!1),this.cyl(e,.015,.58,0,.022,-.44,this.mInk),this.cyl(e,.013,.46,0,-.016,-.38,this.mDark),this.box(e,.03,.03,.02,0,-.016,-.62,this.mInk);const n=new Ee;n.position.set(0,.022,-.74),e.add(n);const s=new te;s.position.set(0,-.012,-.31),this.box(s,.06,.055,.17,0,0,0,this.mShade);for(let c=0;c<5;c++)this.box(s,.062,.006,.008,0,-.012,-.06+c*.03,this.mInk,!1);e.add(s);const r=new Tt(new fn(.0055,8,6),this.mRed);r.position.set(0,.043,-.715),e.add(r),this.box(e,.03,.014,.012,0,.05,.02,this.mInk,!1),this.box(e,.042,.1,.05,0,-.08,.1,this.mInk,!0,-.35),this.box(e,.05,.075,.24,0,-.03,.28,this.mShade,!0,.08),this.box(e,.054,.1,.025,0,-.05,.4,this.mInk);const o=this.hand(t,0,-.1,.1,1);o.rotation.x=-.32;const a=this.hand(s,-.005,-.045,0,-1);a.rotation.set(.1,.15,-.45);const l=this.flashMesh(e,-.78,.075);return t.scale.setScalar(Ts),{id:"shotgun",root:t,mag:null,pump:s,handR:o,handRHome:o.position.clone(),model:null,handL:a,handLHome:a.position.clone(),bolt:null,muzzle:n,flash:l,sightY:.043,sightZ:-.715,hip:new A(.135,-.13,-.42),kickZ:.07,kickRot:.16}}fired(t){this.kick=1,this.kickSide=(Math.random()-.5)*2,this.flashT=t==="shotgun"||t==="sniper"?.06:.04;const e=this.rigs[t].flash,n=.8+Math.random()*.5;e.scale.set(n,n,1.5+Math.random()*.8),t==="shotgun"&&(this.pumpT=1e-4),t==="sniper"&&(this.boltT=1e-4)}muzzleCamSpace(){const t=this.rigs[this.cur];return this.group.updateMatrixWorld(!0),t.muzzle.getWorldPosition(new A)}update(t,e){const n=t.gun.def.id;n!==this.cur&&(this.rigs[this.cur].root.visible=!1,this.cur=n,this.boltT=this.pumpT=0);const s=this.rigs[n];this.scoped=!!t.gun.def.scope&&t.ads>.85,s.root.visible=t.alive&&!this.scoped;const r=t.ads;this.kick*=Math.exp(-e*(n==="shotgun"||n==="sniper"?6:13)),this.kick<.001&&(this.kick=0),this.kickSide*=Math.exp(-e*9);const o=t.grounded||t.wallrun?0:Math.max(-1,Math.min(1,-t.vel.y/9));this.airY+=(o*.022-this.airY)*Math.min(1,e*8),this.flashT-=e,s.flash.visible=this.flashT>0,s.flash.rotation.z+=1.7;const a=1-r*.85;this.swayX+=(-t.lookDX*6e-4*a-this.swayX)*Math.min(1,e*10),this.swayY+=(t.lookDY*5e-4*a-this.swayY)*Math.min(1,e*10);const l=t.sprinting?1:0,c=t.horizSpeed(),h=Math.min(1,c/7)*(1-r*.85)*(t.grounded||t.wallrun?1:.3),u=t.sprinting?1.35:1,d=Math.cos(t.bob*.5)*.014*h*u,p=(Math.abs(Math.sin(t.bob*.5))-.5)*.014*h*u,g=Math.cos(t.bob*.5)*.025*h*u,x=t.gun.reloading?1-t.gun.reloadT/t.gun.reloadTime:-1,m=t.switchT>0?Ho(t.switchT/(t.gun.def.swapTime??.32)):0;this.idleT+=e;const f=(1-r*.9)*(1-Math.min(1,c/3)),T=Math.sin(this.idleT*.9)*.0022*f,b=Math.sin(this.idleT*1.7)*.003*f,y=new A(0,-s.sightY*Ts,-.3),R=s.hip.clone().lerp(y,r),C=this.kick*this.kick*(3-2*this.kick);R.x+=T+d+this.swayX-l*.05+t.lean*Si.gunShift*(1-r*.7)+this.kickSide*C*.006,R.y+=b+p+this.swayY-l*.04-t.landKick*.035-m*.3+this.airY+C*.006*(1-r*.5),R.z+=C*s.kickZ*(1-r*.5);let P=C*s.kickRot*(1-r*.6)-l*.3-m*.7+b*3+this.swayY*2-this.airY*1.2,I=l*.55+this.swayX*3+this.kickSide*C*.03*(1-r*.6),S=l*.2+m*.35+(t.sliding?.3:0)+t.roll*1+g+this.kickSide*C*.05*(1-r*.5);const v=s.handL.position.copy(s.handLHome),D=s.handR.position.copy(s.handRHome),N=s.boltZ??.06;let k=n==="sniper"?0:Math.min(1,this.kick*1.4)*(n==="pistol"?.045:.05);if(s.mag&&s.mag.position.set(0,s.magY??-.06,s.magZ??-.06),x>=0&&s.mag){const X=He(x,0,.14)*(1-He(x,.86,1)),K=Ao(x,.58,.68),H=Ao(x,.82,.9);S+=-X*.42+H*.06,P+=X*.34+K*.07,I+=X*.3,R.y+=X*.055+K*.012,R.x-=X*.035;const at=He(x,.13,.34)*(1-He(x,.42,.6));s.mag.position.y-=at*.42,s.mag.position.z+=at*.1;const ht=s.model?.guard.p??[0,0,-.3],mt=n==="pistol",kt=mt?.02:-ht[0],Qt=mt?-.06:(s.magY??-.06)-.075-ht[1],it=mt?.01:(s.magZ??-.06)-.01-ht[2],lt=He(x,.02,.12)*(1-He(x,.63,.76));v.x+=kt*lt,v.y+=(Qt-at*.42)*lt,v.z+=(it+at*.1)*lt;const Mt=He(x,.68,.8)*(1-He(x,.88,1));mt||(v.x-=.022*Mt,v.y+=.012*Mt,v.z+=(.02-ht[2])*Mt),k=Math.max(k,He(x,.05,.1)*(1-He(x,.84,.87))*(mt?.045:.05))}else if(x>=0){const X=He(x,0,.1)*(1-He(x,.78,.92));S-=X*.42,P+=X*.2,R.y+=X*.02;for(let K=0;K<4;K++){const H=.12+K*.167,at=1-Math.min(1,Math.abs(x-H)/.083);if(at<=0)continue;const ht=Ho(at);v.y+=-.02*X-(1-ht)*.16*X,v.z+=(.26-(1-ht)*.03)*X,P+=Ao(x,H,H+.05)*.03}this.pumpT=x>.82?Math.min(.999,(x-.82)/.18):0}if(n==="sniper"&&this.boltT>0){this.boltT=Math.min(1,this.boltT+e/.95);const X=this.boltT,K=He(X,.14,.32)*(1-He(X,.8,.98)),H=He(X,.36,.5)*(1-He(X,.58,.74));D.x+=.05*K,D.y+=.085*K,D.z+=(-.025+H*.085)*K,k=H*.085,s.bolt&&(s.bolt.rotation.z=He(X,.28,.36)*(1-He(X,.74,.82))*.9),S+=K*.12,P+=H*.05,X>=1&&(this.boltT=0)}if(s.bolt&&(s.bolt.position.z=N+k),s.pump){this.pumpT>0&&x<0&&(this.pumpT=Math.min(1,this.pumpT+e/.5));const X=this.pumpT>0?Ao(this.pumpT,.15,.85):0;s.pump.position.z=-.31+X*.09,this.pumpT>=1&&(this.pumpT=0)}s.root.rotation.set(P,I,S);const G=this.sightV.set(0,s.sightY*Ts,s.sightZ*Ts).applyEuler(s.root.rotation),tt=Ho(r);R.x+=(-G.x-R.x)*tt,R.y+=(-G.y-R.y)*tt,s.root.position.copy(R)}}const Es=new Bt(be.ink),Sx=new Bt(be.paper);function zi(i,t,e,n=.93){const s=new Zi({color:i});return s.onBeforeCompile=r=>{r.uniforms.uInk={value:t},r.uniforms.uAmt={value:e},r.uniforms.uScale={value:Math.min(window.devicePixelRatio||1,1.5)},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)},s}function bx(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#ebe6d8",t.fillRect(0,0,512,512),t.strokeStyle="rgba(22,21,15,0.16)",t.lineWidth=2;for(let n=0;n<=4;n++)t.beginPath(),t.moveTo(n*128,0),t.lineTo(n*128,512),t.stroke(),t.beginPath(),t.moveTo(0,n*128),t.lineTo(512,n*128),t.stroke();t.fillStyle="rgba(22,21,15,0.07)";for(let n=0;n<70;n++)t.beginPath(),t.arc(Math.random()*512,Math.random()*512,Math.random()*3+.5,0,Math.PI*2),t.fill();const e=new Dr(i);return e.wrapS=e.wrapT=Mr,e.repeat.set(Bn.half*2/8,Bn.half*2/8),e.colorSpace=qe,e.anisotropy=4,e}class wx{constructor(t){this.scene=new nc,this.gunScene=new nc,this.baseFov=80,this.vm=new Mx,this.mapGroup=new te,this.lineInk=new br({color:be.ink}),this.linePaper=new br({color:9209462}),this.look="ink",this.tac=null,this.rig=null,this.envTex=null,this.botInk=[],this.basePR=Math.min(window.devicePixelRatio||1,1.5),this.botRoot=new te,this.botHips=new te,this.botTorso=new te,this.botHead=new te,this.botFlash=0,this.parts=[],this.shattered=!1,this.tracers=[],this.particles=[],this.decals=[],this.decalIdx=0,this.shake=0,this.fovNow=80,this.shakeMul=1,this.pB=0,this.pBv=0,this.pR=0,this.pRv=0,this.dipY=0,this.dipV=0,this.muzzleLight=new hc(16766624,0,7,2),this.gunLight=new hc(16766624,0,2,2),this.flashL=0,this.botPush=new A,this.botTilt=new ut,this.botHeadKick=0,this.lastHitDir=new A,this.gTetra=[.04,.055,.07].map(h=>new Bc(h,0)),this.gSpark=new Je(.014,.014,.16),this.gPuff=new Ko(.09,0),this.mInkP=new ge({color:be.ink}),this.mRedP=new ge({color:be.red}),this.mBlueP=new ge({color:2839748}),this.mSpark=new ge({color:16757575,fog:!1}),this.mSparkHot=new ge({color:be.redHot,fog:!1}),this.heatOverlay=null,this.stripMat=new ge({color:be.ink}),this.eyeOffset=new A,this.eyeLag=new A,this.botLag=new A,this.lookYaw=0,this.lookPitch=0,this.renderer=new iv({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Sc,this.renderer.autoClear=!1,this.scene.background=Sx.clone(),this.scene.fog=new Nc(be.paper,34,80),this.camera=new cn(80,1,.05,200),this.camera.rotation.order="YXZ",this.gunCam=new cn(58,1,.01,10);const e=this.hemi=new uu(16777215,16777215,.62*Math.PI);e.groundColor.setScalar(.62),this.scene.add(e);const n=new mu(16777215,.75*Math.PI);n.position.set(-14,30,9),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=n.shadow.camera;s.left=s.bottom=-30,s.right=s.top=30,s.near=1,s.far=80,n.shadow.bias=-6e-4,n.shadow.normalBias=.03,this.scene.add(n),this.sun=n;const r=zi(16777215,Es,.22,.9);r.map=bx();const o=this.floor=new Tt(new wn(Bn.half*2,Bn.half*2),r);o.rotation.x=-Math.PI/2,o.receiveShadow=!0,this.scene.add(o),this.mats={wall:zi(be.paperShade,Es,0,.84),paper:zi(be.paper,Es,0,.84),low:zi(15328211,Es,0,.84),ink:zi(2762786,Es,0,.8),plat:zi(14472642,Es,0,.84)},this.scene.add(this.mapGroup),this.buildMap(),this.botMat=zi(2839748,new Bt(1716078),0,.72),this.botMat.emissive=new Bt(0),this.buildBot(),this.scene.add(this.botRoot);const a=this.gunHemi=new uu(16777215,10066329,2.2);this.gunScene.add(a);const l=this.gunSun=new mu(16777215,1.6);l.position.set(-1,2,1),this.gunScene.add(l),this.gunScene.add(this.vm.group),this.scene.add(this.muzzleLight),this.gunScene.add(this.gunLight);const c=new ni(.085,7);for(let h=0;h<160;h++){const u=new Tt(c,new ge({color:be.ink,polygonOffset:!0,polygonOffsetFactor:-2,transparent:!0,opacity:.85}));u.visible=!1,this.scene.add(u),this.decals.push(u)}}buildBot(){const t=this.botMat,e=this.botRoot;this.botHips.position.y=.92,e.add(this.botHips);const n=new Je(.19,.9,.22);n.translate(0,-.45,0),this.legL=new Tt(n,t),this.legL.position.x=-.15,this.legR=new Tt(n,t),this.legR.position.x=.15,this.botHips.add(this.legL,this.legR);const s=new Tt(new Tn(.27,.36,.72,6),t);s.position.y=.36,this.botTorso.position.y=0,this.botTorso.add(s),this.botHips.add(this.botTorso);const r=new Tt(new Je(.12,.12,.5),t);r.position.set(.24,.5,-.25);const o=new Tt(new Je(.08,.12,.62),t);o.position.set(.18,.55,-.55),this.botTorso.add(r,o),this.botHead.position.y=Ne.eye-.92;const a=new Tt(new Ko(Ne.headR,0),t);this.botHead.add(a);const l=new Tt(new ni(.155,18),new ge({color:be.paper}));l.position.z=-.25*.83,l.rotation.y=Math.PI;const c=new Tt(new ni(.085,16),new ge({color:be.red}));c.position.z=-.25*.83-.004,c.rotation.y=Math.PI;const h=new Tt(new ni(.03,12),new ge({color:be.ink}));h.position.z=-.006,c.add(h),this.iris=c,this.botHead.add(l,c),this.botHips.add(this.botHead),e.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),e.traverse(u=>{u.isMesh&&this.botInk.push(u)});for(const u of[this.legL,this.legR,s,r,o,this.botHead])this.parts.push({obj:u,vel:new A,spin:new A,hp:u.position.clone(),hq:u.quaternion.clone(),parent:u.parent})}setLook(t){if(t===this.look)return;this.look=t;const e=t==="tactical";document.body.classList.toggle("tactical",e),this.renderer.toneMapping=e?Hu:ii,this.renderer.toneMappingExposure=Yi.exposure;const n=this.scene.fog;if(n.color.set(e?Yi.fog:be.paper),n.near=e?Yi.fogNear:34,n.far=e?Yi.fogFar:80,this.scene.background.set(e?Yi.fog:be.paper),this.floor.visible=!e,this.hemi.intensity=e?.5:.62*Math.PI,this.sun.intensity=e?.55:.75*Math.PI,this.sun.color.set(e?16763024:16777215),this.sun.position.set(e?-4:-14,30,e?3:9),this.sun.castShadow=this.renderer.shadowMap.enabled&&!e,this.muzzleLight.color.set(e?16756832:16766624),this.muzzleLight.distance=e?14:7,e&&!this.rig){this.rig=new hx,this.scene.add(this.rig.root);const s=new tc(this.renderer);this.envTex=s.fromScene(new ux,.04).texture,s.dispose()}this.rig&&(this.rig.root.visible=e),this.gunScene.environment=this.scene.environment=e?this.envTex:null,this.gunScene.environmentIntensity=.42,this.scene.environmentIntensity=.28;for(const s of this.botInk)s.visible=!e;this.mInkP.color.set(e?7168076:be.ink),this.mBlueP.color.set(e?3753290:2839748),this.vm.setLook(e),this.gunHemi.color.set(e?16770764:16777215),this.gunHemi.groundColor.set(e?5917242:10066329),this.gunHemi.intensity=e?1.9:2.2,this.gunSun.intensity=e?2.6:1.6,this.gunSun.color.set(e?16766632:16777215),this.scene.traverse(s=>{const r=s.material;r&&(r.needsUpdate=!0)}),this.buildMap()}buildMap(){this.tac&&(this.scene.remove(this.tac.group),this.tac=null);for(const t of[...this.mapGroup.children])this.mapGroup.remove(t),t.geometry?.dispose();if(this.look==="tactical"){this.tac=yx(Ad),this.scene.add(this.tac.group);return}for(const t of Ei){const e=new A().subVectors(t.max,t.min),n=.004+.004*(Ei.indexOf(t)%3),s=new Je(e.x-n,e.y-n*.5,e.z-n),r=new Tt(s,this.mats[t.style]);r.position.addVectors(t.min,t.max).multiplyScalar(.5),r.castShadow=t.style!=="wall",r.receiveShadow=!0,this.mapGroup.add(r);const o=new ic(new oc(s),t.style==="ink"?this.linePaper:this.lineInk);o.position.copy(r.position),this.mapGroup.add(o)}this.renderer.shadowMap.enabled&&(this.renderer.shadowMap.needsUpdate=!0)}setQuality(t,e){const n=t!=="low";this.renderer.shadowMap.enabled!==n&&(this.renderer.shadowMap.enabled=n,this.sun.castShadow=n&&this.look==="ink",this.scene.traverse(o=>{const a=o.material;a&&(a.needsUpdate=!0)}));const s=t==="high"?2048:1024;this.sun.shadow.mapSize.x!==s&&(this.sun.shadow.mapSize.set(s,s),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null);const r=(t==="low"?Math.min(1,this.basePR):t==="med"?Math.min(1.25,this.basePR):this.basePR)*e;this.renderer.setPixelRatio(Math.max(.4,r)),this.resize(window.innerWidth,window.innerHeight)}resize(t,e){this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.gunCam.aspect=t/e,this.gunCam.updateProjectionMatrix()}resetRound(){this.rig?.reset(),this.botFlash=0,this.shattered=!1;for(const t of this.parts)t.parent.add(t.obj),t.obj.position.copy(t.hp),t.obj.quaternion.copy(t.hq);for(const t of this.decals)t.visible=!1;for(const t of this.tracers)this.scene.remove(t.mesh);this.tracers=[];for(const t of this.particles)this.scene.remove(t.mesh),t.puff&&t.mesh.material.dispose();this.particles=[],this.botPush.set(0,0,0),this.botTilt.set(0,0),this.botHeadKick=0,this.pB=this.pBv=this.pR=this.pRv=this.dipY=this.dipV=0}addShake(t){this.shake=Math.min(1,this.shake+t)}punch(t,e){const n=this.shakeMul*(1-.45*e);this.pBv+=Math.min(3,t)*Ye.punchBack*n,this.pRv+=(Math.random()-.5)*2*Ye.punchRoll*Math.min(2.5,t)*n*(Math.PI/180)*22}muzzleFlash(t){this.vm.fired(t),this.flashL=t==="shotgun"||t==="sniper"?1.5:1}muzzleWorld(t){const e=this.vm.muzzleCamSpace(),n=Math.tan(this.camera.fov*Math.PI/360)/Math.tan(this.gunCam.fov*Math.PI/360);return new A(e.x*n,e.y*n,e.z).applyQuaternion(this.camera.quaternion).add(this.camera.position)}syncCamera(t,e,n){const s=t.grounded&&!t.sliding?Math.sin(t.bob)*.035*Math.min(1,t.horizSpeed()/6)*(1-t.ads*.8):0;t.fxLand>0&&(this.dipV-=Ye.landDip*t.fxLand*14*Math.max(.35,this.shakeMul),t.fxLand=0),t.fxJump>0&&(this.dipV-=Ye.jumpDip*14*Math.max(.35,this.shakeMul),t.fxJump=0);const r=Math.max(1,Math.ceil(e/(1/120))),o=e/r;for(let g=0;g<r;g++){const x=Ye.punchDamp;this.pBv+=(-120*this.pB-x*this.pBv)*o,this.pB+=this.pBv*o,this.pRv+=(-120*this.pR-x*this.pRv)*o,this.pR+=this.pRv*o,this.dipV+=(-110*this.dipY-13*this.dipV)*o,this.dipY+=this.dipV*o}this.shake=Math.max(0,this.shake-e*Ye.shakeDecay);const a=this.shake*this.shake*this.shakeMul,l=n,c=Math.sin(l*31.7)*.6+Math.sin(l*17.3+1.1)*.4,h=Math.sin(l*27.1+2.3)*.6+Math.sin(l*13.9+.4)*.4,u=Math.sin(l*21.3+4.1);this.camera.rotation.set(Math.max(-1.45,Math.min(1.45,t.pitch+this.lookPitch))+t.recoil*Math.PI/180,t.yaw+this.lookYaw+t.recoilYaw*Math.PI/180,t.roll+this.pR+u*a*Ye.shakeRoll*(Math.PI/180));const d=this.eyeOffset.set(c*a*Ye.shakeAmp,h*a*Ye.shakeAmp,this.pB);d.applyQuaternion(this.camera.quaternion),d.y+=s+this.dipY,this.camera.position.copy(t.eye).add(d).add(this.eyeLag);let p=2*Math.atan(Math.tan(this.baseFov*Math.PI/360)/Math.max(.5,this.camera.aspect))*180/Math.PI;t.sprinting&&(p+=6),t.sliding&&(p+=9),p=p+(p*t.gun.def.adsZoom-p)*t.ads,t.wallrun&&(p+=6),t.dashT>0&&(p+=10),this.fovNow+=(p-this.fovNow)*Math.min(1,e*12),this.camera.fov=this.fovNow+this.pB*Ye.punchFov*(1-.6*t.ads),this.camera.updateProjectionMatrix()}get viewRoll(){return this.camera.rotation.z}updateGun(t,e){this.vm.update(t,e),this.flashL=Math.max(0,this.flashL-e*22);const n=this.flashL>0?this.flashL*(.8+Math.random()*.4):0;this.muzzleLight.intensity=n*Ye.muzzleLight*(this.look==="tactical"?7:1),this.gunLight.intensity=n*(this.look==="tactical"?2.2:.9),this.tac?.update(performance.now()/1e3),n>0&&(this.camera.updateMatrixWorld(),this.muzzleLight.position.copy(this.muzzleWorld(t.ads)),this.gunLight.position.copy(this.vm.muzzleCamSpace()))}botMuzzle(){return this.look==="tactical"&&this.rig?this.rig.muzzle.clone():null}updateBot(t,e){if(this.botFlash=Math.max(0,this.botFlash-e*6),this.botMat.emissive.setRGB(this.botFlash*.75,this.botFlash*.1,0),this.look==="tactical"&&this.rig){const a=this.rig;if(a.glow=this.botFlash,this.botPush.multiplyScalar(Math.exp(-e*9)),this.botTilt.multiplyScalar(Math.exp(-e*8)),this.botHeadKick*=Math.exp(-e*7),!t.alive&&!this.shattered){this.shattered=!0;for(let l=0;l<14;l++)this.particle(new A(t.pos.x,t.pos.y+1.2,t.pos.z),!0,3)}a.update(t,e,this.botLag,this.botPush,this.botTilt,this.botHeadKick,this.lastHitDir),a.flashK>0&&this.muzzleLight.intensity===0&&(this.muzzleLight.position.copy(a.muzzle),this.muzzleLight.intensity=a.flashK*Ye.muzzleLight*6);return}if(!t.alive){this.shattered||this.shatter(t);for(const a of this.parts)a.vel.y-=14*e,a.obj.position.addScaledVector(a.vel,e),a.obj.position.y<.08&&(a.obj.position.y=.08,a.vel.multiplyScalar(.5),a.vel.y=Math.abs(a.vel.y)*.3,a.spin.multiplyScalar(.6)),a.obj.rotation.x+=a.spin.x*e,a.obj.rotation.y+=a.spin.y*e,a.obj.rotation.z+=a.spin.z*e;return}const n=Math.exp(-e*9);this.botPush.multiplyScalar(n),this.botTilt.multiplyScalar(Math.exp(-e*8)),this.botHeadKick*=Math.exp(-e*7),this.botRoot.position.copy(t.pos).add(this.botLag).add(this.botPush),this.botRoot.rotation.set(0,t.yaw,0,"YXZ"),this.botHips.position.y=.92-.55*t.low,this.botHips.rotation.x=.55*t.low+this.botTilt.x,this.botHips.rotation.z=this.botTilt.y,this.botRoot.rotation.z=-t.lean*.32+(t.wallT>0?t.wallSide*.35:0);const s=Math.sin(t.walkPhase)*Math.min(.6,Math.hypot(t.vel.x,t.vel.z)*.12);this.legL.rotation.x=s,this.legR.rotation.x=-s;const r=t.aimYaw-t.yaw;this.botTorso.rotation.y=Math.atan2(Math.sin(r),Math.cos(r))*.6,this.botHead.rotation.set(t.aimPitch+this.botHeadKick,Math.atan2(Math.sin(r),Math.cos(r)),0,"YXZ");const o=.65+t.alert*.6;this.iris.scale.setScalar(o)}botHit(t,e=!1,n=0,s=1){if(this.botFlash=1,!t)return;const r=Math.min(1.6,s),o=t.x,a=t.z,l=Math.hypot(o,a)||1;this.lastHitDir.set(o/l,0,a/l),this.botPush.addScaledVector(this.lastHitDir,Ye.hitPush*r),this.botPush.length()>.3&&this.botPush.setLength(.3);const c=-Math.sin(n),h=-Math.cos(n),u=Math.cos(n),d=-Math.sin(n),p=(o*c+a*h)/l,g=(o*u+a*d)/l;this.botTilt.x=Math.max(-.4,Math.min(.4,this.botTilt.x-p*.16*r)),this.botTilt.y=Math.max(-.4,Math.min(.4,this.botTilt.y-g*.16*r)),this.botHeadKick=Math.min(.6,this.botHeadKick+(e?Ye.headSnap:Ye.headSnap*.25)*r)}shatter(t){this.shattered=!0,this.botRoot.updateMatrixWorld(!0);for(const e of this.parts){const n=new A,s=new bn;e.obj.getWorldPosition(n),e.obj.getWorldQuaternion(s),this.scene.add(e.obj),e.obj.position.copy(n),e.obj.quaternion.copy(s),e.vel.set((Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4).addScaledVector(this.lastHitDir,2.5+Math.random()*2),e.spin.set((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10)}for(let e=0;e<26;e++)this.particle(new A(t.pos.x,1.2,t.pos.z),!0,5);this.botPush.set(0,0,0),this.botTilt.set(0,0),this.botHeadKick=0}tracer(t,e,n){const s=t.distanceTo(e);if(s<.3)return;const r=new Tn(n?.012:.008,n?.012:.008,s,4,1,!0);r.rotateX(Math.PI/2);const o=new ge({color:n?be.redHot:this.look==="tactical"?16762490:be.ink,transparent:!0,opacity:.9,fog:!1}),a=new Tt(r,o);a.position.addVectors(t,e).multiplyScalar(.5),a.lookAt(e),this.scene.add(a),this.tracers.push({mesh:a,life:n?.14:.08,max:n?.14:.08})}impact(t,e,n,s=!0){const r=n?6:3;for(let o=0;o<r;o++)this.particle(t,n,2.5,e);if(n){for(let o=0;o<4;o++)this.particle(t,!1,3,e,this.mBlueP);this.spark(t,null,4,!0)}else s&&(this.spark(t,e,5,!1),this.puff(t,e));if(!n&&e){const o=this.decals[this.decalIdx++%this.decals.length];o.visible=!0,o.position.copy(t).addScaledVector(e,.012),o.lookAt(t.clone().add(e)),o.rotation.z=Math.random()*6,o.scale.setScalar(.7+Math.random()*.7)}}particle(t,e,n,s,r){if(this.particles.length>260)return;const o=new Tt(this.gTetra[Math.random()*3|0],r??(e?this.mRedP:this.mInkP));o.position.copy(t);const a=new A((Math.random()-.5)*n,Math.random()*n,(Math.random()-.5)*n);s&&a.addScaledVector(s,n*.6),this.scene.add(o),this.particles.push({mesh:o,vel:a,spin:new A(Math.random()*9,Math.random()*9,0),life:.6+Math.random()*.4})}spark(t,e,n,s){for(let r=0;r<n;r++){if(this.particles.length>260)return;const o=new Tt(this.gSpark,s||Math.random()<.35?this.mSparkHot:this.mSpark);o.position.copy(t);const a=new A(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize().multiplyScalar(4+Math.random()*5);e&&a.addScaledVector(e,4+Math.random()*3);const l=.09+Math.random()*.12,c=.6+Math.random()*.8;o.scale.set(1,1,c),this.scene.add(o),this.particles.push({mesh:o,vel:a,spin:new A,life:l,max:l,grav:9,drag:3,spark:!0,s0:c})}}puff(t,e){if(this.particles.length>260)return;const n=new ge({color:13617074,transparent:!0,opacity:.55,depthWrite:!1}),s=new Tt(this.gPuff,n);s.position.copy(t),e&&s.position.addScaledVector(e,.05);const r=e?e.clone().multiplyScalar(.8):new A(0,.5,0);r.y+=.25,this.scene.add(s),this.particles.push({mesh:s,vel:r,spin:new A(1,2,0),life:.35,max:.35,grav:0,drag:4,puff:!0,s0:1})}render(t){for(let e=this.tracers.length-1;e>=0;e--){const n=this.tracers[e];n.life-=t,n.mesh.material.opacity=Math.max(0,n.life/n.max)*.9,n.life<=0&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.tracers.splice(e,1))}for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.vel.y-=(n.grav??12)*t,n.drag&&n.vel.multiplyScalar(Math.exp(-n.drag*t)),n.mesh.position.addScaledVector(n.vel,t),n.mesh.position.y<.02&&(n.mesh.position.y=.02,n.spark?n.vel.y=Math.abs(n.vel.y)*.3:n.vel.set(0,0,0)),n.spark){const s=Math.max(0,n.life/n.max);n.mesh.lookAt(n.mesh.position.x+n.vel.x,n.mesh.position.y+n.vel.y,n.mesh.position.z+n.vel.z),n.mesh.scale.set(s,s,n.s0*s)}else if(n.puff){const s=1-Math.max(0,n.life/n.max);n.mesh.scale.setScalar(1+s*2.2),n.mesh.material.opacity=.55*(1-s),n.mesh.rotation.x+=n.spin.x*t,n.mesh.rotation.y+=n.spin.y*t}else n.mesh.rotation.x+=n.spin.x*t,n.mesh.rotation.y+=n.spin.y*t;n.life<=0&&(this.scene.remove(n.mesh),n.puff&&n.mesh.material.dispose(),this.particles.splice(e,1))}this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.renderer.render(this.gunScene,this.gunCam)}}class Tx{constructor(){this.ctx=null,this.master=null,this.noise=null,this.volume=.7,this.room=null,this.amb=null,this.ambHum=null,this.ambVol=.6,this.ambT=3,this.ambOn=-1,this.shellT=0,this.foot=1}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const t=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const e=this.noise.getChannelData(0);for(let o=0;o<t;o++)e[o]=Math.random()*2-1;const n=Math.floor(this.ctx.sampleRate*1.3),s=this.ctx.createBuffer(2,n,this.ctx.sampleRate);for(let o=0;o<2;o++){const a=s.getChannelData(o);let l=0;for(let c=0;c<n;c++){const h=c/n;l+=(Math.random()*2-1-l)*(.65-.5*h),a[c]=c<500?0:l*Math.pow(1-h,3.2)}}const r=this.ctx.createConvolver();r.buffer=s,this.room=this.ctx.createGain(),this.room.connect(r).connect(this.master)}catch{this.ctx=null}}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}listener(t,e){const n=this.ctx;if(!n)return;const s=n.listener,r=-Math.sin(e),o=-Math.cos(e);s.positionX?(s.positionX.value=t.x,s.positionY.value=t.y,s.positionZ.value=t.z,s.forwardX.value=r,s.forwardY.value=0,s.forwardZ.value=o,s.upX.value=0,s.upY.value=1,s.upZ.value=0):(s.setPosition(t.x,t.y,t.z),s.setOrientation(r,0,o,0,1,0))}echo(t,e){if(!this.ctx||!this.room)return;const n=this.ctx.createGain();n.gain.value=e,t.connect(n).connect(this.room)}bus(t,e,n=0){const s=this.out(t??void 0);if(!s||!this.ctx)return null;const r=this.ctx.createGain();if(n){const o=this.ctx.createBiquadFilter();o.type="lowpass",o.frequency.value=n,r.connect(o).connect(s),this.echo(o,e)}else r.connect(s),this.echo(r,e);return r}setAmbience(t){this.ambVol=t,this.ambOn=-1}ambient(t,e,n){const s=this.ctx;if(!s||!this.master)return;if(!this.amb){this.amb=s.createGain(),this.amb.gain.value=0,this.amb.connect(this.master);for(const[d,p,g,x]of[[95,.4,.2,.31],[420,.5,.05,.5]]){const m=s.createBufferSource();m.buffer=this.noise,m.loop=!0,m.playbackRate.value=x;const f=s.createBiquadFilter();f.type=d<200?"lowpass":"bandpass",f.frequency.value=d,f.Q.value=p;const T=s.createGain();T.gain.value=g;const b=s.createOscillator(),y=s.createGain();b.frequency.value=d<200?.07:.13,y.gain.value=g*.35,b.connect(y).connect(T.gain),b.start(),m.connect(f).connect(T).connect(this.amb),m.start()}this.ambHum=s.createGain(),this.ambHum.gain.value=0,this.ambHum.connect(this.amb);for(const[d,p]of[[100,.03],[200,.016],[300,.006]]){const g=s.createOscillator(),x=s.createGain();g.frequency.value=d,x.gain.value=p,g.connect(x).connect(this.ambHum),g.start()}}const r=ha[e],o=n*this.ambVol,a=o+r.hum*10;if(a!==this.ambOn&&(this.ambOn=a,this.amb.gain.setTargetAtTime(o,s.currentTime,.5),this.ambHum.gain.setTargetAtTime(r.hum,s.currentTime,.5)),o<=0||(this.ambT-=t,this.ambT>0))return;const l=Math.random()<r.drip;this.ambT=(l?1.6:7)+Math.random()*(l?4:9);const c=new A((Math.random()-.5)*36,5,(Math.random()-.5)*36),h=this.bus(c,.9);if(!h)return;const u=this.ambVol;if(l){const d=1100+Math.random()*900;this.tone(h,d,d*1.7,.05,.34*u),Math.random()<.5&&this.tone(h,d*.8,d*1.35,.045,.18*u,"sine",.14+Math.random()*.1)}else if(Math.random()<.5){const d=330+Math.random()*260;this.tone(h,d,d*.82,.7,.075*u,"triangle"),this.tone(h,d*2.76,d*2.4,.5,.035*u,"sine",.05)}else for(let d=0;d<2+Math.random()*3;d++){const p=1500+Math.random()*900;this.tone(h,p,p*.97,.12,.08*u,"sine",d*.13+Math.random()*.05)}}out(t){const e=this.ctx;if(!e||!this.master)return null;if(!t)return this.master;const n=e.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=3,n.rolloffFactor=.9,n.positionX.value=t.x,n.positionY.value=t.y,n.positionZ.value=t.z,n.connect(this.master),n}burst(t,e,n,s,r,o="bandpass"){const a=this.ctx,l=a.createBufferSource();l.buffer=this.noise;const c=a.createBiquadFilter();c.type=o,c.frequency.value=n,c.Q.value=s;const h=a.createGain(),u=a.currentTime;h.gain.setValueAtTime(r,u),h.gain.exponentialRampToValueAtTime(.001,u+e),l.connect(c).connect(h).connect(t),l.start(u,Math.random()*.5),l.stop(u+e+.02)}tone(t,e,n,s,r,o="sine",a=0){const l=this.ctx,c=l.createOscillator();c.type=o;const h=l.createGain(),u=l.currentTime+a;c.frequency.setValueAtTime(e,u),c.frequency.exponentialRampToValueAtTime(Math.max(20,n),u+s),h.gain.setValueAtTime(1e-4,u),h.gain.linearRampToValueAtTime(r,u+.005),h.gain.exponentialRampToValueAtTime(1e-4,u+s),c.connect(h).connect(t),c.start(u),c.stop(u+s+.02)}shot(t,e="rifle"){const n=this.bus(t??null,e==="sniper"||e==="bot-sniper"||e==="shotgun"?.5:.34);if(!n)return;if(e==="sniper"||e==="bot-sniper"){this.burst(n,.45,900,.5,1.4),this.burst(n,.1,5e3,1,.6,"highpass"),this.tone(n,80,30,.45,1.1,"triangle"),this.tone(n,500,380,.04,.15,"square",.55),this.tone(n,420,330,.04,.15,"square",.8);return}if(e==="pistol"){this.burst(n,.08,1700,.9,.55),this.tone(n,170,60,.08,.5,"triangle");return}if(e==="smg"){this.burst(n,.07,1900,.9,.45),this.tone(n,150,60,.06,.4,"triangle");return}if(e==="shotgun"){this.burst(n,.32,700,.6,1.3),this.burst(n,.08,3500,1,.5,"highpass"),this.tone(n,95,35,.3,1,"triangle"),this.tone(n,300,200,.05,.2,"square",.42),this.burst(n,.06,1800,2,.25,"bandpass");return}const s=e==="bot",r=.9+Math.random()*.2;this.burst(n,.11,(s?1500:1250)*r,.8,s?1.1:.6),this.burst(n,.04,4500,1.2,.3,"highpass"),this.tone(n,(s?160:130)*r,45,.1,s?.8:.55,"triangle"),s||(this.tone(n,70*r,38,.09,.35,"sine"),this.burst(n,.28,520,.6,.09,"lowpass"))}shell(t){const e=this.out();if(!e||!this.ctx)return;const n=this.ctx.currentTime;if(n-this.shellT<.14)return;this.shellT=n;const s=Ye.shellDelay+(t==="shotgun"?.27:0)+Math.random()*.12,r=t==="shotgun"?1700:t==="sniper"?2600:3300,o=t==="smg"||t==="rifle"?.035:.05,a=.92+Math.random()*.16;this.tone(e,r*a,r*a*.94,.05,o,"sine",s),this.tone(e,r*a*1.48,r*a*1.4,.035,o*.6,"sine",s),this.tone(e,r*a*1.03,r*a*.97,.035,o*.55,"sine",s+.09+Math.random()*.03)}dashAt(t){const e=this.out(t);e&&this.burst(e,.2,1200,.5,.6,"bandpass")}slideAt(t){const e=this.out(t);e&&this.burst(e,.35,900,.6,.5,"lowpass")}dash(){const t=this.out();t&&(this.burst(t,.22,1200,.5,.45,"bandpass"),this.tone(t,220,520,.12,.12,"sine"))}jump(){const t=this.out();t&&this.burst(t,.06,500,1,.25,"lowpass")}land(){const t=this.out();t&&(this.burst(t,.08,300,1,.5,"lowpass"),this.tone(t,70,40,.1,.3,"sine"))}swap(){const t=this.out();t&&(this.tone(t,700,600,.03,.15,"square"),this.tone(t,500,450,.04,.15,"square",.12))}hit(t=!1,e=!1){const n=this.out();n&&(this.burst(n,.05,900,1.2,.3,"lowpass"),this.tone(n,220,90,.06,.25,"sine"),e?(this.tone(n,2900,2600,.07,.28,"square"),this.tone(n,1900,1900,.09,.15,"sine",.02)):this.tone(n,1500+Math.random()*300,1300,.05,.22,"square"),t&&(this.tone(n,110,40,.35,.45,"sine",.02),this.burst(n,.3,300,.7,.25,"lowpass"),this.tone(n,660,660,.18,.25,"triangle",.06),this.tone(n,990,990,.3,.25,"triangle",.14)))}hurt(t=!1){const e=this.out();e&&(this.tone(e,t?120:90,40,.25,.8,"sine"),this.burst(e,.12,t?900:400,1,.5,"lowpass"))}whiz(t){const e=this.out(t);e&&this.burst(e,.09,3e3,3,.4)}step(t,e="concrete",n=1,s=!1){const r=this.bus(t,t?.3:.16,s?750:0);if(!r)return;const o=n*(t?s?.85:1.5:.42)*(.85+Math.random()*.3);t||(this.foot=-this.foot);const a=(.92+Math.random()*.16)*(this.foot>0?1:.93);e==="metal"?(this.burst(r,.05,900*a,1.2,.4*o,"lowpass"),this.tone(r,310*a,270*a,.13,.2*o,"triangle"),this.tone(r,830*a,790*a,.09,.05*o)):e==="wood"?(this.burst(r,.05,600*a,1.4,.45*o,"lowpass"),this.tone(r,165*a,95*a,.09,.24*o,"triangle")):e==="wet"?(this.burst(r,.05,650*a,1.4,.38*o,"lowpass"),this.tone(r,120*a,70*a,.06,.2*o),this.burst(r,.15,2300*a,.9,.3*o),this.burst(r,.09,4200*a,1.2,.07*o)):(this.burst(r,.055,720*a,1.5,.5*o,"lowpass"),this.tone(r,150*a,75*a,.075,.27*o),this.burst(r,.045,3100*a,.8,.06*o))}impact(t){const e=this.out(t);e&&this.burst(e,.04,2500,2,.15)}reload(t="rifle"){const e=this.out();if(!e)return;if(t==="shotgun"){for(let s=0;s<4;s++)this.tone(e,800,700,.03,.15,"square",.25+s*.35);this.tone(e,300,200,.06,.2,"square",1.8);return}const n=(oi[t]?.reload??1.85)/1.85;this.tone(e,600,500,.03,.2,"square",.2*n),this.tone(e,900,800,.03,.2,"square",1.1*n),this.tone(e,400,300,.04,.2,"square",1.55*n)}dry(){const t=this.out();t&&this.tone(t,1200,1100,.02,.15,"square")}beep(t=!1){const e=this.out();e&&this.tone(e,t?1320:660,t?1320:660,t?.3:.12,.25,"sine")}sting(t){const e=this.out();if(!e)return;(t?[523,659,784]:[392,330,262]).forEach((s,r)=>this.tone(e,s,s,.35,.22,"triangle",r*.12))}slide(){const t=this.out();t&&this.burst(t,.35,900,.6,.25,"lowpass")}}class Os{constructor(t){this.def=t,this.cooldown=0,this.reloadT=0,this.burstLeft=0,this.ammo=t.mag}get mag(){return this.def.mag}get reloadTime(){return this.def.reload}get reloading(){return this.reloadT>0}refill(){this.ammo=this.def.mag,this.reloadT=0,this.cooldown=0}cancelReload(){this.reloadT=0,this.burstLeft=0}update(t){return this.cooldown=Math.max(0,this.cooldown-t),this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0)?(this.reloadT=0,this.ammo=this.def.mag,!0):!1}canFire(){return this.cooldown<=0&&this.reloadT<=0&&this.ammo>0}fire(t=this.def.fireInterval){this.ammo--,this.cooldown=t}startReload(){return this.reloadT>0||this.ammo>=this.def.mag?!1:(this.reloadT=this.def.reload,!0)}}const As=Math.PI/180,Nu={W:-16,C:0,E:16};function ki(){return Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(2*Math.PI*Math.random())}function hr(i,t){let e=i-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}class Ex{constructor(t){this.brain=t,this.pos=new A,this.vel=new A,this.yaw=Math.PI,this.aimYaw=Math.PI,this.aimPitch=0,this.hp=100,this.maxHp=100,this.alive=!0,this.gun=new Os(oi.rifle),this.state="travel",this.tactic="HOLD",this.lane="C",this.spot=null,this.path=[],this.repathT=0,this.sees=!1,this.seeT=0,this.unseenT=99,this.reactT=0,this.lastSeen=new A,this.lastSeenTime=-99,this.lostSightPos=null,this.lostSightTime=-99,this.heardPos=null,this.heardTime=-99,this.holdPoint=null,this.holdUntil=0,this.stateT=0,this.strafeDir=1,this.strafeT=0,this.errYaw=0,this.errPitch=0,this.errT=0,this.aimHead=!1,this.shotsThisPeek=0,this.walkPhase=0,this.alert=0,this.deathT=0,this.dmgDealt=0,this.dmgTaken=0,this.intent="",this.predV=0,this.predConf=0,this.preaimed=!1,this.hist=[],this.thinkT=0,this.mech={wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!0},this.low=0,this.lean=0,this.leanWant=0,this.slideT=0,this.slideCd=0,this.dashT=0,this.dashCd=0,this.dashDir=new A,this.wallT=0,this.wallCd=0,this.wallSide=0,this.wallN=new A,this.moveEvent=null}get hpPct(){return this.hp/this.maxHp*100}rightVec(){return new A(Math.cos(this.aimYaw),0,-Math.sin(this.aimYaw))}eyeAt(t){const e=this.rightVec().multiplyScalar(.48*t);return new A(this.pos.x+e.x,this.pos.y+Ne.eye-.7*this.low-Math.abs(t)*.06,this.pos.z+e.z)}get eye(){return this.eyeAt(this.lean)}headCenter(){return this.eyeAt(this.lean)}bodyTop(){return this.pos.y+Ne.eye-Ne.headR-.7*this.low}onHit(t){if(this.alive)if(this.mech.dash&&this.dashCd<=0&&this.state==="combat"&&Math.random()<.6){const e=this.rightVec().multiplyScalar(Math.random()<.5?-1:1),n=this.pos.clone().addScaledVector(e,2);Fo(n.x,n.z)||e.multiplyScalar(-1),this.dashDir.copy(e),this.dashT=.16,this.dashCd=3.2,this.moveEvent="dash"}else this.mech.slide&&this.slideCd<=0&&this.hpPct<70&&Math.random()<.5&&this.startSlide()}startSlide(){if(Math.hypot(this.vel.x,this.vel.z)<2){const e=this.rightVec().multiplyScalar(this.strafeDir);this.vel.x=e.x*6,this.vel.z=e.z*6}this.slideT=.75,this.slideCd=2.5,this.moveEvent="slide"}reset(t){this.pos.copy(Yv),this.vel.set(0,0,0),this.yaw=this.aimYaw=Math.PI,this.aimPitch=0,this.hp=this.maxHp=100,this.alive=!0,this.gun.refill(),this.sees=!1,this.seeT=0,this.unseenT=99,this.lostSightPos=null,this.heardPos=null,this.holdPoint=null,this.hist=[],this.deathT=0,this.dmgDealt=this.dmgTaken=0,this.shotsThisPeek=0,this.lastSeenTime=-99,this.alert=0,this.low=this.lean=this.leanWant=0,this.slideT=this.dashT=this.wallT=0,this.slideCd=this.dashCd=this.wallCd=0,this.startTactic(t)}startTactic(t){const e=this.brain;this.tactic=e.chooseTactic();const n=e.lanePred(),s=["W","C","E"];if(this.tactic==="HOLD"){let r;if(Math.random()<.75)r=s.sort((a,l)=>n[l]-n[a])[0];else{let a=Math.random();r="C";for(const l of["W","C","E"])if(a-=n[l],a<=0){r=l;break}}this.lane=r;const o=Ur.filter(a=>a.lane===r);this.spot=o[Math.floor(Math.random()*o.length)],this.goTo(this.spot.p),this.setState("travel",t)}else if(this.tactic==="FLANK")this.lane=["W","E","C"].sort((r,o)=>n[r]-n[o])[0],this.spot=null,this.goTo(new A(Nu[this.lane],0,6)),this.setState("travel",t);else{this.spot=null;const r=this.guessPlayer(t);this.lane=Yc(r.x),this.goTo(r),this.setState("travel",t)}}setState(t,e){this.state=t,this.stateT=e}goTo(t){this.path=Pd(this.pos,t),this.repathT=0}guessPlayer(t){if(this.heardPos&&t-this.heardTime<5)return this.heardPos.clone();const e=t<10?0:t<25?1:2,n=this.brain.heatGuess(e);if(n)return n;const s=this.brain.lanePred();let r=Math.random(),o="C";for(const a of["W","C","E"])if(r-=s[a],r<=0){o=a;break}return new A(Nu[o],0,Math.max(-4,Math.min(15,14-t*1.2)))}hear(t,e,n){this.alive&&(this.heardPos=new A(t.x+ki()*e,0,t.z+ki()*e),this.heardTime=n,!this.sees&&(this.state==="travel"||this.state==="hold")&&(this.holdPoint=new A(this.heardPos.x,1.4,this.heardPos.z),this.holdUntil=n+1.2))}update(t,e,n,s){if(!this.alive)return this.deathT+=t,null;this.gun.update(t);const r=this.brain.skill(),o=this.brain.overdrive();for(this.hist.push({t:e,p:n.pos.clone(),v:n.vel.clone(),h:n.height,lx:n.leanX,lz:n.leanZ,lean:n.lean});this.hist.length>2&&this.hist[0].t<e-.6;)this.hist.shift();const a=this.eye,l=n.headPos(),c=new A(n.pos.x,n.pos.y+n.height*.6,n.pos.z),h=new A().subVectors(c,a),u=h.length(),d=Math.atan2(-h.x,-h.z),p=Math.abs(hr(d,this.aimYaw))<Ne.fov/2*As||u<2.5,g=n.alive&&(an(a,l)||an(a,c)),x=!s&&n.alive&&g&&p;if(x&&!this.sees){const H=new A(-Math.sin(this.aimYaw),0,-Math.cos(this.aimYaw)),at=new A(h.x,0,h.z).normalize();this.preaimed=H.dot(at)>Math.cos(12*As);let ht=.62-.36*r+Math.random()*.12;this.preaimed&&(ht*=.55),this.reactT=Math.max(.19-.08*o,ht*(1-.5*o)),this.seeT=0,this.shotsThisPeek=0;const mt=this.brain.leanRate();this.aimHead=Math.random()<.12+.33*r+(mt!==null&&mt>.3?.3:0),this.unseenT>2&&(this.brain.recordContact(n.pos.x,n.pos.z),this.brain.recordLean(Math.abs(n.lean)>.3)),this.lostSightPos&&e-this.lostSightTime<6&&e-this.lostSightTime>.6&&(this.brain.recordRepeek(this.lostSightPos.distanceTo(n.pos)<3.5),this.lostSightPos=null),this.brain.resetHistory(),this.setState("combat",e)}if(!x&&this.sees&&(this.lostSightPos=n.pos.clone(),this.lostSightTime=e,this.onLostSight(e,n)),this.sees=x,x?(this.seeT+=t,this.unseenT=0,this.lastSeen.copy(n.pos),this.lastSeenTime=e,this.reactT-=t):this.unseenT+=t,this.alert+=((x?1:this.unseenT<3?.5:.15)-this.alert)*Math.min(1,t*5),s)return this.vel.set(0,0,0),null;this.thinkT-=t,this.thinkT<=0&&(this.thinkT=.2,this.think(e,n,r));const m=this.movement(t,e,n,h,u),f=this.state==="combat"?Ne.walk:this.state==="hold"?0:Ne.run,T=30*t,b=m.x*f,y=m.z*f,R=b-this.vel.x,C=y-this.vel.z,P=Math.hypot(R,C);P<=T?(this.vel.x=b,this.vel.z=y):(this.vel.x+=R/P*T,this.vel.z+=C/P*T),this.slideCd=Math.max(0,this.slideCd-t),this.dashCd=Math.max(0,this.dashCd-t),this.wallCd=Math.max(0,this.wallCd-t);const I=Math.hypot(this.vel.x,this.vel.z)>Ne.run*.8;if(this.mech.slide&&this.slideT<=0&&this.slideCd<=0&&I&&(this.state==="chase"||this.state==="travel"&&this.intent==="hunt")){const H=this.pos.distanceTo(this.lastSeenTime>-50?this.lastSeen:n.pos);H>5&&H<16&&Math.random()<t*1.5&&this.startSlide()}if(this.slideT>0){this.slideT-=t;const H=Math.hypot(this.vel.x,this.vel.z)||1,at=Math.max(4,10.5*Math.min(1,this.slideT/.75+.35));this.vel.x=this.vel.x/H*at,this.vel.z=this.vel.z/H*at}if(this.dashT>0&&(this.dashT-=t,this.vel.x=this.dashDir.x*14,this.vel.z=this.dashDir.z*14),this.mech.wallrun&&this.wallT<=0&&this.wallCd<=0&&I&&this.state==="travel"&&this.pos.y<.05){const H=dc(this.pos.x,this.pos.y,this.pos.z,Ne.radius+.75);if(H&&Math.random()<t*2.5){this.wallT=.9,this.wallCd=4;const at=new A(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.wallSide=H.x*at.x+H.z*at.z>0?-1:1,this.wallN.copy(H),this.moveEvent="wallrun"}}if(this.wallT>0){this.wallT-=t;const H=1-this.wallT/.9,at=Math.sin(H*Math.PI)*1.3;this.vel.y=(at-this.pos.y)/Math.max(t,.001),this.vel.x=this.vel.x*1.004-this.wallN.x*1.6,this.vel.z=this.vel.z*1.004-this.wallN.z*1.6,this.wallT<=0&&(this.vel.y=0)}else this.vel.y-=Pt.gravity*t;this.low+=((this.slideT>0?1:0)-this.low)*Math.min(1,t*12);const S=this.mech.lean&&Math.hypot(this.vel.x,this.vel.z)<2.5&&this.slideT<=0?this.leanWant:0;this.lean+=(S-this.lean)*Math.min(1,t*9),pc(this.pos,this.vel,t,Ne.radius,Ne.height-.7*this.low,this.wallT<=0,.45);const v=Math.hypot(this.vel.x,this.vel.z);this.walkPhase+=v*t*1.7,v>.5&&!x&&(this.yaw=Math.atan2(-this.vel.x,-this.vel.z));const D=this.aimTarget(e,n,x,r),N=new A().subVectors(D,a),k=Math.atan2(-N.x,-N.z)+this.errYaw,G=Math.atan2(N.y,Math.hypot(N.x,N.z))+this.errPitch,tt=(x?240+360*r:230)*As*t,X=hr(k,this.aimYaw);this.aimYaw+=Math.max(-tt,Math.min(tt,X*Math.min(1,t*(x?9+6*r:6))));const K=G-this.aimPitch;if(this.aimPitch+=Math.max(-tt,Math.min(tt,K*Math.min(1,t*10))),x?this.yaw+=hr(this.aimYaw,this.yaw)*Math.min(1,t*8):v<.5&&(this.yaw+=hr(this.aimYaw,this.yaw)*Math.min(1,t*4)),this.errT-=t,this.errT<=0){this.errT=.25+Math.random()*.2;const H=(.35+1.7*(1-r))*(1-.5*o)*As*(u>20?1.15:1);this.errYaw=ki()*H,this.errPitch=ki()*H*.6}if(!this.gun.reloading&&this.gun.ammo===0&&this.gun.startReload(),!x&&this.unseenT>2&&this.gun.ammo<this.gun.mag*.5&&this.gun.startReload(),x&&this.reactT<=0&&this.gun.canFire()){const H=Math.abs(hr(k,this.aimYaw))+Math.abs(G-this.aimPitch),at=Math.max(1.2*As,Math.atan2(.45,u));if(H<at){const ht=Math.max(this.gun.def.burst?.1:this.gun.def.fireInterval,.1+(.03+Math.random()*.1)*(1.3-r));this.gun.fire(ht),this.shotsThisPeek++;const mt=(.5+1.6*(1-r)+(v>1?.5:0))*(1-.5*o)*As,kt=new A(-Math.sin(this.aimYaw+ki()*mt*.5)*Math.cos(this.aimPitch),Math.sin(this.aimPitch+ki()*mt*.5),-Math.cos(this.aimYaw+ki()*mt*.5)*Math.cos(this.aimPitch)).normalize();return{origin:a,dir:kt}}}return null}onLostSight(t,e){const n=this.brain,s=n.retreatRate(),r=n.repeekRate();if(this.hpPct<=40&&e.hpPct>=this.hpPct){this.startRetreat(t,e);return}if(s!==null&&s>=.55&&e.hpPct<=65&&this.hpPct>=45){this.intent="chase",this.goTo(this.lastSeen),this.setState("chase",t);return}this.holdPoint=new A(this.lastSeen.x,this.lastSeen.y+this.holdY(),this.lastSeen.z);const o=r!==null&&r>=.55?3.2:1;this.holdUntil=t+o,this.intent=r!==null&&r>=.55?"holdAngle":"brief",this.setState("hold",t)}startRetreat(t,e){const n=new A(e.pos.x,e.pos.y+1.5,e.pos.z);let s=null,r=-1/0;for(let o=0;o<50;o++){const a=Math.random()*Math.PI*2,l=3+Math.random()*8,c=new A(this.pos.x+Math.cos(a)*l,0,this.pos.z+Math.sin(a)*l);if(!Fo(c.x,c.z))continue;const h=new A(c.x,1.5,c.z);if(an(n,h))continue;const u=c.distanceTo(e.pos)*.5-c.distanceTo(this.pos);u>r&&(r=u,s=c)}s&&(this.goTo(s),this.intent="retreat",this.setState("retreat",t))}decideLean(t){if(!this.mech.lean||!t){this.leanWant=0;return}if(an(this.eyeAt(0),t)){this.leanWant=this.state==="combat"&&this.hpPct<60?this.strafeDir>0?.6:-.6:0;return}an(this.eyeAt(1),t)?this.leanWant=1:an(this.eyeAt(-1),t)?this.leanWant=-1:this.leanWant=0}think(t,e,n){const s=this.brain,r=e.headPos();if(this.state==="combat"||this.state==="hold"){const o=this.state==="combat"||this.unseenT<1?r:this.holdPoint||(this.spot?this.spot.look:null);this.decideLean(o)}else this.leanWant=0;if(this.state==="combat"&&this.sees){const o=s.avgFireDelay(),a=s.retreatRate(),l=a!==null&&a<=.3?55:35;if(this.hpPct<=l&&e.hpPct>this.hpPct+15){this.startRetreat(t,e);return}if(o!==null&&o<.4&&this.shotsThisPeek>=3&&this.seeT>1.2){this.startRetreat(t,e);return}return}if(this.state==="hold"&&this.holdPoint&&t>this.holdUntil&&this.intent!=="ambush"){this.holdPoint=null,this.intent="search",this.goTo(this.lastSeenTime>-50?this.lastSeen:this.guessPlayer(t)),this.setState("search",t);return}if(this.state==="retreat"&&this.path.length===0){this.holdPoint=this.lastSeenTime>-50?new A(this.lastSeen.x,this.lastSeen.y+this.holdY(),this.lastSeen.z):null,this.holdUntil=t+2.5,this.intent="holdAngle",this.setState("hold",t);return}if(this.state==="travel"&&this.path.length===0){if(this.tactic==="HOLD"&&this.spot){this.intent="ambush",this.holdPoint=null,this.setState("hold",t);return}this.intent="hunt",this.goTo(this.guessPlayer(t));return}if(this.state==="hold"&&this.intent==="ambush"&&t-this.stateT>20){this.intent="hunt",this.goTo(this.guessPlayer(t)),this.setState("travel",t);return}if(this.state==="search"||this.state==="chase"){this.path.length===0&&(this.intent="hunt",this.goTo(this.guessPlayer(t)),this.setState("travel",t));return}this.state==="travel"&&this.tactic!=="HOLD"&&(this.repathT+=.2,this.repathT>3&&this.intent==="hunt"&&this.goTo(this.guessPlayer(t))),(this.state==="travel"||this.state==="hold"&&this.intent==="ambush"&&t-this.stateT>6)&&this.heardPos&&t-this.heardTime<.3&&(this.intent="hunt",this.goTo(this.heardPos),this.setState("travel",t))}followPath(){for(;this.path.length;){const t=this.path[0],e=t.x-this.pos.x,n=t.z-this.pos.z,s=Math.hypot(e,n);if(s<.45){this.path.shift();continue}return new A(e/s,0,n/s)}return new A}movement(t,e,n,s,r){if(this.state==="combat"){this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.35+Math.random()*.6,this.strafeDir=Math.random()<.5?-1:1);const o=new A(s.x,0,s.z).normalize(),a=new A(-o.z,0,o.x).multiplyScalar(this.strafeDir);let l=0;this.tactic==="RUSH"||n.hpPct<=50?l=r>7?.7:0:r>26?l=.6:r<4&&(l=-.5);const c=this.brain.weaponHabit();n.gun.def.id==="shotgun"||c.n>=30&&c.shotShare>=.35?r<13&&(l=-.9):c.n>=30&&c.rifleAvg>18&&r>10&&this.hpPct>50&&(l=Math.max(l,.5));const h=this.gun.def.id;h==="shotgun"?l=r>5?.9:0:h==="smg"?l=r>10?.7:l:h==="sniper"&&(l=r<16?-.8:0);const u=a.addScaledVector(o,l),d=this.pos.clone().addScaledVector(u.clone().normalize(),.8);return Fo(d.x,d.z)||(this.strafeDir*=-1,this.strafeT=.4),this.unseenT>.8&&(this.setState("search",e),this.goTo(this.lastSeen)),u.lengthSq()>0?u.normalize():u}return this.state==="hold"?new A:this.followPath()}aimTarget(t,e,n,s){if(this.predV=0,this.predConf=0,n){const a=Ne.perceptionLag;let l=this.hist[0];for(const P of this.hist)if(P.t<=t-a)l=P;else break;const c=l.p.clone(),h=this.eye,u=new A(c.x-h.x,0,c.z-h.z).normalize(),d=new A(u.z,0,-u.x),p=l.v.dot(d),{v:g,conf:x}=this.brain.expectedLateral(),m=x*(.45+.55*s);this.predV=g,this.predConf=m;const f=a+.1,T=.1+.25*s,b=(1-m)*p*T+m*g*Pt.walk*.85;c.addScaledVector(d,b*f);const y=l.v.dot(u);c.addScaledVector(u,y*f*T);const R=this.brain.symShare("C"),C=R.total>15&&R.share>.22?.08:0;return Math.abs(l.lean)>.3?(c.x+=l.lx,c.z+=l.lz,c.y+=l.h-.15-Math.abs(l.lean)*.06):c.y+=this.aimHead?l.h-.15:l.h*(.62-C),c}if(this.holdPoint&&(this.state==="hold"||t<this.holdUntil))return this.holdPoint;if(this.state==="hold"&&this.intent==="ambush"&&this.spot){const a=this.eye,l=this.brain.bestContactFrom(this.pos,c=>an(a,c));return l?l.p:this.spot.look}const r=this.eye;if(this.state!=="chase"){const a=this.brain.bestContactFrom(this.pos,l=>l.distanceTo(r)<22&&an(r,l));if(a&&a.w>1.2)return a.p}return Math.hypot(this.vel.x,this.vel.z)>.5?new A(this.pos.x+this.vel.x*3,1.5,this.pos.z+this.vel.z*3):new A(this.pos.x-Math.sin(this.aimYaw)*5,1.5,this.pos.z-Math.cos(this.aimYaw)*5)}holdY(){const t=this.brain.leanRate();return t!==null&&t>.3?1.55:1.3}intentLabel(t){const e={ambush:["pusuda bekliyor","waiting in ambush"],hunt:["seni arıyor","hunting you"],chase:["peşinde","chasing you"],holdAngle:["köşeyi tutuyor","holding the corner"],brief:["köşeyi tutuyor","holding the corner"],retreat:["siper değiştiriyor","repositioning"],search:["son gördüğü yere gidiyor","checking last sighting"],travel:["yerleşiyor","moving into position"]};let n=this.intent;if(this.state==="combat")return t==="tr"?"çatışmada":"engaging";this.state==="travel"&&(n===""||n==="ambush")&&(n="travel");const s=e[n]||e.travel;return t==="tr"?s[0]:s[1]}}class Ax{constructor(){this.pos=new A,this.vel=new A,this.yaw=0,this.pitch=0,this.height=Pt.standHeight,this.grounded=!0,this.crouching=!1,this.sliding=!1,this.slideT=0,this.slideCd=0,this.sprinting=!1,this.coyote=0,this.ads=0,this.hp=Pt.maxHp,this.maxHp=Pt.maxHp,this.alive=!0,this.recoil=0,this.recoilYaw=0,this.guns=[new Os(oi.rifle),new Os(oi.shotgun)],this.cur=0,this.switchT=0,this.bob=0,this.landKick=0,this.sens=.0022,this.airTime=0,this.dashT=0,this.dashCd=0,this.airDashUsed=!1,this.wallrun=!1,this.wallT=0,this.wallN=new A,this.wallCd=0,this.lastWallN=new A,this.roll=0,this.lookDX=0,this.lookDY=0,this.event=null,this.mech={wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!0},this.adsSensMul=.6,this.lean=0,this.leanAmt=0,this.leanX=0,this.leanZ=0,this.justLanded=0,this.fxLand=0,this.fxJump=0}get gun(){return this.guns[this.cur]}reset(){this.pos.copy(Xv),this.vel.set(0,0,0),this.yaw=0,this.pitch=0,this.height=Pt.standHeight,this.crouching=this.sliding=this.sprinting=this.wallrun=!1,this.hp=this.maxHp=Pt.maxHp,this.alive=!0,this.recoil=this.recoilYaw=0,this.ads=0,this.dashT=this.dashCd=0,this.switchT=0,this.lean=this.leanX=this.leanZ=0,this.leanAmt=0,this.roll=0,this.fxLand=this.fxJump=0,this.cur=0;for(const t of this.guns)t.refill()}get eye(){return new A(this.pos.x+this.leanX,this.pos.y+this.height-.12-Math.abs(this.lean)*Si.drop,this.pos.z+this.leanZ)}headPos(){return new A(this.pos.x+this.leanX,this.pos.y+this.height-.15-Math.abs(this.lean)*Si.drop,this.pos.z+this.leanZ)}forward(t=new A){const e=this.pitch+this.recoil*Math.PI/180,n=this.yaw+this.recoilYaw*Math.PI/180,s=Math.cos(e);return t.set(-Math.sin(n)*s,Math.sin(e),-Math.cos(n)*s)}lookScale(){return this.sens*(1-(1-this.adsSensMul)*this.ads)}get hpPct(){return this.hp/this.maxHp*100}horizSpeed(){return Math.hypot(this.vel.x,this.vel.z)}spread(){const t=this.gun.def,e=this.horizSpeed();let n=t.hipSpread+(t.adsSpread-t.hipSpread)*this.ads;return n+=t.moveSpread*Math.min(1,e/Pt.sprint)*(1-.6*this.ads),!this.grounded&&!this.wallrun&&(n+=t.airSpread),(this.sliding||this.wallrun)&&(n+=t.slideSpread*(1-.5*this.ads)),this.crouching&&!this.sliding&&(n*=.8),n}setLoadout(t){this.guns=t.map(e=>new Os(oi[e])),this.cur=0}switchTo(t){return t>=this.guns.length||t===this.cur||this.switchT>0?!1:(this.gun.cancelReload(),this.cur=t,this.switchT=this.gun.def.swapTime??.32,!0)}update(t,e,n){this.event=null;const s=this.lookScale();if(this.yaw-=e.lookX*s,this.pitch-=e.lookY*s,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch)),this.lookDX+=(e.lookX-this.lookDX)*Math.min(1,t*20),this.lookDY+=(e.lookY-this.lookDY)*Math.min(1,t*20),this.recoil=Math.max(0,this.recoil-t*(5+this.recoil*7)),this.recoilYaw*=Math.max(0,1-t*8),this.landKick=Math.max(0,this.landKick-t*4),this.switchT=Math.max(0,this.switchT-t),!this.alive){this.vel.x*=.9,this.vel.z*=.9,this.vel.y-=Pt.gravity*t;const S=pc(this.pos,this.vel,t,Pt.radius,.5,this.grounded,0);this.grounded=S.grounded,this.height=Math.max(.35,this.height-t*3),this.roll+=(.35-this.roll)*Math.min(1,t*3);return}let r=n?0:e.fwd,o=n?0:e.right;const a=Math.hypot(r,o);a>1&&(r/=a,o/=a);const l=Math.sin(this.yaw),c=Math.cos(this.yaw),h=-l*r+c*o,u=-c*r-l*o,d=this.gun.def,p=e.ads&&!this.gun.reloading&&!n&&this.switchT<=0;if(this.ads+=((p?1:0)-this.ads)*Math.min(1,t/(d.adsTime*.45)),this.sprinting=!n&&e.sprint&&r>.3&&!p&&!this.crouching&&this.grounded&&!this.sliding,this.slideCd=Math.max(0,this.slideCd-t),this.dashCd=Math.max(0,this.dashCd-t),this.wallCd=Math.max(0,this.wallCd-t),this.grounded&&(this.airDashUsed=!1,this.lastWallN.set(0,0,0)),!n&&this.mech.dash&&e.dashPressed&&this.dashCd<=0&&!(this.airDashUsed&&!this.grounded)){let S=h,v=u;a<.1&&(S=-l,v=-c);const D=Math.hypot(S,v)||1,N=Math.max(Pt.dashSpeed,this.horizSpeed());this.vel.x=S/D*N,this.vel.z=v/D*N,this.grounded||(this.vel.y=Math.max(this.vel.y,.5),this.airDashUsed=!0),this.dashT=Pt.dashTime,this.dashCd=Pt.dashCooldown,this.wallrun=!1,this.event="dash"}this.dashT>0&&(this.dashT-=t);const g=this.horizSpeed();this.justLanded=Math.max(0,this.justLanded-t);const x=this.grounded&&!this.sliding&&this.slideCd<=0&&g>Pt.walk*.9;if(!n&&this.mech.slide&&x&&(e.crouchPressed||e.crouch&&this.justLanded>0&&g>Pt.walk+1)){this.sliding=!0,this.slideT=Pt.slideTime;const S=Math.min(Pt.maxSpeed,g>=Pt.slideSpeed-.5?this.mech.slideHop?g+Pt.slideBonus:Pt.slideSpeed:Math.max(g,Pt.slideSpeed)),v=g||1;this.vel.x=this.vel.x/v*S,this.vel.z=this.vel.z/v*S,this.sprinting=!1,this.event="slide"}const m=!n&&e.crouch;let f=Pt.standHeight;if(this.sliding?f=Pt.slideHeight:m&&(f=Pt.crouchHeight),f>this.height&&fr(this.pos.x,this.pos.y,this.pos.z,Pt.radius,f)&&(f=this.height),this.crouching=!this.sliding&&f<Pt.standHeight-.1,this.height+=(f-this.height)*Math.min(1,t*14),this.mech.wallrun&&!this.grounded&&!this.wallrun&&!n&&this.airTime>.06&&r>.2&&this.wallCd<=0&&this.horizSpeed()>5){const S=dc(this.pos.x,this.pos.y,this.pos.z,Pt.radius);if(S&&!S.equals(this.lastWallN)){const v=this.vel.x*S.x+this.vel.z*S.z,D=this.vel.x-v*S.x,N=this.vel.z-v*S.z,k=Math.hypot(D,N);if(k>2.5){const G=Math.min(Pt.maxSpeed,Math.max(k,Pt.wallrunMinSpeed));this.vel.x=D/k*G,this.vel.z=N/k*G,this.vel.y=Math.min(2.4,Math.max(this.vel.y,1.2)),this.wallrun=!0,this.wallT=Pt.wallrunTime,this.wallN.copy(S),this.lastWallN.copy(S),this.sliding=!1,this.airDashUsed=!1,this.event="wallrun"}}}if(this.grounded?this.coyote=Pt.coyote:this.coyote-=t,!n&&e.jumpPressed){if(this.wallrun){const S=this.horizSpeed();this.vel.x=this.vel.x/(S||1)*S*.95+this.wallN.x*Pt.wallJumpOut,this.vel.z=this.vel.z/(S||1)*S*.95+this.wallN.z*Pt.wallJumpOut,this.vel.y=Pt.wallJumpUp,this.wallrun=!1,this.wallCd=.25,this.event="walljump"}else if(this.coyote>0){if(this.vel.y=Pt.jumpVel,this.coyote=0,this.grounded=!1,this.sliding&&(this.sliding=!1,this.slideCd=.12,!this.mech.slideHop)){const S=this.horizSpeed();S>Pt.sprint&&(this.vel.x*=Pt.sprint/S,this.vel.z*=Pt.sprint/S)}this.event="jump",this.fxJump=1}}if(this.wallrun){this.wallT-=t;const S=dc(this.pos.x,this.pos.y,this.pos.z,Pt.radius+.1,1);this.wallT<=0||!S||!S.equals(this.wallN)||r<=0||this.grounded?(this.wallrun=!1,this.wallCd=.35):(this.vel.y-=Pt.wallrunGravity*t,this.vel.x-=this.wallN.x*2*t,this.vel.z-=this.wallN.z*2*t)}else if(this.sliding){this.slideT-=t;const S=this.horizSpeed(),v=Math.max(0,S-Pt.slideFriction*t*(1+S*.12));S>0&&(this.vel.x*=v/S,this.vel.z*=v/S),this.vel.x+=h*t*7,this.vel.z+=u*t*7,(this.slideT<=0||v<Pt.crouch)&&(this.sliding=!1,this.slideCd=Pt.slideCooldown)}else if(!(this.dashT>0)){let S=Pt.walk;this.sprinting&&(S=Pt.sprint),this.crouching&&(S=Pt.crouch),this.ads>.5&&(S=Math.min(S,Pt.ads)),this.gun.reloading&&!this.sprinting&&(S*=.92),S*=1-(1-Si.moveMul)*Math.abs(this.lean);const v=this.horizSpeed();if(this.grounded)if(v>S+.3){const D=Math.max(S,v-Pt.overspeedDecel*t*(a>0?1:2.5));let N=this.vel.x/v,k=this.vel.z/v;if(a>0){N+=h*t*6,k+=u*t*6;const G=Math.hypot(N,k)||1;N/=G,k/=G}this.vel.x=N*D,this.vel.z=k*D}else{const D=h*S,N=u*S,k=(a>0?Pt.groundAccel:Pt.friction*6)*t,G=D-this.vel.x,tt=N-this.vel.z,X=Math.hypot(G,tt);X<=k?(this.vel.x=D,this.vel.z=N):(this.vel.x+=G/X*k,this.vel.z+=tt/X*k)}else if(a>0){this.vel.x+=h*Pt.airAccel*t,this.vel.z+=u*Pt.airAccel*t;const D=this.horizSpeed(),N=Math.max(v,S);D>N&&(this.vel.x*=N/D,this.vel.z*=N/D)}}this.wallrun||(this.vel.y-=Pt.gravity*t);const T=this.horizSpeed();T>Pt.maxSpeed&&(this.vel.x*=Pt.maxSpeed/T,this.vel.z*=Pt.maxSpeed/T);const b=!this.grounded,y=this.vel.y,R=pc(this.pos,this.vel,t,Pt.radius,this.height,this.grounded,Pt.stepHeight);this.grounded=R.grounded,this.grounded&&(this.wallrun=!1),this.grounded&&b&&this.airTime>.2&&(this.justLanded=.15),this.grounded&&b&&y<-4&&(this.landKick=Math.min(1,-y/14),this.fxLand=Math.max(this.fxLand,Math.min(1,(-y-3)/11)),this.event||(this.event="land")),this.grounded?this.airTime=0:this.airTime+=t;const C=this.mech.lean&&!n&&this.grounded&&!this.sliding&&!this.sprinting?e.lean:0;this.lean+=(C-this.lean)*Math.min(1,t*Si.speed),Math.abs(this.lean)<.002&&C===0&&(this.lean=0);{const S=Math.cos(this.yaw),v=-Math.sin(this.yaw);let D=Si.offset*this.lean;if(D!==0){const N=Math.sign(D),k=new A(S*N,0,v*N),G=this.pos.y+this.height-.12-Math.abs(this.lean)*Si.drop;for(const tt of[G,G-.35]){const X=fc(new A(this.pos.x,tt,this.pos.z),k,Math.abs(D)+.2);X&&(D=N*Math.min(Math.abs(D),Math.max(0,X.t-.2)))}}this.leanAmt=Math.abs(D)<Math.abs(this.leanAmt)||Math.sign(D)!==Math.sign(this.leanAmt)?D:this.leanAmt+(D-this.leanAmt)*Math.min(1,t*18),this.leanX=S*this.leanAmt,this.leanZ=v*this.leanAmt}let P=-this.lean*Si.roll;if(this.sliding&&(P=-.07),this.wallrun){const S=Math.cos(this.yaw),v=-Math.sin(this.yaw);P=(this.wallN.x*S+this.wallN.z*v)*.16}this.roll+=(P-this.roll)*Math.min(1,t*9);const I=this.horizSpeed();this.grounded&&!this.sliding&&I>.5&&(this.bob+=t*I*1.35),this.wallrun&&(this.bob+=t*I*1.5)}}const Fd="gozcu.rekor.v1";function Od(){try{return JSON.parse(localStorage.getItem(Fd)||"{}")}catch{return{}}}const Rs={min:new A,max:new A};function Rx(){return Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(2*Math.PI*Math.random())}function zu(i,t){if(t<=i.falloffStart)return 1;if(t>=i.falloffEnd)return i.minDmgMul;const e=(t-i.falloffStart)/(i.falloffEnd-i.falloffStart);return 1+(i.minDmgMul-1)*e}class Cx{constructor(t,e,n,s){this.brain=t,this.view=e,this.sfx=n,this.ev=s,this.player=new Ax,this.phase="menu",this.phaseT=0,this.roundT=0,this.round=0,this.pScore=0,this.bScore=0,this.timeScale=1,this.slowT=0,this.map="avlu",this.mode="classic",this.loadout=["rifle","shotgun"],this.lives=3,this.roundWeapon="rifle",this.stats=this.freshStats(),this.death=null,this.roundBShots=0,this.roundBHits=0,this.symT=0,this.laneDone=!1,this.pSees=!1,this.pUnseenT=99,this.fireDelayStart=null,this.retreatCheck=null,this.stepT=0,this.hearT=0,this.stride=0,this.lastCount=-1,this.lastInsights=!1,this.bot=new Ex(t)}freshStats(){return{pShots:0,pHits:0,pHeads:0,bShots:0,bHits:0,roundsBotHitRate:[]}}setMap(t){this.map=t,Rd(t),this.brain.setMap(t),this.view.buildMap()}get endless(){return uc.find(t=>t.id===this.mode).endless}startMatch(t=this.map,e=this.mode,n=this.loadout){t!==this.map&&this.setMap(t),this.mode=e,this.loadout=n,this.lives=3,this.round=0,this.pScore=this.bScore=0,this.stats=this.freshStats(),this.nextRound()}nextRound(){this.round++,this.mode==="rotation"?(this.roundWeapon=Qo[Math.floor(Math.random()*Qo.length)],this.player.setLoadout([this.roundWeapon]),this.bot.gun=new Os(oi[this.roundWeapon])):(this.player.setLoadout(this.loadout),this.bot.gun=new Os(oi.rifle)),this.brain.modeBonus=this.mode==="streak"?this.pScore*.07:this.mode==="lives"?this.pScore*.04:null,this.player.reset(),this.bot.reset(0),this.mode==="oneshot"&&(this.player.hp=this.player.maxHp=1,this.bot.hp=this.bot.maxHp=1),this.view.resetRound(),this.roundT=0,this.laneDone=!1,this.symT=0,this.pSees=!1,this.pUnseenT=99,this.fireDelayStart=null,this.retreatCheck=null,this.death=null,this.roundBShots=this.roundBHits=0,this.timeScale=1,this.setPhase("countdown"),this.lastCount=-1,this.ev.roundStart(this.round)}setPhase(t){this.phase=t,this.phaseT=0}get frozen(){return this.phase!=="live"}step(t,e){if(this.phase==="menu"||this.phase==="matchEnd")return;this.phaseT+=t,this.slowT>0&&(this.slowT-=t,this.slowT<=0&&(this.timeScale=1));const n=t*this.timeScale;if(this.phase==="countdown"){const a=Math.ceil(Hi.countdown-this.phaseT);a!==this.lastCount&&(this.lastCount=a,a>0&&(this.ev.countdown(a),this.sfx.beep(!1))),this.phaseT>=Hi.countdown&&(this.setPhase("live"),this.ev.countdown(0),this.sfx.beep(!0))}const s=this.player;switch(s.update(n,e,this.frozen),s.event){case"slide":this.sfx.slide();break;case"dash":this.sfx.dash();break;case"wallrun":this.sfx.slide();break;case"walljump":case"jump":this.sfx.jump();break;case"land":this.sfx.land();break}const r=Math.floor(s.bob/Math.PI);if(r!==this.stride&&(this.stride=r,s.alive&&(s.grounded||s.wallrun))){const a=s.crouching?.3:s.ads>.5?.45:s.sprinting?1:.7;this.sfx.step(null,s.wallrun?"concrete":this.stepKind(s.pos),a)}for(let a=0;a<s.guns.length;a++)a===s.cur?s.guns[a].update(n):s.guns[a].cooldown=Math.max(0,s.guns[a].cooldown-n);if(this.phase==="live"&&s.alive){if(e.weaponSlot>=0){const c=e.weaponSlot===2?1-s.cur:e.weaponSlot;s.switchTo(c)&&this.sfx.swap()}e.reloadPressed&&s.switchT<=0&&s.gun.startReload()&&this.sfx.reload(s.gun.def.id);const a=s.gun.def,l=s.gun;a.burst?(e.firePressed&&l.burstLeft===0&&s.switchT<=0&&(l.canFire()?l.burstLeft=a.burst:this.playerFire()),l.burstLeft>0&&l.cooldown<=0&&(l.ammo<=0||l.reloading?l.burstLeft=0:(l.burstLeft--,this.playerFire(l.burstLeft>0?a.burstGap:a.fireInterval)))):(a.auto&&e.fireHeld||e.firePressed)&&s.switchT<=0&&this.playerFire(),this.roundT+=n}const o=this.bot.update(n,this.roundT,s,this.frozen||!s.alive);if(this.bot.moveEvent&&this.bot.pos.distanceTo(s.pos)<25){const a=this.bot.pos.clone().setY(.3);this.bot.moveEvent==="dash"?this.sfx.dashAt(a):this.sfx.slideAt(a)}if(this.bot.moveEvent=null,o&&this.phase==="live"&&this.botFire(o.origin,o.dir),this.phase==="live"){this.observe(n);const a=Math.hypot(this.bot.vel.x,this.bot.vel.z);if(this.stepT-=n,this.bot.alive&&a>2.5&&this.stepT<=0&&(this.stepT=a>6?.3:.42,this.bot.pos.distanceTo(s.pos)<24)){const l=this.bot.pos.clone();l.y+=.2;const c=!an(s.eye,this.bot.headCenter());this.sfx.step(l,this.stepKind(this.bot.pos),a>6?1:.7,c)}if(this.roundT>=Hi.roundTime){const l=s.hp>this.bot.hp?!0:s.hp<this.bot.hp?!1:null;this.endRound(l,"time")}}if(this.phase==="roundEnd"&&this.phaseT>=Hi.roundEnd+(this.lastInsights?1.2:0)+(this.death?.8:0))if(this.matchOver()){this.setPhase("matchEnd"),this.brain.endMatch(),this.brain.modeBonus=null;const a=this.endless,l=Od(),c=l[this.mode]||0,h=a&&this.pScore>c;if(h){l[this.mode]=this.pScore;try{localStorage.setItem(Fd,JSON.stringify(l))}catch{}}this.ev.matchEnd(a?this.pScore>0:this.pScore>this.bScore,this.stats,{mode:this.mode,endless:a,score:this.pScore,best:Math.max(c,this.pScore),newRecord:h})}else this.nextRound()}stepKind(t){for(const e of Ei)if(!(t.y<.1||Math.abs(e.max.y-t.y)>.12)&&!(t.x<e.min.x-.3||t.x>e.max.x+.3||t.z<e.min.z-.3||t.z>e.max.z+.3))return e.style==="ink"?"metal":e.style==="low"?"wood":"concrete";return this.view.look==="tactical"&&t.y<.1&&px(this.map,t.x,t.z)>.5?"wet":"concrete"}matchOver(){return this.mode==="streak"?this.bScore>0:this.mode==="lives"?this.lives<=0:this.pScore>=Hi.winRounds||this.bScore>=Hi.winRounds}endRound(t,e){if(this.phase!=="live")return;this.setPhase("roundEnd"),t===!0?this.pScore++:t===!1&&(this.bScore++,this.lives--);const n=this.bot,s=t===!1?1:t===null?.5:n.dmgDealt/Math.max(1,n.dmgDealt+n.dmgTaken)*.6;this.brain.rewardTactic(n.tactic,s),this.brain.endRound(t),this.stats.roundsBotHitRate.push(this.roundBShots?this.roundBHits/this.roundBShots:0);const r=this.brain.freshInsights(2);this.lastInsights=r.length>0,this.slowT=e==="time"?0:1.1,this.timeScale=e==="time"?1:.25,this.sfx.sting(t!==!1),this.ev.roundEnd({round:this.round,playerWon:t,reason:e,tactic:n.tactic,lane:n.lane,insights:r,pScore:this.pScore,bScore:this.bScore,death:e==="death"?this.death:null})}playerFire(t){const e=this.player,n=e.gun,s=n.def;if(!n.canFire()){n.ammo===0&&!n.reloading&&n.cooldown<=0&&(this.sfx.dry(),n.startReload()&&this.sfx.reload(s.id));return}n.fire(t),this.stats.pShots++;const r=e.eye.add(this.view.eyeOffset),o=e.forward(),a=e.spread()*Math.PI/180,l=this.bot;this.brain.recordWeaponUse(s.id,r.distanceTo(l.pos)),e.recoil+=s.recoil*(1-.4*e.ads)*(.85+Math.random()*.3),e.recoilYaw+=Rx()*s.recoilYaw*(1-.4*e.ads),this.view.muzzleFlash(s.id),this.view.punch(s.recoil,e.ads),this.view.addShake(s.id==="shotgun"?.4:s.id==="sniper"?.35:.06),this.sfx.shot(void 0,s.id),this.sfx.shell(s.id),this.brain.setWeapon(s.id),this.bot.hear(e.pos,1.5,this.roundT),this.fireDelayStart!==null&&(this.brain.recordFireDelay(this.roundT-this.fireDelayStart),this.fireDelayStart=null);const c=new A(0,1,0),h=new A().crossVectors(o,c).normalize(),u=new A().crossVectors(h,o).normalize();let d=0,p=!1,g=null;const x=this.view.muzzleWorld(e.ads);for(let m=0;m<s.pellets;m++){const f=o.clone(),T=Math.random()*Math.PI*2,b=Math.sqrt(Math.random())*Math.tan(a/2);f.addScaledVector(h,Math.cos(T)*b).addScaledVector(u,Math.sin(T)*b).normalize();const y=fc(r,f,s.range);let R=y?y.t:s.range,C=null;if(l.alive){const I=gu(r,f,l.headCenter(),Ne.headR,R);I!==null&&(C="head",R=I),Rs.min.set(l.pos.x-Ne.radius,l.pos.y,l.pos.z-Ne.radius),Rs.max.set(l.pos.x+Ne.radius,l.bodyTop(),l.pos.z+Ne.radius);const S=ta(r,f,Rs,R);S&&S.t<R&&(C="body",R=S.t)}const P=r.clone().addScaledVector(f,R);if((m<3||s.pellets===1)&&this.view.tracer(x,P,!1),C){const I=(C==="head"?s.headDmg:s.bodyDmg)*zu(s,R);d+=I,C==="head"&&(p=!0),g=P,m<4&&this.view.impact(P,null,!0)}else y&&(this.view.impact(P,y.normal,!1,m<3),m===0&&P.distanceTo(l.pos)<6&&this.sfx.impact(P))}if(d>0&&g){const m=this.mode==="oneshot"?Math.max(1,Math.round(d)):Math.round(d);l.hp-=m,l.dmgTaken+=m,this.stats.pHits++,p&&this.stats.pHeads++,this.view.botHit(o,p,l.yaw,Math.min(1.6,.5+m/40));const f=l.hp<=0;this.sfx.hit(f,p),this.ev.hitMarker(f,p),this.ev.damageNumber(g,m,p,f),l.hear(e.pos,.6,this.roundT),l.onHit(this.roundT),f&&(l.alive=!1,this.endRound(!0,"kill"))}n.ammo===0&&n.startReload()&&this.sfx.reload(s.id)}botFire(t,e){const n=this.player,s=this.bot,r=s.gun.def;this.stats.bShots++,this.roundBShots++,this.sfx.shot(t,r.id==="sniper"?"bot-sniper":"bot");const o=fc(t,e,r.range);let a=o?o.t:r.range,l=null;const c=n.headPos(),h=gu(t,e,c,.2,a);h!==null&&(l="head",a=h),Rs.min.set(n.pos.x-.32,n.pos.y,n.pos.z-.32),Rs.max.set(n.pos.x+.32,n.pos.y+n.height-.33,n.pos.z+.32);const u=ta(t,e,Rs,a);u&&u.t<a&&(l="body",a=u.t);const d=t.clone().addScaledVector(e,a),p=t.clone().add(new A(-Math.sin(s.aimYaw-.35)*.5,-.12,-Math.cos(s.aimYaw-.35)*.5));if(this.view.tracer(this.view.botMuzzle()??p,d,!0),l&&n.alive){let g=Math.round((l==="head"?r.headDmg:r.bodyDmg)*zu(r,a));r.pellets>1&&(g=Math.round(g*r.pellets*Math.max(.15,Math.min(.85,1.1-a/14)))),n.hp=Math.max(0,n.hp-g),s.dmgDealt+=g,this.stats.bHits++,this.roundBHits++,this.sfx.hurt(l==="head"),this.view.addShake(l==="head"?.7:.45);const x=Math.atan2(-(s.pos.x-n.pos.x),-(s.pos.z-n.pos.z));this.ev.damaged(x-n.yaw,n.hp),n.hp<=65&&n.hp>0&&!this.retreatCheck&&(this.retreatCheck={t:this.roundT,d:n.pos.distanceTo(s.pos)}),n.hp<=0&&(n.alive=!1,this.death={dist:t.distanceTo(n.pos),head:l==="head",predV:s.predV,predConf:s.predConf,botHp:Math.max(0,s.hp)},this.endRound(!1,"death"))}else{o&&this.view.impact(d,o.normal,!1);const x=new A().subVectors(n.eye,t).dot(e);if(x>0&&x<a+1){const m=t.clone().addScaledVector(e,x);m.distanceTo(n.eye)<1.6&&this.sfx.whiz(m)}}}observe(t){const e=this.player,n=this.bot,s=this.brain;if(!e.alive||!n.alive)return;s.setWeapon(e.gun.def.id);const r=this.roundT<10?0:this.roundT<25?1:2;if(s.recordPosition(e.pos.x,e.pos.z,r,t),!this.laneDone&&e.pos.z<9&&(this.laneDone=!0,s.recordLane(Yc(e.pos.x))),n.sees){if(this.symT+=t,this.symT>=.15){this.symT=0;let p;if(!e.grounded&&!e.wallrun)p="J";else if(e.sliding||e.crouching)p="C";else{const g=e.pos.x-n.pos.x,x=e.pos.z-n.pos.z,m=Math.hypot(g,x)||1,f=e.vel.x*(x/m)+e.vel.z*(-g/m);p=f<-1.8?"L":f>1.8?"R":"S"}s.pushSym(p)}}else this.symT=.1;const o=e.eye,a=n.headCenter(),l=new A().subVectors(a,o),c=l.length(),d=e.forward().dot(l.clone().divideScalar(c))>Math.cos(40*Math.PI/180)&&an(o,a);if(d&&!this.pSees&&this.pUnseenT>1.5&&(this.fireDelayStart=this.roundT),d?this.pUnseenT=0:this.pUnseenT+=t,this.pSees=d,this.fireDelayStart!==null&&this.roundT-this.fireDelayStart>2.5&&(this.fireDelayStart=null),this.retreatCheck&&this.roundT-this.retreatCheck.t>1.4){const p=e.pos.distanceTo(n.pos),g=p-this.retreatCheck.d>1.8||!n.sees&&p>this.retreatCheck.d+.3;s.recordRetreat(g),this.retreatCheck=null}this.hearT-=t,this.hearT<=0&&(e.sprinting||e.sliding||e.wallrun||e.dashT>0)&&e.pos.distanceTo(n.pos)<Ne.hearSprint&&(this.hearT=.5,n.hear(e.pos,2,this.roundT))}}const sa=[{id:"forward",tr:"İleri",en:"Forward",def:"KeyW"},{id:"back",tr:"Geri",en:"Back",def:"KeyS"},{id:"left",tr:"Sol",en:"Left",def:"KeyA"},{id:"right",tr:"Sağ",en:"Right",def:"KeyD"},{id:"jump",tr:"Zıpla / duvardan sıçra",en:"Jump / wall-jump",def:"Space"},{id:"crouch",tr:"Eğil / kay",en:"Crouch / slide",def:"KeyC"},{id:"sprint",tr:"Koş",en:"Sprint",def:"ShiftLeft"},{id:"dash",tr:"Atılma (dash)",en:"Dash",def:"KeyF"},{id:"leanL",tr:"Sola yat",en:"Lean left",def:"KeyQ"},{id:"leanR",tr:"Sağa yat",en:"Lean right",def:"KeyE"},{id:"fire",tr:"Ateş",en:"Fire",def:"Mouse0"},{id:"ads",tr:"Nişan al",en:"Aim",def:"Mouse2"},{id:"reload",tr:"Doldur",en:"Reload",def:"KeyR"},{id:"weapon1",tr:"Tüfek",en:"Rifle",def:"Digit1"},{id:"weapon2",tr:"Pompalı",en:"Shotgun",def:"Digit2"},{id:"panel",tr:"Nöbetçi göstergesi",en:"Sentinel panel",def:"KeyG"}],Bd="gozcu.tuslar.v1";function Hd(){const i={};for(const t of sa)i[t.id]=t.def;return i}function Px(){const i=Hd();try{const t=JSON.parse(localStorage.getItem(Bd)||"{}");for(const e of sa)typeof t[e.id]=="string"&&(i[e.id]=t[e.id])}catch{}return i}function ku(i){try{localStorage.setItem(Bd,JSON.stringify(i))}catch{}}function ol(i,t){const e={Mouse0:["Sol tık","LMB"],Mouse1:["Orta tık","MMB"],Mouse2:["Sağ tık","RMB"],Mouse3:["Fare 4","Mouse 4"],Mouse4:["Fare 5","Mouse 5"]};return e[i]?t==="tr"?e[i][0]:e[i][1]:i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):i.startsWith("Numpad")?"Num "+i.slice(6):{Space:"Space",ShiftLeft:"L-Shift",ShiftRight:"R-Shift",ControlLeft:"L-Ctrl",ControlRight:"R-Ctrl",AltLeft:"L-Alt",AltRight:"R-Alt",Tab:"Tab",CapsLock:"Caps",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",Enter:"Enter"}[i]||i}const vc=[{id:"raw",name:"Nöbetçi",yaw:0},{id:"cs2",name:"CS2 / CS:GO",yaw:.022},{id:"apex",name:"Apex Legends",yaw:.022},{id:"valorant",name:"Valorant",yaw:.07},{id:"ow2",name:"Overwatch 2",yaw:.0066},{id:"cod",name:"Call of Duty (MW / Warzone)",yaw:.0066}];function Vd(){return{fwd:0,right:0,sprint:!1,crouch:!1,crouchPressed:!1,jumpPressed:!1,firePressed:!1,fireHeld:!1,ads:!1,reloadPressed:!1,dashPressed:!1,weaponSlot:-1,lean:0,lookX:0,lookY:0}}class Lx{constructor(t){this.el=t,this.down=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.locked=!1,this.wheel=0,this.binds=Px(),this.modes={crouchToggle:!1,adsToggle:!1,leanToggle:!1,autoSprint:!1},this.crouchOn=!1,this.adsOn=!1,this.leanOn=0,this.leanLast=0,this.capture=null,this.onKey=null,window.addEventListener("keydown",n=>{if(this.capture){n.preventDefault();const s=this.capture;this.capture=null,s(n.code);return}this.locked&&!["F11","F12"].includes(n.code)&&n.preventDefault(),n.repeat||this.press(n.code),this.down.add(n.code)}),window.addEventListener("keyup",n=>this.down.delete(n.code)),window.addEventListener("blur",()=>this.down.clear());const e=n=>{const s="Mouse"+n.button;if(this.capture){n.preventDefault();const r=this.capture;this.capture=null,r(s);return}this.locked&&(n.preventDefault(),this.press(s),this.down.add(s))};window.addEventListener("mousedown",e),window.addEventListener("mouseup",n=>this.down.delete("Mouse"+n.button)),t.addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("wheel",n=>{this.locked&&Math.abs(n.deltaY)>5&&(this.wheel=1)}),window.addEventListener("mousemove",n=>{this.locked&&(Math.abs(n.movementX)>600||Math.abs(n.movementY)>600||(this.mouseDX+=n.movementX,this.mouseDY+=n.movementY))}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked||this.down.clear()})}press(t){t===this.binds.leanL?this.leanLast=-1:t===this.binds.leanR&&(this.leanLast=1),this.pressed.add(t),this.onKey?.(t)}held(t){return this.down.has(this.binds[t])}hit(t){return this.pressed.has(this.binds[t])}resetToggles(){this.crouchOn=this.adsOn=!1,this.leanOn=0}requestLock(){try{const t=this.el.requestPointerLock({unadjustedMovement:!0});t&&t.catch&&t.catch(()=>this.el.requestPointerLock())}catch{this.el.requestPointerLock()}}sample(){const t=this.modes;t.crouchToggle&&this.hit("crouch")&&(this.crouchOn=!this.crouchOn),t.adsToggle&&this.hit("ads")&&(this.adsOn=!this.adsOn),t.leanToggle&&(this.hit("leanL")&&(this.leanOn=this.leanOn===-1?0:-1),this.hit("leanR")&&(this.leanOn=this.leanOn===1?0:1));const e=(this.held("forward")?1:0)-(this.held("back")?1:0),n=this.held("leanL"),s=this.held("leanR"),r=n&&s?this.leanLast||0:s?1:n?-1:0,o={fwd:e,right:(this.held("right")?1:0)-(this.held("left")?1:0),sprint:t.autoSprint?e>0:this.held("sprint"),crouch:t.crouchToggle?this.crouchOn:this.held("crouch"),crouchPressed:this.hit("crouch"),jumpPressed:this.hit("jump"),firePressed:this.hit("fire"),fireHeld:this.held("fire"),ads:t.adsToggle?this.adsOn:this.held("ads"),reloadPressed:this.hit("reload"),dashPressed:this.hit("dash"),weaponSlot:this.hit("weapon1")?0:this.hit("weapon2")?1:this.wheel?2:-1,lean:t.leanToggle?this.leanOn:r,lookX:this.mouseDX,lookY:this.mouseDY};return this.pressed.clear(),this.wheel=0,this.mouseDX=this.mouseDY=0,o}}function Dx(){try{const t=new URLSearchParams(location.search).get("lang");if(t==="en"||t==="tr")return t;const e=localStorage.getItem("gozcu.lang");if(e==="en"||e==="tr")return e}catch{}return(document.referrer||"").includes("/en/")?"en":(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en"}let oe=Dx();function Gd(i){oe=i,document.documentElement.lang=i;try{localStorage.setItem("gozcu.lang",i)}catch{}}const Et=(i,t)=>oe==="tr"?i:t,Wd=(()=>{try{const i=new URLSearchParams(location.search).get("api");if(i&&/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(i))return i}catch{}return"https://api.kheshig.studio"})();async function Ix(i){const t=await fetch(`${Wd}/v1/scores?game=nobetci&mode=${encodeURIComponent(i)}`),e=await t.json();if(!t.ok||!e.ok)throw new Error(e.message||"hata");return e.scores}async function Ux(i){const t=await fetch(`${Wd}/v1/scores`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({game:"nobetci",...i})}),e=await t.json().catch(()=>({}));if(!t.ok||!e.ok)throw new Error(e.message||"Gönderilemedi.");return e.rank}function Fu(){try{return localStorage.getItem("gozcu.isim")||""}catch{return""}}function Nx(i){try{localStorage.setItem("gozcu.isim",i)}catch{}}const rt=i=>document.getElementById(i),Xd={all:{wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!0},tactical:{wallrun:!1,dash:!1,slide:!1,slideHop:!1,lean:!0},cod:{wallrun:!1,dash:!1,slide:!0,slideHop:!1,lean:!1},movement:{wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!1}};function Yd(i){const t=vc.find(e=>e.id===i.sensGame)||vc[0];return t.yaw===0?.0022*i.sensNum:t.yaw*i.sensNum*Math.PI/180}function zx(){const i={sensGame:"raw",sensNum:1,dpi:800,adsMul:.6,mech:{...Xd.all},modes:{crouchToggle:!1,adsToggle:!1,leanToggle:!1,autoSprint:!1},learn:"normal",mode:"classic",w1:"rifle",w2:"shotgun",ch:{color:"#16150f",size:9,gap:6,thick:2,dot:!1,dynamic:!0,outline:!0},fov:103,volume:.7,shake:1,ambience:.6,live:!0,look:"tactical",lookV:2,quality:"high",scale:1,autoRes:!0,fps:!1,map:"avlu",difficulty:"normal"};try{const t=JSON.parse(localStorage.getItem("gozcu.ayar")||"{}");return typeof t.sens=="number"&&t.sensNum===void 0&&(t.sensNum=t.sens),t.fov!==void 0&&t.fov<90&&t.mech===void 0&&(t.fov=103),delete t.sens,t.lookV!==2&&delete t.look,t.lookV=2,{...i,...t,mech:{...i.mech,...t.mech||{}},modes:{...i.modes,...t.modes||{}},ch:{...i.ch,...t.ch||{}}}}catch{return i}}function Mn(i){try{localStorage.setItem("gozcu.ayar",JSON.stringify(i))}catch{}}class kx{constructor(t,e){this.brain=t,this.settings=e,this.hitT=0,this.dmgT=0,this.msgT=0,this.liveT=0,this.onPlay=()=>{},this.onResume=()=>{},this.onSettings=()=>{},this.onReset=()=>{},this.onMenu=()=>{},this.fillSelects=()=>{},this.pending=null,this.lastSent="",this.input=null,this.applyTexts(),rt("btn-play").onclick=()=>this.onPlay(),rt("btn-again").onclick=()=>this.onPlay(),rt("btn-notebook").onclick=()=>this.openNotebook(),rt("btn-notebook2").onclick=()=>this.openNotebook(),rt("btn-settings").onclick=()=>this.show("settings",!0),rt("btn-lang").onclick=()=>{Gd(oe==="tr"?"en":"tr"),this.applyTexts(),rt("set-sensgame").options[0].textContent=Et("Nöbetçi (kendi)","Nöbetçi (native)")},rt("nb-close").onclick=()=>this.show("notebook",!1),rt("set-close").onclick=()=>this.show("settings",!1),rt("btn-menu").onclick=()=>this.onMenu(),rt("pause").onclick=()=>this.onResume(),rt("nb-reset").onclick=()=>{confirm(Et("Nöbetçi seni unutacak. Emin misin?","The Sentinel will forget you. Are you sure?"))&&(this.onReset(),this.renderNotebook())};const n=(v,D,N)=>{const k=rt(v);k.value=String(this.settings[D]);const G=rt(v+"-v");G.textContent=N(Number(k.value)),k.oninput=()=>{this.settings[D]=Number(k.value),G.textContent=N(Number(k.value)),Mn(this.settings),this.onSettings(this.settings)}};n("set-fov","fov",v=>`${v}°`),n("set-adsmul","adsMul",v=>`×${v.toFixed(2)}`);const s=rt("set-sensgame");s.innerHTML=vc.map(v=>`<option value="${v.id}">${v.id==="raw"?Et("Nöbetçi (kendi)","Nöbetçi (native)"):v.name}</option>`).join(""),s.value=this.settings.sensGame;const r=rt("set-sensnum"),o=rt("set-dpi");r.value=String(this.settings.sensNum),o.value=String(this.settings.dpi);const a=()=>{const v=Yd(this.settings),D=2*Math.PI/v/Math.max(1,this.settings.dpi)*2.54;rt("set-cm").textContent=`${D.toFixed(1)} cm/360°`,rt("set-sens-info").textContent=`${(v*180/Math.PI).toFixed(4)}°/${Et("sayım","count")}`},l=()=>{this.settings.sensGame=s.value;const v=Number(r.value);v>0&&(this.settings.sensNum=v);const D=Number(o.value);D>=100&&(this.settings.dpi=D),a(),Mn(this.settings),this.onSettings(this.settings)};s.onchange=l,r.oninput=l,o.oninput=l,a();const c=["wallrun","dash","slide","slideHop","lean"],h=["crouchToggle","adsToggle","leanToggle","autoSprint"],u=()=>{for(const v of c)rt("mech-"+v).checked=this.settings.mech[v];for(const v of h)rt("mode-"+v).checked=this.settings.modes[v]};for(const v of c)rt("mech-"+v).onchange=D=>{this.settings.mech[v]=D.target.checked,Mn(this.settings),this.onSettings(this.settings),this.renderControlsList()};for(const v of h)rt("mode-"+v).onchange=D=>{this.settings.modes[v]=D.target.checked,Mn(this.settings),this.onSettings(this.settings)};document.querySelectorAll("[data-preset]").forEach(v=>{v.onclick=()=>{this.settings.mech={...Xd[v.dataset.preset]},u(),Mn(this.settings),this.onSettings(this.settings),this.renderControlsList()}}),u();const d=rt("set-learn");d.value=this.settings.learn,d.onchange=()=>{this.settings.learn=d.value,Mn(this.settings),this.onSettings(this.settings)};const p=()=>{Mn(this.settings),this.applyCrosshair()},g=rt("ch-color");g.value=this.settings.ch.color,g.onchange=()=>{this.settings.ch.color=g.value,p()};for(const v of["size","gap","thick"]){const D=rt("ch-"+v);D.value=String(this.settings.ch[v]),rt("ch-"+v+"-v").textContent=`${D.value}px`,D.oninput=()=>{this.settings.ch[v]=Number(D.value),rt("ch-"+v+"-v").textContent=`${D.value}px`,p()}}for(const v of["dot","dynamic","outline"]){const D=rt("ch-"+v);D.checked=this.settings.ch[v],D.onchange=()=>{this.settings.ch[v]=D.checked,p()}}this.applyCrosshair();const x=()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})};for(const v of["btn-fs","btn-fs2"])rt(v).onclick=D=>{D.stopPropagation(),x()};document.addEventListener("fullscreenchange",()=>this.applyTexts()),rt("btn-set2").onclick=v=>{v.stopPropagation(),this.show("settings",!0)},rt("btn-keys").onclick=()=>this.openKeys(),rt("btn-keys2").onclick=v=>{v.stopPropagation(),this.openKeys()},rt("keys-close").onclick=()=>{this.input&&(this.input.capture=null),this.show("keys",!1),this.renderControlsList()},n("set-vol","volume",v=>`${Math.round(v*100)}%`),n("set-shake","shake",v=>v<=0?Et("Kapalı","Off"):`${Math.round(v*100)}%`),n("set-amb","ambience",v=>v<=0?Et("Kapalı","Off"):`${Math.round(v*100)}%`),n("set-scale","scale",v=>`${Math.round(v*100)}%`);const m=(v,D)=>{const N=rt(v);N.checked=this.settings[D],N.onchange=()=>{this.settings[D]=N.checked,Mn(this.settings),this.onSettings(this.settings)}};m("set-live","live"),m("set-fps","fps"),m("set-autores","autoRes");const f=rt("set-look");f.value=this.settings.look,f.onchange=()=>{this.settings.look=f.value,this.applyCrosshair(),Mn(this.settings),this.onSettings(this.settings)};const T=rt("set-quality");T.value=this.settings.quality,T.onchange=()=>{this.settings.quality=T.value,Mn(this.settings),this.onSettings(this.settings)};const b=(v,D)=>{const N=rt(v),k=()=>N.querySelectorAll("button").forEach(G=>G.classList.toggle("on",G.dataset.v===this.settings[D]));N.querySelectorAll("button").forEach(G=>{G.onclick=()=>{this.settings[D]=G.dataset.v,Mn(this.settings),k(),this.applyTexts(),this.onSettings(this.settings)}}),k()};b("seg-map","map"),rt("btn-board").onclick=()=>this.openBoard("streak"),rt("board-close").onclick=()=>this.show("board",!1),document.querySelectorAll("#board-tabs button").forEach(v=>v.onclick=()=>this.openBoard(v.dataset.mode)),rt("end-send").onclick=()=>this.sendScore(),rt("end-name").addEventListener("keydown",v=>{v.stopPropagation(),v.code==="Enter"&&this.sendScore()}),this.tabify();const y=()=>{for(const v of["board","keys","settings","notebook"])if(!rt(v).classList.contains("hidden"))return v==="keys"&&this.input&&(this.input.capture=null),this.show(v,!1),v==="keys"&&this.renderControlsList(),!0;return!1};for(const v of["board","keys","settings","notebook"])rt(v).addEventListener("mousedown",D=>{D.target===rt(v)&&y()});window.addEventListener("keydown",v=>{this.input?.capture||(v.code==="Escape"&&y(),(v.code==="Enter"||v.code==="NumpadEnter")&&!rt("menu").classList.contains("hidden")&&!this.anyModal()&&!(document.activeElement instanceof HTMLButtonElement||document.activeElement instanceof HTMLSelectElement)&&this.onPlay())});const R=rt("sel-mode"),C=rt("sel-w1"),P=rt("sel-w2"),I=()=>{const v=Od();R.innerHTML=uc.map(G=>`<option value="${G.id}">${oe==="tr"?G.tr:G.en}${G.endless&&v[G.id]?` · ${Et("rekor","best")} ${v[G.id]}`:""}</option>`).join("");const D=Qo.map(G=>`<option value="${G}">${oe==="tr"?oi[G].tr:oi[G].en}</option>`).join("");C.innerHTML=D,P.innerHTML=D,R.value=this.settings.mode,C.value=this.settings.w1,P.value=this.settings.w2;const N=uc.find(G=>G.id===this.settings.mode);rt("mode-desc").textContent=oe==="tr"?N.dtr:N.den;const k=this.settings.mode==="rotation";C.disabled=P.disabled=k};this.fillSelects=I;const S=()=>{this.settings.mode=R.value,this.settings.w1=C.value,this.settings.w2=P.value,this.settings.w2===this.settings.w1&&(this.settings.w2=Qo.find(v=>v!==this.settings.w1)),Mn(this.settings),I()};R.onchange=C.onchange=P.onchange=S,I(),b("seg-diff","difficulty")}applyCrosshair(){const t=this.settings.ch,e=rt("crosshair");e.style.setProperty("--len",`${t.size}px`),e.style.setProperty("--th",`${t.thick}px`),e.style.setProperty("--col",t.color==="#16150f"&&this.settings.look==="tactical"?"#f6f2e8":t.color),e.style.setProperty("--ol",t.outline?t.color==="#ffffff"?"0 0 0 1px rgba(22,21,15,0.8)":"0 0 0 1px rgba(243,240,232,0.8)":"none"),e.classList.toggle("dot",t.dot)}async openBoard(t){this.show("board",!0),document.querySelectorAll("#board-tabs button").forEach(n=>n.classList.toggle("on",n.dataset.mode===t));const e=rt("board-list");e.innerHTML=`<li class="muted">${Et("Yükleniyor…","Loading…")}</li>`;try{const n=await Ix(t),s=Fu(),r=l=>Ss[l]?oe==="tr"?Ss[l].tr:Ss[l].en:l,o=l=>l==="easy"?Et("kolay","easy"):l==="hard"?Et("zor","hard"):l==="normal"?Et("normal","normal"):l,a=l=>l.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);e.innerHTML=n.length?n.map((l,c)=>`<li class="${l.name===s?"me":""}"><span class="rk">${c+1}.</span><span>${a(l.name)}</span><span class="meta">${a(r(l.map))} · ${a(o(l.diff))}</span><span class="sc">${l.score}</span></li>`).join(""):`<li class="muted">${Et("Henüz skor yok. İlk sen ol.","No scores yet. Be the first.")}</li>`}catch{e.innerHTML=`<li class="muted">${Et("Skor tablosuna bağlanılamadı.","Couldn't reach the leaderboard.")}</li>`}}async sendScore(){const t=this.pending;if(!t)return;const e=rt("end-name").value.trim(),n=rt("end-msg");if(e.length<2){n.className="end-msg",n.textContent=Et("En az 2 karakterlik bir isim yaz.","Enter a name of at least 2 characters.");return}const s=`${t.mode}:${t.score}:${e}`;if(s!==this.lastSent){Nx(e),rt("end-send").disabled=!0,n.className="end-msg",n.textContent=Et("Gönderiliyor…","Sending…");try{const r=await Ux({...t,name:e});this.lastSent=s,n.className="end-msg ok",n.textContent=Et(`Gönderildi: ${r}. sıradasın.`,`Submitted: you're #${r}.`)}catch(r){n.className="end-msg",n.textContent=r.message||Et("Gönderilemedi.","Couldn't submit."),rt("end-send").disabled=!1}}}prepareSubmit(t,e,n){const s=!!t&&t.endless&&t.score>0;if(this.show("end-submit",s),!s){this.pending=null;return}this.pending={mode:t.mode,score:t.score,map:e,diff:n};const r=rt("end-name");r.value=Fu(),r.placeholder=Et("isim","name"),rt("end-send").disabled=!1,rt("end-msg").className="end-msg",rt("end-msg").textContent=""}anyModal(){return["board","keys","settings","notebook"].some(t=>!rt(t).classList.contains("hidden"))}tabify(){const t=document.querySelector("#settings .modal-box");if(!t||t.querySelector(".tabs"))return;const e=t.querySelector(".nb-head"),n=[];let s=null;for(const o of Array.from(t.children))o!==e&&(o.tagName==="H3"&&(s=document.createElement("div"),s.className="tab-pane",n.push(s)),s&&s.appendChild(o));const r=document.createElement("div");r.className="tabs",e.after(r),n.forEach((o,a)=>{t.appendChild(o);const l=o.querySelector("h3"),c=document.createElement("button");c.dataset.tr=l.dataset.tr,c.dataset.en=l.dataset.en,c.textContent=l.textContent,c.onclick=()=>{n.forEach((h,u)=>h.classList.toggle("hidden",u!==a)),r.querySelectorAll("button").forEach((h,u)=>h.classList.toggle("on",u===a))},r.appendChild(c),a>0?o.classList.add("hidden"):c.classList.add("on")})}setInput(t){this.input=t,rt("keys-reset").onclick=()=>{t.binds=Hd(),ku(t.binds),this.renderKeys()},this.renderControlsList()}openKeys(){this.renderKeys(),this.show("keys",!0)}renderKeys(){const t=this.input;if(!t)return;const e={};for(const s of sa)e[t.binds[s.id]]=(e[t.binds[s.id]]||0)+1;const n=rt("keys-list");n.innerHTML=sa.map(s=>`<div class="keyrow"><span>${oe==="tr"?s.tr:s.en}</span><button class="keybtn ${e[t.binds[s.id]]>1?"dup":""}" data-act="${s.id}">${ol(t.binds[s.id],oe)}</button></div>`).join(""),n.querySelectorAll(".keybtn").forEach(s=>{s.onclick=r=>{r.stopPropagation(),s.classList.add("wait"),s.textContent=Et("tuşa bas…","press a key…"),setTimeout(()=>{t.capture=o=>{o!=="Escape"&&(t.binds[s.dataset.act]=o,ku(t.binds)),this.renderKeys(),this.renderControlsList()}},0)}})}renderControlsList(){const t=this.input;if(!t)return;const e=t.binds,n=o=>ol(e[o],oe),s=this.settings.mech;rt("dash-key").textContent=n("dash");const r=[[`${n("forward")}${n("left")}${n("back")}${n("right")}`,"hareket","move"],[n("sprint"),"koş","sprint"],[n("crouch"),s.slide?"eğil / koşarken kay":"eğil",s.slide?"crouch / slide":"crouch"],[n("jump"),s.wallrun?"zıpla · duvardan sıçra":"zıpla",s.wallrun?"jump · wall-jump":"jump"],[`${n("fire")} / ${n("ads")}`,"ateş / nişan","fire / aim"],[`${n("weapon1")} / ${n("weapon2")}`,"tüfek / pompalı","rifle / shotgun"],[n("reload"),"doldur","reload"],[n("panel"),"Nöbetçi göstergesi","Sentinel panel"]];s.dash&&r.splice(4,0,[n("dash"),"atılma (dash)","dash"]),s.lean&&r.splice(4,0,[`${n("leanL")} / ${n("leanR")}`,"sola / sağa yat","lean left / right"]),rt("controls-list").innerHTML=r.map(o=>`<div><kbd>${o[0]}</kbd> <span>${oe==="tr"?o[1]:o[2]}</span></div>`).join("")}damageNumber(t,e,n,s,r){const o=t.clone().project(e);if(o.z>1)return;const a=document.createElement("div");a.className="dn"+(r?" kill":s?" head":""),a.textContent=String(n),a.style.left=`${(o.x+1)/2*100+(Math.random()-.5)*3}%`,a.style.top=`${(1-o.y)/2*100}%`,rt("dmgnums").appendChild(a),setTimeout(()=>a.remove(),850)}applyTexts(){document.querySelectorAll("[data-tr]").forEach(s=>{s.textContent=oe==="tr"?s.dataset.tr:s.dataset.en}),rt("btn-lang").textContent=oe==="tr"?"EN":"TR",this.fillSelects();const t=!!document.fullscreenElement;document.querySelectorAll(".fs-btn").forEach(s=>s.textContent=t?Et("Tam ekrandan çık","Exit fullscreen"):Et("Tam ekran","Fullscreen")),this.renderControlsList(),document.title=Et("Nöbetçi — Kheshig Studio","Nöbetçi (Sentinel) — Kheshig Studio");const e=Ss[this.settings.map];rt("map-desc").textContent=oe==="tr"?e.descTr:e.descEn;const n=this.brain.d.rounds;rt("menu-memory").textContent=n>0?Et(`Nöbetçi seni ${n} rauntluk deneyimle hatırlıyor.`,`The Sentinel remembers ${n} rounds against you.`):Et("Nöbetçi seni henüz tanımıyor.","The Sentinel doesn't know you yet.")}show(t,e){rt(t).classList.toggle("hidden",!e)}screen(t){this.show("menu",t==="menu"),this.show("hud",t==="hud"),this.show("end",t==="end"),this.show("card",!1),this.show("pause",!1),t==="menu"&&this.applyTexts()}pause(t){this.show("pause",t)}countdown(t){const e=rt("center-msg");t>0?(e.textContent=String(t),e.className="center-msg big",this.msgT=1.1):(e.textContent=Et("BAŞLA","GO"),e.className="center-msg big",this.msgT=.6)}roundStart(t){this.show("card",!1);const e=rt("center-sub");e.textContent=Et(`RAUNT ${t}`,`ROUND ${t}`),e.classList.remove("hidden"),setTimeout(()=>e.classList.add("hidden"),2600)}hitMarker(t,e){const n=rt("hitmarker");n.className="hitmarker",n.offsetWidth,n.className="hitmarker on"+(t?" kill":e?" head":""),this.hitT=t?.6:e?.22:.17}damaged(t){const e=rt("dmg");e.style.transform=`translate(-50%,-50%) rotate(${-t*180/Math.PI}deg)`,e.classList.add("on"),this.dmgT=.9,rt("vignette").classList.add("on"),setTimeout(()=>rt("vignette").classList.remove("on"),140)}roundEnd(t){const e=rt("card"),n=t.playerWon===!0?Et("RAUNDU ALDIN","ROUND WON"):t.playerWon===!1?Et("NÖBETÇİ ALDI","THE SENTINEL TAKES IT"):Et("BERABERE","DRAW"),s=t.reason==="time"?Et("Süre doldu","Time's up"):"",r=Is[t.tactic],o=Wi[t.lane];let a="";t.insights.length?a=`<div class="card-ins-h">${Et("Nöbetçi şunu fark etti","The Sentinel noticed")}</div>`+t.insights.map(l=>`<div class="ins"><div class="ins-o">${oe==="tr"?l.tr:l.en}</div><div class="ins-r">→ ${oe==="tr"?l.rtr:l.ren}</div></div>`).join(""):a=`<div class="card-ins-h muted">${Et("Nöbetçi izlemeye devam ediyor…","The Sentinel keeps watching…")}</div>`,e.innerHTML=`
      <div class="card-title ${t.playerWon===!1?"red":""}">${n}</div>
      <div class="card-score"><span>${Et("Sen","You")} ${t.pScore}</span><span class="dash">—</span><span>${t.bScore} ${Et("Nöbetçi","Sentinel")}</span></div>
      ${s?`<div class="card-reason">${s}</div>`:""}
      ${t.death?`<div class="death">${Et("Seni","It hit you from")} <b>${t.death.dist.toFixed(0)} m</b>${Et("'den","")} ${t.death.head?Et("<b>kafandan</b> vurdu","<b>in the head</b>"):Et("vurdu","")}${t.death.predConf>.25?` · ${Et("hareketini tahmin ediyordu","it was predicting your move")}: <b>${t.death.predV<-.15?"←":t.death.predV>.15?"→":"■"} %${Math.round(t.death.predConf*100)}</b>`:""}${t.death.botHp>0?` · ${Et("Nöbetçi'nin canı","its health")}: ${Math.ceil(t.death.botHp)}`:""}</div>`:""}
      <div class="card-tac">${Et("Bu raunt denediği taktik","Tactic it tried")}: <b>${oe==="tr"?r.tr:r.en}</b> · ${oe==="tr"?o.tr:o.en}</div>
      ${a}`,setTimeout(()=>this.show("card",!0),650)}matchEnd(t,e,n,s,r){this.screen("end"),rt("end-title").textContent=r&&r.endless?r.newRecord?Et("Yeni rekor!","New record!"):Et("Seri bitti","Run over"):t?Et("Nöbetçi'yi yendin","You beat the Sentinel"):Et("Nöbetçi kazandı","The Sentinel wins"),rt("end-title").className="end-title"+(t?"":" red");const o=e.pShots?Math.round(e.pHits/e.pShots*100):0,a=e.bShots?Math.round(e.bHits/e.bShots*100):0,c=e.roundsBotHitRate.map(h=>Math.round(h*100)).map((h,u)=>`<div class="rb"><div class="rb-bar" style="height:${Math.max(2,h)}%"></div><div class="rb-l">${u+1}</div></div>`).join("");rt("end-body").innerHTML=`
      ${r&&r.endless?`<div class="end-score">${r.score} ${Et("raunt","rounds")}</div>${r.newRecord?`<div class="record">${Et("YENİ REKOR","NEW RECORD")}</div>`:`<div class="record muted">${Et("rekor","best")}: ${r.best}</div>`}`:`<div class="end-score">${n} — ${s}</div>`}
      <div class="end-grid">
        <div><b>%${o}</b><span>${Et("senin isabetin","your accuracy")}</span></div>
        <div><b>${e.pHeads}</b><span>${Et("göze isabet","eye shots")}</span></div>
        <div><b>%${a}</b><span>${Et("Nöbetçi'nin isabeti","Sentinel accuracy")}</span></div>
      </div>
      <div class="end-sub">${Et("Nöbetçi'nin raunt raunt isabeti","Sentinel accuracy per round")}</div>
      <div class="rbars">${c}</div>`}modeBadge(t){const e=rt("mode-badge");e.textContent=t,e.classList.toggle("hidden",!t)}frame(t,e,n,s,r,o,a){rt("hp-fill").style.width=`${Math.max(0,e.hpPct)}%`,rt("hp-num").textContent=String(Math.max(0,Math.ceil(e.hp))),rt("ammo").textContent=e.gun.reloading?Et("DOLDURUYOR","RELOADING"):`${e.gun.ammo} / ${e.gun.mag}`,rt("slot-0").classList.toggle("on",e.cur===0),rt("slot-1").classList.toggle("on",e.cur===1);const l=x=>e.guns[x]?oe==="tr"?e.guns[x].def.tr.toLocaleUpperCase("tr"):e.guns[x].def.en.toUpperCase():"";rt("slot-0-n").textContent=l(0),rt("slot-1-n").textContent=l(1),rt("slot-1").classList.toggle("hidden",e.guns.length<2),this.show("scope",!!e.gun.def.scope&&e.ads>.85&&e.alive),this.show("dash",e.mech.dash);const c=1-e.dashCd/Pt.dashCooldown;rt("dash-fill").style.width=`${Math.round(Math.max(0,Math.min(1,c))*100)}%`,rt("dash-fill").parentElement.classList.toggle("ready",c>=1),rt("ammo").classList.toggle("low",!e.gun.reloading&&e.gun.ammo<=3),rt("score-p").textContent=String(r),rt("score-b").textContent=String(o);const h=Math.max(0,Hi.roundTime-s);rt("timer").textContent=`${Math.floor(h/60)}:${String(Math.floor(h%60)).padStart(2,"0")}`;const u=this.settings.ch,d=u.gap+(u.dynamic?e.spread()*6:0),p=rt("crosshair");p.style.setProperty("--gap",`${d}px`);const g=`rotate(${(-e.roll).toFixed(4)}rad)`;if(p.style.transform=g,rt("hitmarker").style.transform=g,p.style.opacity=String(Math.max(0,1-e.ads*1.6)*(e.sprinting?.25:1)),this.hitT-=t,this.hitT<=0&&(rt("hitmarker").className="hitmarker"),this.dmgT-=t,this.dmgT<=0&&rt("dmg").classList.remove("on"),this.msgT-=t,this.msgT<=0&&(rt("center-msg").className="center-msg"),rt("lowhp").style.opacity=String(e.alive?Math.max(0,(45-e.hpPct)/45)*.8:.9),this.show("live",a),this.liveT-=t,a&&this.liveT<=0){this.liveT=.12;const x=this.brain.predictNext(),m=this.brain.knowledge(),f=this.brain.skill(),T=Xi.map(y=>`<div class="lp-sym"><div class="lp-g">${_r[y]}</div><div class="lp-b"><i style="height:${Math.round(x.p[y]*100)}%"></i></div></div>`).join(""),b=Is[n.tactic];rt("live").innerHTML=`
        <div class="lv-h"><span class="eye-dot ${n.sees?"on":""}"></span>${Et("NÖBETÇİ","SENTINEL")}</div>
        <div class="lv-row"><span>${Et("Taktik","Tactic")}</span><b>${oe==="tr"?b.tr:b.en} · ${oe==="tr"?Wi[n.lane].tr:Wi[n.lane].en}</b></div>
        <div class="lv-row"><span>${Et("Şu an","Now")}</span><b>${n.intentLabel(oe)}</b></div>
        <div class="lv-row"><span>${Et("Sonraki hareketin","Your next move")}</span><b>${Et("güven","conf.")} %${Math.round(x.conf*100)}</b></div>
        <div class="lp">${T}</div>
        <div class="lv-row"><span>${Et("Öğrendiği","Learned")}</span><div class="meter"><i style="width:${Math.round(m*100)}%"></i></div></div>
        <div class="lv-row"><span>${Et("Ustalık","Skill")}</span><div class="meter red"><i style="width:${Math.round(f*100)}%"></i></div></div>
        <div class="lv-k">${this.input?ol(this.input.binds.panel,oe):"G"}: ${Et("göstergeyi gizle","hide panel")}</div>`}}openNotebook(){this.renderNotebook(),this.show("notebook",!0)}renderNotebook(){const t=this.brain,e=t.insights();rt("nb-list").innerHTML=e.length?e.map(o=>`<li><div>${oe==="tr"?o.tr:o.en}</div><div class="ins-r">→ ${oe==="tr"?o.rtr:o.ren}</div></li>`).join(""):`<li class="muted">${Et("Henüz bir şey yazmadı. Biraz oyna; seni izliyor.","Nothing written yet. Play a little — it's watching.")}</li>`;const n=t.lanePred(),s=t.laneTotal();rt("nb-lanes").innerHTML=["W","C","E"].map(o=>`<div class="nb-bar"><span>${oe==="tr"?Wi[o].tr:Wi[o].en}</span><div class="meter"><i style="width:${s?Math.round(n[o]*100):0}%"></i></div></div>`).join("");const r=Xi.map(o=>{const a=t.symShare(o);return`<div class="nb-sym"><b>${_r[o]}</b><div class="meter"><i style="width:${Math.round(a.share*100)}%"></i></div></div>`}).join("");rt("nb-syms").innerHTML=r,rt("nb-tac").innerHTML=Oo.map(o=>{const a=t.tacticMean(o);return`<div class="nb-bar"><span>${oe==="tr"?Is[o].tr:Is[o].en}</span><div class="meter red"><i style="width:${Math.round(a*100)}%"></i></div></div>`}).join(""),rt("nb-meta").textContent=Et(`${Ss[t.mapId].tr} haritası · ${t.d.rounds} raunt · ${t.d.matches} maç · Sen ${t.d.pWins} – ${t.d.bWins} Nöbetçi · ustalık %${Math.round(t.skill()*100)}`,`${Ss[t.mapId].en} map · ${t.d.rounds} rounds · ${t.d.matches} matches · You ${t.d.pWins} – ${t.d.bWins} Sentinel · skill ${Math.round(t.skill()*100)}%`),this.drawMap(rt("nb-map"))}drawMap(t){const e=t.getContext("2d"),n=t.width,s=Bn.half,r=n/(2*s);e.fillStyle="#f3f0e8",e.fillRect(0,0,n,n);const o=this.brain.m.heat,a=De*De,l=new Float32Array(a);let c=0;for(let u=0;u<a;u++)l[u]=o[u]+o[a+u]+o[2*a+u],c=Math.max(c,l[u]);for(let u=0;u<a;u++){if(l[u]<=0||c<=0)continue;const d=Math.pow(l[u]/c,.6)*.75;e.fillStyle=`rgba(138,15,11,${d.toFixed(3)})`;const p=u%De*In*r,g=Math.floor(u/De)*In*r;e.fillRect(p,g,In*r+.5,In*r+.5)}for(const u of Ei)u.style!=="wall"&&(e.fillStyle=u.style==="low"?"rgba(22,21,15,0.35)":u.style==="plat"?"rgba(22,21,15,0.16)":"#16150f",e.fillRect((u.min.x+s)*r,(u.min.z+s)*r,(u.max.x-u.min.x)*r,(u.max.z-u.min.z)*r));const h=this.brain.m.contacts;for(let u=0;u<h.length;u++){if(h[u]<.6)continue;const d=(u%De+.5)*In*r,p=(Math.floor(u/De)+.5)*In*r;e.strokeStyle="#16150f",e.lineWidth=1.5,e.beginPath(),e.arc(d,p,3+Math.min(9,h[u]*2),0,Math.PI*2),e.stroke()}e.strokeStyle="#16150f",e.lineWidth=2,e.strokeRect(1,1,n-2,n-2),e.fillStyle="#16150f",e.font="11px ui-monospace, monospace",e.fillText(Et("Nöbetçi","Sentinel"),n/2-18,14),e.fillText(Et("Sen","You"),n/2-10,n-6)}}Gd(oe);const Zc=document.getElementById("c"),Rr=new URLSearchParams(location.search),$d=Rr.has("debug"),ns=new Qv;Rr.has("fresh")&&ns.reset();const Ce=new wx(Zc),Ai=new Tx,je=new Lx(Zc),re=zx(),Le=new kx(ns,re);Le.setInput(je);let ra=re.live;const Ct=new Cx(ns,Ce,Ai,{hitMarker:(i,t)=>Le.hitMarker(i,t),damageNumber:(i,t,e,n)=>Le.damageNumber(i,Ce.camera,t,e,n),damaged:i=>Le.damaged(i),roundStart:i=>Le.roundStart(i),countdown:i=>Le.countdown(i),roundEnd:i=>Le.roundEnd(i),matchEnd:(i,t,e)=>{Le.matchEnd(i,t,Ct.pScore,Ct.bScore,e),Le.prepareSubmit(e,Ct.map,re.difficulty),Le.fillSelects(),document.pointerLockElement&&document.exitPointerLock()}});let bi=1,pr=0,Vo=0,mr=0,Ro=0,xc="watch";function qd(i){if(!re.autoRes||xc==="off"||i>.25||(pr+=i,Vo++,pr<1.5))return;const t=pr/Vo;if(pr=Vo=0,Ro&&t>Ro*.96){bi=Math.min(1,bi+.1),xc="off",Ce.setQuality(re.quality,re.scale*bi);return}Ro=0,mr=t>1/46?mr+1:0,mr>=2&&bi>.61&&(Ro=t,mr=1,bi-=.1,Ce.setQuality(re.quality,re.scale*bi))}const Fx={easy:-.2,normal:0,hard:.22};function Zd(){Ct.player.sens=Yd(re),Ct.player.adsSensMul=re.adsMul,Ct.player.mech={...re.mech},Ct.bot.mech={...re.mech},je.modes={...re.modes},ns.learnSpeed=re.learn,Ce.baseFov=re.fov,Ai.setVolume(re.volume),Ai.setAmbience(re.ambience),Ce.shakeMul=re.shake??1,ra=re.live,ns.diffOffset=Fx[re.difficulty]??0,Ce.setLook(re.look),bi=1,xc="watch",pr=Vo=mr=0,Ce.setQuality(re.quality,re.scale),document.getElementById("fps").classList.toggle("hidden",!re.fps),Ct.phase==="menu"&&Ct.map!==re.map&&(Ct.setMap(re.map),Qd())}Le.onSettings=Zd;function Kd(){Ce.resize(window.innerWidth,window.innerHeight)}window.addEventListener("resize",Kd);Kd();let ji=$d&&Rr.get("auto")?Rr.get("auto"):"";Le.onPlay=()=>{Ai.unlock(),Le.screen("hud"),je.resetToggles(),Ct.startMatch(re.map,re.mode,[re.w1,re.w2]),ji||je.requestLock()};Le.onResume=()=>{Ai.unlock(),je.requestLock()};Le.onReset=()=>ns.reset();Le.onMenu=()=>{Ct.phase="menu",Le.screen("menu")};je.onKey=i=>{i===je.binds.panel&&(Ct.phase==="live"||Ct.phase==="countdown"||Ct.phase==="roundEnd")&&(ra=!ra)};const Ps=()=>Ct.phase==="countdown"||Ct.phase==="live"||Ct.phase==="roundEnd";Zc.addEventListener("click",()=>{Ps()&&!je.locked&&!ji&&je.requestLock()});let Ou=0,al=0,ll=0,cl=0,Fi=[],hl=0,_c=Rr.get("lane")||"W";function jd(i){const t=Vd(),e=Ct.player,n=Ct.bot;if(Ct.phase!=="live"||!e.alive)return t;const s=e.eye,r=n.headCenter(),o=n.alive&&an(s,r);if(al=o?al+i:0,o&&al>.32){const a=new A().subVectors(r,s);a.y-=.35,ll+=((Math.random()-.5)*.09-ll)*Math.min(1,i*3);const l=Math.atan2(-a.x,-a.z)+ll,c=Math.atan2(a.y,Math.hypot(a.x,a.z));let h=l-e.yaw;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;e.yaw+=h*Math.min(1,i*7),e.pitch+=(c-e.pitch)*Math.min(1,i*7),Ou+=i;const u=ji;u==="LR"?t.right=Math.floor(Ou/.45)%2===0?-1:1:u==="L"?t.right=-1:u==="R"&&(t.right=1),cl-=i,Math.abs(h)<.05&&(t.fireHeld=!0,cl<=0&&(t.firePressed=!0,cl=.28)),t.ads=!0}else{if(hl-=i,hl<=0){hl=1;const a=_c==="W"?-16:_c==="E"?16:0,l=e.pos.z>10.5?new A(a,0,10):e.pos.z>2?new A(a,0,-2):n.pos.clone();Fi=Pd(e.pos,l)}for(;Fi.length&&Math.hypot(Fi[0].x-e.pos.x,Fi[0].z-e.pos.z)<.6;)Fi.shift();if(Fi.length){const a=Fi[0];let c=Math.atan2(-(a.x-e.pos.x),-(a.z-e.pos.z))-e.yaw;for(;c>Math.PI;)c-=2*Math.PI;for(;c<-Math.PI;)c+=2*Math.PI;e.yaw+=c*Math.min(1,i*8),e.pitch*=.9,t.fwd=1}}return t}let Cs=0;const ul=new A,dl=new A;let fl=0,Bu=performance.now(),Co=0,Po=0,yc=0;function Jd(i){requestAnimationFrame(Jd);let t=(i-Bu)/1e3;Bu=i,Ct.phase==="live"&&je.locked&&!document.hidden&&qd(t),t>.1&&(t=.1),Co+=t,Po++,Co>.5&&(yc=Po/Co,Co=0,Po=0);const e=Ps()&&!je.locked&&!ji;if(fl=e?fl+t:0,Le.pause(fl>.3),e)Cs=0,je.sample(),ul.copy(Ct.player.eye),dl.copy(Ct.bot.pos);else{Cs+=t;let o=!0;const a=Cs>=Qn?je.sample():Vd();for(;Cs>=Qn;){ul.copy(Ct.player.eye),dl.copy(Ct.bot.pos);const l=ji?jd(Qn):o?a:{...a,lookX:0,lookY:0,firePressed:!1,jumpPressed:!1,crouchPressed:!1,reloadPressed:!1};Ct.step(Qn,l),Cs-=Qn,o=!1}}const n=Ct.player,s=1-Cs/Qn;Ce.eyeLag.subVectors(ul,n.eye).multiplyScalar(s),Ce.botLag.subVectors(dl,Ct.bot.pos).multiplyScalar(s),Ce.eyeLag.length()>.5&&Ce.eyeLag.set(0,0,0),Ce.botLag.length()>.5&&Ce.botLag.set(0,0,0);const r=ji||e?0:n.lookScale();if(Ce.lookYaw=-je.mouseDX*r,Ce.lookPitch=-je.mouseDY*r,Ps()&&!n.alive&&Ct.bot.alive){const o=Ct.bot.headCenter(),a=n.eye,l=Math.atan2(-(o.x-a.x),-(o.z-a.z)),c=Math.atan2(o.y-a.y,Math.hypot(o.x-a.x,o.z-a.z));let h=l-n.yaw;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;n.yaw+=h*Math.min(1,t*4),n.pitch+=(c-n.pitch)*Math.min(1,t*4)}if(re.fps&&Po===0&&(document.getElementById("fps").textContent=`${Math.round(yc)} FPS`),Ce.syncCamera(n,t,i/1e3),Ce.updateGun(n,t),Ce.updateBot(Ct.bot,t*Ct.timeScale),Ai.listener(n.eye,n.yaw),Ai.ambient(t,Ct.map,Ps()&&!e?1:0),Ps()){Le.frame(t,n,Ct.bot,Ct.roundT,Ct.pScore,Ct.bScore,ra);const o=Ct.mode;Le.modeBadge(o==="streak"?oe==="tr"?`SERİ ${Ct.pScore}`:`STREAK ${Ct.pScore}`:o==="lives"?`${"♥".repeat(Math.max(0,Ct.lives))}${"♡".repeat(Math.max(0,3-Ct.lives))} · ${Ct.pScore}`:o==="oneshot"?oe==="tr"?"TEK MERMİ":"ONE SHOT":o==="rotation"?oe==="tr"?Ct.player.gun.def.tr.toLocaleUpperCase("tr"):Ct.player.gun.def.en.toUpperCase():"")}Ce.render(t*(Ps()?Ct.timeScale:1))}requestAnimationFrame(Jd);function Qd(){Ct.player.reset(),Ct.bot.reset(0),Ct.player.pos.set(0,0,21),Ct.player.pitch=-.05}Ct.setMap(re.map);Qd();Zd();$d&&(window.__gozcu={game:Ct,brain:ns,view:Ce,ui:Le,input:je,sfx:Ai,autoRes:qd,get arMul(){return bi},get fps(){return yc},setAuto(i,t){ji=i,t&&(_c=t)},ff(i){const t=Math.round(i/Qn);for(let e=0;e<t&&!(Ct.phase==="matchEnd"||Ct.phase==="menu");e++)Ct.step(Qn,jd(Qn));return{phase:Ct.phase,round:Ct.round,p:Ct.pScore,b:Ct.bScore}}});
