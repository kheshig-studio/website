(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const ll="170",wu=0,Hl=1,Eu=2,hl=1,Tu=2,Ln=3,ei=0,$e=1,rn=2,Jn=0,is=1,Os=2,Vl=3,Gl=4,Au=5,gi=100,Ru=101,Cu=102,Pu=103,Lu=104,Du=200,Iu=201,Uu=202,Nu=203,co=204,uo=205,Fu=206,zu=207,Ou=208,ku=209,Bu=210,Hu=211,Vu=212,Gu=213,Wu=214,fo=0,po=1,mo=2,ls=3,go=4,vo=5,_o=6,xo=7,cl=0,Xu=1,Yu=2,Nn=0,$u=1,qu=2,Ku=3,mc=4,Zu=5,ju=6,Ju=7,gc=300,hs=301,cs=302,Mo=303,yo=304,ca=306,Vs=1e3,yi=1001,So=1002,mn=1003,Qu=1004,nr=1005,yn=1006,pa=1007,Si=1008,zn=1009,vc=1010,_c=1011,Gs=1012,ul=1013,Ei=1014,In=1015,qs=1016,dl=1017,fl=1018,us=1020,xc=35902,Mc=1021,yc=1022,pn=1023,Sc=1024,bc=1025,ss=1026,ds=1027,wc=1028,pl=1029,Ec=1030,ml=1031,gl=1033,Vr=33776,Gr=33777,Wr=33778,Xr=33779,bo=35840,wo=35841,Eo=35842,To=35843,Ao=36196,Ro=37492,Co=37496,Po=37808,Lo=37809,Do=37810,Io=37811,Uo=37812,No=37813,Fo=37814,zo=37815,Oo=37816,ko=37817,Bo=37818,Ho=37819,Vo=37820,Go=37821,Yr=36492,Wo=36494,Xo=36495,Tc=36283,Yo=36284,$o=36285,qo=36286,td=3200,ed=3201,vl=0,nd=1,Zn="",Xe="srgb",ps="srgb-linear",ua="linear",ie="srgb",Li=7680,Wl=519,id=512,sd=513,rd=514,Ac=515,ad=516,od=517,ld=518,hd=519,Ko=35044,Xl="300 es",Un=2e3,jr=2001;class ms{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$r=Math.PI/180,Zo=180/Math.PI;function Qn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[i&255]+Ne[i>>8&255]+Ne[i>>16&255]+Ne[i>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Ie(i,t,e){return Math.max(t,Math.min(e,i))}function cd(i,t){return(i%t+t)%t}function ma(i,t,e){return(1-e)*i+e*t}function xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function re(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class ot{constructor(t=0,e=0){ot.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ot{constructor(t,e,n,s,r,a,o,l,h){Ot.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){const c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],p=n[5],g=n[8],_=s[0],m=s[3],d=s[6],y=s[1],b=s[4],M=s[7],I=s[2],A=s[5],R=s[8];return r[0]=a*_+o*y+l*I,r[3]=a*m+o*b+l*A,r[6]=a*d+o*M+l*R,r[1]=h*_+c*y+u*I,r[4]=h*m+c*b+u*A,r[7]=h*d+c*M+u*R,r[2]=f*_+p*y+g*I,r[5]=f*m+p*b+g*A,r[8]=f*d+p*M+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,f=o*l-c*r,p=h*r-a*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=u*_,t[1]=(s*h-c*n)*_,t[2]=(o*n-s*a)*_,t[3]=f*_,t[4]=(c*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(n*l-h*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){const l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ga.makeScale(t,e)),this}rotate(t){return this.premultiply(ga.makeRotation(-t)),this}translate(t,e){return this.premultiply(ga.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ga=new Ot;function Rc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ud(){const i=Jr("canvas");return i.style.display="block",i}const Yl={};function Is(i){i in Yl||(Yl[i]=!0,console.warn(i))}function dd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function fd(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function pd(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const qt={enabled:!0,workingColorSpace:ps,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ie&&(i.r=Fn(i.r),i.g=Fn(i.g),i.b=Fn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ie&&(i.r=rs(i.r),i.g=rs(i.g),i.b=rs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Zn?ua:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const $l=[.64,.33,.3,.6,.15,.06],ql=[.2126,.7152,.0722],Kl=[.3127,.329],Zl=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jl=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qt.define({[ps]:{primaries:$l,whitePoint:Kl,transfer:ua,toXYZ:Zl,fromXYZ:jl,luminanceCoefficients:ql,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:$l,whitePoint:Kl,transfer:ie,toXYZ:Zl,fromXYZ:jl,luminanceCoefficients:ql,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}});let Di;class md{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Di===void 0&&(Di=Jr("canvas")),Di.width=t.width,Di.height=t.height;const n=Di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Jr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let gd=0;class Cc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Qn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(va(s[a].image)):r.push(va(s[a]))}else r=va(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?md.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vd=0;class Ge extends ms{constructor(t=Ge.DEFAULT_IMAGE,e=Ge.DEFAULT_MAPPING,n=yi,s=yi,r=yn,a=Si,o=pn,l=zn,h=Ge.DEFAULT_ANISOTROPY,c=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Qn(),this.name="",this.source=new Cc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==gc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Vs:t.x=t.x-Math.floor(t.x);break;case yi:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Vs:t.y=t.y-Math.floor(t.y);break;case yi:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ge.DEFAULT_IMAGE=null;Ge.DEFAULT_MAPPING=gc;Ge.DEFAULT_ANISOTROPY=1;class ae{constructor(t=0,e=0,n=0,s=1){ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],p=l[5],g=l[9],_=l[2],m=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const b=(h+1)/2,M=(p+1)/2,I=(d+1)/2,A=(c+f)/4,R=(u+_)/4,L=(g+m)/4;return b>M&&b>I?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=A/n,r=R/n):M>I?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=A/s,r=L/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=R/r,s=L/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-_)/y,this.z=(f-c)/y,this.w=Math.acos((h+p+d-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _d extends ms{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ae(0,0,t,e),this.scissorTest=!1,this.viewport=new ae(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ge(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ti extends _d{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Pc extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class xd extends Ge{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=mn,this.minFilter=mn,this.wrapR=yi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gs{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3];const f=r[a+0],p=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==f||h!==p||c!==g){let m=1-o;const d=l*f+h*p+c*g+u*_,y=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){const I=Math.sqrt(b),A=Math.atan2(I,d*y);m=Math.sin(m*A)/I,o=Math.sin(o*A)/I}const M=o*y;if(l=l*m+f*M,h=h*m+p*M,c=c*m+g*M,u=u*m+_*M,m===1-o){const I=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=I,h*=I,c*=I,u*=I}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){const o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+c*u+l*p-h*f,t[e+1]=l*g+c*f+h*u-o*p,t[e+2]=h*g+c*p+o*f-l*u,t[e+3]=c*g-o*u-l*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*c*u+h*p*g,this._y=h*p*u-f*c*g,this._z=h*c*g+f*p*u,this._w=h*c*u-f*p*g;break;case"YXZ":this._x=f*c*u+h*p*g,this._y=h*p*u-f*c*g,this._z=h*c*g-f*p*u,this._w=h*c*u+f*p*g;break;case"ZXY":this._x=f*c*u-h*p*g,this._y=h*p*u+f*c*g,this._z=h*c*g+f*p*u,this._w=h*c*u-f*p*g;break;case"ZYX":this._x=f*c*u-h*p*g,this._y=h*p*u+f*c*g,this._z=h*c*g-f*p*u,this._w=h*c*u+f*p*g;break;case"YZX":this._x=f*c*u+h*p*g,this._y=h*p*u+f*c*g,this._z=h*c*g-f*p*u,this._w=h*c*u-f*p*g;break;case"XZY":this._x=f*c*u-h*p*g,this._y=h*p*u-f*c*g,this._z=h*c*g+f*p*u,this._w=h*c*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=n+o+u;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>o&&n>u){const p=2*Math.sqrt(1+n-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>u){const p=2*Math.sqrt(1+o-n-u);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+c)/p}else{const p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ie(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class w{constructor(t=0,e=0,n=0){w.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return _a.copy(this).projectOnVector(t),this.sub(_a)}reflect(t){return this.sub(_a.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ie(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const _a=new w,Jl=new gs;class Ks{constructor(t=new w(1/0,1/0,1/0),e=new w(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(hn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(hn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=hn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,hn):hn.fromBufferAttribute(r,a),hn.applyMatrix4(t.matrixWorld),this.expandByPoint(hn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ir.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ir.copy(n.boundingBox)),ir.applyMatrix4(t.matrixWorld),this.union(ir)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hn),hn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),sr.subVectors(this.max,ys),Ii.subVectors(t.a,ys),Ui.subVectors(t.b,ys),Ni.subVectors(t.c,ys),Gn.subVectors(Ui,Ii),Wn.subVectors(Ni,Ui),ii.subVectors(Ii,Ni);let e=[0,-Gn.z,Gn.y,0,-Wn.z,Wn.y,0,-ii.z,ii.y,Gn.z,0,-Gn.x,Wn.z,0,-Wn.x,ii.z,0,-ii.x,-Gn.y,Gn.x,0,-Wn.y,Wn.x,0,-ii.y,ii.x,0];return!xa(e,Ii,Ui,Ni,sr)||(e=[1,0,0,0,1,0,0,0,1],!xa(e,Ii,Ui,Ni,sr))?!1:(rr.crossVectors(Gn,Wn),e=[rr.x,rr.y,rr.z],xa(e,Ii,Ui,Ni,sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(En[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),En[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),En[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),En[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),En[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),En[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),En[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),En[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(En),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const En=[new w,new w,new w,new w,new w,new w,new w,new w],hn=new w,ir=new Ks,Ii=new w,Ui=new w,Ni=new w,Gn=new w,Wn=new w,ii=new w,ys=new w,sr=new w,rr=new w,si=new w;function xa(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){si.fromArray(i,r);const o=s.x*Math.abs(si.x)+s.y*Math.abs(si.y)+s.z*Math.abs(si.z),l=t.dot(si),h=e.dot(si),c=n.dot(si);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}const Md=new Ks,Ss=new w,Ma=new w;class Zs{constructor(t=new w,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Md.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);const e=Ss.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Ma)),this.expandByPoint(Ss.copy(t.center).sub(Ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Tn=new w,ya=new w,ar=new w,Xn=new w,Sa=new w,or=new w,ba=new w;class _l{constructor(t=new w,e=new w(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Tn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Tn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Tn.copy(this.origin).addScaledVector(this.direction,e),Tn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ya.copy(t).add(e).multiplyScalar(.5),ar.copy(e).sub(t).normalize(),Xn.copy(this.origin).sub(ya);const r=t.distanceTo(e)*.5,a=-this.direction.dot(ar),o=Xn.dot(this.direction),l=-Xn.dot(ar),h=Xn.lengthSq(),c=Math.abs(1-a*a);let u,f,p,g;if(c>0)if(u=a*l-o,f=a*o-l,g=r*c,u>=0)if(f>=-g)if(f<=g){const _=1/c;u*=_,f*=_,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+h;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ya).addScaledVector(ar,f),p}intersectSphere(t,e){Tn.subVectors(t.center,this.origin);const n=Tn.dot(this.direction),s=Tn.dot(Tn)-n*n,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l;const h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Tn)!==null}intersectTriangle(t,e,n,s,r){Sa.subVectors(e,t),or.subVectors(n,t),ba.crossVectors(Sa,or);let a=this.direction.dot(ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Xn.subVectors(this.origin,t);const l=o*this.direction.dot(or.crossVectors(Xn,or));if(l<0)return null;const h=o*this.direction.dot(Sa.cross(Xn));if(h<0||l+h>a)return null;const c=-o*Xn.dot(ba);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class le{constructor(t,e,n,s,r,a,o,l,h,c,u,f,p,g,_,m){le.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,u,f,p,g,_,m)}set(t,e,n,s,r,a,o,l,h,c,u,f,p,g,_,m){const d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=h,d[6]=c,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=_,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new le().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),a=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*c,p=a*u,g=o*c,_=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+g*h,e[5]=f-_*h,e[9]=-o*l,e[2]=_-f*h,e[6]=g+p*h,e[10]=a*l}else if(t.order==="YXZ"){const f=l*c,p=l*u,g=h*c,_=h*u;e[0]=f+_*o,e[4]=g*o-p,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-g,e[6]=_+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*c,p=l*u,g=h*c,_=h*u;e[0]=f-_*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*c,e[9]=_-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*c,p=a*u,g=o*c,_=o*u;e[0]=l*c,e[4]=g*h-p,e[8]=f*h+_,e[1]=l*u,e[5]=_*h+f,e[9]=p*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,p=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=_-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*u+g,e[10]=f-_*u}else if(t.order==="XZY"){const f=a*l,p=a*h,g=o*l,_=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+_,e[5]=a*c,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*c,e[10]=_*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yd,t,Sd)}lookAt(t,e,n){const s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Yn.crossVectors(n,Ze),Yn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Yn.crossVectors(n,Ze)),Yn.normalize(),lr.crossVectors(Ze,Yn),s[0]=Yn.x,s[4]=lr.x,s[8]=Ze.x,s[1]=Yn.y,s[5]=lr.y,s[9]=Ze.y,s[2]=Yn.z,s[6]=lr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],p=n[13],g=n[2],_=n[6],m=n[10],d=n[14],y=n[3],b=n[7],M=n[11],I=n[15],A=s[0],R=s[4],L=s[8],x=s[12],v=s[1],C=s[5],N=s[9],T=s[13],D=s[2],F=s[6],H=s[10],X=s[14],B=s[3],J=s[7],it=s[11],rt=s[15];return r[0]=a*A+o*v+l*D+h*B,r[4]=a*R+o*C+l*F+h*J,r[8]=a*L+o*N+l*H+h*it,r[12]=a*x+o*T+l*X+h*rt,r[1]=c*A+u*v+f*D+p*B,r[5]=c*R+u*C+f*F+p*J,r[9]=c*L+u*N+f*H+p*it,r[13]=c*x+u*T+f*X+p*rt,r[2]=g*A+_*v+m*D+d*B,r[6]=g*R+_*C+m*F+d*J,r[10]=g*L+_*N+m*H+d*it,r[14]=g*x+_*T+m*X+d*rt,r[3]=y*A+b*v+M*D+I*B,r[7]=y*R+b*C+M*F+I*J,r[11]=y*L+b*N+M*H+I*it,r[15]=y*x+b*T+M*X+I*rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],p=t[14],g=t[3],_=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*h*u-r*o*f+n*h*f+s*o*p-n*l*p)+_*(+e*l*p-e*h*f+r*a*f-s*a*p+s*h*c-r*l*c)+m*(+e*h*u-e*o*p-r*a*u+n*a*p+r*o*c-n*h*c)+d*(-s*o*c-e*l*u+e*o*f+s*a*u-n*a*f+n*l*c)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],p=t[11],g=t[12],_=t[13],m=t[14],d=t[15],y=u*m*h-_*f*h+_*l*p-o*m*p-u*l*d+o*f*d,b=g*f*h-c*m*h-g*l*p+a*m*p+c*l*d-a*f*d,M=c*_*h-g*u*h+g*o*p-a*_*p-c*o*d+a*u*d,I=g*u*l-c*_*l-g*o*f+a*_*f+c*o*m-a*u*m,A=e*y+n*b+s*M+r*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=y*R,t[1]=(_*f*r-u*m*r-_*s*p+n*m*p+u*s*d-n*f*d)*R,t[2]=(o*m*r-_*l*r+_*s*h-n*m*h-o*s*d+n*l*d)*R,t[3]=(u*l*r-o*f*r-u*s*h+n*f*h+o*s*p-n*l*p)*R,t[4]=b*R,t[5]=(c*m*r-g*f*r+g*s*p-e*m*p-c*s*d+e*f*d)*R,t[6]=(g*l*r-a*m*r-g*s*h+e*m*h+a*s*d-e*l*d)*R,t[7]=(a*f*r-c*l*r+c*s*h-e*f*h-a*s*p+e*l*p)*R,t[8]=M*R,t[9]=(g*u*r-c*_*r-g*n*p+e*_*p+c*n*d-e*u*d)*R,t[10]=(a*_*r-g*o*r+g*n*h-e*_*h-a*n*d+e*o*d)*R,t[11]=(c*o*r-a*u*r-c*n*h+e*u*h+a*n*p-e*o*p)*R,t[12]=I*R,t[13]=(c*_*s-g*u*s+g*n*f-e*_*f-c*n*m+e*u*m)*R,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*R,t[15]=(a*u*s-c*o*s+c*n*l-e*u*l-a*n*f+e*o*f)*R,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,f=r*h,p=r*c,g=r*u,_=a*c,m=a*u,d=o*u,y=l*h,b=l*c,M=l*u,I=n.x,A=n.y,R=n.z;return s[0]=(1-(_+d))*I,s[1]=(p+M)*I,s[2]=(g-b)*I,s[3]=0,s[4]=(p-M)*A,s[5]=(1-(f+d))*A,s[6]=(m+y)*A,s[7]=0,s[8]=(g+b)*R,s[9]=(m-y)*R,s[10]=(1-(f+_))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Fi.set(s[0],s[1],s[2]).length();const a=Fi.set(s[4],s[5],s[6]).length(),o=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],cn.copy(this);const h=1/r,c=1/a,u=1/o;return cn.elements[0]*=h,cn.elements[1]*=h,cn.elements[2]*=h,cn.elements[4]*=c,cn.elements[5]*=c,cn.elements[6]*=c,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Un){const l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s);let p,g;if(o===Un)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===jr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Un){const l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(a-r),f=(e+t)*h,p=(n+s)*c;let g,_;if(o===Un)g=(a+r)*u,_=-2*u;else if(o===jr)g=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fi=new w,cn=new le,yd=new w(0,0,0),Sd=new w(1,1,1),Yn=new w,lr=new w,Ze=new w,Ql=new le,th=new gs;class gn{constructor(t=0,e=0,n=0,s=gn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ie(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ie(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ie(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ql,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return th.setFromEuler(this),this.setFromQuaternion(th,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gn.DEFAULT_ORDER="XYZ";class Lc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bd=0;const eh=new w,zi=new gs,An=new le,hr=new w,bs=new w,wd=new w,Ed=new gs,nh=new w(1,0,0),ih=new w(0,1,0),sh=new w(0,0,1),rh={type:"added"},Td={type:"removed"},Oi={type:"childadded",child:null},wa={type:"childremoved",child:null};class xe extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new w,e=new gn,n=new gs,s=new w(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Ot}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.multiply(zi),this}rotateOnWorldAxis(t,e){return zi.setFromAxisAngle(t,e),this.quaternion.premultiply(zi),this}rotateX(t){return this.rotateOnAxis(nh,t)}rotateY(t){return this.rotateOnAxis(ih,t)}rotateZ(t){return this.rotateOnAxis(sh,t)}translateOnAxis(t,e){return eh.copy(t).applyQuaternion(this.quaternion),this.position.add(eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nh,t)}translateY(t){return this.translateOnAxis(ih,t)}translateZ(t){return this.translateOnAxis(sh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(An.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?hr.copy(t):hr.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?An.lookAt(bs,hr,this.up):An.lookAt(hr,bs,this.up),this.quaternion.setFromRotationMatrix(An),s&&(An.extractRotation(s.matrixWorld),zi.setFromRotationMatrix(An),this.quaternion.premultiply(zi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rh),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Td),wa.child=t,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),An.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),An.multiply(t.parent.matrixWorld)),t.applyMatrix4(An),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rh),Oi.child=t,this.dispatchEvent(Oi),Oi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,wd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,Ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){const u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){const l=[];for(const h in o){const c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}xe.DEFAULT_UP=new w(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const un=new w,Rn=new w,Ea=new w,Cn=new w,ki=new w,Bi=new w,ah=new w,Ta=new w,Aa=new w,Ra=new w,Ca=new ae,Pa=new ae,La=new ae;class Je{constructor(t=new w,e=new w,n=new w){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Rn.subVectors(n,e),Ea.subVectors(t,e);const a=un.dot(un),o=un.dot(Rn),l=un.dot(Ea),h=Rn.dot(Rn),c=Rn.dot(Ea),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,p=(h*l-o*c)*f,g=(a*c-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Cn)===null?!1:Cn.x>=0&&Cn.y>=0&&Cn.x+Cn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Cn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Cn.x),l.addScaledVector(a,Cn.y),l.addScaledVector(o,Cn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ca.setScalar(0),Pa.setScalar(0),La.setScalar(0),Ca.fromBufferAttribute(t,e),Pa.fromBufferAttribute(t,n),La.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ca,r.x),a.addScaledVector(Pa,r.y),a.addScaledVector(La,r.z),a}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Rn.subVectors(t,e),un.cross(Rn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),un.cross(Rn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Je.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Je.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Je.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Je.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Je.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let a,o;ki.subVectors(s,n),Bi.subVectors(r,n),Ta.subVectors(t,n);const l=ki.dot(Ta),h=Bi.dot(Ta);if(l<=0&&h<=0)return e.copy(n);Aa.subVectors(t,s);const c=ki.dot(Aa),u=Bi.dot(Aa);if(c>=0&&u<=c)return e.copy(s);const f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(ki,a);Ra.subVectors(t,r);const p=ki.dot(Ra),g=Bi.dot(Ra);if(g>=0&&p<=g)return e.copy(r);const _=p*h-l*g;if(_<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(Bi,o);const m=c*g-p*u;if(m<=0&&u-c>=0&&p-g>=0)return ah.subVectors(r,s),o=(u-c)/(u-c+(p-g)),e.copy(s).addScaledVector(ah,o);const d=1/(m+_+f);return a=_*d,o=f*d,e.copy(n).addScaledVector(ki,a).addScaledVector(Bi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Dc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Lt{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,qt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=qt.workingColorSpace){return this.r=t,this.g=e,this.b=n,qt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=qt.workingColorSpace){if(t=cd(t,1),e=Ie(e,0,1),n=Ie(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Da(a,r,t+1/3),this.g=Da(a,r,t),this.b=Da(a,r,t-1/3)}return qt.toWorkingColorSpace(this,s),this}setStyle(t,e=Xe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){const n=Dc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=rs(t.r),this.g=rs(t.g),this.b=rs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return qt.fromWorkingColorSpace(Fe.copy(this),t),Math.round(Ie(Fe.r*255,0,255))*65536+Math.round(Ie(Fe.g*255,0,255))*256+Math.round(Ie(Fe.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=qt.workingColorSpace){qt.fromWorkingColorSpace(Fe.copy(this),e);const n=Fe.r,s=Fe.g,r=Fe.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,h;const c=(o+a)/2;if(o===a)l=0,h=0;else{const u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=qt.workingColorSpace){return qt.fromWorkingColorSpace(Fe.copy(this),e),t.r=Fe.r,t.g=Fe.g,t.b=Fe.b,t}getStyle(t=Xe){qt.fromWorkingColorSpace(Fe.copy(this),t);const e=Fe.r,n=Fe.g,s=Fe.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL($n),this.setHSL($n.h+t,$n.s+e,$n.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL($n),t.getHSL(cr);const n=ma($n.h,cr.h,e),s=ma($n.s,cr.s,e),r=ma($n.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Fe=new Lt;Lt.NAMES=Dc;let Ad=0;class Bn extends ms{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Qn(),this.name="",this.blending=is,this.side=ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=uo,this.blendEquation=gi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Lt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==co&&(n.blendSrc=this.blendSrc),this.blendDst!==uo&&(n.blendDst=this.blendDst),this.blendEquation!==gi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ee extends Bn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new w,ur=new ot;class qe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ko,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ur.fromBufferAttribute(this,e),ur.applyMatrix3(t),this.setXY(e,ur.x,ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ko&&(t.usage=this.usage),t}}class Ic extends qe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Uc extends qe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ve extends qe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Rd=0;const en=new le,Ia=new xe,Hi=new w,je=new Ks,ws=new Ks,Pe=new w;class De extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rc(t)?Uc:Ic)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ot().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return Ia.lookAt(t),Ia.updateMatrix(),this.applyMatrix4(Ia.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(n,3))}else{for(let n=0,s=e.count;n<s;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ks);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new w(-1/0,-1/0,-1/0),new w(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];je.setFromBufferAttribute(r),this.morphTargetsRelative?(Pe.addVectors(this.boundingBox.min,je.min),this.boundingBox.expandByPoint(Pe),Pe.addVectors(this.boundingBox.max,je.max),this.boundingBox.expandByPoint(Pe)):(this.boundingBox.expandByPoint(je.min),this.boundingBox.expandByPoint(je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new w,1/0);return}if(t){const n=this.boundingSphere.center;if(je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Pe.addVectors(je.min,ws.min),je.expandByPoint(Pe),Pe.addVectors(je.max,ws.max),je.expandByPoint(Pe)):(je.expandByPoint(ws.min),je.expandByPoint(ws.max))}je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Pe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Pe));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Pe.fromBufferAttribute(o,h),l&&(Hi.fromBufferAttribute(t,h),Pe.add(Hi)),s=Math.max(s,n.distanceToSquared(Pe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qe(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<n.count;L++)o[L]=new w,l[L]=new w;const h=new w,c=new w,u=new w,f=new ot,p=new ot,g=new ot,_=new w,m=new w;function d(L,x,v){h.fromBufferAttribute(n,L),c.fromBufferAttribute(n,x),u.fromBufferAttribute(n,v),f.fromBufferAttribute(r,L),p.fromBufferAttribute(r,x),g.fromBufferAttribute(r,v),c.sub(h),u.sub(h),p.sub(f),g.sub(f);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(_.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(C),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(C),o[L].add(_),o[x].add(_),o[v].add(_),l[L].add(m),l[x].add(m),l[v].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,x=y.length;L<x;++L){const v=y[L],C=v.start,N=v.count;for(let T=C,D=C+N;T<D;T+=3)d(t.getX(T+0),t.getX(T+1),t.getX(T+2))}const b=new w,M=new w,I=new w,A=new w;function R(L){I.fromBufferAttribute(s,L),A.copy(I);const x=o[L];b.copy(x),b.sub(I.multiplyScalar(I.dot(x))).normalize(),M.crossVectors(A,x);const C=M.dot(l[L])<0?-1:1;a.setXYZW(L,b.x,b.y,b.z,C)}for(let L=0,x=y.length;L<x;++L){const v=y[L],C=v.start,N=v.count;for(let T=C,D=C+N;T<D;T+=3)R(t.getX(T+0)),R(t.getX(T+1)),R(t.getX(T+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new qe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);const s=new w,r=new w,a=new w,o=new w,l=new w,h=new w,c=new w,u=new w;if(t)for(let f=0,p=t.count;f<p;f+=3){const g=t.getX(f+0),_=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Pe.fromBufferAttribute(t,e),Pe.normalize(),t.setXYZ(e,Pe.x,Pe.y,Pe.z)}toNonIndexed(){function t(o,l){const h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c);let p=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*c;for(let d=0;d<c;d++)f[g++]=h[p++]}return new qe(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new De,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],h=t(l,n);e.setAttribute(o,h)}const r=this.morphAttributes;for(const o in r){const l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){const f=h[c],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const h=n[l];t.data.attributes[l]=h.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){const p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const h in s){const c=s[h];this.setAttribute(h,c.clone(e))}const r=t.morphAttributes;for(const h in r){const c=[],u=r[h];for(let f=0,p=u.length;f<p;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let h=0,c=a.length;h<c;h++){const u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oh=new le,ri=new _l,dr=new Zs,lh=new w,fr=new w,pr=new w,mr=new w,Ua=new w,gr=new w,hh=new w,vr=new w;class kt extends xe{constructor(t=new De,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){gr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){const c=o[l],u=r[l];c!==0&&(Ua.fromBufferAttribute(u,t),a?gr.addScaledVector(Ua,c):gr.addScaledVector(Ua.sub(e),c))}e.add(gr)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),dr.copy(n.boundingSphere),dr.applyMatrix4(r),ri.copy(t.ray).recast(t.near),!(dr.containsPoint(ri.origin)===!1&&(ri.intersectSphere(dr,lh)===null||ri.origin.distanceToSquared(lh)>(t.far-t.near)**2))&&(oh.copy(r).invert(),ri.copy(t.ray).applyMatrix4(oh),!(n.boundingBox!==null&&ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ri)))}_computeIntersections(t,e,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,I=b;M<I;M+=3){const A=o.getX(M),R=o.getX(M+1),L=o.getX(M+2);s=_r(this,d,t,n,h,c,u,A,R,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const y=o.getX(m),b=o.getX(m+1),M=o.getX(m+2);s=_r(this,a,t,n,h,c,u,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=f.length;g<_;g++){const m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,I=b;M<I;M+=3){const A=M,R=M+1,L=M+2;s=_r(this,d,t,n,h,c,u,A,R,L),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,d=_;m<d;m+=3){const y=m,b=m+1,M=m+2;s=_r(this,a,t,n,h,c,u,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Cd(i,t,e,n,s,r,a,o){let l;if(t.side===$e?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ei,o),l===null)return null;vr.copy(o),vr.applyMatrix4(i.matrixWorld);const h=e.ray.origin.distanceTo(vr);return h<e.near||h>e.far?null:{distance:h,point:vr.clone(),object:i}}function _r(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,fr),i.getVertexPosition(l,pr),i.getVertexPosition(h,mr);const c=Cd(i,t,e,n,fr,pr,mr,hh);if(c){const u=new w;Je.getBarycoord(hh,fr,pr,mr,u),s&&(c.uv=Je.getInterpolatedAttribute(s,o,l,h,u,new ot)),r&&(c.uv1=Je.getInterpolatedAttribute(r,o,l,h,u,new ot)),a&&(c.normal=Je.getInterpolatedAttribute(a,o,l,h,u,new w),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));const f={a:o,b:l,c:h,normal:new w,materialIndex:0};Je.getNormal(fr,pr,mr,f.normal),c.face=f,c.barycoord=u}return c}class an extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],h=[],c=[],u=[];let f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(h,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(u,2));function g(_,m,d,y,b,M,I,A,R,L,x){const v=M/R,C=I/L,N=M/2,T=I/2,D=A/2,F=R+1,H=L+1;let X=0,B=0;const J=new w;for(let it=0;it<H;it++){const rt=it*C-T;for(let Tt=0;Tt<F;Tt++){const Vt=Tt*v-N;J[_]=Vt*y,J[m]=rt*b,J[d]=D,h.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[d]=A>0?1:-1,c.push(J.x,J.y,J.z),u.push(Tt/R),u.push(1-it/L),X+=1}}for(let it=0;it<L;it++)for(let rt=0;rt<R;rt++){const Tt=f+rt+F*it,Vt=f+rt+F*(it+1),$=f+(rt+1)+F*(it+1),tt=f+(rt+1)+F*it;l.push(Tt,Vt,tt),l.push(Vt,$,tt),B+=6}o.addGroup(p,B,x),p+=B,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function fs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Be(i){const t={};for(let e=0;e<i.length;e++){const n=fs(i[e]);for(const s in n)t[s]=n[s]}return t}function Pd(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Nc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:qt.workingColorSpace}const Ld={clone:fs,merge:Be};var Dd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class On extends Bn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dd,this.fragmentShader=Id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=fs(t.uniforms),this.uniformsGroups=Pd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Fc extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Un}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new w,ch=new ot,uh=new ot;class Ye extends Fc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Zo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan($r*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Zo*2*Math.atan(Math.tan($r*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qn.x,qn.y).multiplyScalar(-t/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qn.x,qn.y).multiplyScalar(-t/qn.z)}getViewSize(t,e){return this.getViewBounds(t,ch,uh),e.subVectors(uh,ch)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan($r*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vi=-90,Gi=1;class Ud extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Ye(Vi,Gi,t,e);s.layers=this.layers,this.add(s);const r=new Ye(Vi,Gi,t,e);r.layers=this.layers,this.add(r);const a=new Ye(Vi,Gi,t,e);a.layers=this.layers,this.add(a);const o=new Ye(Vi,Gi,t,e);o.layers=this.layers,this.add(o);const l=new Ye(Vi,Gi,t,e);l.layers=this.layers,this.add(l);const h=new Ye(Vi,Gi,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(const h of e)this.remove(h);if(t===Un)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===jr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class zc extends Ge{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:hs,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Nd extends Ti{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new zc(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new an(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:fs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Jn});r.uniforms.tEquirect.value=e;const a=new kt(s,r),o=e.minFilter;return e.minFilter===Si&&(e.minFilter=yn),new Ud(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}}const Na=new w,Fd=new w,zd=new Ot;class fi{constructor(t=new w(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Na.subVectors(n,e).cross(Fd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Na),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||zd.getNormalMatrix(t),s=this.coplanarPoint(Na).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ai=new Zs,xr=new w;class xl{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Un){const n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],f=s[7],p=s[8],g=s[9],_=s[10],m=s[11],d=s[12],y=s[13],b=s[14],M=s[15];if(n[0].setComponents(l-r,f-h,m-p,M-d).normalize(),n[1].setComponents(l+r,f+h,m+p,M+d).normalize(),n[2].setComponents(l+a,f+c,m+g,M+y).normalize(),n[3].setComponents(l-a,f-c,m-g,M-y).normalize(),n[4].setComponents(l-o,f-u,m-_,M-b).normalize(),e===Un)n[5].setComponents(l+o,f+u,m+_,M+b).normalize();else if(e===jr)n[5].setComponents(o,u,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ai.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ai.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ai)}intersectsSprite(t){return ai.center.set(0,0,0),ai.radius=.7071067811865476,ai.applyMatrix4(t.matrixWorld),this.intersectsSphere(ai)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Oc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Od(i){const t=new WeakMap;function e(o,l){const h=o.array,c=o.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){const c=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){const g=u[f],_=u[p];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++f,u[f]=_)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){const _=u[p];i.bufferSubData(h,_.start*c.BYTES_PER_ELEMENT,c,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}class vs extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,u=t/o,f=e/l,p=[],g=[],_=[],m=[];for(let d=0;d<c;d++){const y=d*f-a;for(let b=0;b<h;b++){const M=b*u-r;g.push(M,-y,0),_.push(0,0,1),m.push(b/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){const b=y+h*d,M=y+h*(d+1),I=y+1+h*(d+1),A=y+1+h*d;p.push(b,M,A),p.push(M,I,A)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new vs(t.width,t.height,t.widthSegments,t.heightSegments)}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bd=`#ifdef USE_ALPHAHASH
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
#endif`,Hd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Gd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Wd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xd=`#ifdef USE_AOMAP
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
#endif`,Yd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$d=`#ifdef USE_BATCHING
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
#endif`,qd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jd=`#ifdef USE_IRIDESCENCE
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
#endif`,Qd=`#ifdef USE_BUMPMAP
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
#endif`,tf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,nf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,af=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,lf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hf=`#define PI 3.141592653589793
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
} // validated`,cf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uf=`vec3 transformedNormal = objectNormal;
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
#endif`,df=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gf="gl_FragColor = linearToOutputTexel( gl_FragColor );",vf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_f=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mf=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sf=`#ifdef USE_ENVMAP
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
#endif`,bf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ef=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Af=`#ifdef USE_GRADIENTMAP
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
}`,Rf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lf=`uniform bool receiveShadow;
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
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,If=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ff=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zf=`PhysicalMaterial material;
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
#endif`,Of=`struct PhysicalMaterial {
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
}`,kf=`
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vf=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gf=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wf=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xf=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kf=`#if defined( USE_POINTS_UV )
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
#endif`,Zf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,tp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ep=`#ifdef USE_MORPHTARGETS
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
#endif`,np=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ip=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,op=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,lp=`#ifdef USE_NORMALMAP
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
#endif`,hp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,cp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_p=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Mp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wp=`float getShadowMask() {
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
}`,Ep=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tp=`#ifdef USE_SKINNING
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
#endif`,Ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Rp=`#ifdef USE_SKINNING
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
#endif`,Cp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ip=`#ifdef USE_TRANSMISSION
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
#endif`,Up=`#ifdef USE_TRANSMISSION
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
#endif`,Np=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Op=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const kp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bp=`uniform sampler2D t2D;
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
}`,Hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xp=`#include <common>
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
}`,Yp=`#if DEPTH_PACKING == 3200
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
}`,$p=`#define DISTANCE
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
}`,qp=`#define DISTANCE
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
}`,Kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Qp=`#include <common>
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
}`,tm=`uniform vec3 diffuse;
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
}`,em=`#define LAMBERT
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
}`,nm=`#define LAMBERT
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
}`,im=`#define MATCAP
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
}`,sm=`#define MATCAP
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
}`,rm=`#define NORMAL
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
}`,am=`#define NORMAL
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
}`,om=`#define PHONG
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
}`,lm=`#define PHONG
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
}`,hm=`#define STANDARD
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
}`,cm=`#define STANDARD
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
}`,um=`#define TOON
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
}`,dm=`#define TOON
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
}`,fm=`uniform float size;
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
}`,pm=`uniform vec3 diffuse;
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
}`,mm=`#include <common>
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
}`,gm=`uniform vec3 color;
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
}`,vm=`uniform float rotation;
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
}`,_m=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:kd,alphahash_pars_fragment:Bd,alphamap_fragment:Hd,alphamap_pars_fragment:Vd,alphatest_fragment:Gd,alphatest_pars_fragment:Wd,aomap_fragment:Xd,aomap_pars_fragment:Yd,batching_pars_vertex:$d,batching_vertex:qd,begin_vertex:Kd,beginnormal_vertex:Zd,bsdfs:jd,iridescence_fragment:Jd,bumpmap_pars_fragment:Qd,clipping_planes_fragment:tf,clipping_planes_pars_fragment:ef,clipping_planes_pars_vertex:nf,clipping_planes_vertex:sf,color_fragment:rf,color_pars_fragment:af,color_pars_vertex:of,color_vertex:lf,common:hf,cube_uv_reflection_fragment:cf,defaultnormal_vertex:uf,displacementmap_pars_vertex:df,displacementmap_vertex:ff,emissivemap_fragment:pf,emissivemap_pars_fragment:mf,colorspace_fragment:gf,colorspace_pars_fragment:vf,envmap_fragment:_f,envmap_common_pars_fragment:xf,envmap_pars_fragment:Mf,envmap_pars_vertex:yf,envmap_physical_pars_fragment:Df,envmap_vertex:Sf,fog_vertex:bf,fog_pars_vertex:wf,fog_fragment:Ef,fog_pars_fragment:Tf,gradientmap_pars_fragment:Af,lightmap_pars_fragment:Rf,lights_lambert_fragment:Cf,lights_lambert_pars_fragment:Pf,lights_pars_begin:Lf,lights_toon_fragment:If,lights_toon_pars_fragment:Uf,lights_phong_fragment:Nf,lights_phong_pars_fragment:Ff,lights_physical_fragment:zf,lights_physical_pars_fragment:Of,lights_fragment_begin:kf,lights_fragment_maps:Bf,lights_fragment_end:Hf,logdepthbuf_fragment:Vf,logdepthbuf_pars_fragment:Gf,logdepthbuf_pars_vertex:Wf,logdepthbuf_vertex:Xf,map_fragment:Yf,map_pars_fragment:$f,map_particle_fragment:qf,map_particle_pars_fragment:Kf,metalnessmap_fragment:Zf,metalnessmap_pars_fragment:jf,morphinstance_vertex:Jf,morphcolor_vertex:Qf,morphnormal_vertex:tp,morphtarget_pars_vertex:ep,morphtarget_vertex:np,normal_fragment_begin:ip,normal_fragment_maps:sp,normal_pars_fragment:rp,normal_pars_vertex:ap,normal_vertex:op,normalmap_pars_fragment:lp,clearcoat_normal_fragment_begin:hp,clearcoat_normal_fragment_maps:cp,clearcoat_pars_fragment:up,iridescence_pars_fragment:dp,opaque_fragment:fp,packing:pp,premultiplied_alpha_fragment:mp,project_vertex:gp,dithering_fragment:vp,dithering_pars_fragment:_p,roughnessmap_fragment:xp,roughnessmap_pars_fragment:Mp,shadowmap_pars_fragment:yp,shadowmap_pars_vertex:Sp,shadowmap_vertex:bp,shadowmask_pars_fragment:wp,skinbase_vertex:Ep,skinning_pars_vertex:Tp,skinning_vertex:Ap,skinnormal_vertex:Rp,specularmap_fragment:Cp,specularmap_pars_fragment:Pp,tonemapping_fragment:Lp,tonemapping_pars_fragment:Dp,transmission_fragment:Ip,transmission_pars_fragment:Up,uv_pars_fragment:Np,uv_pars_vertex:Fp,uv_vertex:zp,worldpos_vertex:Op,background_vert:kp,background_frag:Bp,backgroundCube_vert:Hp,backgroundCube_frag:Vp,cube_vert:Gp,cube_frag:Wp,depth_vert:Xp,depth_frag:Yp,distanceRGBA_vert:$p,distanceRGBA_frag:qp,equirect_vert:Kp,equirect_frag:Zp,linedashed_vert:jp,linedashed_frag:Jp,meshbasic_vert:Qp,meshbasic_frag:tm,meshlambert_vert:em,meshlambert_frag:nm,meshmatcap_vert:im,meshmatcap_frag:sm,meshnormal_vert:rm,meshnormal_frag:am,meshphong_vert:om,meshphong_frag:lm,meshphysical_vert:hm,meshphysical_frag:cm,meshtoon_vert:um,meshtoon_frag:dm,points_vert:fm,points_frag:pm,shadow_vert:mm,shadow_frag:gm,sprite_vert:vm,sprite_frag:_m},st={common:{diffuse:{value:new Lt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Lt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Lt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Lt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},_n={basic:{uniforms:Be([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Be([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Be([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new Lt(0)},specular:{value:new Lt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Be([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new Lt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Be([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new Lt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Be([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Be([st.points,st.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Be([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Be([st.common,st.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Be([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Be([st.sprite,st.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Be([st.common,st.displacementmap,{referencePosition:{value:new w},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Be([st.lights,st.fog,{color:{value:new Lt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};_n.physical={uniforms:Be([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Lt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Lt(0)},specularColor:{value:new Lt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Mr={r:0,b:0,g:0},oi=new gn,xm=new le;function Mm(i,t,e,n,s,r,a){const o=new Lt(0);let l=r===!0?0:1,h,c,u=null,f=0,p=null;function g(y){let b=y.isScene===!0?y.background:null;return b&&b.isTexture&&(b=(y.backgroundBlurriness>0?e:t).get(b)),b}function _(y){let b=!1;const M=g(y);M===null?d(o,l):M&&M.isColor&&(d(M,1),b=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,a):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,b){const M=g(b);M&&(M.isCubeTexture||M.mapping===ca)?(c===void 0&&(c=new kt(new an(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:fs(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(I,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),oi.copy(b.backgroundRotation),oi.x*=-1,oi.y*=-1,oi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),c.material.uniforms.envMap.value=M,c.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xm.makeRotationFromEuler(oi)),c.material.toneMapped=qt.getTransfer(M.colorSpace)!==ie,(u!==M||f!==M.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new kt(new vs(2,2),new On({name:"BackgroundMaterial",uniforms:fs(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=qt.getTransfer(M.colorSpace)!==ie,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||f!==M.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=M,f=M.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function d(y,b){y.getRGB(Mr,Nc(i)),n.buffers.color.setClear(Mr.r,Mr.g,Mr.b,b,a)}return{getClearColor:function(){return o},setClearColor:function(y,b=1){o.set(y),l=b,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:_,addToRenderList:m}}function ym(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null);let r=s,a=!1;function o(v,C,N,T,D){let F=!1;const H=u(T,N,C);r!==H&&(r=H,h(r.object)),F=p(v,T,N,D),F&&g(v,T,N,D),D!==null&&t.update(D,i.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,M(v,C,N,T),D!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(D).buffer))}function l(){return i.createVertexArray()}function h(v){return i.bindVertexArray(v)}function c(v){return i.deleteVertexArray(v)}function u(v,C,N){const T=N.wireframe===!0;let D=n[v.id];D===void 0&&(D={},n[v.id]=D);let F=D[C.id];F===void 0&&(F={},D[C.id]=F);let H=F[T];return H===void 0&&(H=f(l()),F[T]=H),H}function f(v){const C=[],N=[],T=[];for(let D=0;D<e;D++)C[D]=0,N[D]=0,T[D]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:N,attributeDivisors:T,object:v,attributes:{},index:null}}function p(v,C,N,T){const D=r.attributes,F=C.attributes;let H=0;const X=N.getAttributes();for(const B in X)if(X[B].location>=0){const it=D[B];let rt=F[B];if(rt===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(rt=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(rt=v.instanceColor)),it===void 0||it.attribute!==rt||rt&&it.data!==rt.data)return!0;H++}return r.attributesNum!==H||r.index!==T}function g(v,C,N,T){const D={},F=C.attributes;let H=0;const X=N.getAttributes();for(const B in X)if(X[B].location>=0){let it=F[B];it===void 0&&(B==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),B==="instanceColor"&&v.instanceColor&&(it=v.instanceColor));const rt={};rt.attribute=it,it&&it.data&&(rt.data=it.data),D[B]=rt,H++}r.attributes=D,r.attributesNum=H,r.index=T}function _(){const v=r.newAttributes;for(let C=0,N=v.length;C<N;C++)v[C]=0}function m(v){d(v,0)}function d(v,C){const N=r.newAttributes,T=r.enabledAttributes,D=r.attributeDivisors;N[v]=1,T[v]===0&&(i.enableVertexAttribArray(v),T[v]=1),D[v]!==C&&(i.vertexAttribDivisor(v,C),D[v]=C)}function y(){const v=r.newAttributes,C=r.enabledAttributes;for(let N=0,T=C.length;N<T;N++)C[N]!==v[N]&&(i.disableVertexAttribArray(N),C[N]=0)}function b(v,C,N,T,D,F,H){H===!0?i.vertexAttribIPointer(v,C,N,D,F):i.vertexAttribPointer(v,C,N,T,D,F)}function M(v,C,N,T){_();const D=T.attributes,F=N.getAttributes(),H=C.defaultAttributeValues;for(const X in F){const B=F[X];if(B.location>=0){let J=D[X];if(J===void 0&&(X==="instanceMatrix"&&v.instanceMatrix&&(J=v.instanceMatrix),X==="instanceColor"&&v.instanceColor&&(J=v.instanceColor)),J!==void 0){const it=J.normalized,rt=J.itemSize,Tt=t.get(J);if(Tt===void 0)continue;const Vt=Tt.buffer,$=Tt.type,tt=Tt.bytesPerElement,vt=$===i.INT||$===i.UNSIGNED_INT||J.gpuType===ul;if(J.isInterleavedBufferAttribute){const at=J.data,bt=at.stride,Pt=J.offset;if(at.isInstancedInterleavedBuffer){for(let Nt=0;Nt<B.locationSize;Nt++)d(B.location+Nt,at.meshPerAttribute);v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Nt=0;Nt<B.locationSize;Nt++)m(B.location+Nt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let Nt=0;Nt<B.locationSize;Nt++)b(B.location+Nt,rt/B.locationSize,$,it,bt*tt,(Pt+rt/B.locationSize*Nt)*tt,vt)}else{if(J.isInstancedBufferAttribute){for(let at=0;at<B.locationSize;at++)d(B.location+at,J.meshPerAttribute);v.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let at=0;at<B.locationSize;at++)m(B.location+at);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let at=0;at<B.locationSize;at++)b(B.location+at,rt/B.locationSize,$,it,rt*tt,rt/B.locationSize*at*tt,vt)}}else if(H!==void 0){const it=H[X];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(B.location,it);break;case 3:i.vertexAttrib3fv(B.location,it);break;case 4:i.vertexAttrib4fv(B.location,it);break;default:i.vertexAttrib1fv(B.location,it)}}}}y()}function I(){L();for(const v in n){const C=n[v];for(const N in C){const T=C[N];for(const D in T)c(T[D].object),delete T[D];delete C[N]}delete n[v]}}function A(v){if(n[v.id]===void 0)return;const C=n[v.id];for(const N in C){const T=C[N];for(const D in T)c(T[D].object),delete T[D];delete C[N]}delete n[v.id]}function R(v){for(const C in n){const N=n[C];if(N[v.id]===void 0)continue;const T=N[v.id];for(const D in T)c(T[D].object),delete T[D];delete N[v.id]}}function L(){x(),a=!0,r!==s&&(r=s,h(r.object))}function x(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:L,resetDefaultState:x,dispose:I,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Sm(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let p=0;for(let g=0;g<u;g++)p+=c[g];e.update(p,n,1)}function l(h,c,u,f){if(u===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)a(h[g],c[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,c,0,f,0,u);let g=0;for(let _=0;_<u;_++)g+=c[_]*f[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function bm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==pn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const L=R===qs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==zn&&n.convert(R)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==In&&!L)}function l(R){if(R==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:I,maxSamples:A}}function wm(i){const t=this;let e=null,n=0,s=!1,r=!1;const a=new fi,o=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,p){const g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{const y=r?0:n,b=y*4;let M=d.clippingState||null;l.value=M,M=c(g,f,b,p);for(let I=0;I!==b;++I)M[I]=e[I];d.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,p,g){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const d=p+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=p;b!==_;++b,M+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,M),m[M+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Em(i){let t=new WeakMap;function e(a,o){return o===Mo?a.mapping=hs:o===yo&&(a.mapping=cs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Mo||o===yo)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const h=new Nd(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class kc extends Fc{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const es=4,dh=[.125,.215,.35,.446,.526,.582],vi=20,Fa=new kc,fh=new Lt;let za=null,Oa=0,ka=0,Ba=!1;const pi=(1+Math.sqrt(5))/2,Wi=1/pi,ph=[new w(-pi,Wi,0),new w(pi,Wi,0),new w(-Wi,0,pi),new w(Wi,0,pi),new w(0,pi,-Wi),new w(0,pi,Wi),new w(-1,1,-1),new w(1,1,-1),new w(-1,1,1),new w(1,1,1)];class mh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){za=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,Oa,ka),this._renderer.xr.enabled=Ba,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===hs||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),Oa=this._renderer.getActiveCubeFace(),ka=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:qs,format:pn,colorSpace:ps,depthBuffer:!1},s=gh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tm(r)),this._blurMaterial=Am(r,t,e)}return s}_compileMaterial(t){const e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,Fa)}_sceneToCubeUV(t,e,n,s){const o=new Ye(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(fh),c.toneMapping=Nn,c.autoClear=!1;const p=new Ee({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),g=new kt(new an,p);let _=!1;const m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,_=!0):(p.color.copy(fh),_=!0);for(let d=0;d<6;d++){const y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(h[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,h[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,h[d]));const b=this._cubeSize;yr(s,y*b,d>2?b:0,b,b),c.setRenderTarget(s),_&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===hs||t.mapping===cs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vh());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new kt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Fa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ph[(s-r-1)%ph.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){const l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const c=3,u=new kt(this._lodPlanes[s],h),f=h.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*vi-1),_=r/g,m=isFinite(r)?1+Math.floor(c*_):vi;m>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${vi}`);const d=[];let y=0;for(let R=0;R<vi;++R){const L=R/_,x=Math.exp(-L*L/2);d.push(x),R===0?y+=x:R<m&&(y+=2*x)}for(let R=0;R<d.length;R++)d[R]=d[R]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-n;const M=this._sizeLods[s],I=3*M*(s>b-es?s-b+es:0),A=4*(this._cubeSize-M);yr(e,I,A,3*M,2*M),l.setRenderTarget(e),l.render(u,Fa)}}function Tm(i){const t=[],e=[],n=[];let s=i;const r=i-es+1+dh.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>i-es?l=dh[a-i+es-1]:a===0&&(l=0),n.push(l);const h=1/(o-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,_=3,m=2,d=1,y=new Float32Array(_*g*p),b=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let A=0;A<p;A++){const R=A%3*2/3-1,L=A>2?0:-1,x=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(x,_*g*A),b.set(f,m*g*A);const v=[A,A,A,A,A,A];M.set(v,d*g*A)}const I=new De;I.setAttribute("position",new qe(y,_)),I.setAttribute("uv",new qe(b,m)),I.setAttribute("faceIndex",new qe(M,d)),t.push(I),s>es&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function gh(i,t,e){const n=new Ti(i,t,e);return n.texture.mapping=ca,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Am(i,t,e){const n=new Float32Array(vi),s=new w(0,1,0);return new On({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function vh(){return new On({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function _h(){return new On({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function Rm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const l=o.mapping,h=l===Mo||l===yo,c=l===hs||l===cs;if(h||c){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new mh(i)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const p=o.image;return h&&p&&p.height>0||c&&p&&s(p)?(e===null&&(e=new mh(i)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){const l=o.target;l.removeEventListener("dispose",r);const h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Cm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Pm(i,t,e,n){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const _=f.morphAttributes[g];for(let m=0,d=_.length;m<d;m++)t.remove(_[m])}f.removeEventListener("dispose",a),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],i.ARRAY_BUFFER);const p=u.morphAttributes;for(const g in p){const _=p[g];for(let m=0,d=_.length;m<d;m++)t.update(_[m],i.ARRAY_BUFFER)}}function h(u){const f=[],p=u.index,g=u.attributes.position;let _=0;if(p!==null){const y=p.array;_=p.version;for(let b=0,M=y.length;b<M;b+=3){const I=y[b+0],A=y[b+1],R=y[b+2];f.push(I,A,A,R,R,I)}}else if(g!==void 0){const y=g.array;_=g.version;for(let b=0,M=y.length/3-1;b<M;b+=3){const I=b+0,A=b+1,R=b+2;f.push(I,A,A,R,R,I)}}else return;const m=new(Rc(f)?Uc:Ic)(f,1);m.version=_;const d=r.get(u);d&&t.remove(d),r.set(u,m)}function c(u){const f=r.get(u);if(f){const p=u.index;p!==null&&f.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function Lm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function h(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function c(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)h(f[d]/a,p[d],_[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,_,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*_[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function Dm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Im(i,t,e){const n=new WeakMap,s=new ae;function r(a,o,l){const h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0;let f=n.get(o);if(f===void 0||f.count!==u){let v=function(){L.dispose(),n.delete(o),o.removeEventListener("dispose",v)};var p=v;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,d=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],b=o.morphAttributes.color||[];let M=0;g===!0&&(M=1),_===!0&&(M=2),m===!0&&(M=3);let I=o.attributes.position.count*M,A=1;I>t.maxTextureSize&&(A=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const R=new Float32Array(I*A*4*u),L=new Pc(R,I,A,u);L.type=In,L.needsUpdate=!0;const x=M*4;for(let C=0;C<u;C++){const N=d[C],T=y[C],D=b[C],F=I*A*4*C;for(let H=0;H<N.count;H++){const X=H*x;g===!0&&(s.fromBufferAttribute(N,H),R[F+X+0]=s.x,R[F+X+1]=s.y,R[F+X+2]=s.z,R[F+X+3]=0),_===!0&&(s.fromBufferAttribute(T,H),R[F+X+4]=s.x,R[F+X+5]=s.y,R[F+X+6]=s.z,R[F+X+7]=0),m===!0&&(s.fromBufferAttribute(D,H),R[F+X+8]=s.x,R[F+X+9]=s.y,R[F+X+10]=s.z,R[F+X+11]=D.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new ot(I,A)},n.set(o,f),o.addEventListener("dispose",v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<h.length;m++)g+=h[m];const _=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Um(i,t,e,n){let s=new WeakMap;function r(l){const h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function o(l){const h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}class Bc extends Ge{constructor(t,e,n,s,r,a,o,l,h,c=ss){if(c!==ss&&c!==ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===ss&&(n=Ei),n===void 0&&c===ds&&(n=us),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:mn,this.minFilter=l!==void 0?l:mn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Hc=new Ge,xh=new Bc(1,1),Vc=new Pc,Gc=new xd,Wc=new zc,Mh=[],yh=[],Sh=new Float32Array(16),bh=new Float32Array(9),wh=new Float32Array(4);function _s(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ce(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function da(i,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Nm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),Ce(e,t)}}function zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),Ce(e,t)}}function Om(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),Ce(e,t)}}function km(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;wh.set(n),i.uniformMatrix2fv(this.addr,!1,wh),Ce(e,n)}}function Bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;bh.set(n),i.uniformMatrix3fv(this.addr,!1,bh),Ce(e,n)}}function Hm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ce(e,t)}else{if(Re(e,n))return;Sh.set(n),i.uniformMatrix4fv(this.addr,!1,Sh),Ce(e,n)}}function Vm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Gm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),Ce(e,t)}}function Wm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),Ce(e,t)}}function Xm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),Ce(e,t)}}function Ym(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function $m(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),Ce(e,t)}}function qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),Ce(e,t)}}function Km(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),Ce(e,t)}}function Zm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xh.compareFunction=Ac,r=xh):r=Hc,e.setTexture2D(t||r,s)}function jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gc,s)}function Jm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wc,s)}function Qm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vc,s)}function t0(i){switch(i){case 5126:return Nm;case 35664:return Fm;case 35665:return zm;case 35666:return Om;case 35674:return km;case 35675:return Bm;case 35676:return Hm;case 5124:case 35670:return Vm;case 35667:case 35671:return Gm;case 35668:case 35672:return Wm;case 35669:case 35673:return Xm;case 5125:return Ym;case 36294:return $m;case 36295:return qm;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Zm;case 35679:case 36299:case 36307:return jm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return Qm}}function e0(i,t){i.uniform1fv(this.addr,t)}function n0(i,t){const e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function i0(i,t){const e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function s0(i,t){const e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function r0(i,t){const e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function a0(i,t){const e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function o0(i,t){const e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function l0(i,t){i.uniform1iv(this.addr,t)}function h0(i,t){i.uniform2iv(this.addr,t)}function c0(i,t){i.uniform3iv(this.addr,t)}function u0(i,t){i.uniform4iv(this.addr,t)}function d0(i,t){i.uniform1uiv(this.addr,t)}function f0(i,t){i.uniform2uiv(this.addr,t)}function p0(i,t){i.uniform3uiv(this.addr,t)}function m0(i,t){i.uniform4uiv(this.addr,t)}function g0(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Hc,r[a])}function v0(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gc,r[a])}function _0(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wc,r[a])}function x0(i,t,e){const n=this.cache,s=t.length,r=da(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),Ce(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vc,r[a])}function M0(i){switch(i){case 5126:return e0;case 35664:return n0;case 35665:return i0;case 35666:return s0;case 35674:return r0;case 35675:return a0;case 35676:return o0;case 5124:case 35670:return l0;case 35667:case 35671:return h0;case 35668:case 35672:return c0;case 35669:case 35673:return u0;case 5125:return d0;case 36294:return f0;case 36295:return p0;case 36296:return m0;case 35678:case 36198:case 36298:case 36306:case 35682:return g0;case 35679:case 36299:case 36307:return v0;case 35680:case 36300:case 36308:case 36293:return _0;case 36289:case 36303:case 36311:case 36292:return x0}}class y0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=t0(e.type)}}class S0{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=M0(e.type)}}class b0{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],n)}}}const Ha=/(\w+)(\])?(\[|\.)?/g;function Eh(i,t){i.seq.push(t),i.map[t.id]=t}function w0(i,t,e){const n=i.name,s=n.length;for(Ha.lastIndex=0;;){const r=Ha.exec(n),a=Ha.lastIndex;let o=r[1];const l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Eh(e,h===void 0?new y0(o,i,t):new S0(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new b0(o),Eh(e,u)),e=u}}}class qr{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);w0(r,a,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&n.push(a)}return n}}function Th(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const E0=37297;let T0=0;function A0(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Ah=new Ot;function R0(i){qt._getMatrix(Ah,qt.workingColorSpace,i);const t=`mat3( ${Ah.elements.map(e=>e.toFixed(4))} )`;switch(qt.getTransfer(i)){case ua:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Rh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+A0(i.getShaderSource(t),a)}else return s}function C0(i,t){const e=R0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function P0(i,t){let e;switch(t){case $u:e="Linear";break;case qu:e="Reinhard";break;case Ku:e="Cineon";break;case mc:e="ACESFilmic";break;case ju:e="AgX";break;case Ju:e="Neutral";break;case Zu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Sr=new w;function L0(){qt.getLuminanceCoefficients(Sr);const i=Sr.x.toFixed(4),t=Sr.y.toFixed(4),e=Sr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function D0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function I0(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function U0(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Us(i){return i!==""}function Ch(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const N0=/^[ \t]*#include +<([\w\d./]+)>/gm;function jo(i){return i.replace(N0,z0)}const F0=new Map;function z0(i,t){let e=Ht[t];if(e===void 0){const n=F0.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return jo(e)}const O0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(O0,k0)}function k0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function B0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hl?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Ln&&(t="SHADOWMAP_TYPE_VSM"),t}function H0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case hs:case cs:t="ENVMAP_TYPE_CUBE";break;case ca:t="ENVMAP_TYPE_CUBE_UV";break}return t}function V0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function G0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case cl:t="ENVMAP_BLENDING_MULTIPLY";break;case Xu:t="ENVMAP_BLENDING_MIX";break;case Yu:t="ENVMAP_BLENDING_ADD";break}return t}function W0(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function X0(i,t,e,n){const s=i.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=B0(e),h=H0(e),c=V0(e),u=G0(e),f=W0(e),p=D0(e),g=I0(r),_=s.createProgram();let m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),d.length>0&&(d+=`
`)):(m=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),d=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Nn?"#define TONE_MAPPING":"",e.toneMapping!==Nn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Nn?P0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,C0("linearToOutputTexel",e.outputColorSpace),L0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),a=jo(a),a=Ch(a,e),a=Ph(a,e),o=jo(o),o=Ch(o,e),o=Ph(o,e),a=Lh(a),o=Lh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);const b=y+m+a,M=y+d+o,I=Th(s,s.VERTEX_SHADER,b),A=Th(s,s.FRAGMENT_SHADER,M);s.attachShader(_,I),s.attachShader(_,A),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function R(C){if(i.debug.checkShaderErrors){const N=s.getProgramInfoLog(_).trim(),T=s.getShaderInfoLog(I).trim(),D=s.getShaderInfoLog(A).trim();let F=!0,H=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,A);else{const X=Rh(s,I,"vertex"),B=Rh(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+X+`
`+B)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(T===""||D==="")&&(H=!1);H&&(C.diagnostics={runnable:F,programLog:N,vertexShader:{log:T,prefix:m},fragmentShader:{log:D,prefix:d}})}s.deleteShader(I),s.deleteShader(A),L=new qr(s,_),x=U0(s,_)}let L;this.getUniforms=function(){return L===void 0&&R(this),L};let x;this.getAttributes=function(){return x===void 0&&R(this),x};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,E0)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=T0++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=A,this}let Y0=0;class $0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new q0(t),e.set(t,n)),n}}class q0{constructor(t){this.id=Y0++,this.code=t,this.usedTimes=0}}function K0(i,t,e,n,s,r,a){const o=new Lc,l=new $0,h=new Set,c=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let p=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(x){return h.add(x),x===0?"uv":`uv${x}`}function m(x,v,C,N,T){const D=N.fog,F=T.geometry,H=x.isMeshStandardMaterial?N.environment:null,X=(x.isMeshStandardMaterial?e:t).get(x.envMap||H),B=X&&X.mapping===ca?X.image.height:null,J=g[x.type];x.precision!==null&&(p=s.getMaxPrecision(x.precision),p!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",p,"instead."));const it=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,rt=it!==void 0?it.length:0;let Tt=0;F.morphAttributes.position!==void 0&&(Tt=1),F.morphAttributes.normal!==void 0&&(Tt=2),F.morphAttributes.color!==void 0&&(Tt=3);let Vt,$,tt,vt;if(J){const ee=_n[J];Vt=ee.vertexShader,$=ee.fragmentShader}else Vt=x.vertexShader,$=x.fragmentShader,l.update(x),tt=l.getVertexShaderID(x),vt=l.getFragmentShaderID(x);const at=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Pt=T.isInstancedMesh===!0,Nt=T.isBatchedMesh===!0,oe=!!x.map,Gt=!!x.matcap,de=!!X,k=!!x.aoMap,Qe=!!x.lightMap,Wt=!!x.bumpMap,Xt=!!x.normalMap,Rt=!!x.displacementMap,fe=!!x.emissiveMap,At=!!x.metalnessMap,P=!!x.roughnessMap,S=x.anisotropy>0,V=x.clearcoat>0,Z=x.dispersion>0,Q=x.iridescence>0,q=x.sheen>0,wt=x.transmission>0,ht=S&&!!x.anisotropyMap,ft=V&&!!x.clearcoatMap,$t=V&&!!x.clearcoatNormalMap,et=V&&!!x.clearcoatRoughnessMap,mt=Q&&!!x.iridescenceMap,Ct=Q&&!!x.iridescenceThicknessMap,Dt=q&&!!x.sheenColorMap,gt=q&&!!x.sheenRoughnessMap,Yt=!!x.specularMap,Bt=!!x.specularColorMap,he=!!x.specularIntensityMap,U=wt&&!!x.transmissionMap,lt=wt&&!!x.thicknessMap,Y=!!x.gradientMap,j=!!x.alphaMap,dt=x.alphaTest>0,ct=!!x.alphaHash,Ft=!!x.extensions;let Me=Nn;x.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(Me=i.toneMapping);const Ue={shaderID:J,shaderType:x.type,shaderName:x.name,vertexShader:Vt,fragmentShader:$,defines:x.defines,customVertexShaderID:tt,customFragmentShaderID:vt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&T._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&T.instanceColor!==null,instancingMorph:Pt&&T.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:at===null?i.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ps,alphaToCoverage:!!x.alphaToCoverage,map:oe,matcap:Gt,envMap:de,envMapMode:de&&X.mapping,envMapCubeUVHeight:B,aoMap:k,lightMap:Qe,bumpMap:Wt,normalMap:Xt,displacementMap:f&&Rt,emissiveMap:fe,normalMapObjectSpace:Xt&&x.normalMapType===nd,normalMapTangentSpace:Xt&&x.normalMapType===vl,metalnessMap:At,roughnessMap:P,anisotropy:S,anisotropyMap:ht,clearcoat:V,clearcoatMap:ft,clearcoatNormalMap:$t,clearcoatRoughnessMap:et,dispersion:Z,iridescence:Q,iridescenceMap:mt,iridescenceThicknessMap:Ct,sheen:q,sheenColorMap:Dt,sheenRoughnessMap:gt,specularMap:Yt,specularColorMap:Bt,specularIntensityMap:he,transmission:wt,transmissionMap:U,thicknessMap:lt,gradientMap:Y,opaque:x.transparent===!1&&x.blending===is&&x.alphaToCoverage===!1,alphaMap:j,alphaTest:dt,alphaHash:ct,combine:x.combine,mapUv:oe&&_(x.map.channel),aoMapUv:k&&_(x.aoMap.channel),lightMapUv:Qe&&_(x.lightMap.channel),bumpMapUv:Wt&&_(x.bumpMap.channel),normalMapUv:Xt&&_(x.normalMap.channel),displacementMapUv:Rt&&_(x.displacementMap.channel),emissiveMapUv:fe&&_(x.emissiveMap.channel),metalnessMapUv:At&&_(x.metalnessMap.channel),roughnessMapUv:P&&_(x.roughnessMap.channel),anisotropyMapUv:ht&&_(x.anisotropyMap.channel),clearcoatMapUv:ft&&_(x.clearcoatMap.channel),clearcoatNormalMapUv:$t&&_(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&_(x.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&_(x.iridescenceMap.channel),iridescenceThicknessMapUv:Ct&&_(x.iridescenceThicknessMap.channel),sheenColorMapUv:Dt&&_(x.sheenColorMap.channel),sheenRoughnessMapUv:gt&&_(x.sheenRoughnessMap.channel),specularMapUv:Yt&&_(x.specularMap.channel),specularColorMapUv:Bt&&_(x.specularColorMap.channel),specularIntensityMapUv:he&&_(x.specularIntensityMap.channel),transmissionMapUv:U&&_(x.transmissionMap.channel),thicknessMapUv:lt&&_(x.thicknessMap.channel),alphaMapUv:j&&_(x.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Xt||S),vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!F.attributes.uv&&(oe||j),fog:!!D,useFog:x.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:x.flatShading===!0,sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:bt,skinning:T.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:rt,morphTextureStride:Tt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:oe&&x.map.isVideoTexture===!0&&qt.getTransfer(x.map.colorSpace)===ie,decodeVideoTextureEmissive:fe&&x.emissiveMap.isVideoTexture===!0&&qt.getTransfer(x.emissiveMap.colorSpace)===ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===rn,flipSided:x.side===$e,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ft&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&x.extensions.multiDraw===!0||Nt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ue.vertexUv1s=h.has(1),Ue.vertexUv2s=h.has(2),Ue.vertexUv3s=h.has(3),h.clear(),Ue}function d(x){const v=[];if(x.shaderID?v.push(x.shaderID):(v.push(x.customVertexShaderID),v.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)v.push(C),v.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(y(v,x),b(v,x),v.push(i.outputColorSpace)),v.push(x.customProgramCacheKey),v.join()}function y(x,v){x.push(v.precision),x.push(v.outputColorSpace),x.push(v.envMapMode),x.push(v.envMapCubeUVHeight),x.push(v.mapUv),x.push(v.alphaMapUv),x.push(v.lightMapUv),x.push(v.aoMapUv),x.push(v.bumpMapUv),x.push(v.normalMapUv),x.push(v.displacementMapUv),x.push(v.emissiveMapUv),x.push(v.metalnessMapUv),x.push(v.roughnessMapUv),x.push(v.anisotropyMapUv),x.push(v.clearcoatMapUv),x.push(v.clearcoatNormalMapUv),x.push(v.clearcoatRoughnessMapUv),x.push(v.iridescenceMapUv),x.push(v.iridescenceThicknessMapUv),x.push(v.sheenColorMapUv),x.push(v.sheenRoughnessMapUv),x.push(v.specularMapUv),x.push(v.specularColorMapUv),x.push(v.specularIntensityMapUv),x.push(v.transmissionMapUv),x.push(v.thicknessMapUv),x.push(v.combine),x.push(v.fogExp2),x.push(v.sizeAttenuation),x.push(v.morphTargetsCount),x.push(v.morphAttributeCount),x.push(v.numDirLights),x.push(v.numPointLights),x.push(v.numSpotLights),x.push(v.numSpotLightMaps),x.push(v.numHemiLights),x.push(v.numRectAreaLights),x.push(v.numDirLightShadows),x.push(v.numPointLightShadows),x.push(v.numSpotLightShadows),x.push(v.numSpotLightShadowsWithMaps),x.push(v.numLightProbes),x.push(v.shadowMapType),x.push(v.toneMapping),x.push(v.numClippingPlanes),x.push(v.numClipIntersection),x.push(v.depthPacking)}function b(x,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),x.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),x.push(o.mask)}function M(x){const v=g[x.type];let C;if(v){const N=_n[v];C=Ld.clone(N.uniforms)}else C=x.uniforms;return C}function I(x,v){let C;for(let N=0,T=c.length;N<T;N++){const D=c[N];if(D.cacheKey===v){C=D,++C.usedTimes;break}}return C===void 0&&(C=new X0(i,v,x,r),c.push(C)),C}function A(x){if(--x.usedTimes===0){const v=c.indexOf(x);c[v]=c[c.length-1],c.pop(),x.destroy()}}function R(x){l.remove(x)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:I,releaseProgram:A,releaseShaderCache:R,programs:c,dispose:L}}function Z0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function j0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ih(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Uh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,g,_,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=_,d.group=m),t++,d}function o(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,_,m){const d=a(u,f,p,g,_,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function h(u,f){e.length>1&&e.sort(u||j0),n.length>1&&n.sort(f||Ih),s.length>1&&s.sort(f||Ih)}function c(){for(let u=t,f=i.length;u<f;u++){const p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function J0(){let i=new WeakMap;function t(n,s){const r=i.get(n);let a;return r===void 0?(a=new Uh,i.set(n,[a])):s>=r.length?(a=new Uh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Q0(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new w,color:new Lt};break;case"SpotLight":e={position:new w,direction:new w,color:new Lt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new w,color:new Lt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new w,skyColor:new Lt,groundColor:new Lt};break;case"RectAreaLight":e={color:new Lt,position:new w,halfWidth:new w,halfHeight:new w};break}return i[t.id]=e,e}}}function tg(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let eg=0;function ng(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function ig(i){const t=new Q0,e=tg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new w);const s=new w,r=new le,a=new le;function o(h){let c=0,u=0,f=0;for(let x=0;x<9;x++)n.probe[x].set(0,0,0);let p=0,g=0,_=0,m=0,d=0,y=0,b=0,M=0,I=0,A=0,R=0;h.sort(ng);for(let x=0,v=h.length;x<v;x++){const C=h[x],N=C.color,T=C.intensity,D=C.distance,F=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=N.r*T,u+=N.g*T,f+=N.b*T;else if(C.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(C.sh.coefficients[H],T);R++}else if(C.isDirectionalLight){const H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const X=C.shadow,B=e.get(C);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=C.shadow.matrix,y++}n.directional[p]=H,p++}else if(C.isSpotLight){const H=t.get(C);H.position.setFromMatrixPosition(C.matrixWorld),H.color.copy(N).multiplyScalar(T),H.distance=D,H.coneCos=Math.cos(C.angle),H.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),H.decay=C.decay,n.spot[_]=H;const X=C.shadow;if(C.map&&(n.spotLightMap[I]=C.map,I++,X.updateMatrices(C),C.castShadow&&A++),n.spotLightMatrix[_]=X.matrix,C.castShadow){const B=e.get(C);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,n.spotShadow[_]=B,n.spotShadowMap[_]=F,M++}_++}else if(C.isRectAreaLight){const H=t.get(C);H.color.copy(N).multiplyScalar(T),H.halfWidth.set(C.width*.5,0,0),H.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=H,m++}else if(C.isPointLight){const H=t.get(C);if(H.color.copy(C.color).multiplyScalar(C.intensity),H.distance=C.distance,H.decay=C.decay,C.castShadow){const X=C.shadow,B=e.get(C);B.shadowIntensity=X.intensity,B.shadowBias=X.bias,B.shadowNormalBias=X.normalBias,B.shadowRadius=X.radius,B.shadowMapSize=X.mapSize,B.shadowCameraNear=X.camera.near,B.shadowCameraFar=X.camera.far,n.pointShadow[g]=B,n.pointShadowMap[g]=F,n.pointShadowMatrix[g]=C.shadow.matrix,b++}n.point[g]=H,g++}else if(C.isHemisphereLight){const H=t.get(C);H.skyColor.copy(C.color).multiplyScalar(T),H.groundColor.copy(C.groundColor).multiplyScalar(T),n.hemi[d]=H,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;const L=n.hash;(L.directionalLength!==p||L.pointLength!==g||L.spotLength!==_||L.rectAreaLength!==m||L.hemiLength!==d||L.numDirectionalShadows!==y||L.numPointShadows!==b||L.numSpotShadows!==M||L.numSpotMaps!==I||L.numLightProbes!==R)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=M+I-A,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=R,L.directionalLength=p,L.pointLength=g,L.spotLength=_,L.rectAreaLength=m,L.hemiLength=d,L.numDirectionalShadows=y,L.numPointShadows=b,L.numSpotShadows=M,L.numSpotMaps=I,L.numLightProbes=R,n.version=eg++)}function l(h,c){let u=0,f=0,p=0,g=0,_=0;const m=c.matrixWorldInverse;for(let d=0,y=h.length;d<y;d++){const b=h[d];if(b.isDirectionalLight){const M=n.directional[u];M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),u++}else if(b.isSpotLight){const M=n.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){const M=n.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),a.identity(),r.copy(b.matrixWorld),r.premultiply(m),a.extractRotation(r),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const M=n.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){const M=n.hemi[_];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Nh(i){const t=new ig(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function sg(i){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new Nh(i),t.set(s,[o])):r>=a.length?(o=new Nh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class rg extends Bn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ag extends Bn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lg=`uniform sampler2D shadow_pass;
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
}`;function hg(i,t,e){let n=new xl;const s=new ot,r=new ot,a=new ae,o=new rg({depthPacking:ed}),l=new ag,h={},c=e.maxTextureSize,u={[ei]:$e,[$e]:ei,[rn]:rn},f=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:og,fragmentShader:lg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const g=new De;g.setAttribute("position",new qe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new kt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hl;let d=this.type;this.render=function(A,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const x=i.getRenderTarget(),v=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),N=i.state;N.setBlending(Jn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const T=d!==Ln&&this.type===Ln,D=d===Ln&&this.type!==Ln;for(let F=0,H=A.length;F<H;F++){const X=A[F],B=X.shadow;if(B===void 0){console.warn("THREE.WebGLShadowMap:",X,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);const J=B.getFrameExtents();if(s.multiply(J),r.copy(B.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/J.x),s.x=r.x*J.x,B.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/J.y),s.y=r.y*J.y,B.mapSize.y=r.y)),B.map===null||T===!0||D===!0){const rt=this.type!==Ln?{minFilter:mn,magFilter:mn}:{};B.map!==null&&B.map.dispose(),B.map=new Ti(s.x,s.y,rt),B.map.texture.name=X.name+".shadowMap",B.camera.updateProjectionMatrix()}i.setRenderTarget(B.map),i.clear();const it=B.getViewportCount();for(let rt=0;rt<it;rt++){const Tt=B.getViewport(rt);a.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),N.viewport(a),B.updateMatrices(X,rt),n=B.getFrustum(),M(R,L,B.camera,X,this.type)}B.isPointLightShadow!==!0&&this.type===Ln&&y(B,L),B.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(x,v,C)};function y(A,R){const L=t.update(_);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Ti(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(R,null,L,f,_,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(R,null,L,p,_,null)}function b(A,R,L,x){let v=null;const C=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(C!==void 0)v=C;else if(v=L.isPointLight===!0?l:o,i.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const N=v.uuid,T=R.uuid;let D=h[N];D===void 0&&(D={},h[N]=D);let F=D[T];F===void 0&&(F=v.clone(),D[T]=F,R.addEventListener("dispose",I)),v=F}if(v.visible=R.visible,v.wireframe=R.wireframe,x===Ln?v.side=R.shadowSide!==null?R.shadowSide:R.side:v.side=R.shadowSide!==null?R.shadowSide:u[R.side],v.alphaMap=R.alphaMap,v.alphaTest=R.alphaTest,v.map=R.map,v.clipShadows=R.clipShadows,v.clippingPlanes=R.clippingPlanes,v.clipIntersection=R.clipIntersection,v.displacementMap=R.displacementMap,v.displacementScale=R.displacementScale,v.displacementBias=R.displacementBias,v.wireframeLinewidth=R.wireframeLinewidth,v.linewidth=R.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const N=i.properties.get(v);N.light=L}return v}function M(A,R,L,x,v){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&v===Ln)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const T=t.update(A),D=A.material;if(Array.isArray(D)){const F=T.groups;for(let H=0,X=F.length;H<X;H++){const B=F[H],J=D[B.materialIndex];if(J&&J.visible){const it=b(A,J,x,v);A.onBeforeShadow(i,A,R,L,T,it,B),i.renderBufferDirect(L,null,T,it,A,B),A.onAfterShadow(i,A,R,L,T,it,B)}}}else if(D.visible){const F=b(A,D,x,v);A.onBeforeShadow(i,A,R,L,T,F,null),i.renderBufferDirect(L,null,T,F,A,null),A.onAfterShadow(i,A,R,L,T,F,null)}}const N=A.children;for(let T=0,D=N.length;T<D;T++)M(N[T],R,L,x,v)}function I(A){A.target.removeEventListener("dispose",I);for(const L in h){const x=h[L],v=A.target.uuid;v in x&&(x[v].dispose(),delete x[v])}}}const cg={[fo]:po,[mo]:_o,[go]:xo,[ls]:vo,[po]:fo,[_o]:mo,[xo]:go,[vo]:ls};function ug(i,t){function e(){let U=!1;const lt=new ae;let Y=null;const j=new ae(0,0,0,0);return{setMask:function(dt){Y!==dt&&!U&&(i.colorMask(dt,dt,dt,dt),Y=dt)},setLocked:function(dt){U=dt},setClear:function(dt,ct,Ft,Me,Ue){Ue===!0&&(dt*=Me,ct*=Me,Ft*=Me),lt.set(dt,ct,Ft,Me),j.equals(lt)===!1&&(i.clearColor(dt,ct,Ft,Me),j.copy(lt))},reset:function(){U=!1,Y=null,j.set(-1,0,0,0)}}}function n(){let U=!1,lt=!1,Y=null,j=null,dt=null;return{setReversed:function(ct){if(lt!==ct){const Ft=t.get("EXT_clip_control");lt?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const Me=dt;dt=null,this.setClear(Me)}lt=ct},getReversed:function(){return lt},setTest:function(ct){ct?at(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(ct){Y!==ct&&!U&&(i.depthMask(ct),Y=ct)},setFunc:function(ct){if(lt&&(ct=cg[ct]),j!==ct){switch(ct){case fo:i.depthFunc(i.NEVER);break;case po:i.depthFunc(i.ALWAYS);break;case mo:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case go:i.depthFunc(i.EQUAL);break;case vo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case xo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}j=ct}},setLocked:function(ct){U=ct},setClear:function(ct){dt!==ct&&(lt&&(ct=1-ct),i.clearDepth(ct),dt=ct)},reset:function(){U=!1,Y=null,j=null,dt=null,lt=!1}}}function s(){let U=!1,lt=null,Y=null,j=null,dt=null,ct=null,Ft=null,Me=null,Ue=null;return{setTest:function(ee){U||(ee?at(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(ee){lt!==ee&&!U&&(i.stencilMask(ee),lt=ee)},setFunc:function(ee,on,bn){(Y!==ee||j!==on||dt!==bn)&&(i.stencilFunc(ee,on,bn),Y=ee,j=on,dt=bn)},setOp:function(ee,on,bn){(ct!==ee||Ft!==on||Me!==bn)&&(i.stencilOp(ee,on,bn),ct=ee,Ft=on,Me=bn)},setLocked:function(ee){U=ee},setClear:function(ee){Ue!==ee&&(i.clearStencil(ee),Ue=ee)},reset:function(){U=!1,lt=null,Y=null,j=null,dt=null,ct=null,Ft=null,Me=null,Ue=null}}}const r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap;let c={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,y=null,b=null,M=null,I=null,A=null,R=new Lt(0,0,0),L=0,x=!1,v=null,C=null,N=null,T=null,D=null;const F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let H=!1,X=0;const B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(X=parseFloat(/^WebGL (\d)/.exec(B)[1]),H=X>=1):B.indexOf("OpenGL ES")!==-1&&(X=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),H=X>=2);let J=null,it={};const rt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Vt=new ae().fromArray(rt),$=new ae().fromArray(Tt);function tt(U,lt,Y,j){const dt=new Uint8Array(4),ct=i.createTexture();i.bindTexture(U,ct),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ft=0;Ft<Y;Ft++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,j,0,i.RGBA,i.UNSIGNED_BYTE,dt):i.texImage2D(lt+Ft,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,dt);return ct}const vt={};vt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),vt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),vt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(i.DEPTH_TEST),a.setFunc(ls),Wt(!1),Xt(Hl),at(i.CULL_FACE),k(Jn);function at(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function bt(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function Pt(U,lt){return u[U]!==lt?(i.bindFramebuffer(U,lt),u[U]=lt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function Nt(U,lt){let Y=p,j=!1;if(U){Y=f.get(lt),Y===void 0&&(Y=[],f.set(lt,Y));const dt=U.textures;if(Y.length!==dt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Ft=dt.length;ct<Ft;ct++)Y[ct]=i.COLOR_ATTACHMENT0+ct;Y.length=dt.length,j=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,j=!0);j&&i.drawBuffers(Y)}function oe(U){return g!==U?(i.useProgram(U),g=U,!0):!1}const Gt={[gi]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Cu]:i.FUNC_REVERSE_SUBTRACT};Gt[Pu]=i.MIN,Gt[Lu]=i.MAX;const de={[Du]:i.ZERO,[Iu]:i.ONE,[Uu]:i.SRC_COLOR,[co]:i.SRC_ALPHA,[Bu]:i.SRC_ALPHA_SATURATE,[Ou]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Nu]:i.ONE_MINUS_SRC_COLOR,[uo]:i.ONE_MINUS_SRC_ALPHA,[ku]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[Hu]:i.CONSTANT_COLOR,[Vu]:i.ONE_MINUS_CONSTANT_COLOR,[Gu]:i.CONSTANT_ALPHA,[Wu]:i.ONE_MINUS_CONSTANT_ALPHA};function k(U,lt,Y,j,dt,ct,Ft,Me,Ue,ee){if(U===Jn){_===!0&&(bt(i.BLEND),_=!1);return}if(_===!1&&(at(i.BLEND),_=!0),U!==Au){if(U!==m||ee!==x){if((d!==gi||M!==gi)&&(i.blendEquation(i.FUNC_ADD),d=gi,M=gi),ee)switch(U){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.ONE,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Os:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Vl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}y=null,b=null,I=null,A=null,R.set(0,0,0),L=0,m=U,x=ee}return}dt=dt||lt,ct=ct||Y,Ft=Ft||j,(lt!==d||dt!==M)&&(i.blendEquationSeparate(Gt[lt],Gt[dt]),d=lt,M=dt),(Y!==y||j!==b||ct!==I||Ft!==A)&&(i.blendFuncSeparate(de[Y],de[j],de[ct],de[Ft]),y=Y,b=j,I=ct,A=Ft),(Me.equals(R)===!1||Ue!==L)&&(i.blendColor(Me.r,Me.g,Me.b,Ue),R.copy(Me),L=Ue),m=U,x=!1}function Qe(U,lt){U.side===rn?bt(i.CULL_FACE):at(i.CULL_FACE);let Y=U.side===$e;lt&&(Y=!Y),Wt(Y),U.blending===is&&U.transparent===!1?k(Jn):k(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);const j=U.stencilWrite;o.setTest(j),j&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),fe(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(U){v!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),v=U)}function Xt(U){U!==wu?(at(i.CULL_FACE),U!==C&&(U===Hl?i.cullFace(i.BACK):U===Eu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),C=U}function Rt(U){U!==N&&(H&&i.lineWidth(U),N=U)}function fe(U,lt,Y){U?(at(i.POLYGON_OFFSET_FILL),(T!==lt||D!==Y)&&(i.polygonOffset(lt,Y),T=lt,D=Y)):bt(i.POLYGON_OFFSET_FILL)}function At(U){U?at(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function P(U){U===void 0&&(U=i.TEXTURE0+F-1),J!==U&&(i.activeTexture(U),J=U)}function S(U,lt,Y){Y===void 0&&(J===null?Y=i.TEXTURE0+F-1:Y=J);let j=it[Y];j===void 0&&(j={type:void 0,texture:void 0},it[Y]=j),(j.type!==U||j.texture!==lt)&&(J!==Y&&(i.activeTexture(Y),J=Y),i.bindTexture(U,lt||vt[U]),j.type=U,j.texture=lt)}function V(){const U=it[J];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Q(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function mt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ct(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(U){Vt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Vt.copy(U))}function gt(U){$.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),$.copy(U))}function Yt(U,lt){let Y=h.get(lt);Y===void 0&&(Y=new WeakMap,h.set(lt,Y));let j=Y.get(U);j===void 0&&(j=i.getUniformBlockIndex(lt,U.name),Y.set(U,j))}function Bt(U,lt){const j=h.get(lt).get(U);l.get(lt)!==j&&(i.uniformBlockBinding(lt,j,U.__bindingPointIndex),l.set(lt,j))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},J=null,it={},u={},f=new WeakMap,p=[],g=null,_=!1,m=null,d=null,y=null,b=null,M=null,I=null,A=null,R=new Lt(0,0,0),L=0,x=!1,v=null,C=null,N=null,T=null,D=null,Vt.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:bt,bindFramebuffer:Pt,drawBuffers:Nt,useProgram:oe,setBlending:k,setMaterial:Qe,setFlipSided:Wt,setCullFace:Xt,setLineWidth:Rt,setPolygonOffset:fe,setScissorTest:At,activeTexture:P,bindTexture:S,unbindTexture:V,compressedTexImage2D:Z,compressedTexImage3D:Q,texImage2D:mt,texImage3D:Ct,updateUBOMapping:Yt,uniformBlockBinding:Bt,texStorage2D:$t,texStorage3D:et,texSubImage2D:q,texSubImage3D:wt,compressedTexSubImage2D:ht,compressedTexSubImage3D:ft,scissor:Dt,viewport:gt,reset:he}}function Fh(i,t,e,n){const s=dg(n);switch(e){case Mc:return i*t;case Sc:return i*t;case bc:return i*t*2;case wc:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case Ec:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case yc:return i*t*3/s.components*s.byteLength;case pn:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Vr:case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Wr:case Xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wo:case To:return Math.max(i,16)*Math.max(t,8)/4;case bo:case Eo:return Math.max(i,8)*Math.max(t,8)/2;case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Uo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case No:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case zo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Oo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Yr:case Wo:case Xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tc:case Yo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case $o:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dg(i){switch(i){case zn:case vc:return{byteLength:1,components:1};case Gs:case _c:case qs:return{byteLength:2,components:1};case dl:case fl:return{byteLength:2,components:4};case Ei:case ul:case In:return{byteLength:4,components:1};case xc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function fg(i,t,e,n,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ot,c=new WeakMap;let u;const f=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return p?new OffscreenCanvas(P,S):Jr("canvas")}function _(P,S,V){let Z=1;const Q=At(P);if((Q.width>V||Q.height>V)&&(Z=V/Math.max(Q.width,Q.height)),Z<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(Z*Q.width),wt=Math.floor(Z*Q.height);u===void 0&&(u=g(q,wt));const ht=S?g(q,wt):u;return ht.width=q,ht.height=wt,ht.getContext("2d").drawImage(P,0,0,q,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+q+"x"+wt+")."),ht}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),P;return P}function m(P){return P.generateMipmaps}function d(P){i.generateMipmap(P)}function y(P){return P.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?i.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(P,S,V,Z,Q=!1){if(P!==null){if(i[P]!==void 0)return i[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=S;if(S===i.RED&&(V===i.FLOAT&&(q=i.R32F),V===i.HALF_FLOAT&&(q=i.R16F),V===i.UNSIGNED_BYTE&&(q=i.R8)),S===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.R8UI),V===i.UNSIGNED_SHORT&&(q=i.R16UI),V===i.UNSIGNED_INT&&(q=i.R32UI),V===i.BYTE&&(q=i.R8I),V===i.SHORT&&(q=i.R16I),V===i.INT&&(q=i.R32I)),S===i.RG&&(V===i.FLOAT&&(q=i.RG32F),V===i.HALF_FLOAT&&(q=i.RG16F),V===i.UNSIGNED_BYTE&&(q=i.RG8)),S===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RG8UI),V===i.UNSIGNED_SHORT&&(q=i.RG16UI),V===i.UNSIGNED_INT&&(q=i.RG32UI),V===i.BYTE&&(q=i.RG8I),V===i.SHORT&&(q=i.RG16I),V===i.INT&&(q=i.RG32I)),S===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGB8UI),V===i.UNSIGNED_SHORT&&(q=i.RGB16UI),V===i.UNSIGNED_INT&&(q=i.RGB32UI),V===i.BYTE&&(q=i.RGB8I),V===i.SHORT&&(q=i.RGB16I),V===i.INT&&(q=i.RGB32I)),S===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),V===i.UNSIGNED_INT&&(q=i.RGBA32UI),V===i.BYTE&&(q=i.RGBA8I),V===i.SHORT&&(q=i.RGBA16I),V===i.INT&&(q=i.RGBA32I)),S===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),S===i.RGBA){const wt=Q?ua:qt.getTransfer(Z);V===i.FLOAT&&(q=i.RGBA32F),V===i.HALF_FLOAT&&(q=i.RGBA16F),V===i.UNSIGNED_BYTE&&(q=wt===ie?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function M(P,S){let V;return P?S===null||S===Ei||S===us?V=i.DEPTH24_STENCIL8:S===In?V=i.DEPTH32F_STENCIL8:S===Gs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Ei||S===us?V=i.DEPTH_COMPONENT24:S===In?V=i.DEPTH_COMPONENT32F:S===Gs&&(V=i.DEPTH_COMPONENT16),V}function I(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==mn&&P.minFilter!==yn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function A(P){const S=P.target;S.removeEventListener("dispose",A),L(S),S.isVideoTexture&&c.delete(S)}function R(P){const S=P.target;S.removeEventListener("dispose",R),v(S)}function L(P){const S=n.get(P);if(S.__webglInit===void 0)return;const V=P.source,Z=f.get(V);if(Z){const Q=Z[S.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&x(P),Object.keys(Z).length===0&&f.delete(V)}n.remove(P)}function x(P){const S=n.get(P);i.deleteTexture(S.__webglTexture);const V=P.source,Z=f.get(V);delete Z[S.__cacheKey],a.memory.textures--}function v(P){const S=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(S.__webglFramebuffer[Z]))for(let Q=0;Q<S.__webglFramebuffer[Z].length;Q++)i.deleteFramebuffer(S.__webglFramebuffer[Z][Q]);else i.deleteFramebuffer(S.__webglFramebuffer[Z]);S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer[Z])}else{if(Array.isArray(S.__webglFramebuffer))for(let Z=0;Z<S.__webglFramebuffer.length;Z++)i.deleteFramebuffer(S.__webglFramebuffer[Z]);else i.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&i.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&i.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Z=0;Z<S.__webglColorRenderbuffer.length;Z++)S.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(S.__webglColorRenderbuffer[Z]);S.__webglDepthRenderbuffer&&i.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const V=P.textures;for(let Z=0,Q=V.length;Z<Q;Z++){const q=n.get(V[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),a.memory.textures--),n.remove(V[Z])}n.remove(P)}let C=0;function N(){C=0}function T(){const P=C;return P>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+s.maxTextures),C+=1,P}function D(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function F(P,S){const V=n.get(P);if(P.isVideoTexture&&Rt(P),P.isRenderTargetTexture===!1&&P.version>0&&V.__version!==P.version){const Z=P.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(V,P,S);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+S)}function H(P,S){const V=n.get(P);if(P.version>0&&V.__version!==P.version){$(V,P,S);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+S)}function X(P,S){const V=n.get(P);if(P.version>0&&V.__version!==P.version){$(V,P,S);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+S)}function B(P,S){const V=n.get(P);if(P.version>0&&V.__version!==P.version){tt(V,P,S);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+S)}const J={[Vs]:i.REPEAT,[yi]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},it={[mn]:i.NEAREST,[Qu]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[pa]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},rt={[id]:i.NEVER,[hd]:i.ALWAYS,[sd]:i.LESS,[Ac]:i.LEQUAL,[rd]:i.EQUAL,[ld]:i.GEQUAL,[ad]:i.GREATER,[od]:i.NOTEQUAL};function Tt(P,S){if(S.type===In&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===yn||S.magFilter===pa||S.magFilter===nr||S.magFilter===Si||S.minFilter===yn||S.minFilter===pa||S.minFilter===nr||S.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(P,i.TEXTURE_WRAP_S,J[S.wrapS]),i.texParameteri(P,i.TEXTURE_WRAP_T,J[S.wrapT]),(P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY)&&i.texParameteri(P,i.TEXTURE_WRAP_R,J[S.wrapR]),i.texParameteri(P,i.TEXTURE_MAG_FILTER,it[S.magFilter]),i.texParameteri(P,i.TEXTURE_MIN_FILTER,it[S.minFilter]),S.compareFunction&&(i.texParameteri(P,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(P,i.TEXTURE_COMPARE_FUNC,rt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===mn||S.minFilter!==nr&&S.minFilter!==Si||S.type===In&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||n.get(S).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(P,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy}}}function Vt(P,S){let V=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",A));const Z=S.source;let Q=f.get(Z);Q===void 0&&(Q={},f.set(Z,Q));const q=D(S);if(q!==P.__cacheKey){Q[q]===void 0&&(Q[q]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),Q[q].usedTimes++;const wt=Q[P.__cacheKey];wt!==void 0&&(Q[P.__cacheKey].usedTimes--,wt.usedTimes===0&&x(S)),P.__cacheKey=q,P.__webglTexture=Q[q].texture}return V}function $(P,S,V){let Z=i.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Z=i.TEXTURE_3D);const Q=Vt(P,S),q=S.source;e.bindTexture(Z,P.__webglTexture,i.TEXTURE0+V);const wt=n.get(q);if(q.version!==wt.__version||Q===!0){e.activeTexture(i.TEXTURE0+V);const ht=qt.getPrimaries(qt.workingColorSpace),ft=S.colorSpace===Zn?null:qt.getPrimaries(S.colorSpace),$t=S.colorSpace===Zn||ht===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let et=_(S.image,!1,s.maxTextureSize);et=fe(S,et);const mt=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type);let Dt=b(S.internalFormat,mt,Ct,S.colorSpace,S.isVideoTexture);Tt(Z,S);let gt;const Yt=S.mipmaps,Bt=S.isVideoTexture!==!0,he=wt.__version===void 0||Q===!0,U=q.dataReady,lt=I(S,et);if(S.isDepthTexture)Dt=M(S.format===ds,S.type),he&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,Dt,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Dt,et.width,et.height,0,mt,Ct,null));else if(S.isDataTexture)if(Yt.length>0){Bt&&he&&e.texStorage2D(i.TEXTURE_2D,lt,Dt,Yt[0].width,Yt[0].height);for(let Y=0,j=Yt.length;Y<j;Y++)gt=Yt[Y],Bt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,gt.width,gt.height,mt,Ct,gt.data):e.texImage2D(i.TEXTURE_2D,Y,Dt,gt.width,gt.height,0,mt,Ct,gt.data);S.generateMipmaps=!1}else Bt?(he&&e.texStorage2D(i.TEXTURE_2D,lt,Dt,et.width,et.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,et.width,et.height,mt,Ct,et.data)):e.texImage2D(i.TEXTURE_2D,0,Dt,et.width,et.height,0,mt,Ct,et.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Bt&&he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Dt,Yt[0].width,Yt[0].height,et.depth);for(let Y=0,j=Yt.length;Y<j;Y++)if(gt=Yt[Y],S.format!==pn)if(mt!==null)if(Bt){if(U)if(S.layerUpdates.size>0){const dt=Fh(gt.width,gt.height,S.format,S.type);for(const ct of S.layerUpdates){const Ft=gt.data.subarray(ct*dt/gt.data.BYTES_PER_ELEMENT,(ct+1)*dt/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,ct,gt.width,gt.height,1,mt,Ft)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,gt.width,gt.height,et.depth,mt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Dt,gt.width,gt.height,et.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,gt.width,gt.height,et.depth,mt,Ct,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Dt,gt.width,gt.height,et.depth,0,mt,Ct,gt.data)}else{Bt&&he&&e.texStorage2D(i.TEXTURE_2D,lt,Dt,Yt[0].width,Yt[0].height);for(let Y=0,j=Yt.length;Y<j;Y++)gt=Yt[Y],S.format!==pn?mt!==null?Bt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Dt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,gt.width,gt.height,mt,Ct,gt.data):e.texImage2D(i.TEXTURE_2D,Y,Dt,gt.width,gt.height,0,mt,Ct,gt.data)}else if(S.isDataArrayTexture)if(Bt){if(he&&e.texStorage3D(i.TEXTURE_2D_ARRAY,lt,Dt,et.width,et.height,et.depth),U)if(S.layerUpdates.size>0){const Y=Fh(et.width,et.height,S.format,S.type);for(const j of S.layerUpdates){const dt=et.data.subarray(j*Y/et.data.BYTES_PER_ELEMENT,(j+1)*Y/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,mt,Ct,dt)}S.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,mt,Ct,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,et.width,et.height,et.depth,0,mt,Ct,et.data);else if(S.isData3DTexture)Bt?(he&&e.texStorage3D(i.TEXTURE_3D,lt,Dt,et.width,et.height,et.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,mt,Ct,et.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,et.width,et.height,et.depth,0,mt,Ct,et.data);else if(S.isFramebufferTexture){if(he)if(Bt)e.texStorage2D(i.TEXTURE_2D,lt,Dt,et.width,et.height);else{let Y=et.width,j=et.height;for(let dt=0;dt<lt;dt++)e.texImage2D(i.TEXTURE_2D,dt,Dt,Y,j,0,mt,Ct,null),Y>>=1,j>>=1}}else if(Yt.length>0){if(Bt&&he){const Y=At(Yt[0]);e.texStorage2D(i.TEXTURE_2D,lt,Dt,Y.width,Y.height)}for(let Y=0,j=Yt.length;Y<j;Y++)gt=Yt[Y],Bt?U&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,mt,Ct,gt):e.texImage2D(i.TEXTURE_2D,Y,Dt,mt,Ct,gt);S.generateMipmaps=!1}else if(Bt){if(he){const Y=At(et);e.texStorage2D(i.TEXTURE_2D,lt,Dt,Y.width,Y.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ct,et)}else e.texImage2D(i.TEXTURE_2D,0,Dt,mt,Ct,et);m(S)&&d(Z),wt.__version=q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function tt(P,S,V){if(S.image.length!==6)return;const Z=Vt(P,S),Q=S.source;e.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture,i.TEXTURE0+V);const q=n.get(Q);if(Q.version!==q.__version||Z===!0){e.activeTexture(i.TEXTURE0+V);const wt=qt.getPrimaries(qt.workingColorSpace),ht=S.colorSpace===Zn?null:qt.getPrimaries(S.colorSpace),ft=S.colorSpace===Zn||wt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,S.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,S.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const $t=S.isCompressedTexture||S.image[0].isCompressedTexture,et=S.image[0]&&S.image[0].isDataTexture,mt=[];for(let j=0;j<6;j++)!$t&&!et?mt[j]=_(S.image[j],!0,s.maxCubemapSize):mt[j]=et?S.image[j].image:S.image[j],mt[j]=fe(S,mt[j]);const Ct=mt[0],Dt=r.convert(S.format,S.colorSpace),gt=r.convert(S.type),Yt=b(S.internalFormat,Dt,gt,S.colorSpace),Bt=S.isVideoTexture!==!0,he=q.__version===void 0||Z===!0,U=Q.dataReady;let lt=I(S,Ct);Tt(i.TEXTURE_CUBE_MAP,S);let Y;if($t){Bt&&he&&e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Yt,Ct.width,Ct.height);for(let j=0;j<6;j++){Y=mt[j].mipmaps;for(let dt=0;dt<Y.length;dt++){const ct=Y[dt];S.format!==pn?Dt!==null?Bt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ct.width,ct.height,Dt,ct.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Yt,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,0,0,ct.width,ct.height,Dt,gt,ct.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt,Yt,ct.width,ct.height,0,Dt,gt,ct.data)}}}else{if(Y=S.mipmaps,Bt&&he){Y.length>0&&lt++;const j=At(mt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,lt,Yt,j.width,j.height)}for(let j=0;j<6;j++)if(et){Bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,mt[j].width,mt[j].height,Dt,gt,mt[j].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Yt,mt[j].width,mt[j].height,0,Dt,gt,mt[j].data);for(let dt=0;dt<Y.length;dt++){const Ft=Y[dt].image[j].image;Bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,Ft.width,Ft.height,Dt,gt,Ft.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Yt,Ft.width,Ft.height,0,Dt,gt,Ft.data)}}else{Bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,Dt,gt,mt[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,Yt,Dt,gt,mt[j]);for(let dt=0;dt<Y.length;dt++){const ct=Y[dt];Bt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,0,0,Dt,gt,ct.image[j]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+j,dt+1,Yt,Dt,gt,ct.image[j])}}}m(S)&&d(i.TEXTURE_CUBE_MAP),q.__version=Q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function vt(P,S,V,Z,Q,q){const wt=r.convert(V.format,V.colorSpace),ht=r.convert(V.type),ft=b(V.internalFormat,wt,ht,V.colorSpace),$t=n.get(S),et=n.get(V);if(et.__renderTarget=S,!$t.__hasExternalTextures){const mt=Math.max(1,S.width>>q),Ct=Math.max(1,S.height>>q);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,q,ft,mt,Ct,S.depth,0,wt,ht,null):e.texImage2D(Q,q,ft,mt,Ct,0,wt,ht,null)}e.bindFramebuffer(i.FRAMEBUFFER,P),Xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,Q,et.__webglTexture,0,Wt(S)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,Q,et.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function at(P,S,V){if(i.bindRenderbuffer(i.RENDERBUFFER,P),S.depthBuffer){const Z=S.depthTexture,Q=Z&&Z.isDepthTexture?Z.type:null,q=M(S.stencilBuffer,Q),wt=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ht=Wt(S);Xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ht,q,S.width,S.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ht,q,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,q,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,P)}else{const Z=S.textures;for(let Q=0;Q<Z.length;Q++){const q=Z[Q],wt=r.convert(q.format,q.colorSpace),ht=r.convert(q.type),ft=b(q.internalFormat,wt,ht,q.colorSpace),$t=Wt(S);V&&Xt(S)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,ft,S.width,S.height):Xt(S)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,ft,S.width,S.height):i.renderbufferStorage(i.RENDERBUFFER,ft,S.width,S.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function bt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(S.depthTexture);Z.__renderTarget=S,(!Z.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),F(S.depthTexture,0);const Q=Z.__webglTexture,q=Wt(S);if(S.depthTexture.format===ss)Xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(S.depthTexture.format===ds)Xt(S)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Pt(P){const S=n.get(P),V=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const Z=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Z){const Q=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Z.removeEventListener("dispose",Q)};Z.addEventListener("dispose",Q),S.__depthDisposeCallback=Q}S.__boundDepthTexture=Z}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");bt(S.__webglFramebuffer,P)}else if(V){S.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer[Z]),S.__webglDepthbuffer[Z]===void 0)S.__webglDepthbuffer[Z]=i.createRenderbuffer(),at(S.__webglDepthbuffer[Z],P,!1);else{const Q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=i.createRenderbuffer(),at(S.__webglDepthbuffer,P,!1);else{const Z=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=S.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,Q)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(P,S,V){const Z=n.get(P);S!==void 0&&vt(Z.__webglFramebuffer,P,P.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Pt(P)}function oe(P){const S=P.texture,V=n.get(P),Z=n.get(S);P.addEventListener("dispose",R);const Q=P.textures,q=P.isWebGLCubeRenderTarget===!0,wt=Q.length>1;if(wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=S.version,a.memory.textures++),q){V.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer[ht]=[];for(let ft=0;ft<S.mipmaps.length;ft++)V.__webglFramebuffer[ht][ft]=i.createFramebuffer()}else V.__webglFramebuffer[ht]=i.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){V.__webglFramebuffer=[];for(let ht=0;ht<S.mipmaps.length;ht++)V.__webglFramebuffer[ht]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ht=0,ft=Q.length;ht<ft;ht++){const $t=n.get(Q[ht]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),a.memory.textures++)}if(P.samples>0&&Xt(P)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){const ft=Q[ht];V.__webglColorRenderbuffer[ht]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ht]);const $t=r.convert(ft.format,ft.colorSpace),et=r.convert(ft.type),mt=b(ft.internalFormat,$t,et,ft.colorSpace,P.isXRRenderTarget===!0),Ct=Wt(P);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,mt,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,V.__webglColorRenderbuffer[ht])}i.bindRenderbuffer(i.RENDERBUFFER,null),P.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),at(V.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,S);for(let ht=0;ht<6;ht++)if(S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)vt(V.__webglFramebuffer[ht][ft],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,ft);else vt(V.__webglFramebuffer[ht],P,S,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(S)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ht=0,ft=Q.length;ht<ft;ht++){const $t=Q[ht],et=n.get($t);e.bindTexture(i.TEXTURE_2D,et.__webglTexture),Tt(i.TEXTURE_2D,$t),vt(V.__webglFramebuffer,P,$t,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,0),m($t)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ht=i.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ht=P.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,Z.__webglTexture),Tt(ht,S),S.mipmaps&&S.mipmaps.length>0)for(let ft=0;ft<S.mipmaps.length;ft++)vt(V.__webglFramebuffer[ft],P,S,i.COLOR_ATTACHMENT0,ht,ft);else vt(V.__webglFramebuffer,P,S,i.COLOR_ATTACHMENT0,ht,0);m(S)&&d(ht),e.unbindTexture()}P.depthBuffer&&Pt(P)}function Gt(P){const S=P.textures;for(let V=0,Z=S.length;V<Z;V++){const Q=S[V];if(m(Q)){const q=y(P),wt=n.get(Q).__webglTexture;e.bindTexture(q,wt),d(q),e.unbindTexture()}}}const de=[],k=[];function Qe(P){if(P.samples>0){if(Xt(P)===!1){const S=P.textures,V=P.width,Z=P.height;let Q=i.COLOR_BUFFER_BIT;const q=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(P),ht=S.length>1;if(ht)for(let ft=0;ft<S.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let ft=0;ft<S.length;ft++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),ht){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[ft]);const $t=n.get(S[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,V,Z,0,0,V,Z,Q,i.NEAREST),l===!0&&(de.length=0,k.length=0,de.push(i.COLOR_ATTACHMENT0+ft),P.depthBuffer&&P.resolveDepthBuffer===!1&&(de.push(q),k.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ht)for(let ft=0;ft<S.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,wt.__webglColorRenderbuffer[ft]);const $t=n.get(S[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[S])}}}function Wt(P){return Math.min(s.maxSamples,P.samples)}function Xt(P){const S=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Rt(P){const S=a.render.frame;c.get(P)!==S&&(c.set(P,S),P.update())}function fe(P,S){const V=P.colorSpace,Z=P.format,Q=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||V!==ps&&V!==Zn&&(qt.getTransfer(V)===ie?(Z!==pn||Q!==zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),S}function At(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(h.width=P.naturalWidth||P.width,h.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(h.width=P.displayWidth,h.height=P.displayHeight):(h.width=P.width,h.height=P.height),h}this.allocateTextureUnit=T,this.resetTextureUnits=N,this.setTexture2D=F,this.setTexture2DArray=H,this.setTexture3D=X,this.setTextureCube=B,this.rebindTextures=Nt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=Xt}function pg(i,t){function e(n,s=Zn){let r;const a=qt.getTransfer(s);if(n===zn)return i.UNSIGNED_BYTE;if(n===dl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===fl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===xc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===vc)return i.BYTE;if(n===_c)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===ul)return i.INT;if(n===Ei)return i.UNSIGNED_INT;if(n===In)return i.FLOAT;if(n===qs)return i.HALF_FLOAT;if(n===Mc)return i.ALPHA;if(n===yc)return i.RGB;if(n===pn)return i.RGBA;if(n===Sc)return i.LUMINANCE;if(n===bc)return i.LUMINANCE_ALPHA;if(n===ss)return i.DEPTH_COMPONENT;if(n===ds)return i.DEPTH_STENCIL;if(n===wc)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===Ec)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Vr||n===Gr||n===Wr||n===Xr)if(a===ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Wr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===wo||n===Eo||n===To)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Eo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===To)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ao||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ao||n===Ro)return a===ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Co)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Po||n===Lo||n===Do||n===Io||n===Uo||n===No||n===Fo||n===zo||n===Oo||n===ko||n===Bo||n===Ho||n===Vo||n===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Po)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Lo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Do)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Io)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Uo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===No)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===zo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Oo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ko)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Bo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Yr||n===Wo||n===Xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Yr)return a===ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Wo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tc||n===Yo||n===$o||n===qo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Yo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===qo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===us?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class mg extends Ye{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Zt extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gg={type:"move"};class Va{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new w,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new w),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new w,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new w),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),d=this._getHandJoint(h,_);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}const c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),p=.02,g=.005;h.inputState.pinching&&f>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const vg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,_g=`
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

}`;class xg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Ge,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new On({vertexShader:vg,fragmentShader:_g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new vs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mg extends ms{constructor(t,e){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,p=null,g=null;const _=new xg,m=e.getContextAttributes();let d=null,y=null;const b=[],M=[],I=new ot;let A=null;const R=new Ye;R.viewport=new ae;const L=new Ye;L.viewport=new ae;const x=[R,L],v=new mg;let C=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let tt=b[$];return tt===void 0&&(tt=new Va,b[$]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function($){let tt=b[$];return tt===void 0&&(tt=new Va,b[$]=tt),tt.getGripSpace()},this.getHand=function($){let tt=b[$];return tt===void 0&&(tt=new Va,b[$]=tt),tt.getHandSpace()};function T($){const tt=M.indexOf($.inputSource);if(tt===-1)return;const vt=b[tt];vt!==void 0&&(vt.update($.inputSource,$.frame,h||a),vt.dispatchEvent({type:$.type,data:$.inputSource}))}function D(){s.removeEventListener("select",T),s.removeEventListener("selectstart",T),s.removeEventListener("selectend",T),s.removeEventListener("squeeze",T),s.removeEventListener("squeezestart",T),s.removeEventListener("squeezeend",T),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",F);for(let $=0;$<b.length;$++){const tt=M[$];tt!==null&&(M[$]=null,b[$].disconnect(tt))}C=null,N=null,_.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,y=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(A),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function($){h=$},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",T),s.addEventListener("selectstart",T),s.addEventListener("selectend",T),s.addEventListener("squeeze",T),s.addEventListener("squeezestart",T),s.addEventListener("squeezeend",T),s.addEventListener("end",D),s.addEventListener("inputsourceschange",F),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Ti(p.framebufferWidth,p.framebufferHeight,{format:pn,type:zn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,vt=null,at=null;m.depth&&(at=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?ds:ss,vt=m.stencil?us:Ei);const bt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ti(f.textureWidth,f.textureHeight,{format:pn,type:zn,depthTexture:new Bc(f.textureWidth,f.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function F($){for(let tt=0;tt<$.removed.length;tt++){const vt=$.removed[tt],at=M.indexOf(vt);at>=0&&(M[at]=null,b[at].disconnect(vt))}for(let tt=0;tt<$.added.length;tt++){const vt=$.added[tt];let at=M.indexOf(vt);if(at===-1){for(let Pt=0;Pt<b.length;Pt++)if(Pt>=M.length){M.push(vt),at=Pt;break}else if(M[Pt]===null){M[Pt]=vt,at=Pt;break}if(at===-1)break}const bt=b[at];bt&&bt.connect(vt)}}const H=new w,X=new w;function B($,tt,vt){H.setFromMatrixPosition(tt.matrixWorld),X.setFromMatrixPosition(vt.matrixWorld);const at=H.distanceTo(X),bt=tt.projectionMatrix.elements,Pt=vt.projectionMatrix.elements,Nt=bt[14]/(bt[10]-1),oe=bt[14]/(bt[10]+1),Gt=(bt[9]+1)/bt[5],de=(bt[9]-1)/bt[5],k=(bt[8]-1)/bt[0],Qe=(Pt[8]+1)/Pt[0],Wt=Nt*k,Xt=Nt*Qe,Rt=at/(-k+Qe),fe=Rt*-k;if(tt.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(fe),$.translateZ(Rt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),bt[10]===-1)$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{const At=Nt+Rt,P=oe+Rt,S=Wt-fe,V=Xt+(at-fe),Z=Gt*oe/P*At,Q=de*oe/P*At;$.projectionMatrix.makePerspective(S,V,Z,Q,At,P),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function J($,tt){tt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(tt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let tt=$.near,vt=$.far;_.texture!==null&&(_.depthNear>0&&(tt=_.depthNear),_.depthFar>0&&(vt=_.depthFar)),v.near=L.near=R.near=tt,v.far=L.far=R.far=vt,(C!==v.near||N!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),C=v.near,N=v.far),R.layers.mask=$.layers.mask|2,L.layers.mask=$.layers.mask|4,v.layers.mask=R.layers.mask|L.layers.mask;const at=$.parent,bt=v.cameras;J(v,at);for(let Pt=0;Pt<bt.length;Pt++)J(bt[Pt],at);bt.length===2?B(v,R,L):v.projectionMatrix.copy(R.projectionMatrix),it($,v,at)};function it($,tt,vt){vt===null?$.matrix.copy(tt.matrixWorld):($.matrix.copy(vt.matrixWorld),$.matrix.invert(),$.matrix.multiply(tt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(tt.projectionMatrix),$.projectionMatrixInverse.copy(tt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Zo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let rt=null;function Tt($,tt){if(c=tt.getViewerPose(h||a),g=tt,c!==null){const vt=c.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let at=!1;vt.length!==v.cameras.length&&(v.cameras.length=0,at=!0);for(let Pt=0;Pt<vt.length;Pt++){const Nt=vt[Pt];let oe=null;if(p!==null)oe=p.getViewport(Nt);else{const de=u.getViewSubImage(f,Nt);oe=de.viewport,Pt===0&&(t.setRenderTargetTextures(y,de.colorTexture,f.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(y))}let Gt=x[Pt];Gt===void 0&&(Gt=new Ye,Gt.layers.enable(Pt),Gt.viewport=new ae,x[Pt]=Gt),Gt.matrix.fromArray(Nt.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Nt.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(oe.x,oe.y,oe.width,oe.height),Pt===0&&(v.matrix.copy(Gt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),at===!0&&v.cameras.push(Gt)}const bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){const Pt=u.getDepthInformation(vt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let vt=0;vt<b.length;vt++){const at=M[vt],bt=b[vt];at!==null&&bt!==void 0&&bt.update(at,tt,h||a)}rt&&rt($,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}const Vt=new Oc;Vt.setAnimationLoop(Tt),this.setAnimationLoop=function($){rt=$},this.dispose=function(){}}}const li=new gn,yg=new le;function Sg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Nc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,b,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),c(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),_(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,b):d.isSpriteMaterial?h(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===$e&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===$e&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);const y=t.get(d),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,li.copy(M),li.x*=-1,li.y*=-1,li.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(li.y*=-1,li.z*=-1),m.envMapRotation.value.setFromMatrix4(yg.makeRotationFromEuler(li)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=b*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===$e&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function _(m,d){const y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function bg(i,t,e,n){let s={},r={},a=[];const o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,b){const M=b.program;n.uniformBlockBinding(y,M)}function h(y,b){let M=s[y.id];M===void 0&&(g(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));const I=b.program;n.updateUBOMapping(y,I);const A=t.render.frame;r[y.id]!==A&&(f(y),r[y.id]=A)}function c(y){const b=u();y.__bindingPointIndex=b;const M=i.createBuffer(),I=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,I,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,M),M}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const b=s[y.id],M=y.uniforms,I=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let A=0,R=M.length;A<R;A++){const L=Array.isArray(M[A])?M[A]:[M[A]];for(let x=0,v=L.length;x<v;x++){const C=L[x];if(p(C,A,x,I)===!0){const N=C.__offset,T=Array.isArray(C.value)?C.value:[C.value];let D=0;for(let F=0;F<T.length;F++){const H=T[F],X=_(H);typeof H=="number"||typeof H=="boolean"?(C.__data[0]=H,i.bufferSubData(i.UNIFORM_BUFFER,N+D,C.__data)):H.isMatrix3?(C.__data[0]=H.elements[0],C.__data[1]=H.elements[1],C.__data[2]=H.elements[2],C.__data[3]=0,C.__data[4]=H.elements[3],C.__data[5]=H.elements[4],C.__data[6]=H.elements[5],C.__data[7]=0,C.__data[8]=H.elements[6],C.__data[9]=H.elements[7],C.__data[10]=H.elements[8],C.__data[11]=0):(H.toArray(C.__data,D),D+=X.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,N,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,b,M,I){const A=y.value,R=b+"_"+M;if(I[R]===void 0)return typeof A=="number"||typeof A=="boolean"?I[R]=A:I[R]=A.clone(),!0;{const L=I[R];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return I[R]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function g(y){const b=y.uniforms;let M=0;const I=16;for(let R=0,L=b.length;R<L;R++){const x=Array.isArray(b[R])?b[R]:[b[R]];for(let v=0,C=x.length;v<C;v++){const N=x[v],T=Array.isArray(N.value)?N.value:[N.value];for(let D=0,F=T.length;D<F;D++){const H=T[D],X=_(H),B=M%I,J=B%X.boundary,it=B+J;M+=J,it!==0&&I-it<X.storage&&(M+=I-it),N.__data=new Float32Array(X.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=X.storage}}}const A=M%I;return A>0&&(M+=I-A),y.__size=M,y.__cache={},this}function _(y){const b={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(b.boundary=4,b.storage=4):y.isVector2?(b.boundary=8,b.storage=8):y.isVector3||y.isColor?(b.boundary=16,b.storage=12):y.isVector4?(b.boundary=16,b.storage=16):y.isMatrix3?(b.boundary=48,b.storage=48):y.isMatrix4?(b.boundary=64,b.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),b}function m(y){const b=y.target;b.removeEventListener("dispose",m);const M=a.indexOf(b.__bindingPointIndex);a.splice(M,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function d(){for(const y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:h,dispose:d}}class wg{constructor(t={}){const{canvas:e=ud(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,d=null;const y=[],b=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Xe,this.toneMapping=Nn,this.toneMappingExposure=1;const M=this;let I=!1,A=0,R=0,L=null,x=-1,v=null;const C=new ae,N=new ae;let T=null;const D=new Lt(0);let F=0,H=e.width,X=e.height,B=1,J=null,it=null;const rt=new ae(0,0,H,X),Tt=new ae(0,0,H,X);let Vt=!1;const $=new xl;let tt=!1,vt=!1;const at=new le,bt=new le,Pt=new w,Nt=new ae,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function de(){return L===null?B:1}let k=n;function Qe(E,z){return e.getContext(E,z)}try{const E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ll}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",ct,!1),k===null){const z="webgl2";if(k=Qe(z,E),k===null)throw Qe(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Wt,Xt,Rt,fe,At,P,S,V,Z,Q,q,wt,ht,ft,$t,et,mt,Ct,Dt,gt,Yt,Bt,he,U;function lt(){Wt=new Cm(k),Wt.init(),Bt=new pg(k,Wt),Xt=new bm(k,Wt,t,Bt),Rt=new ug(k,Wt),Xt.reverseDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),fe=new Dm(k),At=new Z0,P=new fg(k,Wt,Rt,At,Xt,Bt,fe),S=new Em(M),V=new Rm(M),Z=new Od(k),he=new ym(k,Z),Q=new Pm(k,Z,fe,he),q=new Um(k,Q,Z,fe),Dt=new Im(k,Xt,P),et=new wm(At),wt=new K0(M,S,V,Wt,Xt,he,et),ht=new Sg(M,At),ft=new J0,$t=new sg(Wt),Ct=new Mm(M,S,V,Rt,q,p,l),mt=new hg(M,q,Xt),U=new bg(k,fe,Xt,Rt),gt=new Sm(k,Wt,fe),Yt=new Lm(k,Wt,fe),fe.programs=wt.programs,M.capabilities=Xt,M.extensions=Wt,M.properties=At,M.renderLists=ft,M.shadowMap=mt,M.state=Rt,M.info=fe}lt();const Y=new Mg(M,k);this.xr=Y,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const E=Wt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Wt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return B},this.setPixelRatio=function(E){E!==void 0&&(B=E,this.setSize(H,X,!1))},this.getSize=function(E){return E.set(H,X)},this.setSize=function(E,z,G=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=E,X=z,e.width=Math.floor(E*B),e.height=Math.floor(z*B),G===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(H*B,X*B).floor()},this.setDrawingBufferSize=function(E,z,G){H=E,X=z,B=G,e.width=Math.floor(E*G),e.height=Math.floor(z*G),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(rt)},this.setViewport=function(E,z,G,W){E.isVector4?rt.set(E.x,E.y,E.z,E.w):rt.set(E,z,G,W),Rt.viewport(C.copy(rt).multiplyScalar(B).round())},this.getScissor=function(E){return E.copy(Tt)},this.setScissor=function(E,z,G,W){E.isVector4?Tt.set(E.x,E.y,E.z,E.w):Tt.set(E,z,G,W),Rt.scissor(N.copy(Tt).multiplyScalar(B).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(E){Rt.setScissorTest(Vt=E)},this.setOpaqueSort=function(E){J=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor.apply(Ct,arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha.apply(Ct,arguments)},this.clear=function(E=!0,z=!0,G=!0){let W=0;if(E){let O=!1;if(L!==null){const nt=L.texture.format;O=nt===gl||nt===ml||nt===pl}if(O){const nt=L.texture.type,ut=nt===zn||nt===Ei||nt===Gs||nt===us||nt===dl||nt===fl,xt=Ct.getClearColor(),Mt=Ct.getClearAlpha(),It=xt.r,zt=xt.g,yt=xt.b;ut?(g[0]=It,g[1]=zt,g[2]=yt,g[3]=Mt,k.clearBufferuiv(k.COLOR,0,g)):(_[0]=It,_[1]=zt,_[2]=yt,_[3]=Mt,k.clearBufferiv(k.COLOR,0,_))}else W|=k.COLOR_BUFFER_BIT}z&&(W|=k.DEPTH_BUFFER_BIT),G&&(W|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),$t.dispose(),At.dispose(),S.dispose(),V.dispose(),q.dispose(),he.dispose(),U.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Il),Y.removeEventListener("sessionend",Ul),ni.stop()};function j(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const E=fe.autoReset,z=mt.enabled,G=mt.autoUpdate,W=mt.needsUpdate,O=mt.type;lt(),fe.autoReset=E,mt.enabled=z,mt.autoUpdate=G,mt.needsUpdate=W,mt.type=O}function ct(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ft(E){const z=E.target;z.removeEventListener("dispose",Ft),Me(z)}function Me(E){Ue(E),At.remove(E)}function Ue(E){const z=At.get(E).programs;z!==void 0&&(z.forEach(function(G){wt.releaseProgram(G)}),E.isShaderMaterial&&wt.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,G,W,O,nt){z===null&&(z=oe);const ut=O.isMesh&&O.matrixWorld.determinant()<0,xt=yu(E,z,G,W,O);Rt.setMaterial(W,ut);let Mt=G.index,It=1;if(W.wireframe===!0){if(Mt=Q.getWireframeAttribute(G),Mt===void 0)return;It=2}const zt=G.drawRange,yt=G.attributes.position;let Kt=zt.start*It,ce=(zt.start+zt.count)*It;nt!==null&&(Kt=Math.max(Kt,nt.start*It),ce=Math.min(ce,(nt.start+nt.count)*It)),Mt!==null?(Kt=Math.max(Kt,0),ce=Math.min(ce,Mt.count)):yt!=null&&(Kt=Math.max(Kt,0),ce=Math.min(ce,yt.count));const pe=ce-Kt;if(pe<0||pe===1/0)return;he.setup(O,W,xt,G,Mt);let We,Qt=gt;if(Mt!==null&&(We=Z.get(Mt),Qt=Yt,Qt.setIndex(We)),O.isMesh)W.wireframe===!0?(Rt.setLineWidth(W.wireframeLinewidth*de()),Qt.setMode(k.LINES)):Qt.setMode(k.TRIANGLES);else if(O.isLine){let Et=W.linewidth;Et===void 0&&(Et=1),Rt.setLineWidth(Et*de()),O.isLineSegments?Qt.setMode(k.LINES):O.isLineLoop?Qt.setMode(k.LINE_LOOP):Qt.setMode(k.LINE_STRIP)}else O.isPoints?Qt.setMode(k.POINTS):O.isSprite&&Qt.setMode(k.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Qt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Et=O._multiDrawStarts,wn=O._multiDrawCounts,te=O._multiDrawCount,ln=Mt?Z.get(Mt).bytesPerElement:1,Pi=At.get(W).currentProgram.getUniforms();for(let Ke=0;Ke<te;Ke++)Pi.setValue(k,"_gl_DrawID",Ke),Qt.render(Et[Ke]/ln,wn[Ke])}else if(O.isInstancedMesh)Qt.renderInstances(Kt,pe,O.count);else if(G.isInstancedBufferGeometry){const Et=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,wn=Math.min(G.instanceCount,Et);Qt.renderInstances(Kt,pe,wn)}else Qt.render(Kt,pe)};function ee(E,z,G){E.transparent===!0&&E.side===rn&&E.forceSinglePass===!1?(E.side=$e,E.needsUpdate=!0,er(E,z,G),E.side=ei,E.needsUpdate=!0,er(E,z,G),E.side=rn):er(E,z,G)}this.compile=function(E,z,G=null){G===null&&(G=E),d=$t.get(G),d.init(z),b.push(d),G.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(d.pushLight(O),O.castShadow&&d.pushShadow(O))}),d.setupLights();const W=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){const xt=nt[ut];ee(xt,G,O),W.add(xt)}else ee(nt,G,O),W.add(nt)}),b.pop(),d=null,W},this.compileAsync=function(E,z,G=null){const W=this.compile(E,z,G);return new Promise(O=>{function nt(){if(W.forEach(function(ut){At.get(ut).currentProgram.isReady()&&W.delete(ut)}),W.size===0){O(E);return}setTimeout(nt,10)}Wt.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let on=null;function bn(E){on&&on(E)}function Il(){ni.stop()}function Ul(){ni.start()}const ni=new Oc;ni.setAnimationLoop(bn),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(E){on=E,Y.setAnimationLoop(E),E===null?ni.stop():ni.start()},Y.addEventListener("sessionstart",Il),Y.addEventListener("sessionend",Ul),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(z),z=Y.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,z,L),d=$t.get(E,b.length),d.init(z),b.push(d),bt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),$.setFromProjectionMatrix(bt),vt=this.localClippingEnabled,tt=et.init(this.clippingPlanes,vt),m=ft.get(E,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){const nt=M.xr.getDepthSensingMesh();nt!==null&&fa(nt,z,-1/0,M.sortObjects)}fa(E,z,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(J,it),Gt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Gt&&Ct.addToRenderList(m,E),this.info.render.frame++,tt===!0&&et.beginShadows();const G=d.state.shadowsArray;mt.render(G,E,z),tt===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=m.opaque,O=m.transmissive;if(d.setupLights(),z.isArrayCamera){const nt=z.cameras;if(O.length>0)for(let ut=0,xt=nt.length;ut<xt;ut++){const Mt=nt[ut];Fl(W,O,E,Mt)}Gt&&Ct.render(E);for(let ut=0,xt=nt.length;ut<xt;ut++){const Mt=nt[ut];Nl(m,E,Mt,Mt.viewport)}}else O.length>0&&Fl(W,O,E,z),Gt&&Ct.render(E),Nl(m,E,z);L!==null&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(M,E,z),he.resetDefaultState(),x=-1,v=null,b.pop(),b.length>0?(d=b[b.length-1],tt===!0&&et.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function fa(E,z,G,W){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)d.pushLight(E),E.castShadow&&d.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||$.intersectsSprite(E)){W&&Nt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);const ut=q.update(E),xt=E.material;xt.visible&&m.push(E,ut,xt,G,Nt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||$.intersectsObject(E))){const ut=q.update(E),xt=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Nt.copy(E.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Nt.copy(ut.boundingSphere.center)),Nt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(xt)){const Mt=ut.groups;for(let It=0,zt=Mt.length;It<zt;It++){const yt=Mt[It],Kt=xt[yt.materialIndex];Kt&&Kt.visible&&m.push(E,ut,Kt,G,Nt.z,yt)}}else xt.visible&&m.push(E,ut,xt,G,Nt.z,null)}}const nt=E.children;for(let ut=0,xt=nt.length;ut<xt;ut++)fa(nt[ut],z,G,W)}function Nl(E,z,G,W){const O=E.opaque,nt=E.transmissive,ut=E.transparent;d.setupLightsView(G),tt===!0&&et.setGlobalState(M.clippingPlanes,G),W&&Rt.viewport(C.copy(W)),O.length>0&&tr(O,z,G),nt.length>0&&tr(nt,z,G),ut.length>0&&tr(ut,z,G),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Fl(E,z,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[W.id]===void 0&&(d.state.transmissionRenderTarget[W.id]=new Ti(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?qs:zn,minFilter:Si,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:qt.workingColorSpace}));const nt=d.state.transmissionRenderTarget[W.id],ut=W.viewport||C;nt.setSize(ut.z,ut.w);const xt=M.getRenderTarget();M.setRenderTarget(nt),M.getClearColor(D),F=M.getClearAlpha(),F<1&&M.setClearColor(16777215,.5),M.clear(),Gt&&Ct.render(G);const Mt=M.toneMapping;M.toneMapping=Nn;const It=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),d.setupLightsView(W),tt===!0&&et.setGlobalState(M.clippingPlanes,W),tr(E,G,W),P.updateMultisampleRenderTarget(nt),P.updateRenderTargetMipmap(nt),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let yt=0,Kt=z.length;yt<Kt;yt++){const ce=z[yt],pe=ce.object,We=ce.geometry,Qt=ce.material,Et=ce.group;if(Qt.side===rn&&pe.layers.test(W.layers)){const wn=Qt.side;Qt.side=$e,Qt.needsUpdate=!0,zl(pe,G,W,We,Qt,Et),Qt.side=wn,Qt.needsUpdate=!0,zt=!0}}zt===!0&&(P.updateMultisampleRenderTarget(nt),P.updateRenderTargetMipmap(nt))}M.setRenderTarget(xt),M.setClearColor(D,F),It!==void 0&&(W.viewport=It),M.toneMapping=Mt}function tr(E,z,G){const W=z.isScene===!0?z.overrideMaterial:null;for(let O=0,nt=E.length;O<nt;O++){const ut=E[O],xt=ut.object,Mt=ut.geometry,It=W===null?ut.material:W,zt=ut.group;xt.layers.test(G.layers)&&zl(xt,z,G,Mt,It,zt)}}function zl(E,z,G,W,O,nt){E.onBeforeRender(M,z,G,W,O,nt),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(M,z,G,W,E,nt),O.transparent===!0&&O.side===rn&&O.forceSinglePass===!1?(O.side=$e,O.needsUpdate=!0,M.renderBufferDirect(G,z,W,O,E,nt),O.side=ei,O.needsUpdate=!0,M.renderBufferDirect(G,z,W,O,E,nt),O.side=rn):M.renderBufferDirect(G,z,W,O,E,nt),E.onAfterRender(M,z,G,W,O,nt)}function er(E,z,G){z.isScene!==!0&&(z=oe);const W=At.get(E),O=d.state.lights,nt=d.state.shadowsArray,ut=O.state.version,xt=wt.getParameters(E,O.state,nt,z,G),Mt=wt.getProgramCacheKey(xt);let It=W.programs;W.environment=E.isMeshStandardMaterial?z.environment:null,W.fog=z.fog,W.envMap=(E.isMeshStandardMaterial?V:S).get(E.envMap||W.environment),W.envMapRotation=W.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,It===void 0&&(E.addEventListener("dispose",Ft),It=new Map,W.programs=It);let zt=It.get(Mt);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===ut)return kl(E,xt),zt}else xt.uniforms=wt.getUniforms(E),E.onBeforeCompile(xt,M),zt=wt.acquireProgram(xt,Mt),It.set(Mt,zt),W.uniforms=xt.uniforms;const yt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(yt.clippingPlanes=et.uniform),kl(E,xt),W.needsLights=bu(E),W.lightsStateVersion=ut,W.needsLights&&(yt.ambientLightColor.value=O.state.ambient,yt.lightProbe.value=O.state.probe,yt.directionalLights.value=O.state.directional,yt.directionalLightShadows.value=O.state.directionalShadow,yt.spotLights.value=O.state.spot,yt.spotLightShadows.value=O.state.spotShadow,yt.rectAreaLights.value=O.state.rectArea,yt.ltc_1.value=O.state.rectAreaLTC1,yt.ltc_2.value=O.state.rectAreaLTC2,yt.pointLights.value=O.state.point,yt.pointLightShadows.value=O.state.pointShadow,yt.hemisphereLights.value=O.state.hemi,yt.directionalShadowMap.value=O.state.directionalShadowMap,yt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,yt.spotShadowMap.value=O.state.spotShadowMap,yt.spotLightMatrix.value=O.state.spotLightMatrix,yt.spotLightMap.value=O.state.spotLightMap,yt.pointShadowMap.value=O.state.pointShadowMap,yt.pointShadowMatrix.value=O.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function Ol(E){if(E.uniformsList===null){const z=E.currentProgram.getUniforms();E.uniformsList=qr.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function kl(E,z){const G=At.get(E);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function yu(E,z,G,W,O){z.isScene!==!0&&(z=oe),P.resetTextureUnits();const nt=z.fog,ut=W.isMeshStandardMaterial?z.environment:null,xt=L===null?M.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ps,Mt=(W.isMeshStandardMaterial?V:S).get(W.envMap||ut),It=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,zt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),yt=!!G.morphAttributes.position,Kt=!!G.morphAttributes.normal,ce=!!G.morphAttributes.color;let pe=Nn;W.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(pe=M.toneMapping);const We=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Qt=We!==void 0?We.length:0,Et=At.get(W),wn=d.state.lights;if(tt===!0&&(vt===!0||E!==v)){const tn=E===v&&W.id===x;et.setState(W,E,tn)}let te=!1;W.version===Et.__version?(Et.needsLights&&Et.lightsStateVersion!==wn.state.version||Et.outputColorSpace!==xt||O.isBatchedMesh&&Et.batching===!1||!O.isBatchedMesh&&Et.batching===!0||O.isBatchedMesh&&Et.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Et.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Et.instancing===!1||!O.isInstancedMesh&&Et.instancing===!0||O.isSkinnedMesh&&Et.skinning===!1||!O.isSkinnedMesh&&Et.skinning===!0||O.isInstancedMesh&&Et.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Et.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Et.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Et.instancingMorph===!1&&O.morphTexture!==null||Et.envMap!==Mt||W.fog===!0&&Et.fog!==nt||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==et.numPlanes||Et.numIntersection!==et.numIntersection)||Et.vertexAlphas!==It||Et.vertexTangents!==zt||Et.morphTargets!==yt||Et.morphNormals!==Kt||Et.morphColors!==ce||Et.toneMapping!==pe||Et.morphTargetsCount!==Qt)&&(te=!0):(te=!0,Et.__version=W.version);let ln=Et.currentProgram;te===!0&&(ln=er(W,z,O));let Pi=!1,Ke=!1,xs=!1;const me=ln.getUniforms(),vn=Et.uniforms;if(Rt.useProgram(ln.program)&&(Pi=!0,Ke=!0,xs=!0),W.id!==x&&(x=W.id,Ke=!0),Pi||v!==E){Rt.buffers.depth.getReversed()?(at.copy(E.projectionMatrix),fd(at),pd(at),me.setValue(k,"projectionMatrix",at)):me.setValue(k,"projectionMatrix",E.projectionMatrix),me.setValue(k,"viewMatrix",E.matrixWorldInverse);const Hn=me.map.cameraPosition;Hn!==void 0&&Hn.setValue(k,Pt.setFromMatrixPosition(E.matrixWorld)),Xt.logarithmicDepthBuffer&&me.setValue(k,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&me.setValue(k,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Ke=!0,xs=!0)}if(O.isSkinnedMesh){me.setOptional(k,O,"bindMatrix"),me.setOptional(k,O,"bindMatrixInverse");const tn=O.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),me.setValue(k,"boneTexture",tn.boneTexture,P))}O.isBatchedMesh&&(me.setOptional(k,O,"batchingTexture"),me.setValue(k,"batchingTexture",O._matricesTexture,P),me.setOptional(k,O,"batchingIdTexture"),me.setValue(k,"batchingIdTexture",O._indirectTexture,P),me.setOptional(k,O,"batchingColorTexture"),O._colorsTexture!==null&&me.setValue(k,"batchingColorTexture",O._colorsTexture,P));const Ms=G.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&Dt.update(O,G,ln),(Ke||Et.receiveShadow!==O.receiveShadow)&&(Et.receiveShadow=O.receiveShadow,me.setValue(k,"receiveShadow",O.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(vn.envMap.value=Mt,vn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&z.environment!==null&&(vn.envMapIntensity.value=z.environmentIntensity),Ke&&(me.setValue(k,"toneMappingExposure",M.toneMappingExposure),Et.needsLights&&Su(vn,xs),nt&&W.fog===!0&&ht.refreshFogUniforms(vn,nt),ht.refreshMaterialUniforms(vn,W,B,X,d.state.transmissionRenderTarget[E.id]),qr.upload(k,Ol(Et),vn,P)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(qr.upload(k,Ol(Et),vn,P),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&me.setValue(k,"center",O.center),me.setValue(k,"modelViewMatrix",O.modelViewMatrix),me.setValue(k,"normalMatrix",O.normalMatrix),me.setValue(k,"modelMatrix",O.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const tn=W.uniformsGroups;for(let Hn=0,Vn=tn.length;Hn<Vn;Hn++){const Bl=tn[Hn];U.update(Bl,ln),U.bind(Bl,ln)}}return ln}function Su(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function bu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,z,G){At.get(E.texture).__webglTexture=z,At.get(E.depthTexture).__webglTexture=G;const W=At.get(E);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){const G=At.get(E);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,G=0){L=E,A=z,R=G;let W=!0,O=null,nt=!1,ut=!1;if(E){const Mt=At.get(E);if(Mt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(k.FRAMEBUFFER,null),W=!1;else if(Mt.__webglFramebuffer===void 0)P.setupRenderTarget(E);else if(Mt.__hasExternalTextures)P.rebindTextures(E,At.get(E.texture).__webglTexture,At.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const yt=E.depthTexture;if(Mt.__boundDepthTexture!==yt){if(yt!==null&&At.has(yt)&&(E.width!==yt.image.width||E.height!==yt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(E)}}const It=E.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(ut=!0);const zt=At.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[z])?O=zt[z][G]:O=zt[z],nt=!0):E.samples>0&&P.useMultisampledRTT(E)===!1?O=At.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?O=zt[G]:O=zt,C.copy(E.viewport),N.copy(E.scissor),T=E.scissorTest}else C.copy(rt).multiplyScalar(B).floor(),N.copy(Tt).multiplyScalar(B).floor(),T=Vt;if(Rt.bindFramebuffer(k.FRAMEBUFFER,O)&&W&&Rt.drawBuffers(E,O),Rt.viewport(C),Rt.scissor(N),Rt.setScissorTest(T),nt){const Mt=At.get(E.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+z,Mt.__webglTexture,G)}else if(ut){const Mt=At.get(E.texture),It=z||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,Mt.__webglTexture,G||0,It)}x=-1},this.readRenderTargetPixels=function(E,z,G,W,O,nt,ut){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let xt=At.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt){Rt.bindFramebuffer(k.FRAMEBUFFER,xt);try{const Mt=E.texture,It=Mt.format,zt=Mt.type;if(!Xt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-W&&G>=0&&G<=E.height-O&&k.readPixels(z,G,W,O,Bt.convert(It),Bt.convert(zt),nt)}finally{const Mt=L!==null?At.get(L).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(E,z,G,W,O,nt,ut){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let xt=At.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ut!==void 0&&(xt=xt[ut]),xt){const Mt=E.texture,It=Mt.format,zt=Mt.type;if(!Xt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-W&&G>=0&&G<=E.height-O){Rt.bindFramebuffer(k.FRAMEBUFFER,xt);const yt=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,yt),k.bufferData(k.PIXEL_PACK_BUFFER,nt.byteLength,k.STREAM_READ),k.readPixels(z,G,W,O,Bt.convert(It),Bt.convert(zt),0);const Kt=L!==null?At.get(L).__webglFramebuffer:null;Rt.bindFramebuffer(k.FRAMEBUFFER,Kt);const ce=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await dd(k,ce,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,yt),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,nt),k.deleteBuffer(yt),k.deleteSync(ce),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,G=0){E.isTexture!==!0&&(Is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);const W=Math.pow(2,-G),O=Math.floor(E.image.width*W),nt=Math.floor(E.image.height*W),ut=z!==null?z.x:0,xt=z!==null?z.y:0;P.setTexture2D(E,0),k.copyTexSubImage2D(k.TEXTURE_2D,G,0,0,ut,xt,O,nt),Rt.unbindTexture()},this.copyTextureToTexture=function(E,z,G=null,W=null,O=0){E.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,E=arguments[1],z=arguments[2],O=arguments[3]||0,G=null);let nt,ut,xt,Mt,It,zt,yt,Kt,ce;const pe=E.isCompressedTexture?E.mipmaps[O]:E.image;G!==null?(nt=G.max.x-G.min.x,ut=G.max.y-G.min.y,xt=G.isBox3?G.max.z-G.min.z:1,Mt=G.min.x,It=G.min.y,zt=G.isBox3?G.min.z:0):(nt=pe.width,ut=pe.height,xt=pe.depth||1,Mt=0,It=0,zt=0),W!==null?(yt=W.x,Kt=W.y,ce=W.z):(yt=0,Kt=0,ce=0);const We=Bt.convert(z.format),Qt=Bt.convert(z.type);let Et;z.isData3DTexture?(P.setTexture3D(z,0),Et=k.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(P.setTexture2DArray(z,0),Et=k.TEXTURE_2D_ARRAY):(P.setTexture2D(z,0),Et=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,z.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,z.unpackAlignment);const wn=k.getParameter(k.UNPACK_ROW_LENGTH),te=k.getParameter(k.UNPACK_IMAGE_HEIGHT),ln=k.getParameter(k.UNPACK_SKIP_PIXELS),Pi=k.getParameter(k.UNPACK_SKIP_ROWS),Ke=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,pe.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,pe.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Mt),k.pixelStorei(k.UNPACK_SKIP_ROWS,It),k.pixelStorei(k.UNPACK_SKIP_IMAGES,zt);const xs=E.isDataArrayTexture||E.isData3DTexture,me=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const vn=At.get(E),Ms=At.get(z),tn=At.get(vn.__renderTarget),Hn=At.get(Ms.__renderTarget);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,tn.__webglFramebuffer),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let Vn=0;Vn<xt;Vn++)xs&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.get(E).__webglTexture,O,zt+Vn),E.isDepthTexture?(me&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,At.get(z).__webglTexture,O,ce+Vn),k.blitFramebuffer(Mt,It,nt,ut,yt,Kt,nt,ut,k.DEPTH_BUFFER_BIT,k.NEAREST)):me?k.copyTexSubImage3D(Et,O,yt,Kt,ce+Vn,Mt,It,nt,ut):k.copyTexSubImage2D(Et,O,yt,Kt,ce+Vn,Mt,It,nt,ut);Rt.bindFramebuffer(k.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else me?E.isDataTexture||E.isData3DTexture?k.texSubImage3D(Et,O,yt,Kt,ce,nt,ut,xt,We,Qt,pe.data):z.isCompressedArrayTexture?k.compressedTexSubImage3D(Et,O,yt,Kt,ce,nt,ut,xt,We,pe.data):k.texSubImage3D(Et,O,yt,Kt,ce,nt,ut,xt,We,Qt,pe):E.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,O,yt,Kt,nt,ut,We,Qt,pe.data):E.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,O,yt,Kt,pe.width,pe.height,We,pe.data):k.texSubImage2D(k.TEXTURE_2D,O,yt,Kt,nt,ut,We,Qt,pe);k.pixelStorei(k.UNPACK_ROW_LENGTH,wn),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,te),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ln),k.pixelStorei(k.UNPACK_SKIP_ROWS,Pi),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ke),O===0&&z.generateMipmaps&&k.generateMipmap(Et),Rt.unbindTexture()},this.copyTextureToTexture3D=function(E,z,G=null,W=null,O=0){return E.isTexture!==!0&&(Is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,E=arguments[2],z=arguments[3],O=arguments[4]||0),Is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,G,W,O)},this.initRenderTarget=function(E){At.get(E).__webglFramebuffer===void 0&&P.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?P.setTextureCube(E,0):E.isData3DTexture?P.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?P.setTexture2DArray(E,0):P.setTexture2D(E,0),Rt.unbindTexture()},this.resetState=function(){A=0,R=0,L=null,Rt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=qt._getDrawingBufferColorSpace(t),e.unpackColorSpace=qt._getUnpackColorSpace()}}class yl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Lt(t),this.near=e,this.far=n}clone(){return new yl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class zh extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gn,this.environmentIntensity=1,this.environmentRotation=new gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Eg{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ko,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new w;class Qr{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=re(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=re(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=re(e,this.array),n=re(n,this.array),s=re(s,this.array),r=re(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new qe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Qr(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Xc extends Bn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Xi;const Es=new w,Yi=new w,$i=new w,qi=new ot,Ts=new ot,Yc=new le,br=new w,As=new w,wr=new w,Oh=new ot,Ga=new ot,kh=new ot;class Tg extends xe{constructor(t=new Xc){if(super(),this.isSprite=!0,this.type="Sprite",Xi===void 0){Xi=new De;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Eg(e,5);Xi.setIndex([0,1,2,0,2,3]),Xi.setAttribute("position",new Qr(n,3,0,!1)),Xi.setAttribute("uv",new Qr(n,2,3,!1))}this.geometry=Xi,this.material=t,this.center=new ot(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Yi.setFromMatrixScale(this.matrixWorld),Yc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$i.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Yi.multiplyScalar(-$i.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const a=this.center;Er(br.set(-.5,-.5,0),$i,a,Yi,s,r),Er(As.set(.5,-.5,0),$i,a,Yi,s,r),Er(wr.set(.5,.5,0),$i,a,Yi,s,r),Oh.set(0,0),Ga.set(1,0),kh.set(1,1);let o=t.ray.intersectTriangle(br,As,wr,!1,Es);if(o===null&&(Er(As.set(-.5,.5,0),$i,a,Yi,s,r),Ga.set(0,1),o=t.ray.intersectTriangle(br,wr,As,!1,Es),o===null))return;const l=t.ray.origin.distanceTo(Es);l<t.near||l>t.far||e.push({distance:l,point:Es.clone(),uv:Je.getInterpolation(Es,br,As,wr,Oh,Ga,kh,new ot),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Er(i,t,e,n,s,r){qi.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Ts.x=r*qi.x-s*qi.y,Ts.y=s*qi.x+r*qi.y):Ts.copy(qi),i.copy(t),i.x+=Ts.x,i.y+=Ts.y,i.applyMatrix4(Yc)}class Ws extends Bn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Lt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ta=new w,ea=new w,Bh=new le,Rs=new _l,Tr=new Zs,Wa=new w,Hh=new w;class Ag extends xe{constructor(t=new De,e=new Ws){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)ta.fromBufferAttribute(e,s-1),ea.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=ta.distanceTo(ea);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(s),Tr.radius+=r,t.ray.intersectsSphere(Tr)===!1)return;Bh.copy(s).invert(),Rs.copy(t.ray).applyMatrix4(Bh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,c=n.index,f=n.attributes.position;if(c!==null){const p=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=h){const d=c.getX(_),y=c.getX(_+1),b=Ar(this,t,Rs,l,d,y);b&&e.push(b)}if(this.isLineLoop){const _=c.getX(g-1),m=c.getX(p),d=Ar(this,t,Rs,l,_,m);d&&e.push(d)}}else{const p=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let _=p,m=g-1;_<m;_+=h){const d=Ar(this,t,Rs,l,_,_+1);d&&e.push(d)}if(this.isLineLoop){const _=Ar(this,t,Rs,l,g-1,p);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ar(i,t,e,n,s,r){const a=i.geometry.attributes.position;if(ta.fromBufferAttribute(a,s),ea.fromBufferAttribute(a,r),e.distanceSqToSegment(ta,ea,Wa,Hh)>n)return;Wa.applyMatrix4(i.matrixWorld);const l=t.ray.origin.distanceTo(Wa);if(!(l<t.near||l>t.far))return{distance:l,point:Hh.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}const Vh=new w,Gh=new w;class Jo extends Ag{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Vh.fromBufferAttribute(e,s),Gh.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Vh.distanceTo(Gh);t.setAttribute("lineDistance",new ve(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class $c extends Bn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Lt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Wh=new le,Qo=new _l,Rr=new Zs,Cr=new w;class Rg extends xe{constructor(t=new De,e=new $c){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(s),Rr.radius+=r,t.ray.intersectsSphere(Rr)===!1)return;Wh.copy(s).invert(),Qo.copy(t.ray).applyMatrix4(Wh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=n.index,u=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let g=f,_=p;g<_;g++){const m=h.getX(g);Cr.fromBufferAttribute(u,m),Xh(Cr,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let g=f,_=p;g<_;g++)Cr.fromBufferAttribute(u,g),Xh(Cr,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Xh(i,t,e,n,s,r,a){const o=Qo.distanceSqToPoint(i);if(o<e){const l=new w;Qo.closestPointToPoint(i,l),l.applyMatrix4(n);const h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class qc extends Ge{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Sn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);const c=n[s],f=n[s+1]-c,p=(a-c)/f;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new ot:new w);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new w,s=[],r=[],a=[],o=new w,l=new le;for(let p=0;p<=t;p++){const g=p/t;s[p]=this.getTangentAt(g,new w)}r[0]=new w,a[0]=new w;let h=Number.MAX_VALUE;const c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(Ie(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,g))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(Ie(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],p*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Sl extends Sn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new ot){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=h-this.aY;l=f*c-p*u+this.aX,h=f*u+p*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Cg extends Sl{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function bl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,p=(o-a)/c-(l-a)/(c+u)+(l-o)/u;f*=c,p*=c,s(a,o,f,p)},calc:function(r){const a=r*r,o=a*r;return i+t*r+e*a+n*o}}}const Pr=new w,Xa=new bl,Ya=new bl,$a=new bl;class Pg extends Sn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new w){const n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(Pr.subVectors(s[0],s[1]).add(s[0]),h=Pr);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(Pr.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=Pr),this.curveType==="centripetal"||this.curveType==="chordal"){const p=this.curveType==="chordal"?.5:.25;let g=Math.pow(h.distanceToSquared(u),p),_=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(c),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Xa.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,g,_,m),Ya.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,g,_,m),$a.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,g,_,m)}else this.curveType==="catmullrom"&&(Xa.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),Ya.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),$a.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return n.set(Xa.calc(l),Ya.calc(l),$a.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new w().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Yh(i,t,e,n,s){const r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Lg(i,t){const e=1-i;return e*e*t}function Dg(i,t){return 2*(1-i)*i*t}function Ig(i,t){return i*i*t}function ks(i,t,e,n){return Lg(i,t)+Dg(i,e)+Ig(i,n)}function Ug(i,t){const e=1-i;return e*e*e*t}function Ng(i,t){const e=1-i;return 3*e*e*i*t}function Fg(i,t){return 3*(1-i)*i*i*t}function zg(i,t){return i*i*i*t}function Bs(i,t,e,n,s){return Ug(i,t)+Ng(i,e)+Fg(i,n)+zg(i,s)}class Kc extends Sn{constructor(t=new ot,e=new ot,n=new ot,s=new ot){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bs(t,s.x,r.x,a.x,o.x),Bs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Og extends Sn{constructor(t=new w,e=new w,n=new w,s=new w){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new w){const n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Bs(t,s.x,r.x,a.x,o.x),Bs(t,s.y,r.y,a.y,o.y),Bs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zc extends Sn{constructor(t=new ot,e=new ot){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ot){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ot){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class kg extends Sn{constructor(t=new w,e=new w){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new w){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new w){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class jc extends Sn{constructor(t=new ot,e=new ot,n=new ot){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ot){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ks(t,s.x,r.x,a.x),ks(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Bg extends Sn{constructor(t=new w,e=new w,n=new w){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new w){const n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(ks(t,s.x,r.x,a.x),ks(t,s.y,r.y,a.y),ks(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Jc extends Sn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ot){const n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Yh(o,l.x,h.x,c.x,u.x),Yh(o,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new ot().fromArray(s))}return this}}var $h=Object.freeze({__proto__:null,ArcCurve:Cg,CatmullRomCurve3:Pg,CubicBezierCurve:Kc,CubicBezierCurve3:Og,EllipseCurve:Sl,LineCurve:Zc,LineCurve3:kg,QuadraticBezierCurve:jc,QuadraticBezierCurve3:Bg,SplineCurve:Jc});class Hg extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new $h[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const a=s[r]-n,o=this.curves[r],l=o.getLength(),h=l===0?0:1-a/l;return o.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let h=0;h<l.length;h++){const c=l[h];n&&n.equals(c)||(e.push(c),n=c)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new $h[s.type]().fromJSON(s))}return this}}class Vg extends Hg{constructor(t){super(),this.type="Path",this.currentPoint=new ot,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Zc(this.currentPoint.clone(),new ot(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new jc(this.currentPoint.clone(),new ot(t,e),new ot(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){const o=new Kc(this.currentPoint.clone(),new ot(t,e),new ot(n,s),new ot(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Jc(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){const h=this.currentPoint.x,c=this.currentPoint.y;return this.absellipse(t+h,e+c,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){const h=new Sl(t,e,n,s,r,a,o,l);if(this.curves.length>0){const u=h.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(h);const c=h.getPoint(1);return this.currentPoint.copy(c),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class wl extends De{constructor(t=[new ot(0,-.5),new ot(.5,0),new ot(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Ie(s,0,Math.PI*2);const r=[],a=[],o=[],l=[],h=[],c=1/e,u=new w,f=new ot,p=new w,g=new w,_=new w;let m=0,d=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,p.x=d*1,p.y=-m,p.z=d*0,_.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,d=t[y+1].y-t[y].y,p.x=d*1,p.y=-m,p.z=d*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),l.push(p.x,p.y,p.z),_.copy(g)}for(let y=0;y<=e;y++){const b=n+y*c*s,M=Math.sin(b),I=Math.cos(b);for(let A=0;A<=t.length-1;A++){u.x=t[A].x*M,u.y=t[A].y,u.z=t[A].x*I,a.push(u.x,u.y,u.z),f.x=y/e,f.y=A/(t.length-1),o.push(f.x,f.y);const R=l[3*A+0]*M,L=l[3*A+1],x=l[3*A+0]*I;h.push(R,L,x)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){const M=b+y*t.length,I=M,A=M+t.length,R=M+t.length+1,L=M+1;r.push(I,A,L),r.push(R,L,A)}this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("uv",new ve(o,2)),this.setAttribute("normal",new ve(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new wl(t.points,t.segments,t.phiStart,t.phiLength)}}class El extends wl{constructor(t=1,e=1,n=4,s=8){const r=new Vg;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:s}}static fromJSON(t){return new El(t.radius,t.length,t.capSegments,t.radialSegments)}}class jn extends De{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],a=[],o=[],l=[],h=new w,c=new ot;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){const p=n+u/e*s;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jn(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class He extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const h=this;s=Math.floor(s),r=Math.floor(r);const c=[],u=[],f=[],p=[];let g=0;const _=[],m=n/2;let d=0;y(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(c),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(f,3)),this.setAttribute("uv",new ve(p,2));function y(){const M=new w,I=new w;let A=0;const R=(e-t)/n;for(let L=0;L<=r;L++){const x=[],v=L/r,C=v*(e-t)+t;for(let N=0;N<=s;N++){const T=N/s,D=T*l+o,F=Math.sin(D),H=Math.cos(D);I.x=C*F,I.y=-v*n+m,I.z=C*H,u.push(I.x,I.y,I.z),M.set(F,R,H).normalize(),f.push(M.x,M.y,M.z),p.push(T,1-v),x.push(g++)}_.push(x)}for(let L=0;L<s;L++)for(let x=0;x<r;x++){const v=_[x][L],C=_[x+1][L],N=_[x+1][L+1],T=_[x][L+1];(t>0||x!==0)&&(c.push(v,C,T),A+=3),(e>0||x!==r-1)&&(c.push(C,N,T),A+=3)}h.addGroup(d,A,0),d+=A}function b(M){const I=g,A=new ot,R=new w;let L=0;const x=M===!0?t:e,v=M===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,m*v,0),f.push(0,v,0),p.push(.5,.5),g++;const C=g;for(let N=0;N<=s;N++){const D=N/s*l+o,F=Math.cos(D),H=Math.sin(D);R.x=x*H,R.y=m*v,R.z=x*F,u.push(R.x,R.y,R.z),f.push(0,v,0),A.x=F*.5+.5,A.y=H*.5*v+.5,p.push(A.x,A.y),g++}for(let N=0;N<s;N++){const T=I+N,D=C+N;M===!0?c.push(D,D+1,T):c.push(D+1,D,T),L+=3}h.addGroup(d,L,M===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new He(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Tl extends He{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new Tl(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class js extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new ve(r,3)),this.setAttribute("normal",new ve(r.slice(),3)),this.setAttribute("uv",new ve(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){const b=new w,M=new w,I=new w;for(let A=0;A<e.length;A+=3)p(e[A+0],b),p(e[A+1],M),p(e[A+2],I),l(b,M,I,y)}function l(y,b,M,I){const A=I+1,R=[];for(let L=0;L<=A;L++){R[L]=[];const x=y.clone().lerp(M,L/A),v=b.clone().lerp(M,L/A),C=A-L;for(let N=0;N<=C;N++)N===0&&L===A?R[L][N]=x:R[L][N]=x.clone().lerp(v,N/C)}for(let L=0;L<A;L++)for(let x=0;x<2*(A-L)-1;x++){const v=Math.floor(x/2);x%2===0?(f(R[L][v+1]),f(R[L+1][v]),f(R[L][v])):(f(R[L][v+1]),f(R[L+1][v+1]),f(R[L+1][v]))}}function h(y){const b=new w;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function c(){const y=new w;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];const M=m(y)/2/Math.PI+.5,I=d(y)/Math.PI+.5;a.push(M,1-I)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){const b=a[y+0],M=a[y+2],I=a[y+4],A=Math.max(b,M,I),R=Math.min(b,M,I);A>.9&&R<.1&&(b<.2&&(a[y+0]+=1),M<.2&&(a[y+2]+=1),I<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,b){const M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){const y=new w,b=new w,M=new w,I=new w,A=new ot,R=new ot,L=new ot;for(let x=0,v=0;x<r.length;x+=9,v+=6){y.set(r[x+0],r[x+1],r[x+2]),b.set(r[x+3],r[x+4],r[x+5]),M.set(r[x+6],r[x+7],r[x+8]),A.set(a[v+0],a[v+1]),R.set(a[v+2],a[v+3]),L.set(a[v+4],a[v+5]),I.copy(y).add(b).add(M).divideScalar(3);const C=m(I);_(A,v+0,y,C),_(R,v+2,b,C),_(L,v+4,M,C)}}function _(y,b,M,I){I<0&&y.x===1&&(a[b]=y.x-1),M.x===0&&M.z===0&&(a[b]=I/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new js(t.vertices,t.indices,t.radius,t.details)}}const Lr=new w,Dr=new w,qa=new w,Ir=new Je;class tl extends De{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos($r*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,h=[0,0,0],c=["a","b","c"],u=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){a?(h[0]=a.getX(g),h[1]=a.getX(g+1),h[2]=a.getX(g+2)):(h[0]=g,h[1]=g+1,h[2]=g+2);const{a:_,b:m,c:d}=Ir;if(_.fromBufferAttribute(o,h[0]),m.fromBufferAttribute(o,h[1]),d.fromBufferAttribute(o,h[2]),Ir.getNormal(qa),u[0]=`${Math.round(_.x*s)},${Math.round(_.y*s)},${Math.round(_.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let y=0;y<3;y++){const b=(y+1)%3,M=u[y],I=u[b],A=Ir[c[y]],R=Ir[c[b]],L=`${M}_${I}`,x=`${I}_${M}`;x in f&&f[x]?(qa.dot(f[x].normal)<=r&&(p.push(A.x,A.y,A.z),p.push(R.x,R.y,R.z)),f[x]=null):L in f||(f[L]={index0:h[y],index1:h[b],normal:qa.clone()})}}for(const g in f)if(f[g]){const{index0:_,index1:m}=f[g];Lr.fromBufferAttribute(o,_),Dr.fromBufferAttribute(o,m),p.push(Lr.x,Lr.y,Lr.z),p.push(Dr.x,Dr.y,Dr.z)}this.setAttribute("position",new ve(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class na extends js{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new na(t.radius,t.detail)}}class ia extends js{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ia(t.radius,t.detail)}}class Mn extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(a+o,Math.PI);let h=0;const c=[],u=new w,f=new w,p=[],g=[],_=[],m=[];for(let d=0;d<=n;d++){const y=[],b=d/n;let M=0;d===0&&a===0?M=.5/e:d===n&&l===Math.PI&&(M=-.5/e);for(let I=0;I<=e;I++){const A=I/e;u.x=-t*Math.cos(s+A*r)*Math.sin(a+b*o),u.y=t*Math.cos(a+b*o),u.z=t*Math.sin(s+A*r)*Math.sin(a+b*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),_.push(f.x,f.y,f.z),m.push(A+M,1-b),y.push(h++)}c.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){const b=c[d][y+1],M=c[d][y],I=c[d+1][y],A=c[d+1][y+1];(d!==0||a>0)&&p.push(b,M,A),(d!==n-1||l<Math.PI)&&p.push(M,I,A)}this.setIndex(p),this.setAttribute("position",new ve(g,3)),this.setAttribute("normal",new ve(_,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Al extends js{constructor(t=1,e=0){const n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Al(t.radius,t.detail)}}class Ns extends Bn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Lt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class bi extends Bn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Lt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Lt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=vl,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gn,this.combine=cl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Rl extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Lt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class qh extends Rl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Lt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Ka=new le,Kh=new w,Zh=new w;class Qc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new xl,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Kh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),Ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const jh=new le,Cs=new w,Za=new w;class Gg extends Qc{constructor(){super(new Ye(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ot(4,2),this._viewportCount=6,this._viewports=[new ae(2,1,1,1),new ae(0,1,1,1),new ae(3,1,1,1),new ae(1,1,1,1),new ae(3,0,1,1),new ae(1,0,1,1)],this._cubeDirections=[new w(1,0,0),new w(-1,0,0),new w(0,0,1),new w(0,0,-1),new w(0,1,0),new w(0,-1,0)],this._cubeUps=[new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,1,0),new w(0,0,1),new w(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Cs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Cs),Za.copy(n.position),Za.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Za),n.updateMatrixWorld(),s.makeTranslation(-Cs.x,-Cs.y,-Cs.z),jh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh)}}class Jh extends Rl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Gg}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class Wg extends Qc{constructor(){super(new kc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Qh extends Rl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Wg}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ll);const ge={paper:15986920,paperShade:15130832,ink:1447183,red:9047819,redHot:13639706},Ai={half:22},_t={radius:.34,standHeight:1.75,crouchHeight:1.1,slideHeight:.95,walk:6.4,sprint:9.2,crouch:3.4,ads:4.4,groundAccel:85,airAccel:20,friction:11,overspeedDecel:9,maxSpeed:16,jumpVel:7,gravity:21,stepHeight:.42,slideSpeed:12.4,slideBonus:.9,slideTime:1.05,slideFriction:2.4,slideCooldown:.3,coyote:.1,dashSpeed:15,dashTime:.16,dashCooldown:2.2,wallrunTime:1.4,wallrunGravity:4,wallrunMinSpeed:9,wallJumpOut:7,wallJumpUp:7.2,maxHp:100},Kn={offset:.46,roll:.26,speed:10,drop:.07,moveMul:.72,gunShift:.018},ke={punchBack:.3,punchFov:55,punchRoll:.6,punchDamp:14,shakeDecay:2.6,shakeAmp:.08,shakeRoll:1.6,landDip:.11,jumpDip:.025,hitPush:.12,headSnap:.35,muzzleLight:3.2,shellDelay:.32},ti={rifle:{id:"rifle",auto:!0,fireInterval:.095,mag:28,reload:1.85,headDmg:46,bodyDmg:23,pellets:1,falloffStart:30,falloffEnd:60,minDmgMul:.75,hipSpread:2,adsSpread:.14,moveSpread:1.4,airSpread:4,slideSpread:2.6,recoil:.62,recoilYaw:.22,adsZoom:.68,adsTime:.17,range:90,tr:"Tüfek",en:"Rifle"},shotgun:{id:"shotgun",auto:!1,fireInterval:.72,mag:6,reload:2.1,headDmg:22,bodyDmg:15,pellets:9,falloffStart:6,falloffEnd:20,minDmgMul:.2,hipSpread:5.2,adsSpread:3.6,moveSpread:.6,airSpread:1.2,slideSpread:.4,recoil:4.2,recoilYaw:.5,adsZoom:.85,adsTime:.14,range:45,tr:"Pompalı",en:"Shotgun"},sniper:{id:"sniper",auto:!1,fireInterval:1.25,mag:5,reload:2.6,headDmg:150,bodyDmg:60,pellets:1,falloffStart:200,falloffEnd:300,minDmgMul:1,hipSpread:7,adsSpread:.02,moveSpread:3.2,airSpread:9,slideSpread:6,recoil:3.5,recoilYaw:.4,adsZoom:.28,adsTime:.3,range:140,swapTime:.5,scope:!0,tr:"Keskin nişancı",en:"Sniper"},pistol:{id:"pistol",auto:!1,fireInterval:.15,mag:12,reload:1.3,headDmg:50,bodyDmg:25,pellets:1,falloffStart:20,falloffEnd:45,minDmgMul:.7,hipSpread:1.1,adsSpread:.25,moveSpread:.8,airSpread:2.5,slideSpread:1.5,recoil:1.3,recoilYaw:.3,adsZoom:.85,adsTime:.12,range:70,swapTime:.18,tr:"Tabanca",en:"Pistol"},smg:{id:"smg",auto:!0,fireInterval:.065,mag:32,reload:1.7,headDmg:30,bodyDmg:15,pellets:1,falloffStart:12,falloffEnd:32,minDmgMul:.6,hipSpread:1.6,adsSpread:.45,moveSpread:.5,airSpread:2,slideSpread:1,recoil:.45,recoilYaw:.3,adsZoom:.8,adsTime:.13,range:60,swapTime:.25,tr:"SMG",en:"SMG"},burst:{id:"burst",auto:!1,fireInterval:.34,mag:24,reload:2,headDmg:54,bodyDmg:27,pellets:1,falloffStart:40,falloffEnd:80,minDmgMul:.8,hipSpread:1.8,adsSpread:.1,moveSpread:1.4,airSpread:4,slideSpread:2.6,recoil:.7,recoilYaw:.15,adsZoom:.62,adsTime:.18,range:100,burst:3,burstGap:.065,tr:"Burst tüfek",en:"Burst rifle"}},sa=["rifle","burst","smg","shotgun","sniper","pistol"],el=[{id:"classic",tr:"Klasik",en:"Classic",dtr:"5 raundu ilk alan kazanır.",den:"First to 5 rounds.",endless:!1},{id:"streak",tr:"Sonsuz: Seri",en:"Endless: Streak",dtr:"Kaybedene kadar devam. Her galibiyette Nöbetçi bir kademe zorlaşır.",den:"Go until you lose a round. The Sentinel gets harder with every win.",endless:!0},{id:"lives",tr:"Sonsuz: 3 can",en:"Endless: 3 lives",dtr:"3 hakkın var; kaybedilen raunt bir can götürür. Skor: kazanılan raunt.",den:"3 lives; each lost round costs one. Score: rounds won.",endless:!0},{id:"oneshot",tr:"Tek mermi",en:"One shot",dtr:"Tek isabet öldürür, ikiniz için de. 5 raundu ilk alan kazanır.",den:"One hit kills, for both of you. First to 5.",endless:!1},{id:"rotation",tr:"Silah rotasyonu",en:"Weapon rotation",dtr:"Her raunt rastgele bir silah, ikiniz de aynısıyla. 5 raundu ilk alan kazanır.",den:"A random weapon each round, the same for both. First to 5.",endless:!1}],Ae={radius:.38,height:1.9,eye:1.66,headR:.25,run:7.8,walk:5,fov:115,hearSprint:15,perceptionLag:.2},mi={winRounds:5,roundTime:90,countdown:3,roundEnd:4.2},Dn=1/120,kn=[];function _e(i,t,e,n,s,r="paper",a=0){kn.push({min:new w(i-e/2,a,t-n/2),max:new w(i+e/2,a+s,t+n/2),style:r})}function Ut(i,t,e,n,s,r="paper"){_e(i,t,e,n,s,r),_e(i,-t,e,n,s,r)}const ye=Ai.half,Ki={avlu:{tr:"Avlu",en:"Courtyard",descTr:"Üç koridor, alçak siperler. Klasik.",descEn:"Three lanes, low cover. Classic."},kanal:{tr:"Kanal",en:"Canal",descTr:"Uzun, yüksek duvarlar: duvar koşusu için.",descEn:"Long, tall walls: built for wall-running."},kule:{tr:"Kule",en:"Tower",descTr:"Ortada merdivenle çıkılan kule, yanlarda balkonlar. Yüksek zemin kimde?",descEn:"A central tower reached by stairs, balconies on the sides. Who holds high ground?"}};let tu="avlu",Xs=9.5;function Cl(i){_e(0,-ye-.5,2*ye+2,1,i,"wall"),_e(0,ye+.5,2*ye+2,1,i,"wall"),_e(-ye-.5,0,1,2*ye+2,i,"wall"),_e(ye+.5,0,1,2*ye+2,i,"wall")}function Xg(){Cl(5),Ut(-6.25,12.5,6.5,1,3),Ut(6.25,12.5,6.5,1,3),Ut(-9.5,8,1,8,3),Ut(9.5,8,1,8,3),_e(0,0,2.6,2.6,3.6,"ink"),Ut(0,6,4,.8,1,"low"),_e(-4.5,0,1.5,1.5,1,"low"),_e(4.5,0,1.5,1.5,1,"low"),_e(-16,0,2,4,2.6,"ink"),Ut(-19,7,2,2,1,"low"),Ut(-13,9,1.5,1.5,2.2),_e(17,0,.8,6,1,"low"),Ut(14,6,2.5,2,2.6),Ut(20,10,2,2,1,"low"),Ut(-15,17,2,2,1,"low"),Ut(15,17,2,2,1,"low"),Ut(-5.5,16.5,3,1,1,"low"),Ut(-18.6,16,1.6,1.6,2),Ut(-17,16,1.6,1.6,1,"low"),Ut(18.6,19.5,1.6,1.6,2),Xs=9.5,Js.push(Le(-14.2,-3.2,-16,10,"W"),Le(-12,-10.6,-18,6,"W"),Le(-19.5,-9.2,-18,8,"W"),Le(2.2,-2.2,0,11,"C"),Le(-2.2,-2.2,0,11,"C"),Le(1.5,-7.2,0,12,"C"),Le(14,-7.6,16,8,"E"),Le(18.6,-4.2,18,10,"E"),Le(20.5,-12,17,6,"E"))}function Yg(){Cl(6.5),Ut(-8.5,9.5,.8,13,4.6,"ink"),Ut(8.5,9.5,.8,13,4.6,"ink"),Ut(-3.6,8,1.4,1.4,4.2),Ut(3.6,8,1.4,1.4,4.2),Ut(0,12.5,4.5,.8,1,"low"),_e(0,0,3.2,1,1.1,"low"),_e(-4.5,0,1.4,2.4,2.4),_e(4.5,0,1.4,2.4,2.4),Ut(0,4.5,1.2,1.2,1,"low"),_e(-15.5,0,.8,12,4.2),Ut(-19.5,10.5,2,2,1,"low"),Ut(-12,10,1.6,1.6,2.4),_e(-12,0,1.4,1.4,1,"low"),Ut(13.5,3.5,3.4,.8,4.2),Ut(18.5,9.5,3.4,.8,4.2),_e(19,0,1,3.2,1,"low"),Ut(12.5,12.5,1.6,1.6,1,"low"),Ut(0,17,6,.8,2.6),Ut(-13,18.5,2,2,1,"low"),Ut(13,18.5,2,2,1,"low"),Ut(-19,18,1.6,1.6,2),Ut(-17.4,18,1.6,1.6,1,"low"),Xs=8.5,Js.push(Le(-13.5,-6.8,-12,10,"W"),Le(-17.5,-7.5,-18,9,"W"),Le(-11,-11.8,-14,6,"W"),Le(-2.2,-9.3,0,12,"C"),Le(2.2,-9.3,0,12,"C"),Le(0,-1.4,0,12,"C"),Le(13.5,-5,15,8,"E"),Le(19.5,-11,18,6,"E"),Le(16,-2.2,12,9,"E"))}function ja(i,t,e,n,s,r=.4,a=.6,o=!0){const l=Math.round(s/r);for(let h=1;h<l;h++){const c=s-h*r,u=t+e*(h-.5)*a;o?Ut(i,u,n,a,c,"plat"):_e(i,u,n,a,c,"plat")}}function $g(){Cl(7),_e(0,0,8,8,2.8,"plat"),ja(2.6,4,1,2.2,2.8),Ut(-.8,2.6,3.2,.6,1,"low"),_e(-2.6,0,1,1,2,"paper",2.8),_e(2.4,0,1.6,.6,1,"low",2.8),_e(-19.5,0,5,14,2.2,"plat"),_e(19.5,0,5,14,2.2,"plat"),ja(-19.5,7,1,2.2,2.2),ja(19.5,7,1,2.2,2.2),Ut(-18,2.5,.5,2.4,.9,"low"),Ut(18,2.5,.5,2.4,.9,"low"),Ut(-9.5,9,1,6,3),Ut(9.5,9,1,6,3),Ut(-13,3.5,1.6,1.6,1,"low"),Ut(13,3.5,1.6,1.6,1,"low"),Ut(-5.5,11,2,1.2,1,"low"),Ut(6,12.5,1.4,1.4,2.4,"ink"),Ut(0,16.2,6,.8,2.4),Ut(-12,18,2,2,1,"low"),Ut(12,18,2,2,1,"low"),Xs=9;const i=(t,e,n,s,r,a)=>({p:new w(t,0,e),look:new w(n,s,r),lane:a});Js.push(i(-.8,-3.4,0,1.4,12,"C"),i(1.8,-3.2,-6,1.4,12,"C"),i(-3,-6.5,0,4.2,6,"C"),i(-19.5,-5.5,-14,1.4,10,"W"),i(-13.5,-6,-19,3.6,8,"W"),i(-12.5,-12,-16,1.4,6,"W"),i(19.5,-5.5,14,1.4,10,"E"),i(13.5,-6,19,3.6,8,"E"),i(12.5,-12,16,1.4,6,"E"))}const Ys=kn,qg=new w(0,0,20),Kg=new w(0,0,-20);function eu(i){tu=i,kn.length=0,Js.length=0,i==="kanal"?Yg():i==="kule"?$g():Xg(),Zg()}function nl(i,t,e,n,s=2){const r=n+.14;let a=null,o=1/0;for(const l of kn){if(l.style==="plat"||l.max.y-t<s||l.min.y>t+1)continue;const h=e>l.min.z-.05&&e<l.max.z+.05,c=i>l.min.x-.05&&i<l.max.x+.05;if(h){const u=l.min.x-i,f=i-l.max.x;u>=0&&u<r&&u<o&&(o=u,a=new w(-1,0,0)),f>=0&&f<r&&f<o&&(o=f,a=new w(1,0,0))}if(c){const u=l.min.z-e,f=e-l.max.z;u>=0&&u<r&&u<o&&(o=u,a=new w(0,0,-1)),f>=0&&f<r&&f<o&&(o=f,a=new w(0,0,1))}}return a}function ra(i,t,e,n){let s=0,r=n,a=-1,o=0;for(let l=0;l<3;l++){const h=l===0?i.x:l===1?i.y:i.z,c=l===0?t.x:l===1?t.y:t.z,u=l===0?e.min.x:l===1?e.min.y:e.min.z,f=l===0?e.max.x:l===1?e.max.y:e.max.z;if(Math.abs(c)<1e-9){if(h<u||h>f)return null}else{const p=1/c;let g=(u-h)*p,_=(f-h)*p,m=-1;if(g>_){const d=g;g=_,_=d,m=1}if(g>s&&(s=g,a=l,o=m),_<r&&(r=_),s>r)return null}}return a<0?null:{t:s,axis:a,sign:o}}function il(i,t,e){let n=null,s=e;for(const r of kn){const a=ra(i,t,r,s);if(a&&a.t<s){s=a.t;const o=new w;a.axis===0?o.x=a.sign:a.axis===1?o.y=a.sign:o.z=a.sign,n={t:a.t,normal:o,box:r}}}if(t.y<-1e-6){const r=-i.y/t.y;r>0&&r<s&&(n={t:r,normal:new w(0,1,0),box:null})}return n}const Ur=new w;function sn(i,t){Ur.subVectors(t,i);const e=Ur.length();if(e<1e-4)return!0;Ur.divideScalar(e);for(const n of kn)if(ra(i,Ur,n,e))return!1;return!0}function tc(i,t,e,n,s){const r=i.x-e.x,a=i.y-e.y,o=i.z-e.z,l=r*t.x+a*t.y+o*t.z,h=r*r+a*a+o*o-n*n,c=l*l-h;if(c<0)return null;const u=-l-Math.sqrt(c);return u<0||u>s?null:u}function Fs(i,t,e,n,s){for(const r of kn)if(i+n>r.min.x+1e-4&&i-n<r.max.x-1e-4&&e+n>r.min.z+1e-4&&e-n<r.max.z-1e-4&&t+s>r.min.y+1e-4&&t<r.max.y-1e-4)return r;return null}function sl(i,t,e,n,s,r,a){let o=!1;for(const c of[0,2]){const u=(c===0?t.x:t.z)*e;if(u===0)continue;c===0?i.x+=u:i.z+=u;const f=Fs(i.x,i.y,i.z,n,s);if(f){const p=f.max.y-i.y;if(r&&p>0&&p<=a&&!Fs(i.x,f.max.y+.001,i.z,n,s)){i.y=f.max.y+.001;continue}c===0?(i.x=u>0?f.min.x-n-.001:f.max.x+n+.001,t.x=0):(i.z=u>0?f.min.z-n-.001:f.max.z+n+.001,t.z=0),o=!0}}let l=!1;i.y+=t.y*e;const h=Fs(i.x,i.y,i.z,n,s);return h&&(t.y<=0?(i.y=h.max.y,l=!0):i.y=h.min.y-s-.001,t.y=0),i.y<=0&&(i.y=0,t.y<0&&(t.y=0),l=!0),!l&&t.y<=0&&(i.y<.002||Fs(i.x,i.y-.02,i.z,n,s))&&(l=!0),{grounded:l,hitWall:o}}const Ri=.5,Jt=Math.round(2*ye/Ri),nu=new Uint8Array(Jt*Jt),aa=new Float32Array(Jt*Jt),Pl=.45;function Zg(){for(let t=0;t<Jt;t++)for(let e=0;e<Jt;e++){const n=-ye+(t+.5)*Ri,s=-ye+(e+.5)*Ri;let r=0;for(const o of kn)o.style==="plat"&&n>o.min.x&&n<o.max.x&&s>o.min.z&&s<o.max.z&&(r=Math.max(r,o.max.y));aa[e*Jt+t]=r;let a=0;if(Math.abs(n)>ye-.5||Math.abs(s)>ye-.5)a=1;else for(const o of kn)if(!(o.max.y<=r+.4||o.min.y>=r+1.8)&&!(o.style==="plat"&&o.max.y<=r+Pl)&&n>o.min.x-.5&&n<o.max.x+.5&&s>o.min.z-.5&&s<o.max.z+.5){a=1;break}nu[e*Jt+t]=a}}function ec(i,t){const[e,n]=oa(i,t);return aa[n*Jt+e]}function oa(i,t){const e=Math.max(0,Math.min(Jt-1,Math.floor((i+ye)/Ri))),n=Math.max(0,Math.min(Jt-1,Math.floor((t+ye)/Ri)));return[e,n]}function jg(i,t){return new w(-ye+(i+.5)*Ri,0,-ye+(t+.5)*Ri)}function as(i,t){return i<0||t<0||i>=Jt||t>=Jt?!0:nu[t*Jt+i]===1}function Kr(i,t){const[e,n]=oa(i,t);return!as(e,n)}function nc(i,t){if(!as(i,t))return[i,t];for(let e=1;e<12;e++)for(let n=-e;n<=e;n++)for(let s=-e;s<=e;s++)if(Math.max(Math.abs(n),Math.abs(s))===e&&!as(i+n,t+s))return[i+n,t+s];return[i,t]}function Jg(i,t){const e=t.x-i.x,n=t.z-i.z,s=Math.hypot(e,n),r=Math.ceil(s/.2);let a=ec(i.x,i.z);for(let o=1;o<=r;o++){const l=o/r,h=i.x+e*l,c=i.z+n*l;if(!Kr(h,c))return!1;const u=ec(h,c);if(u-a>Pl)return!1;a=u}return!0}const Ps=new Float32Array(Jt*Jt),Ja=new Int32Array(Jt*Jt),Nr=new Uint8Array(Jt*Jt);function iu(i,t){const[e,n]=nc(...oa(i.x,i.z)),[s,r]=nc(...oa(t.x,t.z)),a=n*Jt+e,o=r*Jt+s;Ps.fill(1/0),Ja.fill(-1),Nr.fill(0);const l=[],h=(d,y)=>{l.push([d,y]);let b=l.length-1;for(;b>0;){const M=b-1>>1;if(l[M][0]<=l[b][0])break;[l[M],l[b]]=[l[b],l[M]],b=M}},c=()=>{const d=l[0],y=l.pop();if(l.length){l[0]=y;let b=0;for(;;){const M=2*b+1,I=M+1;let A=b;if(M<l.length&&l[M][0]<l[A][0]&&(A=M),I<l.length&&l[I][0]<l[A][0]&&(A=I),A===b)break;[l[A],l[b]]=[l[b],l[A]],b=A}}return d},u=d=>{const y=d%Jt,b=d/Jt|0,M=Math.abs(y-s),I=Math.abs(b-r);return Math.max(M,I)+.414*Math.min(M,I)};Ps[a]=0,h(u(a),a);let f=!1;for(;l.length;){const[,d]=c();if(Nr[d])continue;if(Nr[d]=1,d===o){f=!0;break}const y=d%Jt,b=d/Jt|0;for(let M=-1;M<=1;M++)for(let I=-1;I<=1;I++){if(!M&&!I)continue;const A=y+M,R=b+I;if(as(A,R))continue;const L=aa[R*Jt+A]-aa[b*Jt+y];if(L>Pl||M&&I&&(as(y+M,b)||as(y,b+I)))continue;const x=R*Jt+A;if(Nr[x])continue;const v=Ps[d]+(M&&I?1.414:1)+(L<-.6?2:0);v<Ps[x]&&(Ps[x]=v,Ja[x]=d,h(v+u(x),x))}}if(!f)return[t.clone()];const p=[];for(let d=o;d!==-1;d=Ja[d])p.push(jg(d%Jt,d/Jt|0));p.reverse();const g=[];let _=i.clone(),m=0;for(;m<p.length;){let d=m;for(let y=p.length-1;y>m;y--)if(Jg(_,p[y])){d=y;break}g.push(p[d]),_=p[d],m=d+1}return g}function Ll(i){return i<-Xs?"W":i>Xs?"E":"C"}function Qg(i,t){if(t>13)return{tr:"kendi avlun",en:"your yard"};if(t<-13)return{tr:"Nöbetçi'nin avlusu",en:"the Sentinel's yard"};const e=Ll(i),n=e==="W"?"batı koridoru":e==="E"?"doğu koridoru":"orta koridor",s=e==="W"?"west lane":e==="E"?"east lane":"middle lane",r=t>4?["güney ucu","south end"]:t<-4?["kuzey ucu","north end"]:["ortası","middle"];return{tr:`${n} ${r[0]}`,en:`${s}, ${r[1]}`}}const _i={W:{tr:"batı koridoru",en:"west lane"},C:{tr:"orta koridor",en:"middle lane"},E:{tr:"doğu koridoru",en:"east lane"}};function Le(i,t,e,n,s){return{p:new w(i,0,t),look:new w(e,1.4,n),lane:s}}const Js=[],fn=2,be=Math.round(2*ye/fn);function ic(i,t){const e=Math.max(0,Math.min(be-1,Math.floor((i+ye)/fn)));return Math.max(0,Math.min(be-1,Math.floor((t+ye)/fn)))*be+e}function Ls(i){const t=i%be,e=i/be|0;return new w(-ye+(t+.5)*fn,0,-ye+(e+.5)*fn)}eu("avlu");const xi=["L","R","S","J","C"],Zr=["HOLD","FLANK","RUSH"],Qa="gozcu.defter.v1",tv=3;function su(){return{heat:new Array(tv*be*be).fill(0),lanes:{W:0,C:0,E:0},contacts:new Array(be*be).fill(0)}}function Fr(){return{v:2,rounds:0,matches:0,pWins:0,bWins:0,lossStreak:0,adapt:0,maps:{avlu:su()},weapon:{rifleShots:0,shotShots:0,shotDist:0,rifleDist:0},ngram:{},fireDelay:{sum:0,n:0},predAcc:.5,retreat:{yes:0,n:0},repeek:{yes:0,n:0},lean:{yes:0,n:0},tactics:{HOLD:{a:1,b:1},FLANK:{a:1,b:1},RUSH:{a:1,b:1}},shown:{}}}const ns={HOLD:{tr:"Pusu",en:"Ambush"},FLANK:{tr:"Kuşatma",en:"Flank"},RUSH:{tr:"Baskın",en:"Rush"}},Hs={L:"←",R:"→",S:"■",J:"⤒",C:"⤓"};function sc(i){const t=i-.3333333333333333,e=1/Math.sqrt(9*t);for(;;){let n,s;do{const a=Math.random(),o=Math.random();n=Math.sqrt(-2*Math.log(a+1e-12))*Math.cos(2*Math.PI*o),s=1+e*n}while(s<=0);s=s*s*s;const r=Math.random();if(r<1-.0331*n*n*n*n||Math.log(r)<.5*n*n+t*(1-s+Math.log(s)))return t*s}}function ev(i,t){const e=sc(i),n=sc(t);return e/(e+n)}class nv{constructor(){this.d=Fr(),this.hist=[],this.persist=!0,this.skillOverride=null,this.learnOff=!1,this.learnSpeed="normal",this.mapId="avlu",this.diffOffset=0,this.modeBonus=null,this.wk="",this.load()}get f(){return this.learnSpeed==="slow"?.8:this.learnSpeed==="fast"?.22:.4}minT(){return Math.max(2,Math.round(4*this.f))}minN(){return Math.max(2,Math.round(3*this.f))}skillRounds(){return this.learnSpeed==="slow"?20:this.learnSpeed==="fast"?4:9}decay(){return this.learnSpeed==="slow"?.94:this.learnSpeed==="fast"?.85:.9}setWeapon(t){const e=t==="rifle"?"":t+":";e!==this.wk&&(this.wk=e,this.hist=[])}get m(){var t,e;return(t=this.d.maps)[e=this.mapId]||(t[e]=su())}setMap(t){this.mapId=t}recordWeaponUse(t,e){const n=this.d.weapon;t==="shotgun"?(n.shotShots+=1,n.shotDist+=Math.min(e,40)):(n.rifleShots+=1,n.rifleDist+=Math.min(e,60))}weaponHabit(){const t=this.d.weapon,e=t.rifleShots+t.shotShots*4;return{shotShare:e?t.shotShots*4/e:0,shotAvg:t.shotShots?t.shotDist/t.shotShots:0,rifleAvg:t.rifleShots?t.rifleDist/t.rifleShots:0,n:e}}load(){try{const t=localStorage.getItem(Qa);if(!t)return;const e=JSON.parse(t);if(e&&e.v===2&&(this.d={...Fr(),...e}),this.d.lean||(this.d.lean={yes:0,n:0}),typeof this.d.predAcc!="number")this.d.predAcc=.5;else if(e&&e.v===1){const{heat:n,lanes:s,contacts:r,...a}=e;this.d={...Fr(),...a,v:2,maps:{avlu:{heat:n,lanes:s,contacts:r}}}}}catch{}}save(){if(this.persist)try{const t=n=>n.map(s=>Math.round(s*100)/100),e={};for(const n in this.d.maps)e[n]={...this.d.maps[n],heat:t(this.d.maps[n].heat),contacts:t(this.d.maps[n].contacts)};localStorage.setItem(Qa,JSON.stringify({...this.d,maps:e}))}catch{}}reset(){this.d=Fr(),this.hist=[];try{localStorage.removeItem(Qa)}catch{}}recordPosition(t,e,n,s){this.m.heat[n*be*be+ic(t,e)]+=s}recordLane(t){this.m.lanes[t]+=1}recordContact(t,e){this.m.contacts[ic(t,e)]+=1}recordFireDelay(t){this.d.fireDelay.sum+=Math.min(t,2.5),this.d.fireDelay.n+=1}recordRetreat(t){this.d.retreat.n+=1,t&&(this.d.retreat.yes+=1)}recordLean(t){this.d.lean.n+=1,t&&(this.d.lean.yes+=1)}leanRate(){const t=this.d.lean;return t.n>=this.minN()?t.yes/t.n:null}recordRepeek(t){this.d.repeek.n+=1,t&&(this.d.repeek.yes+=1)}resetHistory(){this.hist=[]}pushSym(t){if(t==="L"||t==="R"||t==="S"){const s=this.rawLateral();if(s.conf>.05){const r=s.v<-.3?"L":s.v>.3?"R":"S";this.d.predAcc=this.d.predAcc*.93+(r===t?.07:0)}}const e=this.hist,n=s=>{var a,o;const r=(a=this.d.ngram)[o=this.wk+s]||(a[o]={});r[t]=(r[t]||0)+1};n(""),e.length>=1&&n(e[e.length-1]),e.length>=2&&n(e[e.length-2]+e[e.length-1]),e.push(t),e.length>8&&e.shift()}dist(t){const e=this.d.ngram[this.wk+t]||{};let n=0;for(const r of xi)n+=e[r]||0;const s={};for(const r of xi)s[r]=n>0?(e[r]||0)/n:.2;return{p:s,total:n}}predictNext(){const t=this.hist;if(t.length>=2){const n=this.dist(t[t.length-2]+t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(14*this.f)),order:3}}if(t.length>=1){const n=this.dist(t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(18*this.f))*.85,order:2}}const e=this.dist("");return{p:e.p,conf:Math.min(1,e.total/(30*this.f))*.6,order:1}}distFor(t){if(t.length>=2){const n=this.dist(t[t.length-2]+t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(14*this.f))}}if(t.length>=1){const n=this.dist(t[t.length-1]);if(n.total>=this.minT())return{p:n.p,conf:Math.min(1,n.total/(18*this.f))*.85}}const e=this.dist("");return{p:e.p,conf:Math.min(1,e.total/(30*this.f))*.6}}predTrust(){return Math.max(.1,Math.min(1,(this.d.predAcc-.35)/.4))}expectedLateral(){if(this.learnOff)return{v:0,conf:0};const t=this.rawLateral();return{v:t.v,conf:t.conf*this.predTrust()}}rawLateral(){const t=this.hist,e=this.distFor(t),n=e.p.R-e.p.L;let s=0;for(const a of xi){if(e.p[a]<.02)continue;const o=this.distFor([...t,a]);s+=e.p[a]*(o.p.R-o.p.L)}const r=.5*(n+s);return{v:r,conf:e.conf*(.4+.6*Math.abs(r))}}lanePred(){const t=this.m.lanes,e=t.W+t.C+t.E+1.5;return{W:(t.W+.5)/e,C:(t.C+.5)/e,E:(t.E+.5)/e}}laneTotal(){const t=this.m.lanes;return t.W+t.C+t.E}heatGuess(t,e){const n=t*be*be;let s=0;const r=[];for(let o=0;o<be*be;o++){const l=this.m.heat[n+o];if(l>.05){const h=Ls(o);if(h.z>13.5||e&&e(h))continue;r.push([o,l*l]),s+=l*l}}if(!r.length)return null;let a=Math.random()*s;for(const[o,l]of r)if(a-=l,a<=0)return Ls(o);return Ls(r[r.length-1][0])}bestContactFrom(t,e){let n=null;for(let s=0;s<this.m.contacts.length;s++){const r=this.m.contacts[s];if(r<.8)continue;const a=Ls(s),o=a.distanceTo(t);if(o>34||o<3)continue;const l=r/(1+o*.03);n&&l<=n.w||(a.y=1.4,e(a)&&(n={p:a,w:l}))}return n}retreatRate(){const t=this.d.retreat;return t.n>=this.minN()?t.yes/t.n:null}repeekRate(){const t=this.d.repeek;return t.n>=this.minN()?t.yes/t.n:null}avgFireDelay(){const t=this.d.fireDelay;return t.n>=this.minN()?t.sum/t.n:null}symShare(t){const{p:e,total:n}=this.dist("");return{share:n?e[t]:0,total:n}}skill(){return this.skillOverride!==null?this.skillOverride:Math.max(.08,Math.min(1,this.rawSkill()))}rawSkill(){return this.modeBonus!==null?.25+this.diffOffset+this.modeBonus:.28+.27*Math.min(1,this.d.rounds/this.skillRounds())+this.diffOffset+this.d.adapt}overdrive(){return this.skillOverride!==null||this.modeBonus===null?0:Math.max(0,Math.min(1,(this.rawSkill()-1)/.6))}knowledge(){const t=Math.min(1,this.laneTotal()/(6*this.f)),e=Math.min(1,this.dist("").total/(60*this.f)),n=Math.min(1,this.m.contacts.reduce((r,a)=>r+a,0)/(8*this.f)),s=Math.min(1,(this.d.retreat.n+this.d.repeek.n+this.d.fireDelay.n+this.d.lean.n)/(12*this.f));return(t+e+n+s)/4}chooseTactic(){let t="HOLD",e=-1;const n=this.avgFireDelay();for(const s of Zr){const{a:r,b:a}=this.d.tactics[s];let o=ev(r,a);s==="RUSH"&&n!==null&&n>.7&&(o+=.08),s==="HOLD"&&this.laneTotal()>=3&&(o+=.05),o>e&&(e=o,t=s)}return t}tacticMean(t){const{a:e,b:n}=this.d.tactics[t];return e/(e+n)}rewardTactic(t,e){for(const n of Zr){const s=this.d.tactics[n];s.a=1+(s.a-1)*this.decay(),s.b=1+(s.b-1)*this.decay()}this.d.tactics[t].a+=e,this.d.tactics[t].b+=1-e}endRound(t){this.d.rounds+=1,this.modeBonus===null&&t!==null&&(this.d.adapt=Math.max(-.25,Math.min(.3,this.d.adapt+(t?.05:-.06)))),t===!0?(this.d.pWins++,this.d.lossStreak=0):t===!1&&(this.d.bWins++,this.d.lossStreak++);const e=this.decay();for(let s=0;s<this.m.heat.length;s++)this.m.heat[s]*=e;for(let s=0;s<this.m.contacts.length;s++)this.m.contacts[s]*=e;for(const s of["W","C","E"])this.m.lanes[s]*=e;const n=this.d.weapon;n.rifleShots*=.95,n.rifleDist*=.95,n.shotShots*=.95,n.shotDist*=.95;for(const s in this.d.ngram){const r=this.d.ngram[s];for(const a of xi)r[a]&&(r[a]=r[a]*.95)}this.save()}endMatch(){this.d.matches+=1,this.save()}insights(){const t=[],e=A=>`%${Math.round(A*100)}`,n=A=>`${Math.round(A*100)}%`,s=this.laneTotal();if(s>=Math.max(1.2,2.5*this.f)){const A=this.lanePred(),R=Object.keys(A).sort((L,x)=>A[x]-A[L])[0];A[R]>=.5&&t.push({id:"lane-"+R,strength:A[R]*Math.min(1,s/5),tr:`Çoğunlukla ${_i[R].tr} üzerinden geliyorsun (${e(A[R])}).`,en:`You usually come through the ${_i[R].en} (${n(A[R])}).`,rtr:"O koridora pusu kuruyorum.",ren:"I'm setting an ambush there."})}const r=this.symShare("L"),a=this.symShare("R"),o=r.share+a.share;if(r.total>=12*this.f&&o>.25){const A=r.share/o,R=A>=.5?"L":"R",L=Math.max(A,1-A);L>=.6&&t.push({id:"strafe-"+R,strength:(L-.4)*1.4*Math.min(1,r.total/(30*this.f)),tr:`Çatışmada ${e(L)} ${R==="L"?"sola":"sağa"} kaçıyorsun.`,en:`In a fight you dodge ${R==="L"?"left":"right"} ${n(L)} of the time.`,rtr:"Nişanımı o yöne kaydırıyorum.",ren:"I'm leading my aim that way."})}let l="",h=0,c="S",u=0;for(const A in this.d.ngram){if(!A.startsWith(this.wk))continue;const R=A.slice(this.wk.length);if(R.length!==2||R.includes(":"))continue;const{p:L,total:x}=this.dist(R);if(!(x<Math.max(3,5*this.f)))for(const v of xi)(v==="L"||v==="R")&&L[v]>h&&!(R[0]===v&&R[1]===v)&&(h=L[v],l=R,c=v,u=x)}if(h>=.65&&l){const A=l.split("").map(R=>Hs[R]).join(" ");t.push({id:"rhythm-"+l+c,strength:(h-.4)*1.5*Math.min(1,u/(10*this.f)),tr:`${A} hareketinden sonra ${e(h)} ${Hs[c]} yapıyorsun.`,en:`After ${A} you go ${Hs[c]} ${n(h)} of the time.`,rtr:"Ritmini okuyup bir adım önüne nişan alıyorum.",ren:"I read your rhythm and aim one step ahead."})}let f=-1,p=0,g=0;for(let A=0;A<this.m.contacts.length;A++)g+=this.m.contacts[A],this.m.contacts[A]>p&&(p=this.m.contacts[A],f=A);if(f>=0&&p>=1.8){const A=Ls(f),R=Qg(A.x,A.z);t.push({id:"contact-"+f,strength:Math.min(1,p/Math.max(3,g*.6)),tr:`Karşıma genelde ${R.tr} tarafından çıkıyorsun.`,en:`You usually show up from the ${R.en}.`,rtr:"O açıyı önceden tutuyorum.",ren:"I pre-aim that angle now."})}const _=this.avgFireDelay();_!==null&&(_<.4?t.push({id:"fire-fast",strength:.55,tr:`Beni görür görmez ateş ediyorsun (ort. ${_.toFixed(2)} sn).`,en:`You shoot the moment you see me (avg ${_.toFixed(2)} s).`,rtr:"Açıkta daha kısa kalıp siper değiştiriyorum.",ren:"I stay exposed for less time and swap cover."}):_>.7&&t.push({id:"fire-slow",strength:.55,tr:`Ateş etmeden önce bekliyorsun (ort. ${_.toFixed(2)} sn).`,en:`You wait before shooting (avg ${_.toFixed(2)} s).`,rtr:"Daha sık üstüne yürüyorum.",ren:"I push you more often."}));const m=this.retreatRate();m!==null&&(m>=.6?t.push({id:"retreat-yes",strength:m*Math.min(1,this.d.retreat.n/5),tr:`Yaralanınca geri çekiliyorsun (${e(m)}).`,en:`You fall back when hurt (${n(m)}).`,rtr:"Kaçtığında peşine düşüyorum.",ren:"When you run, I chase."}):m<=.3&&t.push({id:"retreat-no",strength:(1-m)*.8*Math.min(1,this.d.retreat.n/5),tr:"Yaralı olsan da geri adım atmıyorsun.",en:"You don't back off even when hurt.",rtr:"Yaralıyken seninle kafa kafaya girmiyorum.",ren:"I won't trade with you while I'm hurt."}));const d=this.repeekRate();d!==null&&d>=.55&&t.push({id:"repeek",strength:d*Math.min(1,this.d.repeek.n/5),tr:`Siperden hep aynı yerden tekrar çıkıyorsun (${e(d)}).`,en:`You re-peek from the same spot (${n(d)}).`,rtr:"O köşeye nişan alıp bekliyorum.",ren:"I hold that corner and wait."});const y=this.symShare("C"),b=this.symShare("J");y.total>=15*this.f&&y.share>=.22&&t.push({id:"crouch",strength:y.share*1.5,tr:`Çatışmada sık sık eğilip kayıyorsun (${e(y.share)}).`,en:`You crouch and slide a lot in fights (${n(y.share)}).`,rtr:"Nişanımı aşağıda tutuyorum.",ren:"I keep my aim low."}),b.total>=15*this.f&&b.share>=.18&&t.push({id:"jump",strength:b.share*1.6,tr:`Çatışmada çok zıplıyorsun (${e(b.share)}).`,en:`You jump a lot in fights (${n(b.share)}).`,rtr:"Düştüğün yere nişan alıyorum.",ren:"I aim where you'll land."});const M=this.leanRate();M!==null&&M>=.35&&t.push({id:"lean",strength:Math.min(1,M*1.2),tr:`Köşelerden yatarak bakıyorsun (${e(M)}).`,en:`You peek corners by leaning (${n(M)}).`,rtr:"Köşeleri kafa hizasında tutuyorum.",ren:"I hold corners at head height."});const I=this.weaponHabit();if(I.n>=30*this.f&&(I.shotShare>=.35&&I.shotAvg<12?t.push({id:"weapon-shotgun",strength:Math.min(1,I.shotShare*1.2),tr:`Yakına gelince pompalıya geçiyorsun (ort. ${I.shotAvg.toFixed(0)} m).`,en:`You switch to the shotgun up close (avg ${I.shotAvg.toFixed(0)} m).`,rtr:"Mesafemi koruyorum.",ren:"I keep my distance."}):I.shotShare<.15&&I.rifleAvg>18&&t.push({id:"weapon-longrange",strength:.5,tr:`Tüfekle uzaktan oynuyorsun (ort. ${I.rifleAvg.toFixed(0)} m).`,en:`You play long range with the rifle (avg ${I.rifleAvg.toFixed(0)} m).`,rtr:"Siperden siper üstüne yürüyorum.",ren:"I close in cover to cover."})),this.d.rounds>=Math.max(2,4*this.f)){const A=[...Zr].sort((L,x)=>this.tacticMean(x)-this.tacticMean(L))[0],R=this.tacticMean(A);R>=.55&&t.push({id:"tactic-"+A,strength:(R-.4)*1.2,tr:`Sana karşı en iyi işleyen taktiğim: ${ns[A].tr} (${e(R)}).`,en:`My best tactic against you: ${ns[A].en} (${n(R)}).`,rtr:"Onu daha sık deneyeceğim.",ren:"I'll use it more often."})}return t.sort((A,R)=>R.strength-A.strength)}freshInsights(t=2){const s=this.insights().filter(r=>r.strength>=.3).filter(r=>this.d.shown[r.id]===void 0||r.strength-this.d.shown[r.id]>=.15).slice(0,t);for(const r of s)this.d.shown[r.id]=r.strength;return s}}function iv(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new De;let h=0;for(let c=0;c<i.length;++c){const u=i[c];let f=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,c),h+=p}}if(e){let c=0;const u=[];for(let f=0;f<i.length;++f){const p=i[f].index;for(let g=0;g<p.count;++g)u.push(p.getX(g)+c);c+=i[f].attributes.position.count}l.setIndex(u)}for(const c in r){const u=rc(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(const c in a){const u=a[c][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){const p=[];for(let _=0;_<a[c].length;++_)p.push(a[c][_][f]);const g=rc(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(g)}}return l}function rc(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){const c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=c.gpuType),s!==c.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}const a=new t(r),o=new qe(a,e,n);let l=0;for(let h=0;h<i.length;++h){const c=i[h];if(c.isInterleavedBufferAttribute){const u=l/e;for(let f=0,p=c.count;f<p;f++)for(let g=0;g<e;g++){const _=c.getComponent(f,g);o.setComponent(f+u,g,_)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}const ne=Ai.half,Mi={lamp:30,ambient:.17,fog:2760985,fogNear:14,fogFar:72,exposure:1.25};let to=7;const se=()=>(to=to*16807%2147483647,to/2147483647);function ze(i,t,e,n,s,r,a){for(let o=0;o<e;o++){const l=se()*t,h=se()*t,c=n+se()*(s-n),u=a*(.4+se()*.6);for(const f of[-t,0,t])for(const p of[-t,0,t]){if(l+f+c<0||l+f-c>t||h+p+c<0||h+p-c>t)continue;const g=i.createRadialGradient(l+f,h+p,0,l+f,h+p,c);g.addColorStop(0,`rgba(${r},${u})`),g.addColorStop(1,`rgba(${r},0)`),i.fillStyle=g,i.fillRect(l+f-c,h+p-c,c*2,c*2)}}}function Pn(i,t,e){const n=i.getImageData(0,0,t,t);for(let s=0;s<n.data.length;s+=4){const r=(se()-.5)*e;n.data[s]+=r,n.data[s+1]+=r,n.data[s+2]+=r}i.putImageData(n,0,0)}function zr(i,t,e,n){i.strokeStyle=n;for(let s=0;s<e;s++){let r=t*(.15+se()*.7),a=t*(.15+se()*.7),o=se()*6.28;i.lineWidth=.7+se()*1.3,i.beginPath(),i.moveTo(r,a);for(let l=0;l<14;l++)o+=(se()-.5)*1.1,r=Math.max(4,Math.min(t-4,r+Math.cos(o)*9)),a=Math.max(4,Math.min(t-4,a+Math.sin(o)*9)),i.lineTo(r,a);i.stroke()}}function dn(i,t){const e=document.createElement("canvas");e.width=e.height=i;const n=e.getContext("2d",{willReadFrequently:!0});t(n,i);const s=new qc(e);return s.wrapS=s.wrapT=Vs,s.colorSpace=Xe,s.anisotropy=4,s}const hi=(i,t,e)=>{i.fillStyle=e,i.fillRect(0,0,t,t)},sv={plaster:()=>dn(1024,(i,t)=>{hi(i,t,"#b9a07a"),ze(i,t,60,60,240,"140,112,76",.3),ze(i,t,50,40,180,"214,190,150",.26);for(let e=0;e<9;e++){const n=90+se()*(t-180),s=90+se()*(t-180),r=14+se()*42;i.beginPath();for(let a=0;a<18;a++){const o=a/18*6.283,l=r*(.65+se()*.55);i.lineTo(n+Math.cos(o)*l*1.4,s+Math.sin(o)*l)}i.closePath(),i.fillStyle="#857a69",i.fill(),i.strokeStyle="rgba(60,46,30,0.55)",i.lineWidth=2.5,i.stroke()}zr(i,t,12,"rgba(62,46,30,0.55)"),Pn(i,t,20)}),panel:()=>dn(1024,(i,t)=>{hi(i,t,"#a39a88"),ze(i,t,70,50,200,"112,102,84",.28),ze(i,t,40,30,150,"192,184,166",.24);for(let e=0;e<4;e++){const n=e*256;i.fillStyle="rgba(44,38,28,0.65)",i.fillRect(n,0,4,t),i.fillRect(0,n,t,4),i.fillStyle="rgba(230,222,204,0.22)",i.fillRect(n+4,0,2,t),i.fillRect(0,n+4,t,2);for(let s=0;s<4;s++)for(const[r,a]of[[52,52],[204,52],[52,204],[204,204]])i.beginPath(),i.arc(n+r,s*256+a,7,0,7),i.fillStyle="rgba(38,32,24,0.75)",i.fill()}zr(i,t,9,"rgba(48,40,28,0.5)"),Pn(i,t,18)}),floor:()=>dn(1024,(i,t)=>{hi(i,t,"#807869"),ze(i,t,90,40,220,"66,58,46",.3),ze(i,t,50,40,160,"160,150,130",.2);for(let e=0;e<2;e++)i.fillStyle="rgba(30,25,18,0.7)",i.fillRect(e*512,0,5,t),i.fillRect(0,e*512,t,5);ze(i,t,9,30,95,"26,22,17",.6),i.strokeStyle="rgba(34,28,22,0.22)";for(let e=0;e<26;e++){const n=60+se()*(t-160),s=60+se()*(t-160);i.lineWidth=1+se()*4,i.beginPath(),i.moveTo(n,s),i.quadraticCurveTo(n+30,s+se()*40-20,n+40+se()*60,s+se()*60-30),i.stroke()}zr(i,t,18,"rgba(24,20,14,0.6)"),Pn(i,t,26)}),concrete:()=>dn(512,(i,t)=>{hi(i,t,"#99907f"),ze(i,t,50,30,130,"90,80,64",.34),ze(i,t,30,20,80,"196,188,170",.24),zr(i,t,6,"rgba(40,34,24,0.55)"),Pn(i,t,26)}),crate:()=>dn(512,(i,t)=>{for(let n=0;n<6;n++){const s=n*t/6,r=88+se()*26;i.fillStyle=`rgb(${r+38},${r+4},${r-34})`,i.fillRect(0,s,t,t/6),i.strokeStyle="rgba(48,30,14,0.28)";for(let a=0;a<9;a++){const o=s+se()*(t/6);i.lineWidth=.8+se(),i.beginPath(),i.moveTo(0,o),i.bezierCurveTo(t*.3,o+se()*10-5,t*.7,o+se()*10-5,t,o),i.stroke()}i.fillStyle="rgba(22,13,6,0.85)",i.fillRect(0,s-3,t,6)}const e=58;i.fillStyle="#8d6a42",i.strokeStyle="rgba(24,14,6,0.9)",i.lineWidth=5;for(const[n,s,r,a]of[[0,0,t,e],[0,t-e,t,e],[0,e,e,t-2*e],[t-e,e,e,t-2*e]])i.fillRect(n,s,r,a),i.strokeRect(n,s,r,a);i.fillStyle="#2b2119";for(const n of[20,40,t-40,t-20])for(const s of[20,40,t-40,t-20])i.beginPath(),i.arc(n,s,4,0,7),i.fill();i.save(),i.translate(t/2,t/2),i.fillStyle="rgba(28,20,12,0.62)",i.font="bold 62px Consolas, monospace",i.textAlign="center",i.fillText("KH-07",0,20),i.restore(),ze(i,t,16,40,140,"30,18,8",.34),Pn(i,t,20)}),metal:()=>dn(512,(i,t)=>{for(let e=0;e<t;e++){const s=58+Math.sin(e/t*Math.PI*2*8)*20;i.fillStyle=`rgb(${s*.72},${s*.95},${s*.98})`,i.fillRect(e,0,1,t)}ze(i,t,26,14,70,"120,62,26",.42),ze(i,t,26,30,110,"14,16,16",.4),Pn(i,t,16)}),ceiling:()=>dn(512,(i,t)=>{hi(i,t,"#3c362c");for(let e=0;e<8;e++)i.fillStyle="rgba(16,13,9,0.4)",i.fillRect(e*64,0,10,t),i.fillStyle="rgba(150,136,108,0.08)",i.fillRect(e*64+10,0,6,t);ze(i,t,24,60,160,"18,14,9",.25),Pn(i,t,12)}),door:()=>dn(512,(i,t)=>{hi(i,t,"#4d5a58"),ze(i,t,30,30,140,"26,32,32",.4),i.strokeStyle="rgba(14,16,16,0.85)",i.lineWidth=8,i.strokeRect(12,12,t-24,t-24),i.beginPath(),i.moveTo(t/2,12),i.lineTo(t/2,t-12),i.stroke();for(const e of[90,t/2+70])i.fillStyle="#1a1d1c",i.fillRect(e,80,96,130),i.fillStyle="rgba(255,190,110,0.32)",i.fillRect(e+8,88,80,114);i.fillStyle="#b9b4a6",i.fillRect(t/2-46,t*.55,30,12),i.fillRect(t/2+16,t*.55,30,12),ze(i,t,14,20,60,"122,64,28",.35),Pn(i,t,14)}),hazard:()=>dn(256,(i,t)=>{hi(i,t,"#c1902a"),i.fillStyle="#1b1814";for(let e=-2;e<5;e++)i.beginPath(),i.moveTo(e*64,t),i.lineTo(e*64+32,t),i.lineTo(e*64+32+t,0),i.lineTo(e*64+t,0),i.fill();ze(i,t,24,10,60,"40,30,16",.45),Pn(i,t,24)}),fence:()=>dn(256,(i,t)=>{i.clearRect(0,0,t,t),i.strokeStyle="#a9a492",i.lineWidth=5;for(let e=-4;e<9;e++)i.beginPath(),i.moveTo(e*64,0),i.lineTo(e*64+t,t),i.moveTo(e*64,t),i.lineTo(e*64+t,0),i.stroke()})};function rv(i){const t=sv[i]?.()??null,n={steel:3356730,pipe:7616288}[i]??16777215,s=new bi({color:n,map:t});t&&(i==="panel"||i==="plaster"||i==="crate")&&(s.bumpMap=t,s.bumpScale=i==="crate"?3:2),i==="fence"&&(s.alphaTest=.4,s.side=rn);const r=i==="plaster"||i==="panel";return s.onBeforeCompile=a=>{a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
        }`)},s.customProgramCacheKey=()=>"bake-"+i,s}const ac=(()=>{const i=[];for(let t=0;t<12;t++){const e=(t+.5)/12,n=t*2.39996,s=Math.sqrt(e);i.push(new w(Math.cos(n)*s,Math.sqrt(1-e),Math.sin(n)*s))}return i})();class av{constructor(t){this.lamps=t,this.a=new w,this.b=new w,this.t=new w,this.s=new w,this.jit=[new w(.35,0,.2),new w(-.35,0,-.2),new w(.1,0,-.4)]}at(t,e,n){const s=this.a.copy(t).addScaledVector(e,.04);this.t.set(e.y>.9||e.y<-.9?1:-e.z,0,e.y>.9||e.y<-.9?0:e.x).normalize(),this.s.crossVectors(e,this.t);let r=0;for(const l of ac)this.b.copy(s).addScaledVector(this.t,l.x*1.8).addScaledVector(e,l.y*1.8).addScaledVector(this.s,l.z*1.8),this.b.y<0?r+=.35:sn(s,this.b)&&(r+=1);const a=r/ac.length,o=Mi.ambient*(.25+.75*a);n.setRGB(o*1,o*.86,o*.72);for(const l of this.lamps){this.b.subVectors(l.p,s);const h=this.b.lengthSq();if(h>19*19)continue;const c=Math.sqrt(h),u=(this.b.dot(e)/c+.18)/1.18;if(u<=0)continue;let f=0;for(const g of this.jit)this.b.copy(l.p).add(g),sn(s,this.b)&&f++;const p=l.power*Mi.lamp*(f/3+.05)*u*(.4+.6*a)/(h+5)*(1-c/19);n.r+=l.c.r*p,n.g+=l.c.g*p,n.b+=l.c.b*p}}}let eo={};const ov=i=>eo[i]??(eo[i]=rv(i));let Or=null;const oc=new Map;function lv(i){const t=oc.get(i);if(t)return t;let e=5;for(const T of Ys)e=Math.max(e,T.max.y);const n=e+1.4,s=[],r=new Lt(1,.66,.34),a=new Lt(.72,.9,.86);[-15.5,0,15.5].forEach((T,D)=>[-17,-6,6,17].forEach((F,H)=>{const X=(D+H)%4===3?a:r;s.push({p:new w(T,n-1.1,F),c:X,power:(D*3+H)%5===2?.55:1})}));const o=new av(s),l={},h=new Lt,c=new w,u=new w,f=(T,D)=>{const F=D.attributes.position,H=D.attributes.normal,X=new Float32Array(F.count*3);for(let B=0;B<F.count;B++)o.at(c.fromBufferAttribute(F,B),u.fromBufferAttribute(H,B),h),X.set([h.r,h.g,h.b],B*3);D.setAttribute("bake",new qe(X,3)),(l[T]||(l[T]=[])).push(D)},p=(T,D,F,H,X,B)=>{const J=F.length(),it=H.length(),rt=Math.max(1,Math.ceil(J/B)),Tt=Math.max(1,Math.ceil(it/B)),Vt=new vs(1,1,rt,Tt),$=new w().crossVectors(F,H).normalize(),tt=Vt.attributes.position,vt=Vt.attributes.normal,at=Vt.attributes.uv;for(let bt=0;bt<tt.count;bt++){const Pt=tt.getX(bt)+.5,Nt=tt.getY(bt)+.5,oe=D.x+F.x*Pt+H.x*Nt,Gt=D.y+F.y*Pt+H.y*Nt,de=D.z+F.z*Pt+H.z*Nt;tt.setXYZ(bt,oe,Gt,de),vt.setXYZ(bt,$.x,$.y,$.z),X>0&&(Math.abs($.y)>.5?at.setXY(bt,oe/X,de/X):at.setXY(bt,(Math.abs($.x)>.5?de:oe)/X,Gt/X))}f(T,Vt)},g=(T,D,F)=>new w(T,D,F),_=(T,D,F,H,X,B=T)=>{const J=F.x-D.x,it=F.y-D.y,rt=F.z-D.z,Tt=ne+.01;F.x<Tt&&p(T,g(F.x,D.y,F.z),g(0,0,-rt),g(0,it,0),H,X),D.x>-Tt&&p(T,g(D.x,D.y,D.z),g(0,0,rt),g(0,it,0),H,X),F.z<Tt&&p(T,g(D.x,D.y,F.z),g(J,0,0),g(0,it,0),H,X),D.z>-Tt&&p(T,g(F.x,D.y,D.z),g(-J,0,0),g(0,it,0),H,X),D.x>-Tt&&F.x<Tt&&D.z>-Tt&&F.z<Tt&&(p(B,g(D.x,F.y,F.z),g(J,0,0),g(0,0,-rt),H,X),D.y>.05&&p(T,g(D.x,D.y,D.z),g(J,0,0),g(0,0,rt),H,X))},m=(T,D,F,H,X,B,J,it=0)=>_(T,g(D-X/2,F-B/2,H-J/2),g(D+X/2,F+B/2,H+J/2),it,2);p("floor",g(-ne,0,ne),g(2*ne,0,0),g(0,0,-2*ne),5,.4),p("ceiling",g(-ne,n,-ne),g(2*ne,0,0),g(0,0,2*ne),4,1.1);for(const T of Ys){const D=T.max.x-T.min.x,F=T.max.z-T.min.z,H=T.max.y-T.min.y;if(T.style==="wall")_("plaster",T.min,T.max.clone().setY(n),4,.45);else if(T.style==="low"&&D<2.6&&F<2.6)_("crate",T.min,T.max,0,.35);else if(T.style==="low"){_("concrete",T.min,T.max,2,.35);const X=.006,B=T.max.y-.17;_("hazard",g(T.min.x-X,B,T.min.z-X),g(T.max.x+X,B+.13,T.max.z+X),.5,.5)}else if(T.style==="ink"){_("metal",T.min,T.max,2,.4);const X=.03;for(const B of[T.min.y+.07,T.max.y-.07])_("steel",g(T.min.x-X,B-.07,T.min.z-X),g(T.max.x+X,B+.07,T.max.z+X),0,.6);for(const B of[T.min.x,T.max.x])for(const J of[T.min.z,T.max.z])m("steel",B,T.min.y+H/2,J,.12,H,.12)}else if(T.style==="plat")_("concrete",T.min,T.max,2,.45),H>.5&&D>1.5&&F<.8&&m("steel",T.min.x+D/2,T.max.y-.02,T.min.z+F/2,D+.02,.05,F+.02);else{_("panel",T.min,T.max,4,.4);const X=.025;_("steel",g(T.min.x-X,T.min.y,T.min.z-X),g(T.max.x+X,T.min.y+.14,T.max.z+X),0,.6),_("concrete",g(T.min.x-.05,T.max.y-.1,T.min.z-.05),g(T.max.x+.05,T.max.y+.012,T.max.z+.05),2,.6)}}const d=(T,D,F,H,X,B,J)=>{const rt=new He(D,D,F,10,Math.max(1,Math.ceil(F/1.2)),!0).toNonIndexed();J==="x"&&rt.rotateZ(Math.PI/2),J==="z"&&rt.rotateX(Math.PI/2),rt.translate(H,X,B);const Tt=[];for(let Vt=0;Vt<rt.attributes.position.count;Vt++)Tt.push(Vt);rt.setIndex(Tt),f(T,rt)},y=2*ne-.2;for(const T of[-1,1]){d("pipe",.11,y,T*(ne-.2),n-1,0,"z"),d("steel",.07,y,T*(ne-.16),n-1.35,0,"z"),d("pipe",.09,y,0,n-1.15,T*(ne-.18),"x");for(const D of[-14,-4.5,7,16]){d("steel",.055,n-1,T*(ne-.1),(n-1)/2,D,"y");for(let F=1;F<n-1;F+=1.4)m("steel",T*(ne-.06),F,D,.12,.05,.2)}m("steel",T*8,n-.55,0,.9,.6,2*ne-1);for(let D=-20;D<=20;D+=4)m("steel",T*8,n-.55,D,.98,.68,.09);for(const D of[0,13*T]){const F=T*(ne-.03);m("steel",D,1.32,F,2.5,2.64,.07);const H=g(-T*2.2,0,0);p("door",g(D+T*1.1,.02,T*(ne-.075)),H,g(0,2.45,0),0,.5)}for(const[D,F]of[[-9.5,.7],[-8.65,.7],[-7.9,.45],[11.5,.9]])m("steel",T*(ne-.09),1.75,D*T,.18,.95,F),m("hazard",T*(ne-.187),2.05,D*T,.01,.14,.14),d("steel",.025,n-3.3,T*(ne-.08),2.2+(n-3.3)/2,D*T,"y");for(const D of[2,14]){const F=T*(ne-.07);p("fence",g(F,.1,D+1.6*T),g(0,0,-3.2*T),g(0,2.5,0),.6,.6);for(const H of[-1.6,0,1.6])d("steel",.03,2.6,F,1.3,D+H,"y");d("steel",.03,3.2,F,2.6,D,"z")}}for(let T=-ne+3;T<ne;T+=5.6)m("steel",0,n-.12,T,2*ne,.24,.12),m("steel",0,n-.25,T,2*ne,.04,.34);const b=new Zt;for(const T in l){const D=l[T],F=new kt(iv(D,!1),ov(T));D.forEach(H=>H.dispose()),F.receiveShadow=T==="floor"||T==="crate"||T==="concrete",F.renderOrder=T==="ceiling"?3:T==="floor"?2:T==="plaster"?1:0,F.matrixAutoUpdate=!1,b.add(F)}Or||(Or=dn(128,(T,D)=>{const F=T.createRadialGradient(D/2,D/2,0,D/2,D/2,D/2);F.addColorStop(0,"rgba(255,255,255,1)"),F.addColorStop(.25,"rgba(255,255,255,0.28)"),F.addColorStop(1,"rgba(255,255,255,0)"),T.fillStyle=F,T.fillRect(0,0,D,D)}));const M=new Tl(.42,.3,16,1,!0),I=new Mn(.13,12,8),A=new He(.3,2.3,n-1.4,24,1,!0),R=new bi({color:2896687,side:rn,emissive:1708554});for(const T of s){const D=new kt(M,R);D.position.copy(T.p).y+=.12;const F=new kt(new He(.012,.012,1),R);F.position.copy(T.p).y+=.7;const H=new kt(I,new Ee({color:T.c.clone().multiplyScalar(3.2*T.power),fog:!1}));H.position.copy(T.p);const X=new Tg(new Xc({map:Or,color:T.c,opacity:.55*T.power,blending:Os,depthWrite:!1,fog:!1}));X.position.copy(T.p).y-=.05,X.scale.setScalar(2.4);const B=new On({transparent:!0,depthWrite:!1,blending:Os,side:rn,uniforms:{c:{value:T.c.clone().multiplyScalar(.085*T.power)}},vertexShader:"varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ vU=uv; vec4 p=modelViewMatrix*vec4(position,1.); vP=p.xyz; vN=normalMatrix*normal; gl_Position=projectionMatrix*p; }",fragmentShader:"uniform vec3 c; varying vec2 vU; varying vec3 vN; varying vec3 vP; void main(){ float f=pow(abs(dot(normalize(vN),normalize(-vP))),2.2); gl_FragColor=vec4(c*f*vU.y*vU.y*smoothstep(1.,4.,-vP.z),1.); }"}),J=new kt(A,B);J.position.copy(T.p).y-=(n-1.4)/2-.1,b.add(D,F,H,X,J)}const L=420,x=new Float32Array(L*3);for(let T=0;T<L;T++)x.set([(se()-.5)*2*ne,se()*(n-1),(se()-.5)*2*ne],T*3);const v=new De;v.setAttribute("position",new qe(x,3));const C=new Rg(v,new $c({map:Or,color:16767392,size:.045,transparent:!0,opacity:.5,depthWrite:!1,blending:Os}));C.frustumCulled=!1,b.add(C);const N={group:b,update(T){C.position.set(Math.sin(T*.11)*.8,Math.sin(T*.17)*.25,Math.cos(T*.09)*.8)}};return oc.set(i,N),N}function hv(i){const t=(m,d=.85,y=0)=>{const b=new Ns({color:m,roughness:d,metalness:y});return b.onBeforeCompile=M=>{M.fragmentShader=M.fragmentShader.replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float rim = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.4); totalEmissiveRadiance += vec3(0.32, 0.52, 0.62) * rim * 0.3; }`)},b},e=t(5991023),n=t(2897467,.6),s=t(8747612),r=t(1382426,.4,.5),a=new Ee({color:new Lt(1.6,.05,.02),fog:!1}),o=[],l=m=>{const d=new Zt;return m.add(d),o.push(d),d},h=(m,d,y,b,M,I,A=0,R=0,L=0)=>{const x=new kt(d,y);return x.position.set(b,M,I),x.rotation.set(A,R,L),x.castShadow=!0,m.add(x),x},c=(m,d,y)=>new an(m,d,y),u=(m,d)=>new El(m,d,4,10);for(const m of[i.legL,i.legR]){const d=l(m),y=m===i.legL?-1:1;h(d,u(.105,.26),e,0,-.2,0),h(d,u(.085,.24),e,0,-.6,.015),h(d,c(.15,.15,.07),n,0,-.43,-.09),h(d,c(.15,.12,.3),n,0,-.84,-.045),h(d,c(.15,.14,.17),n,0,-.74,.02),h(d,c(.06,.2,.15),s,y*.12,-.2,0)}const f=l(i.torso);h(f,u(.2,.32),e,0,0,0).scale.set(1.15,1,.8),h(f,c(.42,.46,.13),n,0,.05,-.15),h(f,c(.42,.46,.12),n,0,.05,.15),h(f,c(.3,.38,.13),s,0,.06,.26);for(const m of[-.13,0,.13])h(f,c(.105,.17,.07),s,m,-.09,-.24);h(f,c(.46,.09,.34),r,0,-.3,0),h(f,c(.09,.16,.06),r,-.15,.17,-.24),h(f,new He(.006,.006,.34),r,-.17,.4,-.22);for(const m of[-1,1])h(f,c(.17,.16,.22),n,m*.27,.24,0,0,0,m*-.35);h(f,u(.065,.2),e,-.26,.08,-.12,.7,0,.1),h(f,u(.055,.24),e,-.12,.05,-.4,1.35,-.55,0);const p=l(i.arm);h(p,u(.062,.2),e,.03,.03,.12,.8,0,-.1),h(p,u(.052,.22),e,-.01,-.03,-.1,1.5,.12,0),h(p,c(.085,.09,.11),n,-.03,-.02,-.26);const g=l(i.gun);h(g,c(.055,.1,.36),r,0,0,.05),h(g,c(.05,.065,.26),n,0,.005,-.24),h(g,new He(.014,.014,.24,8),r,0,.012,-.46,Math.PI/2),h(g,new He(.026,.026,.12,8),r,0,.012,-.58,Math.PI/2),h(g,c(.036,.19,.075),r,0,-.13,0,.18),h(g,c(.04,.09,.2),n,0,-.01,.3),h(g,c(.04,.055,.09),r,0,.08,.02);const _=l(i.head);h(_,new Mn(.2,20,14),n,0,-.01,.01).scale.set(.92,1.06,1.05),h(_,new Mn(.235,22,12,0,6.2832,0,1.55),e,0,.03,.02).scale.set(.98,1,1.08),h(_,c(.4,.035,.12),e,0,.045,-.2),h(_,c(.25,.15,.1),r,0,-.03,-.17),h(_,new He(.062,.075,.09,18),r,0,-.01,-.235,Math.PI/2),h(_,new jn(.047,18),a,0,-.01,-.283,0,Math.PI,0),h(_,new He(.05,.05,.1,12),r,-.1,-.14,-.16,1.2);for(const m of[-1,1])h(_,new He(.075,.075,.06,14),r,m*.205,-.02,.01,0,0,Math.PI/2);return{kit:o,mats:[e,n,s,r]}}const Zi=.6,ru=i=>i<=0?0:i>=1?1:i*i*(3-2*i),kr=(i,t,e)=>i<t||i>e?0:Math.sin((i-t)/(e-t)*Math.PI),lc=(i,t,e)=>ru((i-t)/(e-t));class cv{constructor(){this.group=new Zt,this.kick=0,this.flashT=0,this.pumpT=0,this.swayX=0,this.swayY=0,this.kickSide=0,this.sightV=new w,this.airY=0,this.cur="rifle",this.mInk=new bi({color:ge.ink}),this.mDark=new bi({color:2894370}),this.mPaper=new bi({color:ge.paper}),this.mShade=new bi({color:13617074}),this.mRed=new Ee({color:ge.redHot}),this.eLight=new Ws({color:9406842}),this.eInk=new Ws({color:ge.ink}),this.tInk=new Ns({color:3422527,roughness:.5,metalness:.12}),this.tDark=new Ns({color:4014921,roughness:.7}),this.tGlove=new Ns({color:2828842,roughness:.6}),this.tCloth=new Ns({color:4541771,roughness:.95}),this.scoped=!1,this.rigs={rifle:this.buildRifle(),shotgun:this.buildShotgun(),sniper:this.buildSniper(),smg:this.buildSmg(),burst:this.buildBurst(),pistol:this.buildPistol()};for(const t in this.rigs){const e=this.rigs[t];this.group.add(e.root),e.root.visible=t==="rifle"}}setLook(t){const e=t,n=new Map([[this.mInk,this.tInk],[this.mDark,this.tDark],[this.mPaper,this.tGlove],[this.mShade,this.tCloth]]),s=new Map([...n].map(([r,a])=>[a,r]));this.group.traverse(r=>{if(r.isLineSegments)r.visible=!e;else if(r.isMesh){const a=r;a.material=(e?n:s).get(a.material)??a.material}})}finish(t,e,n,s){const r=new xe;r.position.set(0,s.muzzleY??.012,s.muzzleZ),n.add(r);const a=this.hand(e,0,-.1,.1,1);a.rotation.x=-.3;let o=s.handL;o||(o=this.hand(e,-.02,-.04,-.28,-1),o.rotation.set(.1,.2,-.5));const l=this.flashMesh(n,s.muzzleZ-.03,s.flash??.05);return e.scale.setScalar(Zi),{magY:s.mag?.position.y,magZ:s.mag?.position.z,boltZ:s.bolt?.position.z,id:t,root:e,mag:s.mag,pump:null,handL:o,handLHome:o.position.clone(),bolt:s.bolt,muzzle:r,flash:l,sightY:s.sightY,sightZ:s.sightZ??0,hip:s.hip,kickZ:s.kickZ,kickRot:s.kickRot}}buildSniper(){const t=new Zt,e=new Zt;t.add(e),this.box(e,.06,.08,.42,0,0,0,this.mInk),this.box(e,.058,.07,.3,0,-.005,-.34,this.mShade),this.cyl(e,.012,.52,0,.015,-.68,this.mInk),this.box(e,.03,.03,.08,0,.015,-.95,this.mInk),this.cyl(e,.028,.3,0,.088,-.03,this.mInk,10),this.cyl(e,.034,.05,0,.088,-.19,this.mInk,10),this.cyl(e,.032,.04,0,.088,.13,this.mInk,10),this.box(e,.02,.03,.03,0,.055,-.08,this.mDark,!1),this.box(e,.02,.03,.03,0,.055,.05,this.mDark,!1);const n=new kt(new jn(.026,14),new Ee({color:8330520}));n.position.set(0,.088,-.216),n.rotation.y=Math.PI,e.add(n);const s=this.box(e,.05,.014,.014,.045,.02,.08,this.mShade);this.box(e,.022,.022,.022,.07,.02,.08,this.mInk,!1);const r=new Zt;return r.position.set(0,-.06,-.04),this.box(r,.04,.07,.08,0,-.03,0,this.mDark),e.add(r),this.box(e,.04,.11,.05,0,-.08,.12,this.mInk,!0,-.32),this.box(e,.05,.09,.3,0,-.03,.34,this.mShade,!0,.05),this.box(e,.054,.12,.03,0,-.04,.49,this.mInk),this.finish("sniper",t,e,{mag:r,bolt:s,muzzleZ:-1,muzzleY:.015,sightY:.088,hip:new w(.14,-.14,-.4),kickZ:.08,kickRot:.14,flash:.07})}buildSmg(){const t=new Zt,e=new Zt;t.add(e),this.box(e,.055,.085,.26,0,0,0,this.mInk),this.box(e,.05,.05,.14,0,-.005,-.2,this.mDark),this.cyl(e,.011,.1,0,.01,-.31,this.mInk);for(let a=0;a<3;a++)this.box(e,.052,.008,.02,0,0,-.15-a*.035,this.mShade,!1);const n=new Zt;n.position.set(0,-.06,-.05),this.box(n,.03,.2,.05,0,-.09,0,this.mDark),this.box(n,.032,.012,.052,0,-.19,0,this.mShade,!1),e.add(n),this.box(e,.038,.1,.045,0,-.08,.08,this.mInk,!0,-.3),this.box(e,.012,.012,.22,.02,0,.22,this.mInk,!1),this.box(e,.012,.012,.22,-.02,0,.22,this.mInk,!1),this.box(e,.05,.07,.02,0,-.02,.33,this.mInk),this.box(e,.02,.03,.012,0,.055,.08,this.mInk,!1),this.box(e,.008,.03,.01,0,.055,-.24,this.mInk,!1);const s=new kt(new Mn(.004,6,5),this.mRed);s.position.set(0,.07,-.24),e.add(s);const r=this.box(e,.012,.018,.03,.033,.02,0,this.mShade);return this.finish("smg",t,e,{mag:n,bolt:r,muzzleZ:-.37,sightY:.07,sightZ:-.24,hip:new w(.13,-.13,-.36),kickZ:.015,kickRot:.03})}buildBurst(){const t=new Zt,e=new Zt;t.add(e),this.box(e,.06,.085,.36,0,0,0,this.mInk),this.box(e,.062,.075,.3,0,-.005,-.32,this.mShade);for(let a=0;a<5;a++)this.box(e,.064,.006,.012,0,.02,-.21-a*.05,this.mInk,!1);this.cyl(e,.011,.18,0,.012,-.56,this.mInk),this.box(e,.026,.026,.05,0,.012,-.66,this.mInk),this.box(e,.012,.05,.18,.022,.07,-.02,this.mInk),this.box(e,.012,.05,.18,-.022,.07,-.02,this.mInk),this.box(e,.056,.012,.18,0,.1,-.02,this.mInk);const n=new kt(new Mn(.0035,6,5),this.mRed);n.position.set(0,.075,-.1),e.add(n);const s=new Zt;s.position.set(0,-.06,-.05),this.box(s,.036,.13,.065,0,-.06,0,this.mDark,!0,.18),e.add(s),this.box(e,.04,.11,.05,0,-.08,.1,this.mInk,!0,-.32),this.box(e,.045,.075,.22,0,-.015,.28,this.mInk);const r=this.box(e,.012,.018,.04,.035,.02,.06,this.mShade);return this.finish("burst",t,e,{mag:s,bolt:r,muzzleZ:-.7,sightY:.075,sightZ:-.1,hip:new w(.135,-.13,-.4),kickZ:.02,kickRot:.04})}buildPistol(){const t=new Zt,e=new Zt;t.add(e);const n=this.box(e,.036,.042,.2,0,.03,-.06,this.mInk);this.box(e,.034,.03,.15,0,-.005,-.04,this.mDark);for(let o=0;o<4;o++)this.box(e,.038,.03,.006,0,.032,0+o*.012,this.mShade,!1);this.box(e,.014,.012,.01,0,.056,.03,this.mInk,!1);const s=new kt(new Mn(.004,6,5),this.mRed);s.position.set(0,.058,-.15),e.add(s);const r=new Zt;r.position.set(0,-.04,.03),this.box(r,.032,.11,.05,0,-.04,0,this.mInk,!0,-.25),e.add(r);const a=this.hand(t,-.025,-.11,.06,-1);return a.rotation.set(-.3,.3,-.2),this.finish("pistol",t,e,{mag:r,bolt:n,muzzleZ:-.17,muzzleY:.03,sightY:.058,sightZ:-.15,hip:new w(.11,-.12,-.32),kickZ:.03,kickRot:.12,flash:.04,handL:a})}box(t,e,n,s,r,a,o,l,h=!0,c=0){const u=new an(e,n,s),f=new kt(u,l);if(f.position.set(r,a,o),f.rotation.x=c,t.add(f),h){const p=new Jo(new tl(u,25),l===this.mPaper||l===this.mShade?this.eInk:this.eLight);f.add(p)}return f}cyl(t,e,n,s,r,a,o,l=8){const h=new He(e,e,n,l);h.rotateX(Math.PI/2);const c=new kt(h,o);c.position.set(s,r,a),t.add(c);const u=new Jo(new tl(h,30),this.eLight);return c.add(u),c}hand(t,e,n,s,r){const a=new Zt;a.position.set(e,n,s),this.box(a,.055,.05,.075,0,0,0,this.mPaper),this.box(a,.05,.016,.05,-.022*r,.03,-.005,this.mPaper);const o=this.box(a,.065,.065,.32,.02*r,-.05,.19,this.mShade,!0,.35);return o.rotation.y=-.18*r,this.box(a,.068,.02,.02,0,0,.05,this.mInk,!1),t.add(a),a}flashMesh(t,e,n){const s=new kt(new ia(n,0),new Ee({color:ge.paper}));s.position.set(0,.012,e),s.scale.set(1,1,1.8),s.visible=!1,t.add(s);const r=new kt(new ia(n*.5,0),new Ee({color:ge.redHot}));return s.add(r),s}buildRifle(){const t=new Zt,e=new Zt;t.add(e),this.box(e,.058,.08,.34,0,0,0,this.mInk),this.box(e,.05,.03,.3,0,-.045,-.02,this.mDark),this.box(e,.034,.012,.36,0,.047,-.03,this.mDark);for(let f=0;f<7;f++)this.box(e,.038,.006,.012,0,.056,-.18+f*.045,this.mInk,!1);this.box(e,.056,.066,.27,0,0,-.305,this.mDark);for(let f=0;f<4;f++)this.box(e,.058,.012,.03,0,0,-.22-f*.055,this.mShade,!1);this.cyl(e,.011,.2,0,.012,-.53,this.mInk),this.box(e,.028,.028,.065,0,.012,-.645,this.mInk);for(let f=0;f<2;f++)this.box(e,.03,.006,.01,0,.022,-.63-f*.025,this.mShade,!1);const n=new xe;n.position.set(0,.012,-.69),e.add(n);const s=new Zt;s.position.set(0,-.06,-.06),this.box(s,.036,.09,.07,0,-.04,0,this.mDark,!0,.12),this.box(s,.036,.08,.066,0,-.115,-.018,this.mDark,!0,.32),this.box(s,.038,.012,.072,0,-.158,-.032,this.mShade,!1,.32),e.add(s),this.box(e,.04,.11,.05,0,-.08,.1,this.mInk,!0,-.32),this.box(e,.04,.06,.2,0,-.012,.27,this.mDark),this.box(e,.046,.1,.03,0,-.03,.38,this.mInk),this.box(e,.03,.025,.12,0,.03,.25,this.mInk);const r=this.box(e,.012,.018,.04,.035,.02,.06,this.mShade),a=.098,o=new Zt;o.position.set(0,a,-.02),this.box(o,.05,.008,.07,0,.028,0,this.mInk),this.box(o,.05,.008,.07,0,-.028,0,this.mInk),this.box(o,.008,.06,.07,.024,0,0,this.mInk),this.box(o,.008,.06,.07,-.024,0,0,this.mInk),this.box(o,.03,.02,.05,0,-.045,0,this.mDark);const l=new kt(new Mn(.0032,8,6),this.mRed);l.position.set(0,0,-.03),o.add(l),e.add(o);const h=this.hand(t,0,-.1,.1,1);h.rotation.x=-.3;const c=this.hand(t,-.02,-.04,-.3,-1);c.rotation.set(.1,.2,-.5);const u=this.flashMesh(e,-.72,.05);return t.scale.setScalar(Zi),{id:"rifle",root:t,mag:s,pump:null,handL:c,handLHome:c.position.clone(),bolt:r,muzzle:n,flash:u,sightY:a,sightZ:-.05,hip:new w(.135,-.13,-.4),kickZ:.025,kickRot:.05}}buildShotgun(){const t=new Zt,e=new Zt;t.add(e),this.box(e,.064,.085,.3,0,0,0,this.mInk),this.box(e,.066,.02,.06,0,0,-.05,this.mShade,!1),this.cyl(e,.015,.58,0,.022,-.44,this.mInk),this.cyl(e,.013,.46,0,-.016,-.38,this.mDark),this.box(e,.03,.03,.02,0,-.016,-.62,this.mInk);const n=new xe;n.position.set(0,.022,-.74),e.add(n);const s=new Zt;s.position.set(0,-.012,-.31),this.box(s,.06,.055,.17,0,0,0,this.mShade);for(let h=0;h<5;h++)this.box(s,.062,.006,.008,0,-.012,-.06+h*.03,this.mInk,!1);e.add(s);const r=new kt(new Mn(.0055,8,6),this.mRed);r.position.set(0,.043,-.715),e.add(r),this.box(e,.03,.014,.012,0,.05,.02,this.mInk,!1),this.box(e,.042,.1,.05,0,-.08,.1,this.mInk,!0,-.35),this.box(e,.05,.075,.24,0,-.03,.28,this.mShade,!0,.08),this.box(e,.054,.1,.025,0,-.05,.4,this.mInk);const a=this.hand(t,0,-.1,.1,1);a.rotation.x=-.32;const o=this.hand(s,-.005,-.045,0,-1);o.rotation.set(.1,.15,-.45);const l=this.flashMesh(e,-.78,.075);return t.scale.setScalar(Zi),{id:"shotgun",root:t,mag:null,pump:s,handL:o,handLHome:o.position.clone(),bolt:null,muzzle:n,flash:l,sightY:.043,sightZ:-.715,hip:new w(.135,-.13,-.42),kickZ:.07,kickRot:.16}}fired(t){this.kick=1,this.kickSide=(Math.random()-.5)*2,this.flashT=t==="shotgun"||t==="sniper"?.06:.04;const e=this.rigs[t].flash,n=.8+Math.random()*.5;e.scale.set(n,n,1.5+Math.random()*.8),t==="shotgun"&&(this.pumpT=1e-4)}muzzleCamSpace(){const t=this.rigs[this.cur];return this.group.updateMatrixWorld(!0),t.muzzle.getWorldPosition(new w)}update(t,e){const n=t.gun.def.id;n!==this.cur&&(this.rigs[this.cur].root.visible=!1,this.cur=n);const s=this.rigs[n];this.scoped=!!t.gun.def.scope&&t.ads>.85,s.root.visible=t.alive&&!this.scoped;const r=t.ads;this.kick*=Math.exp(-e*(n==="shotgun"||n==="sniper"?6:13)),this.kick<.001&&(this.kick=0),this.kickSide*=Math.exp(-e*9);const a=t.grounded||t.wallrun?0:Math.max(-1,Math.min(1,-t.vel.y/9));this.airY+=(a*.022-this.airY)*Math.min(1,e*8),this.flashT-=e,s.flash.visible=this.flashT>0,s.flash.rotation.z+=1.7;const o=1-r*.85;this.swayX+=(-t.lookDX*6e-4*o-this.swayX)*Math.min(1,e*10),this.swayY+=(t.lookDY*5e-4*o-this.swayY)*Math.min(1,e*10);const l=t.sprinting?1:0,h=t.horizSpeed(),c=Math.min(1,h/7)*(1-r*.85)*(t.grounded||t.wallrun?1:.3),u=t.sprinting?1.35:1,f=Math.cos(t.bob*.5)*.014*c*u,p=(Math.abs(Math.sin(t.bob*.5))-.5)*.014*c*u,g=Math.cos(t.bob*.5)*.025*c*u,_=t.gun.reloading?1-t.gun.reloadT/t.gun.reloadTime:-1,m=t.switchT>0?Math.sin(t.switchT/(t.gun.def.swapTime??.32)*Math.PI):0,d=new w(0,-s.sightY*Zi,-.3),y=s.hip.clone().lerp(d,r),b=this.kick*this.kick*(3-2*this.kick);y.x+=f+this.swayX-l*.05+t.lean*Kn.gunShift*(1-r*.7)+this.kickSide*b*.006,y.y+=p+this.swayY-l*.04-t.landKick*.035-m*.3+this.airY+b*.006*(1-r*.5),y.z+=b*s.kickZ*(1-r*.5);let M=b*s.kickRot*(1-r*.6)-l*.3+this.swayY*2-this.airY*1.2,I=l*.55+this.swayX*3+this.kickSide*b*.03*(1-r*.6),A=l*.2+(t.sliding?.3:0)+t.roll*1+g+this.kickSide*b*.05*(1-r*.5);if(_>=0)if(s.mag){const x=kr(_,0,1);A+=x*.55,M+=x*.25,y.y-=x*.05;const v=lc(_,.12,.35)*(1-lc(_,.55,.75));s.mag.position.y=(s.magY??-.06)-v*.32,s.mag.position.z=(s.magZ??-.06)+v*.06,s.handL.position.set(s.handLHome.x+v*.02,s.handLHome.y-v*.2,s.handLHome.z+v*.22),s.bolt&&(s.bolt.position.z=(s.boltZ??.06)+kr(_,.8,.95)*.06)}else{const x=kr(_,0,1);A-=x*.45,M+=x*.15;const v=_<.8?Math.abs(Math.sin(_*Math.PI*5)):0;s.handL.position.set(s.handLHome.x,s.handLHome.y-v*.06,s.handLHome.z+v*.05),this.pumpT=_>.82?Math.min(.999,(_-.82)/.18):0}else s.mag&&s.mag.position.set(0,s.magY??-.06,s.magZ??-.06),s.bolt&&(s.bolt.position.z=s.boltZ??.06),s.handL.position.copy(s.handLHome);if(s.pump){this.pumpT>0&&_<0&&(this.pumpT=Math.min(1,this.pumpT+e/.5));const x=this.pumpT>0?kr(this.pumpT,.15,.85):0;s.pump.position.z=-.31+x*.09,this.pumpT>=1&&(this.pumpT=0)}s.root.rotation.set(M,I,A);const R=this.sightV.set(0,s.sightY*Zi,s.sightZ*Zi).applyEuler(s.root.rotation),L=ru(r);y.x+=(-R.x-y.x)*L,y.y+=(-R.y-y.y)*L,s.root.position.copy(y)}}const ji=new Lt(ge.ink),uv=new Lt(ge.paper);function ci(i,t,e,n=.93){const s=new bi({color:i});return s.onBeforeCompile=r=>{r.uniforms.uInk={value:t},r.uniforms.uAmt={value:e},r.uniforms.uScale={value:Math.min(window.devicePixelRatio||1,1.5)},r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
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
        }`)},s}function dv(){const i=document.createElement("canvas");i.width=i.height=512;const t=i.getContext("2d");t.fillStyle="#ebe6d8",t.fillRect(0,0,512,512),t.strokeStyle="rgba(22,21,15,0.16)",t.lineWidth=2;for(let n=0;n<=4;n++)t.beginPath(),t.moveTo(n*128,0),t.lineTo(n*128,512),t.stroke(),t.beginPath(),t.moveTo(0,n*128),t.lineTo(512,n*128),t.stroke();t.fillStyle="rgba(22,21,15,0.07)";for(let n=0;n<70;n++)t.beginPath(),t.arc(Math.random()*512,Math.random()*512,Math.random()*3+.5,0,Math.PI*2),t.fill();const e=new qc(i);return e.wrapS=e.wrapT=Vs,e.repeat.set(Ai.half*2/8,Ai.half*2/8),e.colorSpace=Xe,e.anisotropy=4,e}class fv{constructor(t){this.scene=new zh,this.gunScene=new zh,this.baseFov=80,this.vm=new cv,this.mapGroup=new Zt,this.lineInk=new Ws({color:ge.ink}),this.linePaper=new Ws({color:9209462}),this.look="ink",this.tac=null,this.botKit=null,this.botInk=[],this.basePR=Math.min(window.devicePixelRatio||1,1.5),this.botRoot=new Zt,this.botHips=new Zt,this.botTorso=new Zt,this.botHead=new Zt,this.botFlash=0,this.parts=[],this.shattered=!1,this.tracers=[],this.particles=[],this.decals=[],this.decalIdx=0,this.shake=0,this.fovNow=80,this.shakeMul=1,this.pB=0,this.pBv=0,this.pR=0,this.pRv=0,this.dipY=0,this.dipV=0,this.muzzleLight=new Jh(16766624,0,7,2),this.gunLight=new Jh(16766624,0,2,2),this.flashL=0,this.botPush=new w,this.botTilt=new ot,this.botHeadKick=0,this.lastHitDir=new w,this.gTetra=[.04,.055,.07].map(c=>new Al(c,0)),this.gSpark=new an(.014,.014,.16),this.gPuff=new na(.09,0),this.mInkP=new Ee({color:ge.ink}),this.mRedP=new Ee({color:ge.red}),this.mBlueP=new Ee({color:2839748}),this.mSpark=new Ee({color:16757575,fog:!1}),this.mSparkHot=new Ee({color:ge.redHot,fog:!1}),this.heatOverlay=null,this.stripMat=new Ee({color:ge.ink}),this.eyeOffset=new w,this.eyeLag=new w,this.botLag=new w,this.lookYaw=0,this.lookPitch=0,this.renderer=new wg({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=hl,this.renderer.autoClear=!1,this.scene.background=uv.clone(),this.scene.fog=new yl(ge.paper,34,80),this.camera=new Ye(80,1,.05,200),this.camera.rotation.order="YXZ",this.gunCam=new Ye(58,1,.01,10);const e=this.hemi=new qh(16777215,16777215,.62*Math.PI);e.groundColor.setScalar(.62),this.scene.add(e);const n=new Qh(16777215,.75*Math.PI);n.position.set(-14,30,9),n.castShadow=!0,n.shadow.mapSize.set(2048,2048);const s=n.shadow.camera;s.left=s.bottom=-30,s.right=s.top=30,s.near=1,s.far=80,n.shadow.bias=-6e-4,n.shadow.normalBias=.03,this.scene.add(n),this.sun=n;const r=ci(16777215,ji,.22,.9);r.map=dv();const a=this.floor=new kt(new vs(Ai.half*2,Ai.half*2),r);a.rotation.x=-Math.PI/2,a.receiveShadow=!0,this.scene.add(a),this.mats={wall:ci(ge.paperShade,ji,0,.84),paper:ci(ge.paper,ji,0,.84),low:ci(15328211,ji,0,.84),ink:ci(2762786,ji,0,.8),plat:ci(14472642,ji,0,.84)},this.scene.add(this.mapGroup),this.buildMap(),this.botMat=ci(2839748,new Lt(1716078),0,.72),this.botMat.emissive=new Lt(0),this.buildBot(),this.scene.add(this.botRoot);const o=this.gunHemi=new qh(16777215,10066329,2.2);this.gunScene.add(o);const l=this.gunSun=new Qh(16777215,1.6);l.position.set(-1,2,1),this.gunScene.add(l),this.gunScene.add(this.vm.group),this.scene.add(this.muzzleLight),this.gunScene.add(this.gunLight);const h=new jn(.085,7);for(let c=0;c<160;c++){const u=new kt(h,new Ee({color:ge.ink,polygonOffset:!0,polygonOffsetFactor:-2,transparent:!0,opacity:.85}));u.visible=!1,this.scene.add(u),this.decals.push(u)}}buildBot(){const t=this.botMat,e=this.botRoot;this.botHips.position.y=.92,e.add(this.botHips);const n=new an(.19,.9,.22);n.translate(0,-.45,0),this.legL=new kt(n,t),this.legL.position.x=-.15,this.legR=new kt(n,t),this.legR.position.x=.15,this.botHips.add(this.legL,this.legR);const s=new kt(new He(.27,.36,.72,6),t);s.position.y=.36,this.botTorso.position.y=0,this.botTorso.add(s),this.botHips.add(this.botTorso);const r=new kt(new an(.12,.12,.5),t);r.position.set(.24,.5,-.25);const a=new kt(new an(.08,.12,.62),t);a.position.set(.18,.55,-.55),this.botTorso.add(r,a),this.botHead.position.y=Ae.eye-.92;const o=new kt(new na(Ae.headR,0),t);this.botHead.add(o);const l=new kt(new jn(.155,18),new Ee({color:ge.paper}));l.position.z=-.25*.83,l.rotation.y=Math.PI;const h=new kt(new jn(.085,16),new Ee({color:ge.red}));h.position.z=-.25*.83-.004,h.rotation.y=Math.PI;const c=new kt(new jn(.03,12),new Ee({color:ge.ink}));c.position.z=-.006,h.add(c),this.iris=h,this.botHead.add(l,h),this.botHips.add(this.botHead),e.traverse(u=>{u.isMesh&&(u.castShadow=!0)}),e.traverse(u=>{u.isMesh&&this.botInk.push(u)}),this.botPieces={legL:this.legL,legR:this.legR,torso:s,arm:r,gun:a,head:this.botHead};for(const u of[this.legL,this.legR,s,r,a,this.botHead])this.parts.push({obj:u,vel:new w,spin:new w,hp:u.position.clone(),hq:u.quaternion.clone(),parent:u.parent})}setLook(t){if(t===this.look)return;this.look=t;const e=t==="tactical";document.body.classList.toggle("tactical",e),this.renderer.toneMapping=e?mc:Nn,this.renderer.toneMappingExposure=Mi.exposure;const n=this.scene.fog;n.color.set(e?Mi.fog:ge.paper),n.near=e?Mi.fogNear:34,n.far=e?Mi.fogFar:80,this.scene.background.set(e?Mi.fog:ge.paper),this.floor.visible=!e,this.hemi.intensity=e?.5:.62*Math.PI,this.sun.intensity=e?.55:.75*Math.PI,this.sun.color.set(e?16763024:16777215),this.sun.position.set(e?-4:-14,30,e?3:9),this.muzzleLight.color.set(e?16756832:16766624),this.muzzleLight.distance=e?14:7,e&&!this.botKit&&(this.botKit=hv(this.botPieces));for(const s of this.botKit?.kit??[])s.visible=e;this.botMat.visible=!e;for(const s of this.botInk)s.material!==this.botMat&&(s.visible=!e),s.castShadow=!e;this.mInkP.color.set(e?7168076:ge.ink),this.mBlueP.color.set(e?3753290:2839748),this.vm.setLook(e),this.gunHemi.color.set(e?16770764:16777215),this.gunHemi.groundColor.set(e?5917242:10066329),this.gunHemi.intensity=e?1.9:2.2,this.gunSun.intensity=e?2.6:1.6,this.gunSun.color.set(e?16766632:16777215),this.scene.traverse(s=>{const r=s.material;r&&(r.needsUpdate=!0)}),this.buildMap()}buildMap(){this.tac&&(this.scene.remove(this.tac.group),this.tac=null);for(const t of[...this.mapGroup.children])this.mapGroup.remove(t),t.geometry?.dispose();if(this.look==="tactical"){this.tac=lv(tu),this.scene.add(this.tac.group);return}for(const t of Ys){const e=new w().subVectors(t.max,t.min),n=.004+.004*(Ys.indexOf(t)%3),s=new an(e.x-n,e.y-n*.5,e.z-n),r=new kt(s,this.mats[t.style]);r.position.addVectors(t.min,t.max).multiplyScalar(.5),r.castShadow=t.style!=="wall",r.receiveShadow=!0,this.mapGroup.add(r);const a=new Jo(new tl(s),t.style==="ink"?this.linePaper:this.lineInk);a.position.copy(r.position),this.mapGroup.add(a)}this.renderer.shadowMap.enabled&&(this.renderer.shadowMap.needsUpdate=!0)}setQuality(t,e){const n=t!=="low";this.renderer.shadowMap.enabled!==n&&(this.renderer.shadowMap.enabled=n,this.sun.castShadow=n,this.scene.traverse(a=>{const o=a.material;o&&(o.needsUpdate=!0)}));const s=t==="high"?2048:1024;this.sun.shadow.mapSize.x!==s&&(this.sun.shadow.mapSize.set(s,s),this.sun.shadow.map?.dispose(),this.sun.shadow.map=null);const r=(t==="low"?Math.min(1,this.basePR):t==="med"?Math.min(1.25,this.basePR):this.basePR)*e;this.renderer.setPixelRatio(Math.max(.4,r)),this.resize(window.innerWidth,window.innerHeight)}resize(t,e){this.renderer.setSize(t,e,!1),this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.gunCam.aspect=t/e,this.gunCam.updateProjectionMatrix()}resetRound(){this.botFlash=0,this.shattered=!1;for(const t of this.parts)t.parent.add(t.obj),t.obj.position.copy(t.hp),t.obj.quaternion.copy(t.hq);for(const t of this.decals)t.visible=!1;for(const t of this.tracers)this.scene.remove(t.mesh);this.tracers=[];for(const t of this.particles)this.scene.remove(t.mesh),t.puff&&t.mesh.material.dispose();this.particles=[],this.botPush.set(0,0,0),this.botTilt.set(0,0),this.botHeadKick=0,this.pB=this.pBv=this.pR=this.pRv=this.dipY=this.dipV=0}addShake(t){this.shake=Math.min(1,this.shake+t)}punch(t,e){const n=this.shakeMul*(1-.45*e);this.pBv+=Math.min(3,t)*ke.punchBack*n,this.pRv+=(Math.random()-.5)*2*ke.punchRoll*Math.min(2.5,t)*n*(Math.PI/180)*22}muzzleFlash(t){this.vm.fired(t),this.flashL=t==="shotgun"||t==="sniper"?1.5:1}muzzleWorld(t){const e=this.vm.muzzleCamSpace(),n=Math.tan(this.camera.fov*Math.PI/360)/Math.tan(this.gunCam.fov*Math.PI/360);return new w(e.x*n,e.y*n,e.z).applyQuaternion(this.camera.quaternion).add(this.camera.position)}syncCamera(t,e,n){const s=t.grounded&&!t.sliding?Math.sin(t.bob)*.035*Math.min(1,t.horizSpeed()/6)*(1-t.ads*.8):0;t.fxLand>0&&(this.dipV-=ke.landDip*t.fxLand*14*Math.max(.35,this.shakeMul),t.fxLand=0),t.fxJump>0&&(this.dipV-=ke.jumpDip*14*Math.max(.35,this.shakeMul),t.fxJump=0);const r=Math.max(1,Math.ceil(e/(1/120))),a=e/r;for(let g=0;g<r;g++){const _=ke.punchDamp;this.pBv+=(-120*this.pB-_*this.pBv)*a,this.pB+=this.pBv*a,this.pRv+=(-120*this.pR-_*this.pRv)*a,this.pR+=this.pRv*a,this.dipV+=(-110*this.dipY-13*this.dipV)*a,this.dipY+=this.dipV*a}this.shake=Math.max(0,this.shake-e*ke.shakeDecay);const o=this.shake*this.shake*this.shakeMul,l=n,h=Math.sin(l*31.7)*.6+Math.sin(l*17.3+1.1)*.4,c=Math.sin(l*27.1+2.3)*.6+Math.sin(l*13.9+.4)*.4,u=Math.sin(l*21.3+4.1);this.camera.rotation.set(Math.max(-1.45,Math.min(1.45,t.pitch+this.lookPitch))+t.recoil*Math.PI/180,t.yaw+this.lookYaw+t.recoilYaw*Math.PI/180,t.roll+this.pR+u*o*ke.shakeRoll*(Math.PI/180));const f=this.eyeOffset.set(h*o*ke.shakeAmp,c*o*ke.shakeAmp,this.pB);f.applyQuaternion(this.camera.quaternion),f.y+=s+this.dipY,this.camera.position.copy(t.eye).add(f).add(this.eyeLag);let p=2*Math.atan(Math.tan(this.baseFov*Math.PI/360)/Math.max(.5,this.camera.aspect))*180/Math.PI;t.sprinting&&(p+=6),t.sliding&&(p+=9),p=p+(p*t.gun.def.adsZoom-p)*t.ads,t.wallrun&&(p+=6),t.dashT>0&&(p+=10),this.fovNow+=(p-this.fovNow)*Math.min(1,e*12),this.camera.fov=this.fovNow+this.pB*ke.punchFov*(1-.6*t.ads),this.camera.updateProjectionMatrix()}get viewRoll(){return this.camera.rotation.z}updateGun(t,e){this.vm.update(t,e),this.flashL=Math.max(0,this.flashL-e*22);const n=this.flashL>0?this.flashL*(.8+Math.random()*.4):0;this.muzzleLight.intensity=n*ke.muzzleLight*(this.look==="tactical"?7:1),this.gunLight.intensity=n*(this.look==="tactical"?2.2:.9),this.tac?.update(performance.now()/1e3),n>0&&(this.camera.updateMatrixWorld(),this.muzzleLight.position.copy(this.muzzleWorld(t.ads)),this.gunLight.position.copy(this.vm.muzzleCamSpace()))}updateBot(t,e){if(this.botFlash=Math.max(0,this.botFlash-e*6),this.botMat.emissive.setRGB(this.botFlash*.75,this.botFlash*.1,0),this.botKit)for(const o of this.botKit.mats)o.emissive.setRGB(this.botFlash*.22,this.botFlash*.02,0);if(!t.alive){this.shattered||this.shatter(t);for(const o of this.parts)o.vel.y-=14*e,o.obj.position.addScaledVector(o.vel,e),o.obj.position.y<.08&&(o.obj.position.y=.08,o.vel.multiplyScalar(.5),o.vel.y=Math.abs(o.vel.y)*.3,o.spin.multiplyScalar(.6)),o.obj.rotation.x+=o.spin.x*e,o.obj.rotation.y+=o.spin.y*e,o.obj.rotation.z+=o.spin.z*e;return}const n=Math.exp(-e*9);this.botPush.multiplyScalar(n),this.botTilt.multiplyScalar(Math.exp(-e*8)),this.botHeadKick*=Math.exp(-e*7),this.botRoot.position.copy(t.pos).add(this.botLag).add(this.botPush),this.botRoot.rotation.set(0,t.yaw,0,"YXZ"),this.botHips.position.y=.92-.55*t.low,this.botHips.rotation.x=.55*t.low+this.botTilt.x,this.botHips.rotation.z=this.botTilt.y,this.botRoot.rotation.z=-t.lean*.32+(t.wallT>0?t.wallSide*.35:0);const s=Math.sin(t.walkPhase)*Math.min(.6,Math.hypot(t.vel.x,t.vel.z)*.12);this.legL.rotation.x=s,this.legR.rotation.x=-s;const r=t.aimYaw-t.yaw;this.botTorso.rotation.y=Math.atan2(Math.sin(r),Math.cos(r))*.6,this.botHead.rotation.set(t.aimPitch+this.botHeadKick,Math.atan2(Math.sin(r),Math.cos(r)),0,"YXZ");const a=.65+t.alert*.6;this.iris.scale.setScalar(a)}botHit(t,e=!1,n=0,s=1){if(this.botFlash=1,!t)return;const r=Math.min(1.6,s),a=t.x,o=t.z,l=Math.hypot(a,o)||1;this.lastHitDir.set(a/l,0,o/l),this.botPush.addScaledVector(this.lastHitDir,ke.hitPush*r),this.botPush.length()>.3&&this.botPush.setLength(.3);const h=-Math.sin(n),c=-Math.cos(n),u=Math.cos(n),f=-Math.sin(n),p=(a*h+o*c)/l,g=(a*u+o*f)/l;this.botTilt.x=Math.max(-.4,Math.min(.4,this.botTilt.x-p*.16*r)),this.botTilt.y=Math.max(-.4,Math.min(.4,this.botTilt.y-g*.16*r)),this.botHeadKick=Math.min(.6,this.botHeadKick+(e?ke.headSnap:ke.headSnap*.25)*r)}shatter(t){this.shattered=!0,this.botRoot.updateMatrixWorld(!0);for(const e of this.parts){const n=new w,s=new gs;e.obj.getWorldPosition(n),e.obj.getWorldQuaternion(s),this.scene.add(e.obj),e.obj.position.copy(n),e.obj.quaternion.copy(s),e.vel.set((Math.random()-.5)*4,2+Math.random()*3,(Math.random()-.5)*4).addScaledVector(this.lastHitDir,2.5+Math.random()*2),e.spin.set((Math.random()-.5)*10,(Math.random()-.5)*10,(Math.random()-.5)*10)}for(let e=0;e<26;e++)this.particle(new w(t.pos.x,1.2,t.pos.z),!0,5);this.botPush.set(0,0,0),this.botTilt.set(0,0),this.botHeadKick=0}tracer(t,e,n){const s=t.distanceTo(e);if(s<.3)return;const r=new He(n?.012:.008,n?.012:.008,s,4,1,!0);r.rotateX(Math.PI/2);const a=new Ee({color:n?ge.redHot:this.look==="tactical"?16762490:ge.ink,transparent:!0,opacity:.9,fog:!1}),o=new kt(r,a);o.position.addVectors(t,e).multiplyScalar(.5),o.lookAt(e),this.scene.add(o),this.tracers.push({mesh:o,life:n?.14:.08,max:n?.14:.08})}impact(t,e,n,s=!0){const r=n?6:3;for(let a=0;a<r;a++)this.particle(t,n,2.5,e);if(n){for(let a=0;a<4;a++)this.particle(t,!1,3,e,this.mBlueP);this.spark(t,null,4,!0)}else s&&(this.spark(t,e,5,!1),this.puff(t,e));if(!n&&e){const a=this.decals[this.decalIdx++%this.decals.length];a.visible=!0,a.position.copy(t).addScaledVector(e,.012),a.lookAt(t.clone().add(e)),a.rotation.z=Math.random()*6,a.scale.setScalar(.7+Math.random()*.7)}}particle(t,e,n,s,r){if(this.particles.length>260)return;const a=new kt(this.gTetra[Math.random()*3|0],r??(e?this.mRedP:this.mInkP));a.position.copy(t);const o=new w((Math.random()-.5)*n,Math.random()*n,(Math.random()-.5)*n);s&&o.addScaledVector(s,n*.6),this.scene.add(a),this.particles.push({mesh:a,vel:o,spin:new w(Math.random()*9,Math.random()*9,0),life:.6+Math.random()*.4})}spark(t,e,n,s){for(let r=0;r<n;r++){if(this.particles.length>260)return;const a=new kt(this.gSpark,s||Math.random()<.35?this.mSparkHot:this.mSpark);a.position.copy(t);const o=new w(Math.random()-.5,Math.random()-.3,Math.random()-.5).normalize().multiplyScalar(4+Math.random()*5);e&&o.addScaledVector(e,4+Math.random()*3);const l=.09+Math.random()*.12,h=.6+Math.random()*.8;a.scale.set(1,1,h),this.scene.add(a),this.particles.push({mesh:a,vel:o,spin:new w,life:l,max:l,grav:9,drag:3,spark:!0,s0:h})}}puff(t,e){if(this.particles.length>260)return;const n=new Ee({color:13617074,transparent:!0,opacity:.55,depthWrite:!1}),s=new kt(this.gPuff,n);s.position.copy(t),e&&s.position.addScaledVector(e,.05);const r=e?e.clone().multiplyScalar(.8):new w(0,.5,0);r.y+=.25,this.scene.add(s),this.particles.push({mesh:s,vel:r,spin:new w(1,2,0),life:.35,max:.35,grav:0,drag:4,puff:!0,s0:1})}render(t){for(let e=this.tracers.length-1;e>=0;e--){const n=this.tracers[e];n.life-=t,n.mesh.material.opacity=Math.max(0,n.life/n.max)*.9,n.life<=0&&(this.scene.remove(n.mesh),n.mesh.geometry.dispose(),n.mesh.material.dispose(),this.tracers.splice(e,1))}for(let e=this.particles.length-1;e>=0;e--){const n=this.particles[e];if(n.life-=t,n.vel.y-=(n.grav??12)*t,n.drag&&n.vel.multiplyScalar(Math.exp(-n.drag*t)),n.mesh.position.addScaledVector(n.vel,t),n.mesh.position.y<.02&&(n.mesh.position.y=.02,n.spark?n.vel.y=Math.abs(n.vel.y)*.3:n.vel.set(0,0,0)),n.spark){const s=Math.max(0,n.life/n.max);n.mesh.lookAt(n.mesh.position.x+n.vel.x,n.mesh.position.y+n.vel.y,n.mesh.position.z+n.vel.z),n.mesh.scale.set(s,s,n.s0*s)}else if(n.puff){const s=1-Math.max(0,n.life/n.max);n.mesh.scale.setScalar(1+s*2.2),n.mesh.material.opacity=.55*(1-s),n.mesh.rotation.x+=n.spin.x*t,n.mesh.rotation.y+=n.spin.y*t}else n.mesh.rotation.x+=n.spin.x*t,n.mesh.rotation.y+=n.spin.y*t;n.life<=0&&(this.scene.remove(n.mesh),n.puff&&n.mesh.material.dispose(),this.particles.splice(e,1))}this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.renderer.clearDepth(),this.renderer.render(this.gunScene,this.gunCam)}}class pv{constructor(){this.ctx=null,this.master=null,this.noise=null,this.volume=.7,this.shellT=0}unlock(){if(this.ctx){this.ctx.state==="suspended"&&this.ctx.resume();return}try{this.ctx=new AudioContext,this.master=this.ctx.createGain(),this.master.gain.value=this.volume,this.master.connect(this.ctx.destination);const t=this.ctx.sampleRate;this.noise=this.ctx.createBuffer(1,t,this.ctx.sampleRate);const e=this.noise.getChannelData(0);for(let n=0;n<t;n++)e[n]=Math.random()*2-1}catch{this.ctx=null}}setVolume(t){this.volume=t,this.master&&(this.master.gain.value=t)}listener(t,e){const n=this.ctx;if(!n)return;const s=n.listener,r=-Math.sin(e),a=-Math.cos(e);s.positionX?(s.positionX.value=t.x,s.positionY.value=t.y,s.positionZ.value=t.z,s.forwardX.value=r,s.forwardY.value=0,s.forwardZ.value=a,s.upX.value=0,s.upY.value=1,s.upZ.value=0):(s.setPosition(t.x,t.y,t.z),s.setOrientation(r,0,a,0,1,0))}out(t){const e=this.ctx;if(!e||!this.master)return null;if(!t)return this.master;const n=e.createPanner();return n.panningModel="HRTF",n.distanceModel="inverse",n.refDistance=3,n.rolloffFactor=.9,n.positionX.value=t.x,n.positionY.value=t.y,n.positionZ.value=t.z,n.connect(this.master),n}burst(t,e,n,s,r,a="bandpass"){const o=this.ctx,l=o.createBufferSource();l.buffer=this.noise;const h=o.createBiquadFilter();h.type=a,h.frequency.value=n,h.Q.value=s;const c=o.createGain(),u=o.currentTime;c.gain.setValueAtTime(r,u),c.gain.exponentialRampToValueAtTime(.001,u+e),l.connect(h).connect(c).connect(t),l.start(u,Math.random()*.5),l.stop(u+e+.02)}tone(t,e,n,s,r,a="sine",o=0){const l=this.ctx,h=l.createOscillator();h.type=a;const c=l.createGain(),u=l.currentTime+o;h.frequency.setValueAtTime(e,u),h.frequency.exponentialRampToValueAtTime(Math.max(20,n),u+s),c.gain.setValueAtTime(1e-4,u),c.gain.linearRampToValueAtTime(r,u+.005),c.gain.exponentialRampToValueAtTime(1e-4,u+s),h.connect(c).connect(t),h.start(u),h.stop(u+s+.02)}shot(t,e="rifle"){const n=this.out(t);if(!n)return;if(e==="sniper"||e==="bot-sniper"){this.burst(n,.45,900,.5,1.4),this.burst(n,.1,5e3,1,.6,"highpass"),this.tone(n,80,30,.45,1.1,"triangle"),this.tone(n,500,380,.04,.15,"square",.55),this.tone(n,420,330,.04,.15,"square",.8);return}if(e==="pistol"){this.burst(n,.08,1700,.9,.55),this.tone(n,170,60,.08,.5,"triangle");return}if(e==="smg"){this.burst(n,.07,1900,.9,.45),this.tone(n,150,60,.06,.4,"triangle");return}if(e==="shotgun"){this.burst(n,.32,700,.6,1.3),this.burst(n,.08,3500,1,.5,"highpass"),this.tone(n,95,35,.3,1,"triangle"),this.tone(n,300,200,.05,.2,"square",.42),this.burst(n,.06,1800,2,.25,"bandpass");return}const s=e==="bot",r=.9+Math.random()*.2;this.burst(n,.11,(s?1500:1250)*r,.8,s?1.1:.6),this.burst(n,.04,4500,1.2,.3,"highpass"),this.tone(n,(s?160:130)*r,45,.1,s?.8:.55,"triangle"),s||(this.tone(n,70*r,38,.09,.35,"sine"),this.burst(n,.28,520,.6,.09,"lowpass"))}shell(t){const e=this.out();if(!e||!this.ctx)return;const n=this.ctx.currentTime;if(n-this.shellT<.14)return;this.shellT=n;const s=ke.shellDelay+(t==="shotgun"?.27:0)+Math.random()*.12,r=t==="shotgun"?1700:t==="sniper"?2600:3300,a=t==="smg"||t==="rifle"?.035:.05,o=.92+Math.random()*.16;this.tone(e,r*o,r*o*.94,.05,a,"sine",s),this.tone(e,r*o*1.48,r*o*1.4,.035,a*.6,"sine",s),this.tone(e,r*o*1.03,r*o*.97,.035,a*.55,"sine",s+.09+Math.random()*.03)}dashAt(t){const e=this.out(t);e&&this.burst(e,.2,1200,.5,.6,"bandpass")}slideAt(t){const e=this.out(t);e&&this.burst(e,.35,900,.6,.5,"lowpass")}dash(){const t=this.out();t&&(this.burst(t,.22,1200,.5,.45,"bandpass"),this.tone(t,220,520,.12,.12,"sine"))}jump(){const t=this.out();t&&this.burst(t,.06,500,1,.25,"lowpass")}land(){const t=this.out();t&&(this.burst(t,.08,300,1,.5,"lowpass"),this.tone(t,70,40,.1,.3,"sine"))}swap(){const t=this.out();t&&(this.tone(t,700,600,.03,.15,"square"),this.tone(t,500,450,.04,.15,"square",.12))}hit(t=!1,e=!1){const n=this.out();n&&(this.burst(n,.05,900,1.2,.3,"lowpass"),this.tone(n,220,90,.06,.25,"sine"),e?(this.tone(n,2900,2600,.07,.28,"square"),this.tone(n,1900,1900,.09,.15,"sine",.02)):this.tone(n,1500+Math.random()*300,1300,.05,.22,"square"),t&&(this.tone(n,110,40,.35,.45,"sine",.02),this.burst(n,.3,300,.7,.25,"lowpass"),this.tone(n,660,660,.18,.25,"triangle",.06),this.tone(n,990,990,.3,.25,"triangle",.14)))}hurt(t=!1){const e=this.out();e&&(this.tone(e,t?120:90,40,.25,.8,"sine"),this.burst(e,.12,t?900:400,1,.5,"lowpass"))}whiz(t){const e=this.out(t);e&&this.burst(e,.09,3e3,3,.4)}step(t){const e=this.out(t);e&&this.burst(e,.05,700,1.5,.45,"lowpass")}impact(t){const e=this.out(t);e&&this.burst(e,.04,2500,2,.15)}reload(t="rifle"){const e=this.out();if(e){if(t==="shotgun"){for(let n=0;n<4;n++)this.tone(e,800,700,.03,.15,"square",.25+n*.35);this.tone(e,300,200,.06,.2,"square",1.8);return}this.tone(e,600,500,.03,.2,"square",.2),this.tone(e,900,800,.03,.2,"square",1.1),this.tone(e,400,300,.04,.2,"square",1.55)}}dry(){const t=this.out();t&&this.tone(t,1200,1100,.02,.15,"square")}beep(t=!1){const e=this.out();e&&this.tone(e,t?1320:660,t?1320:660,t?.3:.12,.25,"sine")}sting(t){const e=this.out();if(!e)return;(t?[523,659,784]:[392,330,262]).forEach((s,r)=>this.tone(e,s,s,.35,.22,"triangle",r*.12))}slide(){const t=this.out();t&&this.burst(t,.35,900,.6,.25,"lowpass")}}class os{constructor(t){this.def=t,this.cooldown=0,this.reloadT=0,this.burstLeft=0,this.ammo=t.mag}get mag(){return this.def.mag}get reloadTime(){return this.def.reload}get reloading(){return this.reloadT>0}refill(){this.ammo=this.def.mag,this.reloadT=0,this.cooldown=0}cancelReload(){this.reloadT=0,this.burstLeft=0}update(t){return this.cooldown=Math.max(0,this.cooldown-t),this.reloadT>0&&(this.reloadT-=t,this.reloadT<=0)?(this.reloadT=0,this.ammo=this.def.mag,!0):!1}canFire(){return this.cooldown<=0&&this.reloadT<=0&&this.ammo>0}fire(t=this.def.fireInterval){this.ammo--,this.cooldown=t}startReload(){return this.reloadT>0||this.ammo>=this.def.mag?!1:(this.reloadT=this.def.reload,!0)}}const Ji=Math.PI/180,hc={W:-16,C:0,E:16};function ui(){return Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(2*Math.PI*Math.random())}function Ds(i,t){let e=i-t;for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}class mv{constructor(t){this.brain=t,this.pos=new w,this.vel=new w,this.yaw=Math.PI,this.aimYaw=Math.PI,this.aimPitch=0,this.hp=100,this.maxHp=100,this.alive=!0,this.gun=new os(ti.rifle),this.state="travel",this.tactic="HOLD",this.lane="C",this.spot=null,this.path=[],this.repathT=0,this.sees=!1,this.seeT=0,this.unseenT=99,this.reactT=0,this.lastSeen=new w,this.lastSeenTime=-99,this.lostSightPos=null,this.lostSightTime=-99,this.heardPos=null,this.heardTime=-99,this.holdPoint=null,this.holdUntil=0,this.stateT=0,this.strafeDir=1,this.strafeT=0,this.errYaw=0,this.errPitch=0,this.errT=0,this.aimHead=!1,this.shotsThisPeek=0,this.walkPhase=0,this.alert=0,this.deathT=0,this.dmgDealt=0,this.dmgTaken=0,this.intent="",this.predV=0,this.predConf=0,this.preaimed=!1,this.hist=[],this.thinkT=0,this.mech={wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!0},this.low=0,this.lean=0,this.leanWant=0,this.slideT=0,this.slideCd=0,this.dashT=0,this.dashCd=0,this.dashDir=new w,this.wallT=0,this.wallCd=0,this.wallSide=0,this.wallN=new w,this.moveEvent=null}get hpPct(){return this.hp/this.maxHp*100}rightVec(){return new w(Math.cos(this.aimYaw),0,-Math.sin(this.aimYaw))}eyeAt(t){const e=this.rightVec().multiplyScalar(.48*t);return new w(this.pos.x+e.x,this.pos.y+Ae.eye-.7*this.low-Math.abs(t)*.06,this.pos.z+e.z)}get eye(){return this.eyeAt(this.lean)}headCenter(){return this.eyeAt(this.lean)}bodyTop(){return this.pos.y+Ae.eye-Ae.headR-.7*this.low}onHit(t){if(this.alive)if(this.mech.dash&&this.dashCd<=0&&this.state==="combat"&&Math.random()<.6){const e=this.rightVec().multiplyScalar(Math.random()<.5?-1:1),n=this.pos.clone().addScaledVector(e,2);Kr(n.x,n.z)||e.multiplyScalar(-1),this.dashDir.copy(e),this.dashT=.16,this.dashCd=3.2,this.moveEvent="dash"}else this.mech.slide&&this.slideCd<=0&&this.hpPct<70&&Math.random()<.5&&this.startSlide()}startSlide(){if(Math.hypot(this.vel.x,this.vel.z)<2){const e=this.rightVec().multiplyScalar(this.strafeDir);this.vel.x=e.x*6,this.vel.z=e.z*6}this.slideT=.75,this.slideCd=2.5,this.moveEvent="slide"}reset(t){this.pos.copy(Kg),this.vel.set(0,0,0),this.yaw=this.aimYaw=Math.PI,this.aimPitch=0,this.hp=this.maxHp=100,this.alive=!0,this.gun.refill(),this.sees=!1,this.seeT=0,this.unseenT=99,this.lostSightPos=null,this.heardPos=null,this.holdPoint=null,this.hist=[],this.deathT=0,this.dmgDealt=this.dmgTaken=0,this.shotsThisPeek=0,this.lastSeenTime=-99,this.alert=0,this.low=this.lean=this.leanWant=0,this.slideT=this.dashT=this.wallT=0,this.slideCd=this.dashCd=this.wallCd=0,this.startTactic(t)}startTactic(t){const e=this.brain;this.tactic=e.chooseTactic();const n=e.lanePred(),s=["W","C","E"];if(this.tactic==="HOLD"){let r;if(Math.random()<.75)r=s.sort((o,l)=>n[l]-n[o])[0];else{let o=Math.random();r="C";for(const l of["W","C","E"])if(o-=n[l],o<=0){r=l;break}}this.lane=r;const a=Js.filter(o=>o.lane===r);this.spot=a[Math.floor(Math.random()*a.length)],this.goTo(this.spot.p),this.setState("travel",t)}else if(this.tactic==="FLANK")this.lane=["W","E","C"].sort((r,a)=>n[r]-n[a])[0],this.spot=null,this.goTo(new w(hc[this.lane],0,6)),this.setState("travel",t);else{this.spot=null;const r=this.guessPlayer(t);this.lane=Ll(r.x),this.goTo(r),this.setState("travel",t)}}setState(t,e){this.state=t,this.stateT=e}goTo(t){this.path=iu(this.pos,t),this.repathT=0}guessPlayer(t){if(this.heardPos&&t-this.heardTime<5)return this.heardPos.clone();const e=t<10?0:t<25?1:2,n=this.brain.heatGuess(e);if(n)return n;const s=this.brain.lanePred();let r=Math.random(),a="C";for(const o of["W","C","E"])if(r-=s[o],r<=0){a=o;break}return new w(hc[a],0,Math.max(-4,Math.min(15,14-t*1.2)))}hear(t,e,n){this.alive&&(this.heardPos=new w(t.x+ui()*e,0,t.z+ui()*e),this.heardTime=n,!this.sees&&(this.state==="travel"||this.state==="hold")&&(this.holdPoint=new w(this.heardPos.x,1.4,this.heardPos.z),this.holdUntil=n+1.2))}update(t,e,n,s){if(!this.alive)return this.deathT+=t,null;this.gun.update(t);const r=this.brain.skill(),a=this.brain.overdrive();for(this.hist.push({t:e,p:n.pos.clone(),v:n.vel.clone(),h:n.height,lx:n.leanX,lz:n.leanZ,lean:n.lean});this.hist.length>2&&this.hist[0].t<e-.6;)this.hist.shift();const o=this.eye,l=n.headPos(),h=new w(n.pos.x,n.pos.y+n.height*.6,n.pos.z),c=new w().subVectors(h,o),u=c.length(),f=Math.atan2(-c.x,-c.z),p=Math.abs(Ds(f,this.aimYaw))<Ae.fov/2*Ji||u<2.5,g=n.alive&&(sn(o,l)||sn(o,h)),_=!s&&n.alive&&g&&p;if(_&&!this.sees){const B=new w(-Math.sin(this.aimYaw),0,-Math.cos(this.aimYaw)),J=new w(c.x,0,c.z).normalize();this.preaimed=B.dot(J)>Math.cos(12*Ji);let it=.62-.36*r+Math.random()*.12;this.preaimed&&(it*=.55),this.reactT=Math.max(.19-.08*a,it*(1-.5*a)),this.seeT=0,this.shotsThisPeek=0;const rt=this.brain.leanRate();this.aimHead=Math.random()<.12+.33*r+(rt!==null&&rt>.3?.3:0),this.unseenT>2&&(this.brain.recordContact(n.pos.x,n.pos.z),this.brain.recordLean(Math.abs(n.lean)>.3)),this.lostSightPos&&e-this.lostSightTime<6&&e-this.lostSightTime>.6&&(this.brain.recordRepeek(this.lostSightPos.distanceTo(n.pos)<3.5),this.lostSightPos=null),this.brain.resetHistory(),this.setState("combat",e)}if(!_&&this.sees&&(this.lostSightPos=n.pos.clone(),this.lostSightTime=e,this.onLostSight(e,n)),this.sees=_,_?(this.seeT+=t,this.unseenT=0,this.lastSeen.copy(n.pos),this.lastSeenTime=e,this.reactT-=t):this.unseenT+=t,this.alert+=((_?1:this.unseenT<3?.5:.15)-this.alert)*Math.min(1,t*5),s)return this.vel.set(0,0,0),null;this.thinkT-=t,this.thinkT<=0&&(this.thinkT=.2,this.think(e,n,r));const m=this.movement(t,e,n,c,u),d=this.state==="combat"?Ae.walk:this.state==="hold"?0:Ae.run,y=30*t,b=m.x*d,M=m.z*d,I=b-this.vel.x,A=M-this.vel.z,R=Math.hypot(I,A);R<=y?(this.vel.x=b,this.vel.z=M):(this.vel.x+=I/R*y,this.vel.z+=A/R*y),this.slideCd=Math.max(0,this.slideCd-t),this.dashCd=Math.max(0,this.dashCd-t),this.wallCd=Math.max(0,this.wallCd-t);const L=Math.hypot(this.vel.x,this.vel.z)>Ae.run*.8;if(this.mech.slide&&this.slideT<=0&&this.slideCd<=0&&L&&(this.state==="chase"||this.state==="travel"&&this.intent==="hunt")){const B=this.pos.distanceTo(this.lastSeenTime>-50?this.lastSeen:n.pos);B>5&&B<16&&Math.random()<t*1.5&&this.startSlide()}if(this.slideT>0){this.slideT-=t;const B=Math.hypot(this.vel.x,this.vel.z)||1,J=Math.max(4,10.5*Math.min(1,this.slideT/.75+.35));this.vel.x=this.vel.x/B*J,this.vel.z=this.vel.z/B*J}if(this.dashT>0&&(this.dashT-=t,this.vel.x=this.dashDir.x*14,this.vel.z=this.dashDir.z*14),this.mech.wallrun&&this.wallT<=0&&this.wallCd<=0&&L&&this.state==="travel"&&this.pos.y<.05){const B=nl(this.pos.x,this.pos.y,this.pos.z,Ae.radius+.75);if(B&&Math.random()<t*2.5){this.wallT=.9,this.wallCd=4;const J=new w(Math.cos(this.yaw),0,-Math.sin(this.yaw));this.wallSide=B.x*J.x+B.z*J.z>0?-1:1,this.wallN.copy(B),this.moveEvent="wallrun"}}if(this.wallT>0){this.wallT-=t;const B=1-this.wallT/.9,J=Math.sin(B*Math.PI)*1.3;this.vel.y=(J-this.pos.y)/Math.max(t,.001),this.vel.x=this.vel.x*1.004-this.wallN.x*1.6,this.vel.z=this.vel.z*1.004-this.wallN.z*1.6,this.wallT<=0&&(this.vel.y=0)}else this.vel.y-=_t.gravity*t;this.low+=((this.slideT>0?1:0)-this.low)*Math.min(1,t*12);const x=this.mech.lean&&Math.hypot(this.vel.x,this.vel.z)<2.5&&this.slideT<=0?this.leanWant:0;this.lean+=(x-this.lean)*Math.min(1,t*9),sl(this.pos,this.vel,t,Ae.radius,Ae.height-.7*this.low,this.wallT<=0,.45);const v=Math.hypot(this.vel.x,this.vel.z);this.walkPhase+=v*t*1.7,v>.5&&!_&&(this.yaw=Math.atan2(-this.vel.x,-this.vel.z));const C=this.aimTarget(e,n,_,r),N=new w().subVectors(C,o),T=Math.atan2(-N.x,-N.z)+this.errYaw,D=Math.atan2(N.y,Math.hypot(N.x,N.z))+this.errPitch,F=(_?240+360*r:230)*Ji*t,H=Ds(T,this.aimYaw);this.aimYaw+=Math.max(-F,Math.min(F,H*Math.min(1,t*(_?9+6*r:6))));const X=D-this.aimPitch;if(this.aimPitch+=Math.max(-F,Math.min(F,X*Math.min(1,t*10))),_?this.yaw+=Ds(this.aimYaw,this.yaw)*Math.min(1,t*8):v<.5&&(this.yaw+=Ds(this.aimYaw,this.yaw)*Math.min(1,t*4)),this.errT-=t,this.errT<=0){this.errT=.25+Math.random()*.2;const B=(.35+1.7*(1-r))*(1-.5*a)*Ji*(u>20?1.15:1);this.errYaw=ui()*B,this.errPitch=ui()*B*.6}if(!this.gun.reloading&&this.gun.ammo===0&&this.gun.startReload(),!_&&this.unseenT>2&&this.gun.ammo<this.gun.mag*.5&&this.gun.startReload(),_&&this.reactT<=0&&this.gun.canFire()){const B=Math.abs(Ds(T,this.aimYaw))+Math.abs(D-this.aimPitch),J=Math.max(1.2*Ji,Math.atan2(.45,u));if(B<J){const it=Math.max(this.gun.def.burst?.1:this.gun.def.fireInterval,.1+(.03+Math.random()*.1)*(1.3-r));this.gun.fire(it),this.shotsThisPeek++;const rt=(.5+1.6*(1-r)+(v>1?.5:0))*(1-.5*a)*Ji,Tt=new w(-Math.sin(this.aimYaw+ui()*rt*.5)*Math.cos(this.aimPitch),Math.sin(this.aimPitch+ui()*rt*.5),-Math.cos(this.aimYaw+ui()*rt*.5)*Math.cos(this.aimPitch)).normalize();return{origin:o,dir:Tt}}}return null}onLostSight(t,e){const n=this.brain,s=n.retreatRate(),r=n.repeekRate();if(this.hpPct<=40&&e.hpPct>=this.hpPct){this.startRetreat(t,e);return}if(s!==null&&s>=.55&&e.hpPct<=65&&this.hpPct>=45){this.intent="chase",this.goTo(this.lastSeen),this.setState("chase",t);return}this.holdPoint=new w(this.lastSeen.x,this.lastSeen.y+this.holdY(),this.lastSeen.z);const a=r!==null&&r>=.55?3.2:1;this.holdUntil=t+a,this.intent=r!==null&&r>=.55?"holdAngle":"brief",this.setState("hold",t)}startRetreat(t,e){const n=new w(e.pos.x,e.pos.y+1.5,e.pos.z);let s=null,r=-1/0;for(let a=0;a<50;a++){const o=Math.random()*Math.PI*2,l=3+Math.random()*8,h=new w(this.pos.x+Math.cos(o)*l,0,this.pos.z+Math.sin(o)*l);if(!Kr(h.x,h.z))continue;const c=new w(h.x,1.5,h.z);if(sn(n,c))continue;const u=h.distanceTo(e.pos)*.5-h.distanceTo(this.pos);u>r&&(r=u,s=h)}s&&(this.goTo(s),this.intent="retreat",this.setState("retreat",t))}decideLean(t){if(!this.mech.lean||!t){this.leanWant=0;return}if(sn(this.eyeAt(0),t)){this.leanWant=this.state==="combat"&&this.hpPct<60?this.strafeDir>0?.6:-.6:0;return}sn(this.eyeAt(1),t)?this.leanWant=1:sn(this.eyeAt(-1),t)?this.leanWant=-1:this.leanWant=0}think(t,e,n){const s=this.brain,r=e.headPos();if(this.state==="combat"||this.state==="hold"){const a=this.state==="combat"||this.unseenT<1?r:this.holdPoint||(this.spot?this.spot.look:null);this.decideLean(a)}else this.leanWant=0;if(this.state==="combat"&&this.sees){const a=s.avgFireDelay(),o=s.retreatRate(),l=o!==null&&o<=.3?55:35;if(this.hpPct<=l&&e.hpPct>this.hpPct+15){this.startRetreat(t,e);return}if(a!==null&&a<.4&&this.shotsThisPeek>=3&&this.seeT>1.2){this.startRetreat(t,e);return}return}if(this.state==="hold"&&this.holdPoint&&t>this.holdUntil&&this.intent!=="ambush"){this.holdPoint=null,this.intent="search",this.goTo(this.lastSeenTime>-50?this.lastSeen:this.guessPlayer(t)),this.setState("search",t);return}if(this.state==="retreat"&&this.path.length===0){this.holdPoint=this.lastSeenTime>-50?new w(this.lastSeen.x,this.lastSeen.y+this.holdY(),this.lastSeen.z):null,this.holdUntil=t+2.5,this.intent="holdAngle",this.setState("hold",t);return}if(this.state==="travel"&&this.path.length===0){if(this.tactic==="HOLD"&&this.spot){this.intent="ambush",this.holdPoint=null,this.setState("hold",t);return}this.intent="hunt",this.goTo(this.guessPlayer(t));return}if(this.state==="hold"&&this.intent==="ambush"&&t-this.stateT>20){this.intent="hunt",this.goTo(this.guessPlayer(t)),this.setState("travel",t);return}if(this.state==="search"||this.state==="chase"){this.path.length===0&&(this.intent="hunt",this.goTo(this.guessPlayer(t)),this.setState("travel",t));return}this.state==="travel"&&this.tactic!=="HOLD"&&(this.repathT+=.2,this.repathT>3&&this.intent==="hunt"&&this.goTo(this.guessPlayer(t))),(this.state==="travel"||this.state==="hold"&&this.intent==="ambush"&&t-this.stateT>6)&&this.heardPos&&t-this.heardTime<.3&&(this.intent="hunt",this.goTo(this.heardPos),this.setState("travel",t))}followPath(){for(;this.path.length;){const t=this.path[0],e=t.x-this.pos.x,n=t.z-this.pos.z,s=Math.hypot(e,n);if(s<.45){this.path.shift();continue}return new w(e/s,0,n/s)}return new w}movement(t,e,n,s,r){if(this.state==="combat"){this.strafeT-=t,this.strafeT<=0&&(this.strafeT=.35+Math.random()*.6,this.strafeDir=Math.random()<.5?-1:1);const a=new w(s.x,0,s.z).normalize(),o=new w(-a.z,0,a.x).multiplyScalar(this.strafeDir);let l=0;this.tactic==="RUSH"||n.hpPct<=50?l=r>7?.7:0:r>26?l=.6:r<4&&(l=-.5);const h=this.brain.weaponHabit();n.gun.def.id==="shotgun"||h.n>=30&&h.shotShare>=.35?r<13&&(l=-.9):h.n>=30&&h.rifleAvg>18&&r>10&&this.hpPct>50&&(l=Math.max(l,.5));const c=this.gun.def.id;c==="shotgun"?l=r>5?.9:0:c==="smg"?l=r>10?.7:l:c==="sniper"&&(l=r<16?-.8:0);const u=o.addScaledVector(a,l),f=this.pos.clone().addScaledVector(u.clone().normalize(),.8);return Kr(f.x,f.z)||(this.strafeDir*=-1,this.strafeT=.4),this.unseenT>.8&&(this.setState("search",e),this.goTo(this.lastSeen)),u.lengthSq()>0?u.normalize():u}return this.state==="hold"?new w:this.followPath()}aimTarget(t,e,n,s){if(this.predV=0,this.predConf=0,n){const o=Ae.perceptionLag;let l=this.hist[0];for(const R of this.hist)if(R.t<=t-o)l=R;else break;const h=l.p.clone(),c=this.eye,u=new w(h.x-c.x,0,h.z-c.z).normalize(),f=new w(u.z,0,-u.x),p=l.v.dot(f),{v:g,conf:_}=this.brain.expectedLateral(),m=_*(.45+.55*s);this.predV=g,this.predConf=m;const d=o+.1,y=.1+.25*s,b=(1-m)*p*y+m*g*_t.walk*.85;h.addScaledVector(f,b*d);const M=l.v.dot(u);h.addScaledVector(u,M*d*y);const I=this.brain.symShare("C"),A=I.total>15&&I.share>.22?.08:0;return Math.abs(l.lean)>.3?(h.x+=l.lx,h.z+=l.lz,h.y+=l.h-.15-Math.abs(l.lean)*.06):h.y+=this.aimHead?l.h-.15:l.h*(.62-A),h}if(this.holdPoint&&(this.state==="hold"||t<this.holdUntil))return this.holdPoint;if(this.state==="hold"&&this.intent==="ambush"&&this.spot){const o=this.eye,l=this.brain.bestContactFrom(this.pos,h=>sn(o,h));return l?l.p:this.spot.look}const r=this.eye;if(this.state!=="chase"){const o=this.brain.bestContactFrom(this.pos,l=>l.distanceTo(r)<22&&sn(r,l));if(o&&o.w>1.2)return o.p}return Math.hypot(this.vel.x,this.vel.z)>.5?new w(this.pos.x+this.vel.x*3,1.5,this.pos.z+this.vel.z*3):new w(this.pos.x-Math.sin(this.aimYaw)*5,1.5,this.pos.z-Math.cos(this.aimYaw)*5)}holdY(){const t=this.brain.leanRate();return t!==null&&t>.3?1.55:1.3}intentLabel(t){const e={ambush:["pusuda bekliyor","waiting in ambush"],hunt:["seni arıyor","hunting you"],chase:["peşinde","chasing you"],holdAngle:["köşeyi tutuyor","holding the corner"],brief:["köşeyi tutuyor","holding the corner"],retreat:["siper değiştiriyor","repositioning"],search:["son gördüğü yere gidiyor","checking last sighting"],travel:["yerleşiyor","moving into position"]};let n=this.intent;if(this.state==="combat")return t==="tr"?"çatışmada":"engaging";this.state==="travel"&&(n===""||n==="ambush")&&(n="travel");const s=e[n]||e.travel;return t==="tr"?s[0]:s[1]}}class gv{constructor(){this.pos=new w,this.vel=new w,this.yaw=0,this.pitch=0,this.height=_t.standHeight,this.grounded=!0,this.crouching=!1,this.sliding=!1,this.slideT=0,this.slideCd=0,this.sprinting=!1,this.coyote=0,this.ads=0,this.hp=_t.maxHp,this.maxHp=_t.maxHp,this.alive=!0,this.recoil=0,this.recoilYaw=0,this.guns=[new os(ti.rifle),new os(ti.shotgun)],this.cur=0,this.switchT=0,this.bob=0,this.landKick=0,this.sens=.0022,this.airTime=0,this.dashT=0,this.dashCd=0,this.airDashUsed=!1,this.wallrun=!1,this.wallT=0,this.wallN=new w,this.wallCd=0,this.lastWallN=new w,this.roll=0,this.lookDX=0,this.lookDY=0,this.event=null,this.mech={wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!0},this.adsSensMul=.6,this.lean=0,this.leanAmt=0,this.leanX=0,this.leanZ=0,this.justLanded=0,this.fxLand=0,this.fxJump=0}get gun(){return this.guns[this.cur]}reset(){this.pos.copy(qg),this.vel.set(0,0,0),this.yaw=0,this.pitch=0,this.height=_t.standHeight,this.crouching=this.sliding=this.sprinting=this.wallrun=!1,this.hp=this.maxHp=_t.maxHp,this.alive=!0,this.recoil=this.recoilYaw=0,this.ads=0,this.dashT=this.dashCd=0,this.switchT=0,this.lean=this.leanX=this.leanZ=0,this.leanAmt=0,this.roll=0,this.fxLand=this.fxJump=0,this.cur=0;for(const t of this.guns)t.refill()}get eye(){return new w(this.pos.x+this.leanX,this.pos.y+this.height-.12-Math.abs(this.lean)*Kn.drop,this.pos.z+this.leanZ)}headPos(){return new w(this.pos.x+this.leanX,this.pos.y+this.height-.15-Math.abs(this.lean)*Kn.drop,this.pos.z+this.leanZ)}forward(t=new w){const e=this.pitch+this.recoil*Math.PI/180,n=this.yaw+this.recoilYaw*Math.PI/180,s=Math.cos(e);return t.set(-Math.sin(n)*s,Math.sin(e),-Math.cos(n)*s)}lookScale(){return this.sens*(1-(1-this.adsSensMul)*this.ads)}get hpPct(){return this.hp/this.maxHp*100}horizSpeed(){return Math.hypot(this.vel.x,this.vel.z)}spread(){const t=this.gun.def,e=this.horizSpeed();let n=t.hipSpread+(t.adsSpread-t.hipSpread)*this.ads;return n+=t.moveSpread*Math.min(1,e/_t.sprint)*(1-.6*this.ads),!this.grounded&&!this.wallrun&&(n+=t.airSpread),(this.sliding||this.wallrun)&&(n+=t.slideSpread*(1-.5*this.ads)),this.crouching&&!this.sliding&&(n*=.8),n}setLoadout(t){this.guns=t.map(e=>new os(ti[e])),this.cur=0}switchTo(t){return t>=this.guns.length||t===this.cur||this.switchT>0?!1:(this.gun.cancelReload(),this.cur=t,this.switchT=this.gun.def.swapTime??.32,!0)}update(t,e,n){this.event=null;const s=this.lookScale();if(this.yaw-=e.lookX*s,this.pitch-=e.lookY*s,this.pitch=Math.max(-1.45,Math.min(1.45,this.pitch)),this.lookDX+=(e.lookX-this.lookDX)*Math.min(1,t*20),this.lookDY+=(e.lookY-this.lookDY)*Math.min(1,t*20),this.recoil=Math.max(0,this.recoil-t*(5+this.recoil*7)),this.recoilYaw*=Math.max(0,1-t*8),this.landKick=Math.max(0,this.landKick-t*4),this.switchT=Math.max(0,this.switchT-t),!this.alive){this.vel.x*=.9,this.vel.z*=.9,this.vel.y-=_t.gravity*t;const x=sl(this.pos,this.vel,t,_t.radius,.5,this.grounded,0);this.grounded=x.grounded,this.height=Math.max(.35,this.height-t*3),this.roll+=(.35-this.roll)*Math.min(1,t*3);return}let r=n?0:e.fwd,a=n?0:e.right;const o=Math.hypot(r,a);o>1&&(r/=o,a/=o);const l=Math.sin(this.yaw),h=Math.cos(this.yaw),c=-l*r+h*a,u=-h*r-l*a,f=this.gun.def,p=e.ads&&!this.gun.reloading&&!n&&this.switchT<=0;if(this.ads+=((p?1:0)-this.ads)*Math.min(1,t/(f.adsTime*.45)),this.sprinting=!n&&e.sprint&&r>.3&&!p&&!this.crouching&&this.grounded&&!this.sliding,this.slideCd=Math.max(0,this.slideCd-t),this.dashCd=Math.max(0,this.dashCd-t),this.wallCd=Math.max(0,this.wallCd-t),this.grounded&&(this.airDashUsed=!1,this.lastWallN.set(0,0,0)),!n&&this.mech.dash&&e.dashPressed&&this.dashCd<=0&&!(this.airDashUsed&&!this.grounded)){let x=c,v=u;o<.1&&(x=-l,v=-h);const C=Math.hypot(x,v)||1,N=Math.max(_t.dashSpeed,this.horizSpeed());this.vel.x=x/C*N,this.vel.z=v/C*N,this.grounded||(this.vel.y=Math.max(this.vel.y,.5),this.airDashUsed=!0),this.dashT=_t.dashTime,this.dashCd=_t.dashCooldown,this.wallrun=!1,this.event="dash"}this.dashT>0&&(this.dashT-=t);const g=this.horizSpeed();this.justLanded=Math.max(0,this.justLanded-t);const _=this.grounded&&!this.sliding&&this.slideCd<=0&&g>_t.walk*.9;if(!n&&this.mech.slide&&_&&(e.crouchPressed||e.crouch&&this.justLanded>0&&g>_t.walk+1)){this.sliding=!0,this.slideT=_t.slideTime;const x=Math.min(_t.maxSpeed,g>=_t.slideSpeed-.5?this.mech.slideHop?g+_t.slideBonus:_t.slideSpeed:Math.max(g,_t.slideSpeed)),v=g||1;this.vel.x=this.vel.x/v*x,this.vel.z=this.vel.z/v*x,this.sprinting=!1,this.event="slide"}const m=!n&&e.crouch;let d=_t.standHeight;if(this.sliding?d=_t.slideHeight:m&&(d=_t.crouchHeight),d>this.height&&Fs(this.pos.x,this.pos.y,this.pos.z,_t.radius,d)&&(d=this.height),this.crouching=!this.sliding&&d<_t.standHeight-.1,this.height+=(d-this.height)*Math.min(1,t*14),this.mech.wallrun&&!this.grounded&&!this.wallrun&&!n&&this.airTime>.06&&r>.2&&this.wallCd<=0&&this.horizSpeed()>5){const x=nl(this.pos.x,this.pos.y,this.pos.z,_t.radius);if(x&&!x.equals(this.lastWallN)){const v=this.vel.x*x.x+this.vel.z*x.z,C=this.vel.x-v*x.x,N=this.vel.z-v*x.z,T=Math.hypot(C,N);if(T>2.5){const D=Math.min(_t.maxSpeed,Math.max(T,_t.wallrunMinSpeed));this.vel.x=C/T*D,this.vel.z=N/T*D,this.vel.y=Math.min(2.4,Math.max(this.vel.y,1.2)),this.wallrun=!0,this.wallT=_t.wallrunTime,this.wallN.copy(x),this.lastWallN.copy(x),this.sliding=!1,this.airDashUsed=!1,this.event="wallrun"}}}if(this.grounded?this.coyote=_t.coyote:this.coyote-=t,!n&&e.jumpPressed){if(this.wallrun){const x=this.horizSpeed();this.vel.x=this.vel.x/(x||1)*x*.95+this.wallN.x*_t.wallJumpOut,this.vel.z=this.vel.z/(x||1)*x*.95+this.wallN.z*_t.wallJumpOut,this.vel.y=_t.wallJumpUp,this.wallrun=!1,this.wallCd=.25,this.event="walljump"}else if(this.coyote>0){if(this.vel.y=_t.jumpVel,this.coyote=0,this.grounded=!1,this.sliding&&(this.sliding=!1,this.slideCd=.12,!this.mech.slideHop)){const x=this.horizSpeed();x>_t.sprint&&(this.vel.x*=_t.sprint/x,this.vel.z*=_t.sprint/x)}this.event="jump",this.fxJump=1}}if(this.wallrun){this.wallT-=t;const x=nl(this.pos.x,this.pos.y,this.pos.z,_t.radius+.1,1);this.wallT<=0||!x||!x.equals(this.wallN)||r<=0||this.grounded?(this.wallrun=!1,this.wallCd=.35):(this.vel.y-=_t.wallrunGravity*t,this.vel.x-=this.wallN.x*2*t,this.vel.z-=this.wallN.z*2*t)}else if(this.sliding){this.slideT-=t;const x=this.horizSpeed(),v=Math.max(0,x-_t.slideFriction*t*(1+x*.12));x>0&&(this.vel.x*=v/x,this.vel.z*=v/x),this.vel.x+=c*t*7,this.vel.z+=u*t*7,(this.slideT<=0||v<_t.crouch)&&(this.sliding=!1,this.slideCd=_t.slideCooldown)}else if(!(this.dashT>0)){let x=_t.walk;this.sprinting&&(x=_t.sprint),this.crouching&&(x=_t.crouch),this.ads>.5&&(x=Math.min(x,_t.ads)),this.gun.reloading&&!this.sprinting&&(x*=.92),x*=1-(1-Kn.moveMul)*Math.abs(this.lean);const v=this.horizSpeed();if(this.grounded)if(v>x+.3){const C=Math.max(x,v-_t.overspeedDecel*t*(o>0?1:2.5));let N=this.vel.x/v,T=this.vel.z/v;if(o>0){N+=c*t*6,T+=u*t*6;const D=Math.hypot(N,T)||1;N/=D,T/=D}this.vel.x=N*C,this.vel.z=T*C}else{const C=c*x,N=u*x,T=(o>0?_t.groundAccel:_t.friction*6)*t,D=C-this.vel.x,F=N-this.vel.z,H=Math.hypot(D,F);H<=T?(this.vel.x=C,this.vel.z=N):(this.vel.x+=D/H*T,this.vel.z+=F/H*T)}else if(o>0){this.vel.x+=c*_t.airAccel*t,this.vel.z+=u*_t.airAccel*t;const C=this.horizSpeed(),N=Math.max(v,x);C>N&&(this.vel.x*=N/C,this.vel.z*=N/C)}}this.wallrun||(this.vel.y-=_t.gravity*t);const y=this.horizSpeed();y>_t.maxSpeed&&(this.vel.x*=_t.maxSpeed/y,this.vel.z*=_t.maxSpeed/y);const b=!this.grounded,M=this.vel.y,I=sl(this.pos,this.vel,t,_t.radius,this.height,this.grounded,_t.stepHeight);this.grounded=I.grounded,this.grounded&&(this.wallrun=!1),this.grounded&&b&&this.airTime>.2&&(this.justLanded=.15),this.grounded&&b&&M<-4&&(this.landKick=Math.min(1,-M/14),this.fxLand=Math.max(this.fxLand,Math.min(1,(-M-3)/11)),this.event||(this.event="land")),this.grounded?this.airTime=0:this.airTime+=t;const A=this.mech.lean&&!n&&this.grounded&&!this.sliding&&!this.sprinting?e.lean:0;this.lean+=(A-this.lean)*Math.min(1,t*Kn.speed),Math.abs(this.lean)<.002&&A===0&&(this.lean=0);{const x=Math.cos(this.yaw),v=-Math.sin(this.yaw);let C=Kn.offset*this.lean;if(C!==0){const N=Math.sign(C),T=new w(x*N,0,v*N),D=this.pos.y+this.height-.12-Math.abs(this.lean)*Kn.drop;for(const F of[D,D-.35]){const H=il(new w(this.pos.x,F,this.pos.z),T,Math.abs(C)+.2);H&&(C=N*Math.min(Math.abs(C),Math.max(0,H.t-.2)))}}this.leanAmt=Math.abs(C)<Math.abs(this.leanAmt)||Math.sign(C)!==Math.sign(this.leanAmt)?C:this.leanAmt+(C-this.leanAmt)*Math.min(1,t*18),this.leanX=x*this.leanAmt,this.leanZ=v*this.leanAmt}let R=-this.lean*Kn.roll;if(this.sliding&&(R=-.07),this.wallrun){const x=Math.cos(this.yaw),v=-Math.sin(this.yaw);R=(this.wallN.x*x+this.wallN.z*v)*.16}this.roll+=(R-this.roll)*Math.min(1,t*9);const L=this.horizSpeed();this.grounded&&!this.sliding&&L>.5&&(this.bob+=t*L*1.35),this.wallrun&&(this.bob+=t*L*1.5)}}const au="gozcu.rekor.v1";function ou(){try{return JSON.parse(localStorage.getItem(au)||"{}")}catch{return{}}}const Qi={min:new w,max:new w};function vv(){return Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(2*Math.PI*Math.random())}function cc(i,t){if(t<=i.falloffStart)return 1;if(t>=i.falloffEnd)return i.minDmgMul;const e=(t-i.falloffStart)/(i.falloffEnd-i.falloffStart);return 1+(i.minDmgMul-1)*e}class _v{constructor(t,e,n,s){this.brain=t,this.view=e,this.sfx=n,this.ev=s,this.player=new gv,this.phase="menu",this.phaseT=0,this.roundT=0,this.round=0,this.pScore=0,this.bScore=0,this.timeScale=1,this.slowT=0,this.map="avlu",this.mode="classic",this.loadout=["rifle","shotgun"],this.lives=3,this.roundWeapon="rifle",this.stats=this.freshStats(),this.death=null,this.roundBShots=0,this.roundBHits=0,this.symT=0,this.laneDone=!1,this.pSees=!1,this.pUnseenT=99,this.fireDelayStart=null,this.retreatCheck=null,this.stepT=0,this.hearT=0,this.lastCount=-1,this.lastInsights=!1,this.bot=new mv(t)}freshStats(){return{pShots:0,pHits:0,pHeads:0,bShots:0,bHits:0,roundsBotHitRate:[]}}setMap(t){this.map=t,eu(t),this.brain.setMap(t),this.view.buildMap()}get endless(){return el.find(t=>t.id===this.mode).endless}startMatch(t=this.map,e=this.mode,n=this.loadout){t!==this.map&&this.setMap(t),this.mode=e,this.loadout=n,this.lives=3,this.round=0,this.pScore=this.bScore=0,this.stats=this.freshStats(),this.nextRound()}nextRound(){this.round++,this.mode==="rotation"?(this.roundWeapon=sa[Math.floor(Math.random()*sa.length)],this.player.setLoadout([this.roundWeapon]),this.bot.gun=new os(ti[this.roundWeapon])):(this.player.setLoadout(this.loadout),this.bot.gun=new os(ti.rifle)),this.brain.modeBonus=this.mode==="streak"?this.pScore*.07:this.mode==="lives"?this.pScore*.04:null,this.player.reset(),this.bot.reset(0),this.mode==="oneshot"&&(this.player.hp=this.player.maxHp=1,this.bot.hp=this.bot.maxHp=1),this.view.resetRound(),this.roundT=0,this.laneDone=!1,this.symT=0,this.pSees=!1,this.pUnseenT=99,this.fireDelayStart=null,this.retreatCheck=null,this.death=null,this.roundBShots=this.roundBHits=0,this.timeScale=1,this.setPhase("countdown"),this.lastCount=-1,this.ev.roundStart(this.round)}setPhase(t){this.phase=t,this.phaseT=0}get frozen(){return this.phase!=="live"}step(t,e){if(this.phase==="menu"||this.phase==="matchEnd")return;this.phaseT+=t,this.slowT>0&&(this.slowT-=t,this.slowT<=0&&(this.timeScale=1));const n=t*this.timeScale;if(this.phase==="countdown"){const a=Math.ceil(mi.countdown-this.phaseT);a!==this.lastCount&&(this.lastCount=a,a>0&&(this.ev.countdown(a),this.sfx.beep(!1))),this.phaseT>=mi.countdown&&(this.setPhase("live"),this.ev.countdown(0),this.sfx.beep(!0))}const s=this.player;switch(s.update(n,e,this.frozen),s.event){case"slide":this.sfx.slide();break;case"dash":this.sfx.dash();break;case"wallrun":this.sfx.slide();break;case"walljump":case"jump":this.sfx.jump();break;case"land":this.sfx.land();break}for(let a=0;a<s.guns.length;a++)a===s.cur?s.guns[a].update(n):s.guns[a].cooldown=Math.max(0,s.guns[a].cooldown-n);if(this.phase==="live"&&s.alive){if(e.weaponSlot>=0){const l=e.weaponSlot===2?1-s.cur:e.weaponSlot;s.switchTo(l)&&this.sfx.swap()}e.reloadPressed&&s.switchT<=0&&s.gun.startReload()&&this.sfx.reload(s.gun.def.id);const a=s.gun.def,o=s.gun;a.burst?(e.firePressed&&o.burstLeft===0&&s.switchT<=0&&(o.canFire()?o.burstLeft=a.burst:this.playerFire()),o.burstLeft>0&&o.cooldown<=0&&(o.ammo<=0||o.reloading?o.burstLeft=0:(o.burstLeft--,this.playerFire(o.burstLeft>0?a.burstGap:a.fireInterval)))):(a.auto&&e.fireHeld||e.firePressed)&&s.switchT<=0&&this.playerFire(),this.roundT+=n}const r=this.bot.update(n,this.roundT,s,this.frozen||!s.alive);if(this.bot.moveEvent&&this.bot.pos.distanceTo(s.pos)<25){const a=this.bot.pos.clone().setY(.3);this.bot.moveEvent==="dash"?this.sfx.dashAt(a):this.sfx.slideAt(a)}if(this.bot.moveEvent=null,r&&this.phase==="live"&&this.botFire(r.origin,r.dir),this.phase==="live"){this.observe(n);const a=Math.hypot(this.bot.vel.x,this.bot.vel.z);if(this.stepT-=n,this.bot.alive&&a>2.5&&this.stepT<=0&&(this.stepT=a>6?.3:.42,this.bot.pos.distanceTo(s.pos)<24&&this.sfx.step(this.bot.pos.clone().setY(.2))),this.roundT>=mi.roundTime){const o=s.hp>this.bot.hp?!0:s.hp<this.bot.hp?!1:null;this.endRound(o,"time")}}if(this.phase==="roundEnd"&&this.phaseT>=mi.roundEnd+(this.lastInsights?1.2:0)+(this.death?.8:0))if(this.matchOver()){this.setPhase("matchEnd"),this.brain.endMatch(),this.brain.modeBonus=null;const a=this.endless,o=ou(),l=o[this.mode]||0,h=a&&this.pScore>l;if(h){o[this.mode]=this.pScore;try{localStorage.setItem(au,JSON.stringify(o))}catch{}}this.ev.matchEnd(a?this.pScore>0:this.pScore>this.bScore,this.stats,{mode:this.mode,endless:a,score:this.pScore,best:Math.max(l,this.pScore),newRecord:h})}else this.nextRound()}matchOver(){return this.mode==="streak"?this.bScore>0:this.mode==="lives"?this.lives<=0:this.pScore>=mi.winRounds||this.bScore>=mi.winRounds}endRound(t,e){if(this.phase!=="live")return;this.setPhase("roundEnd"),t===!0?this.pScore++:t===!1&&(this.bScore++,this.lives--);const n=this.bot,s=t===!1?1:t===null?.5:n.dmgDealt/Math.max(1,n.dmgDealt+n.dmgTaken)*.6;this.brain.rewardTactic(n.tactic,s),this.brain.endRound(t),this.stats.roundsBotHitRate.push(this.roundBShots?this.roundBHits/this.roundBShots:0);const r=this.brain.freshInsights(2);this.lastInsights=r.length>0,this.slowT=e==="time"?0:1.1,this.timeScale=e==="time"?1:.25,this.sfx.sting(t!==!1),this.ev.roundEnd({round:this.round,playerWon:t,reason:e,tactic:n.tactic,lane:n.lane,insights:r,pScore:this.pScore,bScore:this.bScore,death:e==="death"?this.death:null})}playerFire(t){const e=this.player,n=e.gun,s=n.def;if(!n.canFire()){n.ammo===0&&!n.reloading&&n.cooldown<=0&&(this.sfx.dry(),n.startReload()&&this.sfx.reload(s.id));return}n.fire(t),this.stats.pShots++;const r=e.eye.add(this.view.eyeOffset),a=e.forward(),o=e.spread()*Math.PI/180,l=this.bot;this.brain.recordWeaponUse(s.id,r.distanceTo(l.pos)),e.recoil+=s.recoil*(1-.4*e.ads)*(.85+Math.random()*.3),e.recoilYaw+=vv()*s.recoilYaw*(1-.4*e.ads),this.view.muzzleFlash(s.id),this.view.punch(s.recoil,e.ads),this.view.addShake(s.id==="shotgun"?.4:s.id==="sniper"?.35:.06),this.sfx.shot(void 0,s.id),this.sfx.shell(s.id),this.brain.setWeapon(s.id),this.bot.hear(e.pos,1.5,this.roundT),this.fireDelayStart!==null&&(this.brain.recordFireDelay(this.roundT-this.fireDelayStart),this.fireDelayStart=null);const h=new w(0,1,0),c=new w().crossVectors(a,h).normalize(),u=new w().crossVectors(c,a).normalize();let f=0,p=!1,g=null;const _=this.view.muzzleWorld(e.ads);for(let m=0;m<s.pellets;m++){const d=a.clone(),y=Math.random()*Math.PI*2,b=Math.sqrt(Math.random())*Math.tan(o/2);d.addScaledVector(c,Math.cos(y)*b).addScaledVector(u,Math.sin(y)*b).normalize();const M=il(r,d,s.range);let I=M?M.t:s.range,A=null;if(l.alive){const L=tc(r,d,l.headCenter(),Ae.headR,I);L!==null&&(A="head",I=L),Qi.min.set(l.pos.x-Ae.radius,l.pos.y,l.pos.z-Ae.radius),Qi.max.set(l.pos.x+Ae.radius,l.bodyTop(),l.pos.z+Ae.radius);const x=ra(r,d,Qi,I);x&&x.t<I&&(A="body",I=x.t)}const R=r.clone().addScaledVector(d,I);if((m<3||s.pellets===1)&&this.view.tracer(_,R,!1),A){const L=(A==="head"?s.headDmg:s.bodyDmg)*cc(s,I);f+=L,A==="head"&&(p=!0),g=R,m<4&&this.view.impact(R,null,!0)}else M&&(this.view.impact(R,M.normal,!1,m<3),m===0&&R.distanceTo(l.pos)<6&&this.sfx.impact(R))}if(f>0&&g){const m=this.mode==="oneshot"?Math.max(1,Math.round(f)):Math.round(f);l.hp-=m,l.dmgTaken+=m,this.stats.pHits++,p&&this.stats.pHeads++,this.view.botHit(a,p,l.yaw,Math.min(1.6,.5+m/40));const d=l.hp<=0;this.sfx.hit(d,p),this.ev.hitMarker(d,p),this.ev.damageNumber(g,m,p,d),l.hear(e.pos,.6,this.roundT),l.onHit(this.roundT),d&&(l.alive=!1,this.endRound(!0,"kill"))}n.ammo===0&&n.startReload()&&this.sfx.reload(s.id)}botFire(t,e){const n=this.player,s=this.bot,r=s.gun.def;this.stats.bShots++,this.roundBShots++,this.sfx.shot(t,r.id==="sniper"?"bot-sniper":"bot");const a=il(t,e,r.range);let o=a?a.t:r.range,l=null;const h=n.headPos(),c=tc(t,e,h,.2,o);c!==null&&(l="head",o=c),Qi.min.set(n.pos.x-.32,n.pos.y,n.pos.z-.32),Qi.max.set(n.pos.x+.32,n.pos.y+n.height-.33,n.pos.z+.32);const u=ra(t,e,Qi,o);u&&u.t<o&&(l="body",o=u.t);const f=t.clone().addScaledVector(e,o),p=t.clone().add(new w(-Math.sin(s.aimYaw-.35)*.5,-.12,-Math.cos(s.aimYaw-.35)*.5));if(this.view.tracer(p,f,!0),l&&n.alive){let g=Math.round((l==="head"?r.headDmg:r.bodyDmg)*cc(r,o));r.pellets>1&&(g=Math.round(g*r.pellets*Math.max(.15,Math.min(.85,1.1-o/14)))),n.hp=Math.max(0,n.hp-g),s.dmgDealt+=g,this.stats.bHits++,this.roundBHits++,this.sfx.hurt(l==="head"),this.view.addShake(l==="head"?.7:.45);const _=Math.atan2(-(s.pos.x-n.pos.x),-(s.pos.z-n.pos.z));this.ev.damaged(_-n.yaw,n.hp),n.hp<=65&&n.hp>0&&!this.retreatCheck&&(this.retreatCheck={t:this.roundT,d:n.pos.distanceTo(s.pos)}),n.hp<=0&&(n.alive=!1,this.death={dist:t.distanceTo(n.pos),head:l==="head",predV:s.predV,predConf:s.predConf,botHp:Math.max(0,s.hp)},this.endRound(!1,"death"))}else{a&&this.view.impact(f,a.normal,!1);const _=new w().subVectors(n.eye,t).dot(e);if(_>0&&_<o+1){const m=t.clone().addScaledVector(e,_);m.distanceTo(n.eye)<1.6&&this.sfx.whiz(m)}}}observe(t){const e=this.player,n=this.bot,s=this.brain;if(!e.alive||!n.alive)return;s.setWeapon(e.gun.def.id);const r=this.roundT<10?0:this.roundT<25?1:2;if(s.recordPosition(e.pos.x,e.pos.z,r,t),!this.laneDone&&e.pos.z<9&&(this.laneDone=!0,s.recordLane(Ll(e.pos.x))),n.sees){if(this.symT+=t,this.symT>=.15){this.symT=0;let p;if(!e.grounded&&!e.wallrun)p="J";else if(e.sliding||e.crouching)p="C";else{const g=e.pos.x-n.pos.x,_=e.pos.z-n.pos.z,m=Math.hypot(g,_)||1,d=e.vel.x*(_/m)+e.vel.z*(-g/m);p=d<-1.8?"L":d>1.8?"R":"S"}s.pushSym(p)}}else this.symT=.1;const a=e.eye,o=n.headCenter(),l=new w().subVectors(o,a),h=l.length(),f=e.forward().dot(l.clone().divideScalar(h))>Math.cos(40*Math.PI/180)&&sn(a,o);if(f&&!this.pSees&&this.pUnseenT>1.5&&(this.fireDelayStart=this.roundT),f?this.pUnseenT=0:this.pUnseenT+=t,this.pSees=f,this.fireDelayStart!==null&&this.roundT-this.fireDelayStart>2.5&&(this.fireDelayStart=null),this.retreatCheck&&this.roundT-this.retreatCheck.t>1.4){const p=e.pos.distanceTo(n.pos),g=p-this.retreatCheck.d>1.8||!n.sees&&p>this.retreatCheck.d+.3;s.recordRetreat(g),this.retreatCheck=null}this.hearT-=t,this.hearT<=0&&(e.sprinting||e.sliding||e.wallrun||e.dashT>0)&&e.pos.distanceTo(n.pos)<Ae.hearSprint&&(this.hearT=.5,n.hear(e.pos,2,this.roundT))}}const la=[{id:"forward",tr:"İleri",en:"Forward",def:"KeyW"},{id:"back",tr:"Geri",en:"Back",def:"KeyS"},{id:"left",tr:"Sol",en:"Left",def:"KeyA"},{id:"right",tr:"Sağ",en:"Right",def:"KeyD"},{id:"jump",tr:"Zıpla / duvardan sıçra",en:"Jump / wall-jump",def:"Space"},{id:"crouch",tr:"Eğil / kay",en:"Crouch / slide",def:"KeyC"},{id:"sprint",tr:"Koş",en:"Sprint",def:"ShiftLeft"},{id:"dash",tr:"Atılma (dash)",en:"Dash",def:"KeyF"},{id:"leanL",tr:"Sola yat",en:"Lean left",def:"KeyQ"},{id:"leanR",tr:"Sağa yat",en:"Lean right",def:"KeyE"},{id:"fire",tr:"Ateş",en:"Fire",def:"Mouse0"},{id:"ads",tr:"Nişan al",en:"Aim",def:"Mouse2"},{id:"reload",tr:"Doldur",en:"Reload",def:"KeyR"},{id:"weapon1",tr:"Tüfek",en:"Rifle",def:"Digit1"},{id:"weapon2",tr:"Pompalı",en:"Shotgun",def:"Digit2"},{id:"panel",tr:"Nöbetçi göstergesi",en:"Sentinel panel",def:"KeyG"}],lu="gozcu.tuslar.v1";function hu(){const i={};for(const t of la)i[t.id]=t.def;return i}function xv(){const i=hu();try{const t=JSON.parse(localStorage.getItem(lu)||"{}");for(const e of la)typeof t[e.id]=="string"&&(i[e.id]=t[e.id])}catch{}return i}function uc(i){try{localStorage.setItem(lu,JSON.stringify(i))}catch{}}function no(i,t){const e={Mouse0:["Sol tık","LMB"],Mouse1:["Orta tık","MMB"],Mouse2:["Sağ tık","RMB"],Mouse3:["Fare 4","Mouse 4"],Mouse4:["Fare 5","Mouse 5"]};return e[i]?t==="tr"?e[i][0]:e[i][1]:i.startsWith("Key")?i.slice(3):i.startsWith("Digit")?i.slice(5):i.startsWith("Numpad")?"Num "+i.slice(6):{Space:"Space",ShiftLeft:"L-Shift",ShiftRight:"R-Shift",ControlLeft:"L-Ctrl",ControlRight:"R-Ctrl",AltLeft:"L-Alt",AltRight:"R-Alt",Tab:"Tab",CapsLock:"Caps",Backquote:"`",Minus:"-",Equal:"=",BracketLeft:"[",BracketRight:"]",Semicolon:";",Quote:"'",Comma:",",Period:".",Slash:"/",Backslash:"\\",ArrowUp:"↑",ArrowDown:"↓",ArrowLeft:"←",ArrowRight:"→",Enter:"Enter"}[i]||i}const rl=[{id:"raw",name:"Nöbetçi",yaw:0},{id:"cs2",name:"CS2 / CS:GO",yaw:.022},{id:"apex",name:"Apex Legends",yaw:.022},{id:"valorant",name:"Valorant",yaw:.07},{id:"ow2",name:"Overwatch 2",yaw:.0066},{id:"cod",name:"Call of Duty (MW / Warzone)",yaw:.0066}];function cu(){return{fwd:0,right:0,sprint:!1,crouch:!1,crouchPressed:!1,jumpPressed:!1,firePressed:!1,fireHeld:!1,ads:!1,reloadPressed:!1,dashPressed:!1,weaponSlot:-1,lean:0,lookX:0,lookY:0}}class Mv{constructor(t){this.el=t,this.down=new Set,this.pressed=new Set,this.mouseDX=0,this.mouseDY=0,this.locked=!1,this.wheel=0,this.binds=xv(),this.modes={crouchToggle:!1,adsToggle:!1,leanToggle:!1,autoSprint:!1},this.crouchOn=!1,this.adsOn=!1,this.leanOn=0,this.leanLast=0,this.capture=null,this.onKey=null,window.addEventListener("keydown",n=>{if(this.capture){n.preventDefault();const s=this.capture;this.capture=null,s(n.code);return}this.locked&&!["F11","F12"].includes(n.code)&&n.preventDefault(),n.repeat||this.press(n.code),this.down.add(n.code)}),window.addEventListener("keyup",n=>this.down.delete(n.code)),window.addEventListener("blur",()=>this.down.clear());const e=n=>{const s="Mouse"+n.button;if(this.capture){n.preventDefault();const r=this.capture;this.capture=null,r(s);return}this.locked&&(n.preventDefault(),this.press(s),this.down.add(s))};window.addEventListener("mousedown",e),window.addEventListener("mouseup",n=>this.down.delete("Mouse"+n.button)),t.addEventListener("contextmenu",n=>n.preventDefault()),window.addEventListener("wheel",n=>{this.locked&&Math.abs(n.deltaY)>5&&(this.wheel=1)}),window.addEventListener("mousemove",n=>{this.locked&&(Math.abs(n.movementX)>600||Math.abs(n.movementY)>600||(this.mouseDX+=n.movementX,this.mouseDY+=n.movementY))}),document.addEventListener("pointerlockchange",()=>{this.locked=document.pointerLockElement===t,this.locked||this.down.clear()})}press(t){t===this.binds.leanL?this.leanLast=-1:t===this.binds.leanR&&(this.leanLast=1),this.pressed.add(t),this.onKey?.(t)}held(t){return this.down.has(this.binds[t])}hit(t){return this.pressed.has(this.binds[t])}resetToggles(){this.crouchOn=this.adsOn=!1,this.leanOn=0}requestLock(){try{const t=this.el.requestPointerLock({unadjustedMovement:!0});t&&t.catch&&t.catch(()=>this.el.requestPointerLock())}catch{this.el.requestPointerLock()}}sample(){const t=this.modes;t.crouchToggle&&this.hit("crouch")&&(this.crouchOn=!this.crouchOn),t.adsToggle&&this.hit("ads")&&(this.adsOn=!this.adsOn),t.leanToggle&&(this.hit("leanL")&&(this.leanOn=this.leanOn===-1?0:-1),this.hit("leanR")&&(this.leanOn=this.leanOn===1?0:1));const e=(this.held("forward")?1:0)-(this.held("back")?1:0),n=this.held("leanL"),s=this.held("leanR"),r=n&&s?this.leanLast||0:s?1:n?-1:0,a={fwd:e,right:(this.held("right")?1:0)-(this.held("left")?1:0),sprint:t.autoSprint?e>0:this.held("sprint"),crouch:t.crouchToggle?this.crouchOn:this.held("crouch"),crouchPressed:this.hit("crouch"),jumpPressed:this.hit("jump"),firePressed:this.hit("fire"),fireHeld:this.held("fire"),ads:t.adsToggle?this.adsOn:this.held("ads"),reloadPressed:this.hit("reload"),dashPressed:this.hit("dash"),weaponSlot:this.hit("weapon1")?0:this.hit("weapon2")?1:this.wheel?2:-1,lean:t.leanToggle?this.leanOn:r,lookX:this.mouseDX,lookY:this.mouseDY};return this.pressed.clear(),this.wheel=0,this.mouseDX=this.mouseDY=0,a}}function yv(){try{const t=new URLSearchParams(location.search).get("lang");if(t==="en"||t==="tr")return t;const e=localStorage.getItem("gozcu.lang");if(e==="en"||e==="tr")return e}catch{}return(document.referrer||"").includes("/en/")?"en":(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en"}let jt=yv();function uu(i){jt=i,document.documentElement.lang=i;try{localStorage.setItem("gozcu.lang",i)}catch{}}const pt=(i,t)=>jt==="tr"?i:t,du=(()=>{try{const i=new URLSearchParams(location.search).get("api");if(i&&/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(i))return i}catch{}return"https://api.kheshig.studio"})();async function Sv(i){const t=await fetch(`${du}/v1/scores?game=nobetci&mode=${encodeURIComponent(i)}`),e=await t.json();if(!t.ok||!e.ok)throw new Error(e.message||"hata");return e.scores}async function bv(i){const t=await fetch(`${du}/v1/scores`,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({game:"nobetci",...i})}),e=await t.json().catch(()=>({}));if(!t.ok||!e.ok)throw new Error(e.message||"Gönderilemedi.");return e.rank}function dc(){try{return localStorage.getItem("gozcu.isim")||""}catch{return""}}function wv(i){try{localStorage.setItem("gozcu.isim",i)}catch{}}const K=i=>document.getElementById(i),fu={all:{wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!0},tactical:{wallrun:!1,dash:!1,slide:!1,slideHop:!1,lean:!0},cod:{wallrun:!1,dash:!1,slide:!0,slideHop:!1,lean:!1},movement:{wallrun:!0,dash:!0,slide:!0,slideHop:!0,lean:!1}};function pu(i){const t=rl.find(e=>e.id===i.sensGame)||rl[0];return t.yaw===0?.0022*i.sensNum:t.yaw*i.sensNum*Math.PI/180}function Ev(){const i={sensGame:"raw",sensNum:1,dpi:800,adsMul:.6,mech:{...fu.all},modes:{crouchToggle:!1,adsToggle:!1,leanToggle:!1,autoSprint:!1},learn:"normal",mode:"classic",w1:"rifle",w2:"shotgun",ch:{color:"#16150f",size:9,gap:6,thick:2,dot:!1,dynamic:!0,outline:!0},fov:103,volume:.7,shake:1,live:!0,look:"ink",quality:"high",scale:1,fps:!1,map:"avlu",difficulty:"normal"};try{const t=JSON.parse(localStorage.getItem("gozcu.ayar")||"{}");return typeof t.sens=="number"&&t.sensNum===void 0&&(t.sensNum=t.sens),t.fov!==void 0&&t.fov<90&&t.mech===void 0&&(t.fov=103),delete t.sens,{...i,...t,mech:{...i.mech,...t.mech||{}},modes:{...i.modes,...t.modes||{}},ch:{...i.ch,...t.ch||{}}}}catch{return i}}function nn(i){try{localStorage.setItem("gozcu.ayar",JSON.stringify(i))}catch{}}class Tv{constructor(t,e){this.brain=t,this.settings=e,this.hitT=0,this.dmgT=0,this.msgT=0,this.liveT=0,this.onPlay=()=>{},this.onResume=()=>{},this.onSettings=()=>{},this.onReset=()=>{},this.onMenu=()=>{},this.fillSelects=()=>{},this.pending=null,this.lastSent="",this.input=null,this.applyTexts(),K("btn-play").onclick=()=>this.onPlay(),K("btn-again").onclick=()=>this.onPlay(),K("btn-notebook").onclick=()=>this.openNotebook(),K("btn-notebook2").onclick=()=>this.openNotebook(),K("btn-settings").onclick=()=>this.show("settings",!0),K("btn-lang").onclick=()=>{uu(jt==="tr"?"en":"tr"),this.applyTexts(),K("set-sensgame").options[0].textContent=pt("Nöbetçi (kendi)","Nöbetçi (native)")},K("nb-close").onclick=()=>this.show("notebook",!1),K("set-close").onclick=()=>this.show("settings",!1),K("btn-menu").onclick=()=>this.onMenu(),K("pause").onclick=()=>this.onResume(),K("nb-reset").onclick=()=>{confirm(pt("Nöbetçi seni unutacak. Emin misin?","The Sentinel will forget you. Are you sure?"))&&(this.onReset(),this.renderNotebook())};const n=(v,C,N)=>{const T=K(v);T.value=String(this.settings[C]);const D=K(v+"-v");D.textContent=N(Number(T.value)),T.oninput=()=>{this.settings[C]=Number(T.value),D.textContent=N(Number(T.value)),nn(this.settings),this.onSettings(this.settings)}};n("set-fov","fov",v=>`${v}°`),n("set-adsmul","adsMul",v=>`×${v.toFixed(2)}`);const s=K("set-sensgame");s.innerHTML=rl.map(v=>`<option value="${v.id}">${v.id==="raw"?pt("Nöbetçi (kendi)","Nöbetçi (native)"):v.name}</option>`).join(""),s.value=this.settings.sensGame;const r=K("set-sensnum"),a=K("set-dpi");r.value=String(this.settings.sensNum),a.value=String(this.settings.dpi);const o=()=>{const v=pu(this.settings),C=2*Math.PI/v/Math.max(1,this.settings.dpi)*2.54;K("set-cm").textContent=`${C.toFixed(1)} cm/360°`,K("set-sens-info").textContent=`${(v*180/Math.PI).toFixed(4)}°/${pt("sayım","count")}`},l=()=>{this.settings.sensGame=s.value;const v=Number(r.value);v>0&&(this.settings.sensNum=v);const C=Number(a.value);C>=100&&(this.settings.dpi=C),o(),nn(this.settings),this.onSettings(this.settings)};s.onchange=l,r.oninput=l,a.oninput=l,o();const h=["wallrun","dash","slide","slideHop","lean"],c=["crouchToggle","adsToggle","leanToggle","autoSprint"],u=()=>{for(const v of h)K("mech-"+v).checked=this.settings.mech[v];for(const v of c)K("mode-"+v).checked=this.settings.modes[v]};for(const v of h)K("mech-"+v).onchange=C=>{this.settings.mech[v]=C.target.checked,nn(this.settings),this.onSettings(this.settings),this.renderControlsList()};for(const v of c)K("mode-"+v).onchange=C=>{this.settings.modes[v]=C.target.checked,nn(this.settings),this.onSettings(this.settings)};document.querySelectorAll("[data-preset]").forEach(v=>{v.onclick=()=>{this.settings.mech={...fu[v.dataset.preset]},u(),nn(this.settings),this.onSettings(this.settings),this.renderControlsList()}}),u();const f=K("set-learn");f.value=this.settings.learn,f.onchange=()=>{this.settings.learn=f.value,nn(this.settings),this.onSettings(this.settings)};const p=()=>{nn(this.settings),this.applyCrosshair()},g=K("ch-color");g.value=this.settings.ch.color,g.onchange=()=>{this.settings.ch.color=g.value,p()};for(const v of["size","gap","thick"]){const C=K("ch-"+v);C.value=String(this.settings.ch[v]),K("ch-"+v+"-v").textContent=`${C.value}px`,C.oninput=()=>{this.settings.ch[v]=Number(C.value),K("ch-"+v+"-v").textContent=`${C.value}px`,p()}}for(const v of["dot","dynamic","outline"]){const C=K("ch-"+v);C.checked=this.settings.ch[v],C.onchange=()=>{this.settings.ch[v]=C.checked,p()}}this.applyCrosshair();const _=()=>{document.fullscreenElement?document.exitFullscreen().catch(()=>{}):document.documentElement.requestFullscreen?.({navigationUI:"hide"}).catch(()=>{})};for(const v of["btn-fs","btn-fs2"])K(v).onclick=C=>{C.stopPropagation(),_()};document.addEventListener("fullscreenchange",()=>this.applyTexts()),K("btn-set2").onclick=v=>{v.stopPropagation(),this.show("settings",!0)},K("btn-keys").onclick=()=>this.openKeys(),K("btn-keys2").onclick=v=>{v.stopPropagation(),this.openKeys()},K("keys-close").onclick=()=>{this.input&&(this.input.capture=null),this.show("keys",!1),this.renderControlsList()},n("set-vol","volume",v=>`${Math.round(v*100)}%`),n("set-shake","shake",v=>v<=0?pt("Kapalı","Off"):`${Math.round(v*100)}%`),n("set-scale","scale",v=>`${Math.round(v*100)}%`);const m=(v,C)=>{const N=K(v);N.checked=this.settings[C],N.onchange=()=>{this.settings[C]=N.checked,nn(this.settings),this.onSettings(this.settings)}};m("set-live","live"),m("set-fps","fps");const d=K("set-look");d.value=this.settings.look,d.onchange=()=>{this.settings.look=d.value,this.applyCrosshair(),nn(this.settings),this.onSettings(this.settings)};const y=K("set-quality");y.value=this.settings.quality,y.onchange=()=>{this.settings.quality=y.value,nn(this.settings),this.onSettings(this.settings)};const b=(v,C)=>{const N=K(v),T=()=>N.querySelectorAll("button").forEach(D=>D.classList.toggle("on",D.dataset.v===this.settings[C]));N.querySelectorAll("button").forEach(D=>{D.onclick=()=>{this.settings[C]=D.dataset.v,nn(this.settings),T(),this.applyTexts(),this.onSettings(this.settings)}}),T()};b("seg-map","map"),K("btn-board").onclick=()=>this.openBoard("streak"),K("board-close").onclick=()=>this.show("board",!1),document.querySelectorAll("#board-tabs button").forEach(v=>v.onclick=()=>this.openBoard(v.dataset.mode)),K("end-send").onclick=()=>this.sendScore(),K("end-name").addEventListener("keydown",v=>{v.stopPropagation(),v.code==="Enter"&&this.sendScore()}),this.tabify();const M=()=>{for(const v of["board","keys","settings","notebook"])if(!K(v).classList.contains("hidden"))return v==="keys"&&this.input&&(this.input.capture=null),this.show(v,!1),v==="keys"&&this.renderControlsList(),!0;return!1};for(const v of["board","keys","settings","notebook"])K(v).addEventListener("mousedown",C=>{C.target===K(v)&&M()});window.addEventListener("keydown",v=>{this.input?.capture||(v.code==="Escape"&&M(),(v.code==="Enter"||v.code==="NumpadEnter")&&!K("menu").classList.contains("hidden")&&!this.anyModal()&&!(document.activeElement instanceof HTMLButtonElement||document.activeElement instanceof HTMLSelectElement)&&this.onPlay())});const I=K("sel-mode"),A=K("sel-w1"),R=K("sel-w2"),L=()=>{const v=ou();I.innerHTML=el.map(D=>`<option value="${D.id}">${jt==="tr"?D.tr:D.en}${D.endless&&v[D.id]?` · ${pt("rekor","best")} ${v[D.id]}`:""}</option>`).join("");const C=sa.map(D=>`<option value="${D}">${jt==="tr"?ti[D].tr:ti[D].en}</option>`).join("");A.innerHTML=C,R.innerHTML=C,I.value=this.settings.mode,A.value=this.settings.w1,R.value=this.settings.w2;const N=el.find(D=>D.id===this.settings.mode);K("mode-desc").textContent=jt==="tr"?N.dtr:N.den;const T=this.settings.mode==="rotation";A.disabled=R.disabled=T};this.fillSelects=L;const x=()=>{this.settings.mode=I.value,this.settings.w1=A.value,this.settings.w2=R.value,this.settings.w2===this.settings.w1&&(this.settings.w2=sa.find(v=>v!==this.settings.w1)),nn(this.settings),L()};I.onchange=A.onchange=R.onchange=x,L(),b("seg-diff","difficulty")}applyCrosshair(){const t=this.settings.ch,e=K("crosshair");e.style.setProperty("--len",`${t.size}px`),e.style.setProperty("--th",`${t.thick}px`),e.style.setProperty("--col",t.color==="#16150f"&&this.settings.look==="tactical"?"#f6f2e8":t.color),e.style.setProperty("--ol",t.outline?t.color==="#ffffff"?"0 0 0 1px rgba(22,21,15,0.8)":"0 0 0 1px rgba(243,240,232,0.8)":"none"),e.classList.toggle("dot",t.dot)}async openBoard(t){this.show("board",!0),document.querySelectorAll("#board-tabs button").forEach(n=>n.classList.toggle("on",n.dataset.mode===t));const e=K("board-list");e.innerHTML=`<li class="muted">${pt("Yükleniyor…","Loading…")}</li>`;try{const n=await Sv(t),s=dc(),r=l=>Ki[l]?jt==="tr"?Ki[l].tr:Ki[l].en:l,a=l=>l==="easy"?pt("kolay","easy"):l==="hard"?pt("zor","hard"):l==="normal"?pt("normal","normal"):l,o=l=>l.replace(/[&<>"']/g,h=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[h]);e.innerHTML=n.length?n.map((l,h)=>`<li class="${l.name===s?"me":""}"><span class="rk">${h+1}.</span><span>${o(l.name)}</span><span class="meta">${o(r(l.map))} · ${o(a(l.diff))}</span><span class="sc">${l.score}</span></li>`).join(""):`<li class="muted">${pt("Henüz skor yok. İlk sen ol.","No scores yet. Be the first.")}</li>`}catch{e.innerHTML=`<li class="muted">${pt("Skor tablosuna bağlanılamadı.","Couldn't reach the leaderboard.")}</li>`}}async sendScore(){const t=this.pending;if(!t)return;const e=K("end-name").value.trim(),n=K("end-msg");if(e.length<2){n.className="end-msg",n.textContent=pt("En az 2 karakterlik bir isim yaz.","Enter a name of at least 2 characters.");return}const s=`${t.mode}:${t.score}:${e}`;if(s!==this.lastSent){wv(e),K("end-send").disabled=!0,n.className="end-msg",n.textContent=pt("Gönderiliyor…","Sending…");try{const r=await bv({...t,name:e});this.lastSent=s,n.className="end-msg ok",n.textContent=pt(`Gönderildi: ${r}. sıradasın.`,`Submitted: you're #${r}.`)}catch(r){n.className="end-msg",n.textContent=r.message||pt("Gönderilemedi.","Couldn't submit."),K("end-send").disabled=!1}}}prepareSubmit(t,e,n){const s=!!t&&t.endless&&t.score>0;if(this.show("end-submit",s),!s){this.pending=null;return}this.pending={mode:t.mode,score:t.score,map:e,diff:n};const r=K("end-name");r.value=dc(),r.placeholder=pt("isim","name"),K("end-send").disabled=!1,K("end-msg").className="end-msg",K("end-msg").textContent=""}anyModal(){return["board","keys","settings","notebook"].some(t=>!K(t).classList.contains("hidden"))}tabify(){const t=document.querySelector("#settings .modal-box");if(!t||t.querySelector(".tabs"))return;const e=t.querySelector(".nb-head"),n=[];let s=null;for(const a of Array.from(t.children))a!==e&&(a.tagName==="H3"&&(s=document.createElement("div"),s.className="tab-pane",n.push(s)),s&&s.appendChild(a));const r=document.createElement("div");r.className="tabs",e.after(r),n.forEach((a,o)=>{t.appendChild(a);const l=a.querySelector("h3"),h=document.createElement("button");h.dataset.tr=l.dataset.tr,h.dataset.en=l.dataset.en,h.textContent=l.textContent,h.onclick=()=>{n.forEach((c,u)=>c.classList.toggle("hidden",u!==o)),r.querySelectorAll("button").forEach((c,u)=>c.classList.toggle("on",u===o))},r.appendChild(h),o>0?a.classList.add("hidden"):h.classList.add("on")})}setInput(t){this.input=t,K("keys-reset").onclick=()=>{t.binds=hu(),uc(t.binds),this.renderKeys()},this.renderControlsList()}openKeys(){this.renderKeys(),this.show("keys",!0)}renderKeys(){const t=this.input;if(!t)return;const e={};for(const s of la)e[t.binds[s.id]]=(e[t.binds[s.id]]||0)+1;const n=K("keys-list");n.innerHTML=la.map(s=>`<div class="keyrow"><span>${jt==="tr"?s.tr:s.en}</span><button class="keybtn ${e[t.binds[s.id]]>1?"dup":""}" data-act="${s.id}">${no(t.binds[s.id],jt)}</button></div>`).join(""),n.querySelectorAll(".keybtn").forEach(s=>{s.onclick=r=>{r.stopPropagation(),s.classList.add("wait"),s.textContent=pt("tuşa bas…","press a key…"),setTimeout(()=>{t.capture=a=>{a!=="Escape"&&(t.binds[s.dataset.act]=a,uc(t.binds)),this.renderKeys(),this.renderControlsList()}},0)}})}renderControlsList(){const t=this.input;if(!t)return;const e=t.binds,n=a=>no(e[a],jt),s=this.settings.mech;K("dash-key").textContent=n("dash");const r=[[`${n("forward")}${n("left")}${n("back")}${n("right")}`,"hareket","move"],[n("sprint"),"koş","sprint"],[n("crouch"),s.slide?"eğil / koşarken kay":"eğil",s.slide?"crouch / slide":"crouch"],[n("jump"),s.wallrun?"zıpla · duvardan sıçra":"zıpla",s.wallrun?"jump · wall-jump":"jump"],[`${n("fire")} / ${n("ads")}`,"ateş / nişan","fire / aim"],[`${n("weapon1")} / ${n("weapon2")}`,"tüfek / pompalı","rifle / shotgun"],[n("reload"),"doldur","reload"],[n("panel"),"Nöbetçi göstergesi","Sentinel panel"]];s.dash&&r.splice(4,0,[n("dash"),"atılma (dash)","dash"]),s.lean&&r.splice(4,0,[`${n("leanL")} / ${n("leanR")}`,"sola / sağa yat","lean left / right"]),K("controls-list").innerHTML=r.map(a=>`<div><kbd>${a[0]}</kbd> <span>${jt==="tr"?a[1]:a[2]}</span></div>`).join("")}damageNumber(t,e,n,s,r){const a=t.clone().project(e);if(a.z>1)return;const o=document.createElement("div");o.className="dn"+(r?" kill":s?" head":""),o.textContent=String(n),o.style.left=`${(a.x+1)/2*100+(Math.random()-.5)*3}%`,o.style.top=`${(1-a.y)/2*100}%`,K("dmgnums").appendChild(o),setTimeout(()=>o.remove(),850)}applyTexts(){document.querySelectorAll("[data-tr]").forEach(s=>{s.textContent=jt==="tr"?s.dataset.tr:s.dataset.en}),K("btn-lang").textContent=jt==="tr"?"EN":"TR",this.fillSelects();const t=!!document.fullscreenElement;document.querySelectorAll(".fs-btn").forEach(s=>s.textContent=t?pt("Tam ekrandan çık","Exit fullscreen"):pt("Tam ekran","Fullscreen")),this.renderControlsList(),document.title=pt("Nöbetçi — Kheshig Studio","Nöbetçi (Sentinel) — Kheshig Studio");const e=Ki[this.settings.map];K("map-desc").textContent=jt==="tr"?e.descTr:e.descEn;const n=this.brain.d.rounds;K("menu-memory").textContent=n>0?pt(`Nöbetçi seni ${n} rauntluk deneyimle hatırlıyor.`,`The Sentinel remembers ${n} rounds against you.`):pt("Nöbetçi seni henüz tanımıyor.","The Sentinel doesn't know you yet.")}show(t,e){K(t).classList.toggle("hidden",!e)}screen(t){this.show("menu",t==="menu"),this.show("hud",t==="hud"),this.show("end",t==="end"),this.show("card",!1),this.show("pause",!1),t==="menu"&&this.applyTexts()}pause(t){this.show("pause",t)}countdown(t){const e=K("center-msg");t>0?(e.textContent=String(t),e.className="center-msg big",this.msgT=1.1):(e.textContent=pt("BAŞLA","GO"),e.className="center-msg big",this.msgT=.6)}roundStart(t){this.show("card",!1);const e=K("center-sub");e.textContent=pt(`RAUNT ${t}`,`ROUND ${t}`),e.classList.remove("hidden"),setTimeout(()=>e.classList.add("hidden"),2600)}hitMarker(t,e){const n=K("hitmarker");n.className="hitmarker",n.offsetWidth,n.className="hitmarker on"+(t?" kill":e?" head":""),this.hitT=t?.6:e?.22:.17}damaged(t){const e=K("dmg");e.style.transform=`translate(-50%,-50%) rotate(${-t*180/Math.PI}deg)`,e.classList.add("on"),this.dmgT=.9,K("vignette").classList.add("on"),setTimeout(()=>K("vignette").classList.remove("on"),140)}roundEnd(t){const e=K("card"),n=t.playerWon===!0?pt("RAUNDU ALDIN","ROUND WON"):t.playerWon===!1?pt("NÖBETÇİ ALDI","THE SENTINEL TAKES IT"):pt("BERABERE","DRAW"),s=t.reason==="time"?pt("Süre doldu","Time's up"):"",r=ns[t.tactic],a=_i[t.lane];let o="";t.insights.length?o=`<div class="card-ins-h">${pt("Nöbetçi şunu fark etti","The Sentinel noticed")}</div>`+t.insights.map(l=>`<div class="ins"><div class="ins-o">${jt==="tr"?l.tr:l.en}</div><div class="ins-r">→ ${jt==="tr"?l.rtr:l.ren}</div></div>`).join(""):o=`<div class="card-ins-h muted">${pt("Nöbetçi izlemeye devam ediyor…","The Sentinel keeps watching…")}</div>`,e.innerHTML=`
      <div class="card-title ${t.playerWon===!1?"red":""}">${n}</div>
      <div class="card-score"><span>${pt("Sen","You")} ${t.pScore}</span><span class="dash">—</span><span>${t.bScore} ${pt("Nöbetçi","Sentinel")}</span></div>
      ${s?`<div class="card-reason">${s}</div>`:""}
      ${t.death?`<div class="death">${pt("Seni","It hit you from")} <b>${t.death.dist.toFixed(0)} m</b>${pt("'den","")} ${t.death.head?pt("<b>kafandan</b> vurdu","<b>in the head</b>"):pt("vurdu","")}${t.death.predConf>.25?` · ${pt("hareketini tahmin ediyordu","it was predicting your move")}: <b>${t.death.predV<-.15?"←":t.death.predV>.15?"→":"■"} %${Math.round(t.death.predConf*100)}</b>`:""}${t.death.botHp>0?` · ${pt("Nöbetçi'nin canı","its health")}: ${Math.ceil(t.death.botHp)}`:""}</div>`:""}
      <div class="card-tac">${pt("Bu raunt denediği taktik","Tactic it tried")}: <b>${jt==="tr"?r.tr:r.en}</b> · ${jt==="tr"?a.tr:a.en}</div>
      ${o}`,setTimeout(()=>this.show("card",!0),650)}matchEnd(t,e,n,s,r){this.screen("end"),K("end-title").textContent=r&&r.endless?r.newRecord?pt("Yeni rekor!","New record!"):pt("Seri bitti","Run over"):t?pt("Nöbetçi'yi yendin","You beat the Sentinel"):pt("Nöbetçi kazandı","The Sentinel wins"),K("end-title").className="end-title"+(t?"":" red");const a=e.pShots?Math.round(e.pHits/e.pShots*100):0,o=e.bShots?Math.round(e.bHits/e.bShots*100):0,h=e.roundsBotHitRate.map(c=>Math.round(c*100)).map((c,u)=>`<div class="rb"><div class="rb-bar" style="height:${Math.max(2,c)}%"></div><div class="rb-l">${u+1}</div></div>`).join("");K("end-body").innerHTML=`
      ${r&&r.endless?`<div class="end-score">${r.score} ${pt("raunt","rounds")}</div>${r.newRecord?`<div class="record">${pt("YENİ REKOR","NEW RECORD")}</div>`:`<div class="record muted">${pt("rekor","best")}: ${r.best}</div>`}`:`<div class="end-score">${n} — ${s}</div>`}
      <div class="end-grid">
        <div><b>%${a}</b><span>${pt("senin isabetin","your accuracy")}</span></div>
        <div><b>${e.pHeads}</b><span>${pt("göze isabet","eye shots")}</span></div>
        <div><b>%${o}</b><span>${pt("Nöbetçi'nin isabeti","Sentinel accuracy")}</span></div>
      </div>
      <div class="end-sub">${pt("Nöbetçi'nin raunt raunt isabeti","Sentinel accuracy per round")}</div>
      <div class="rbars">${h}</div>`}modeBadge(t){const e=K("mode-badge");e.textContent=t,e.classList.toggle("hidden",!t)}frame(t,e,n,s,r,a,o){K("hp-fill").style.width=`${Math.max(0,e.hpPct)}%`,K("hp-num").textContent=String(Math.max(0,Math.ceil(e.hp))),K("ammo").textContent=e.gun.reloading?pt("DOLDURUYOR","RELOADING"):`${e.gun.ammo} / ${e.gun.mag}`,K("slot-0").classList.toggle("on",e.cur===0),K("slot-1").classList.toggle("on",e.cur===1);const l=_=>e.guns[_]?jt==="tr"?e.guns[_].def.tr.toLocaleUpperCase("tr"):e.guns[_].def.en.toUpperCase():"";K("slot-0-n").textContent=l(0),K("slot-1-n").textContent=l(1),K("slot-1").classList.toggle("hidden",e.guns.length<2),this.show("scope",!!e.gun.def.scope&&e.ads>.85&&e.alive),this.show("dash",e.mech.dash);const h=1-e.dashCd/_t.dashCooldown;K("dash-fill").style.width=`${Math.round(Math.max(0,Math.min(1,h))*100)}%`,K("dash-fill").parentElement.classList.toggle("ready",h>=1),K("ammo").classList.toggle("low",!e.gun.reloading&&e.gun.ammo<=3),K("score-p").textContent=String(r),K("score-b").textContent=String(a);const c=Math.max(0,mi.roundTime-s);K("timer").textContent=`${Math.floor(c/60)}:${String(Math.floor(c%60)).padStart(2,"0")}`;const u=this.settings.ch,f=u.gap+(u.dynamic?e.spread()*6:0),p=K("crosshair");p.style.setProperty("--gap",`${f}px`);const g=`rotate(${(-e.roll).toFixed(4)}rad)`;if(p.style.transform=g,K("hitmarker").style.transform=g,p.style.opacity=String(Math.max(0,1-e.ads*1.6)*(e.sprinting?.25:1)),this.hitT-=t,this.hitT<=0&&(K("hitmarker").className="hitmarker"),this.dmgT-=t,this.dmgT<=0&&K("dmg").classList.remove("on"),this.msgT-=t,this.msgT<=0&&(K("center-msg").className="center-msg"),K("lowhp").style.opacity=String(e.alive?Math.max(0,(45-e.hpPct)/45)*.8:.9),this.show("live",o),this.liveT-=t,o&&this.liveT<=0){this.liveT=.12;const _=this.brain.predictNext(),m=this.brain.knowledge(),d=this.brain.skill(),y=xi.map(M=>`<div class="lp-sym"><div class="lp-g">${Hs[M]}</div><div class="lp-b"><i style="height:${Math.round(_.p[M]*100)}%"></i></div></div>`).join(""),b=ns[n.tactic];K("live").innerHTML=`
        <div class="lv-h"><span class="eye-dot ${n.sees?"on":""}"></span>${pt("NÖBETÇİ","SENTINEL")}</div>
        <div class="lv-row"><span>${pt("Taktik","Tactic")}</span><b>${jt==="tr"?b.tr:b.en} · ${jt==="tr"?_i[n.lane].tr:_i[n.lane].en}</b></div>
        <div class="lv-row"><span>${pt("Şu an","Now")}</span><b>${n.intentLabel(jt)}</b></div>
        <div class="lv-row"><span>${pt("Sonraki hareketin","Your next move")}</span><b>${pt("güven","conf.")} %${Math.round(_.conf*100)}</b></div>
        <div class="lp">${y}</div>
        <div class="lv-row"><span>${pt("Öğrendiği","Learned")}</span><div class="meter"><i style="width:${Math.round(m*100)}%"></i></div></div>
        <div class="lv-row"><span>${pt("Ustalık","Skill")}</span><div class="meter red"><i style="width:${Math.round(d*100)}%"></i></div></div>
        <div class="lv-k">${this.input?no(this.input.binds.panel,jt):"G"}: ${pt("göstergeyi gizle","hide panel")}</div>`}}openNotebook(){this.renderNotebook(),this.show("notebook",!0)}renderNotebook(){const t=this.brain,e=t.insights();K("nb-list").innerHTML=e.length?e.map(a=>`<li><div>${jt==="tr"?a.tr:a.en}</div><div class="ins-r">→ ${jt==="tr"?a.rtr:a.ren}</div></li>`).join(""):`<li class="muted">${pt("Henüz bir şey yazmadı. Biraz oyna; seni izliyor.","Nothing written yet. Play a little — it's watching.")}</li>`;const n=t.lanePred(),s=t.laneTotal();K("nb-lanes").innerHTML=["W","C","E"].map(a=>`<div class="nb-bar"><span>${jt==="tr"?_i[a].tr:_i[a].en}</span><div class="meter"><i style="width:${s?Math.round(n[a]*100):0}%"></i></div></div>`).join("");const r=xi.map(a=>{const o=t.symShare(a);return`<div class="nb-sym"><b>${Hs[a]}</b><div class="meter"><i style="width:${Math.round(o.share*100)}%"></i></div></div>`}).join("");K("nb-syms").innerHTML=r,K("nb-tac").innerHTML=Zr.map(a=>{const o=t.tacticMean(a);return`<div class="nb-bar"><span>${jt==="tr"?ns[a].tr:ns[a].en}</span><div class="meter red"><i style="width:${Math.round(o*100)}%"></i></div></div>`}).join(""),K("nb-meta").textContent=pt(`${Ki[t.mapId].tr} haritası · ${t.d.rounds} raunt · ${t.d.matches} maç · Sen ${t.d.pWins} – ${t.d.bWins} Nöbetçi · ustalık %${Math.round(t.skill()*100)}`,`${Ki[t.mapId].en} map · ${t.d.rounds} rounds · ${t.d.matches} matches · You ${t.d.pWins} – ${t.d.bWins} Sentinel · skill ${Math.round(t.skill()*100)}%`),this.drawMap(K("nb-map"))}drawMap(t){const e=t.getContext("2d"),n=t.width,s=Ai.half,r=n/(2*s);e.fillStyle="#f3f0e8",e.fillRect(0,0,n,n);const a=this.brain.m.heat,o=be*be,l=new Float32Array(o);let h=0;for(let u=0;u<o;u++)l[u]=a[u]+a[o+u]+a[2*o+u],h=Math.max(h,l[u]);for(let u=0;u<o;u++){if(l[u]<=0||h<=0)continue;const f=Math.pow(l[u]/h,.6)*.75;e.fillStyle=`rgba(138,15,11,${f.toFixed(3)})`;const p=u%be*fn*r,g=Math.floor(u/be)*fn*r;e.fillRect(p,g,fn*r+.5,fn*r+.5)}for(const u of Ys)u.style!=="wall"&&(e.fillStyle=u.style==="low"?"rgba(22,21,15,0.35)":u.style==="plat"?"rgba(22,21,15,0.16)":"#16150f",e.fillRect((u.min.x+s)*r,(u.min.z+s)*r,(u.max.x-u.min.x)*r,(u.max.z-u.min.z)*r));const c=this.brain.m.contacts;for(let u=0;u<c.length;u++){if(c[u]<.6)continue;const f=(u%be+.5)*fn*r,p=(Math.floor(u/be)+.5)*fn*r;e.strokeStyle="#16150f",e.lineWidth=1.5,e.beginPath(),e.arc(f,p,3+Math.min(9,c[u]*2),0,Math.PI*2),e.stroke()}e.strokeStyle="#16150f",e.lineWidth=2,e.strokeRect(1,1,n-2,n-2),e.fillStyle="#16150f",e.font="11px ui-monospace, monospace",e.fillText(pt("Nöbetçi","Sentinel"),n/2-18,14),e.fillText(pt("Sen","You"),n/2-10,n-6)}}uu(jt);const Dl=document.getElementById("c"),$s=new URLSearchParams(location.search),mu=$s.has("debug"),Ci=new nv;$s.has("fresh")&&Ci.reset();const Te=new fv(Dl),Qs=new pv,Ve=new Mv(Dl),ue=Ev(),Se=new Tv(Ci,ue);Se.setInput(Ve);let ha=ue.live;const St=new _v(Ci,Te,Qs,{hitMarker:(i,t)=>Se.hitMarker(i,t),damageNumber:(i,t,e,n)=>Se.damageNumber(i,Te.camera,t,e,n),damaged:i=>Se.damaged(i),roundStart:i=>Se.roundStart(i),countdown:i=>Se.countdown(i),roundEnd:i=>Se.roundEnd(i),matchEnd:(i,t,e)=>{Se.matchEnd(i,t,St.pScore,St.bScore,e),Se.prepareSubmit(e,St.map,ue.difficulty),Se.fillSelects(),document.pointerLockElement&&document.exitPointerLock()}}),Av={easy:-.2,normal:0,hard:.22};function gu(){St.player.sens=pu(ue),St.player.adsSensMul=ue.adsMul,St.player.mech={...ue.mech},St.bot.mech={...ue.mech},Ve.modes={...ue.modes},Ci.learnSpeed=ue.learn,Te.baseFov=ue.fov,Qs.setVolume(ue.volume),Te.shakeMul=ue.shake??1,ha=ue.live,Ci.diffOffset=Av[ue.difficulty]??0,Te.setLook(ue.look),Te.setQuality(ue.quality,ue.scale),document.getElementById("fps").classList.toggle("hidden",!ue.fps),St.phase==="menu"&&St.map!==ue.map&&(St.setMap(ue.map),Mu())}Se.onSettings=gu;function vu(){Te.resize(window.innerWidth,window.innerHeight)}window.addEventListener("resize",vu);vu();let wi=mu&&$s.get("auto")?$s.get("auto"):"";Se.onPlay=()=>{Qs.unlock(),Se.screen("hud"),Ve.resetToggles(),St.startMatch(ue.map,ue.mode,[ue.w1,ue.w2]),wi||Ve.requestLock()};Se.onResume=()=>{Qs.unlock(),Ve.requestLock()};Se.onReset=()=>Ci.reset();Se.onMenu=()=>{St.phase="menu",Se.screen("menu")};Ve.onKey=i=>{i===Ve.binds.panel&&(St.phase==="live"||St.phase==="countdown"||St.phase==="roundEnd")&&(ha=!ha)};const zs=()=>St.phase==="countdown"||St.phase==="live"||St.phase==="roundEnd";Dl.addEventListener("click",()=>{zs()&&!Ve.locked&&!wi&&Ve.requestLock()});let fc=0,io=0,so=0,ro=0,di=[],ao=0,al=$s.get("lane")||"W";function _u(i){const t=cu(),e=St.player,n=St.bot;if(St.phase!=="live"||!e.alive)return t;const s=e.eye,r=n.headCenter(),a=n.alive&&sn(s,r);if(io=a?io+i:0,a&&io>.32){const o=new w().subVectors(r,s);o.y-=.35,so+=((Math.random()-.5)*.09-so)*Math.min(1,i*3);const l=Math.atan2(-o.x,-o.z)+so,h=Math.atan2(o.y,Math.hypot(o.x,o.z));let c=l-e.yaw;for(;c>Math.PI;)c-=2*Math.PI;for(;c<-Math.PI;)c+=2*Math.PI;e.yaw+=c*Math.min(1,i*7),e.pitch+=(h-e.pitch)*Math.min(1,i*7),fc+=i;const u=wi;u==="LR"?t.right=Math.floor(fc/.45)%2===0?-1:1:u==="L"?t.right=-1:u==="R"&&(t.right=1),ro-=i,Math.abs(c)<.05&&(t.fireHeld=!0,ro<=0&&(t.firePressed=!0,ro=.28)),t.ads=!0}else{if(ao-=i,ao<=0){ao=1;const o=al==="W"?-16:al==="E"?16:0,l=e.pos.z>10.5?new w(o,0,10):e.pos.z>2?new w(o,0,-2):n.pos.clone();di=iu(e.pos,l)}for(;di.length&&Math.hypot(di[0].x-e.pos.x,di[0].z-e.pos.z)<.6;)di.shift();if(di.length){const o=di[0];let h=Math.atan2(-(o.x-e.pos.x),-(o.z-e.pos.z))-e.yaw;for(;h>Math.PI;)h-=2*Math.PI;for(;h<-Math.PI;)h+=2*Math.PI;e.yaw+=h*Math.min(1,i*8),e.pitch*=.9,t.fwd=1}}return t}let ts=0;const oo=new w,lo=new w;let ho=0,pc=performance.now(),Br=0,Hr=0,ol=0;function xu(i){requestAnimationFrame(xu);let t=(i-pc)/1e3;pc=i,t>.1&&(t=.1),Br+=t,Hr++,Br>.5&&(ol=Hr/Br,Br=0,Hr=0);const e=zs()&&!Ve.locked&&!wi;if(ho=e?ho+t:0,Se.pause(ho>.3),e)ts=0,Ve.sample(),oo.copy(St.player.eye),lo.copy(St.bot.pos);else{ts+=t;let a=!0;const o=ts>=Dn?Ve.sample():cu();for(;ts>=Dn;){oo.copy(St.player.eye),lo.copy(St.bot.pos);const l=wi?_u(Dn):a?o:{...o,lookX:0,lookY:0,firePressed:!1,jumpPressed:!1,crouchPressed:!1,reloadPressed:!1};St.step(Dn,l),ts-=Dn,a=!1}}const n=St.player,s=1-ts/Dn;Te.eyeLag.subVectors(oo,n.eye).multiplyScalar(s),Te.botLag.subVectors(lo,St.bot.pos).multiplyScalar(s),Te.eyeLag.length()>.5&&Te.eyeLag.set(0,0,0),Te.botLag.length()>.5&&Te.botLag.set(0,0,0);const r=wi||e?0:n.lookScale();if(Te.lookYaw=-Ve.mouseDX*r,Te.lookPitch=-Ve.mouseDY*r,zs()&&!n.alive&&St.bot.alive){const a=St.bot.headCenter(),o=n.eye,l=Math.atan2(-(a.x-o.x),-(a.z-o.z)),h=Math.atan2(a.y-o.y,Math.hypot(a.x-o.x,a.z-o.z));let c=l-n.yaw;for(;c>Math.PI;)c-=2*Math.PI;for(;c<-Math.PI;)c+=2*Math.PI;n.yaw+=c*Math.min(1,t*4),n.pitch+=(h-n.pitch)*Math.min(1,t*4)}if(ue.fps&&Hr===0&&(document.getElementById("fps").textContent=`${Math.round(ol)} FPS`),Te.syncCamera(n,t,i/1e3),Te.updateGun(n,t),Te.updateBot(St.bot,t*St.timeScale),Qs.listener(n.eye,n.yaw),zs()){Se.frame(t,n,St.bot,St.roundT,St.pScore,St.bScore,ha);const a=St.mode;Se.modeBadge(a==="streak"?jt==="tr"?`SERİ ${St.pScore}`:`STREAK ${St.pScore}`:a==="lives"?`${"♥".repeat(Math.max(0,St.lives))}${"♡".repeat(Math.max(0,3-St.lives))} · ${St.pScore}`:a==="oneshot"?jt==="tr"?"TEK MERMİ":"ONE SHOT":a==="rotation"?jt==="tr"?St.player.gun.def.tr.toLocaleUpperCase("tr"):St.player.gun.def.en.toUpperCase():"")}Te.render(t*(zs()?St.timeScale:1))}requestAnimationFrame(xu);function Mu(){St.player.reset(),St.bot.reset(0),St.player.pos.set(0,0,21),St.player.pitch=-.05}St.setMap(ue.map);Mu();gu();mu&&(window.__gozcu={game:St,brain:Ci,view:Te,ui:Se,input:Ve,get fps(){return ol},setAuto(i,t){wi=i,t&&(al=t)},ff(i){const t=Math.round(i/Dn);for(let e=0;e<t&&!(St.phase==="matchEnd"||St.phase==="menu");e++)St.step(Dn,_u(Dn));return{phase:St.phase,round:St.round,p:St.pScore,b:St.bScore}}});
