(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jc="171",_u=0,kl=1,xu=2,BA=1,vu=2,ei=3,bi=0,qe=1,vn=2,Si=0,Us=1,ic=2,Ol=3,Gl=4,yu=5,Wi=100,Cu=101,Iu=102,Mu=103,Su=104,wu=200,Bu=201,bu=202,Tu=203,sc=204,rc=205,Ru=206,Du=207,Lu=208,Uu=209,Pu=210,Qu=211,Fu=212,Nu=213,ku=214,oc=0,ac=1,cc=2,Gs=3,lc=4,hc=5,Ac=6,dc=7,bA=0,Ou=1,Gu=2,wi=0,zu=1,Hu=2,Vu=3,TA=4,Wu=5,qu=6,Xu=7,RA=300,Ki=301,zs=302,uc=303,fc=304,ta=306,Hs=1e3,Ci=1001,pc=1002,sn=1003,Yu=1004,Yr=1005,en=1006,Aa=1007,Dn=1008,Pe=1009,DA=1010,LA=1011,Tr=1012,tl=1013,$i=1014,je=1015,Ln=1016,el=1017,nl=1018,Vs=1020,UA=35902,PA=1021,QA=1022,Ne=1023,FA=1024,NA=1025,Ps=1026,Ws=1027,si=1028,il=1029,Xi=1030,sl=1031,rl=1033,Ro=33776,_r=33777,Do=33778,xr=33779,Qo=35840,gc=35841,Fo=35842,mc=35843,No=36196,ko=37492,Oo=37496,Rr=37808,Ec=37809,_c=37810,xc=37811,Dr=37812,vc=37813,yc=37814,Cc=37815,Ic=37816,Mc=37817,Sc=37818,wc=37819,Bc=37820,bc=37821,vr=36492,Tc=36494,Go=36495,kA=36283,Rc=36284,Dc=36285,Lc=36286,Ju=3200,Ku=3201,ol=0,$u=1,kn="",Se="srgb",Zi="srgb-linear",zo="linear",de="srgb",rs=7680,zl=519,Zu=512,ju=513,tf=514,OA=515,ef=516,nf=517,sf=518,rf=519,Uc=35044,Hl="300 es",ri=2e3,Ho=2001;class Ks{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ze=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],da=Math.PI/180,Pc=180/Math.PI;function ai(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ze[i&255]+ze[i>>8&255]+ze[i>>16&255]+ze[i>>24&255]+"-"+ze[t&255]+ze[t>>8&255]+"-"+ze[t>>16&15|64]+ze[t>>24&255]+"-"+ze[e&63|128]+ze[e>>8&255]+"-"+ze[e>>16&255]+ze[e>>24&255]+ze[n&255]+ze[n>>8&255]+ze[n>>16&255]+ze[n>>24&255]).toLowerCase()}function Jt(i,t,e){return Math.max(t,Math.min(e,i))}function of(i,t){return(i%t+t)%t}function ua(i,t,e){return(1-e)*i+e*t}function On(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ue(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class et{constructor(t=0,e=0){et.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,s,r,o,a,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],A=n[7],u=n[2],d=n[5],f=n[8],m=s[0],g=s[3],p=s[6],I=s[1],y=s[4],E=s[7],b=s[2],w=s[5],B=s[8];return r[0]=o*m+a*I+c*b,r[3]=o*g+a*y+c*w,r[6]=o*p+a*E+c*B,r[1]=l*m+h*I+A*b,r[4]=l*g+h*y+A*w,r[7]=l*p+h*E+A*B,r[2]=u*m+d*I+f*b,r[5]=u*g+d*y+f*w,r[8]=u*p+d*E+f*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],A=h*o-a*l,u=a*c-h*r,d=l*r-o*c,f=e*A+n*u+s*d;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/f;return t[0]=A*m,t[1]=(s*l-h*n)*m,t[2]=(a*n-s*o)*m,t[3]=u*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=d*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(fa.makeScale(t,e)),this}rotate(t){return this.premultiply(fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const fa=new Ht;function GA(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function af(){const i=Vo("canvas");return i.style.display="block",i}const Vl={};function Ss(i){i in Vl||(Vl[i]=!0,console.warn(i))}function cf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function lf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function hf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wl=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ql=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Af(){const i={enabled:!0,workingColorSpace:Zi,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===de&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===de&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===kn?zo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Zi]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:Wl,fromXYZ:ql,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Se},outputColorSpaceConfig:{drawingBufferColorSpace:Se}},[Se]:{primaries:t,whitePoint:n,transfer:de,toXYZ:Wl,fromXYZ:ql,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Se}}}),i}const ie=Af();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let os;class df{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{os===void 0&&(os=Vo("canvas")),os.width=t.width,os.height=t.height;const n=os.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=os}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Vo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ci(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let uf=0;class zA{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=ai(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(pa(s[o].image)):r.push(pa(s[o]))}else r=pa(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function pa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?df.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ff=0;class ke extends Ks{constructor(t=ke.DEFAULT_IMAGE,e=ke.DEFAULT_MAPPING,n=Ci,s=Ci,r=en,o=Dn,a=Ne,c=Pe,l=ke.DEFAULT_ANISOTROPY,h=kn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=ai(),this.name="",this.source=new zA(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new et(0,0),this.repeat=new et(1,1),this.center=new et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==RA)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Hs:t.x=t.x-Math.floor(t.x);break;case Ci:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Hs:t.y=t.y-Math.floor(t.y);break;case Ci:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ke.DEFAULT_IMAGE=null;ke.DEFAULT_MAPPING=RA;ke.DEFAULT_ANISOTROPY=1;class se{constructor(t=0,e=0,n=0,s=1){se.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],A=c[8],u=c[1],d=c[5],f=c[9],m=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(A-m)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(A+m)<.1&&Math.abs(f+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,E=(d+1)/2,b=(p+1)/2,w=(h+u)/4,B=(A+m)/4,T=(f+g)/4;return y>E&&y>b?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=w/n,r=B/n):E>b?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=T/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=B/r,s=T/r),this.set(n,s,r,e),this}let I=Math.sqrt((g-f)*(g-f)+(A-m)*(A-m)+(u-h)*(u-h));return Math.abs(I)<.001&&(I=1),this.x=(g-f)/I,this.y=(A-m)/I,this.z=(u-h)/I,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pf extends Ks{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:en,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ke(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new zA(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ji extends pf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class HA extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class VA extends ke{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=sn,this.minFilter=sn,this.wrapR=Ci,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ns{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],A=n[s+3];const u=r[o+0],d=r[o+1],f=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=A;return}if(a===1){t[e+0]=u,t[e+1]=d,t[e+2]=f,t[e+3]=m;return}if(A!==m||c!==u||l!==d||h!==f){let g=1-a;const p=c*u+l*d+h*f+A*m,I=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const b=Math.sqrt(y),w=Math.atan2(b,p*I);g=Math.sin(g*w)/b,a=Math.sin(a*w)/b}const E=a*I;if(c=c*g+u*E,l=l*g+d*E,h=h*g+f*E,A=A*g+m*E,g===1-a){const b=1/Math.sqrt(c*c+l*l+h*h+A*A);c*=b,l*=b,h*=b,A*=b}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=A}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],A=r[o],u=r[o+1],d=r[o+2],f=r[o+3];return t[e]=a*f+h*A+c*d-l*u,t[e+1]=c*f+h*u+l*A-a*d,t[e+2]=l*f+h*d+a*u-c*A,t[e+3]=h*f-a*A-c*u-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),A=a(r/2),u=c(n/2),d=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=u*h*A+l*d*f,this._y=l*d*A-u*h*f,this._z=l*h*f+u*d*A,this._w=l*h*A-u*d*f;break;case"YXZ":this._x=u*h*A+l*d*f,this._y=l*d*A-u*h*f,this._z=l*h*f-u*d*A,this._w=l*h*A+u*d*f;break;case"ZXY":this._x=u*h*A-l*d*f,this._y=l*d*A+u*h*f,this._z=l*h*f+u*d*A,this._w=l*h*A-u*d*f;break;case"ZYX":this._x=u*h*A-l*d*f,this._y=l*d*A+u*h*f,this._z=l*h*f-u*d*A,this._w=l*h*A+u*d*f;break;case"YZX":this._x=u*h*A+l*d*f,this._y=l*d*A+u*h*f,this._z=l*h*f-u*d*A,this._w=l*h*A-u*d*f;break;case"XZY":this._x=u*h*A-l*d*f,this._y=l*d*A-u*h*f,this._z=l*h*f+u*d*A,this._w=l*h*A+u*d*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],A=e[10],u=n+a+A;if(u>0){const d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(o-s)*d}else if(n>a&&n>A){const d=2*Math.sqrt(1+n-a-A);this._w=(h-c)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+l)/d}else if(a>A){const d=2*Math.sqrt(1+a-n-A);this._w=(r-l)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(c+h)/d}else{const d=2*Math.sqrt(1+A-n-a);this._w=(o-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const d=1-e;return this._w=d*o+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),A=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*A+this._w*u,this._x=n*A+this._x*u,this._y=s*A+this._y*u,this._z=r*A+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Xl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Xl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),A=2*(r*n-o*e);return this.x=e+c*l+o*A-a*h,this.y=n+c*h+a*l-r*A,this.z=s+c*A+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ga=new R,Xl=new ns;class is{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(wn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(wn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=wn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,wn):wn.fromBufferAttribute(r,o),wn.applyMatrix4(t.matrixWorld),this.expandByPoint(wn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Jr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jr.copy(n.boundingBox)),Jr.applyMatrix4(t.matrixWorld),this.union(Jr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,wn),wn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(nr),Kr.subVectors(this.max,nr),as.subVectors(t.a,nr),cs.subVectors(t.b,nr),ls.subVectors(t.c,nr),di.subVectors(cs,as),ui.subVectors(ls,cs),Pi.subVectors(as,ls);let e=[0,-di.z,di.y,0,-ui.z,ui.y,0,-Pi.z,Pi.y,di.z,0,-di.x,ui.z,0,-ui.x,Pi.z,0,-Pi.x,-di.y,di.x,0,-ui.y,ui.x,0,-Pi.y,Pi.x,0];return!ma(e,as,cs,ls,Kr)||(e=[1,0,0,0,1,0,0,0,1],!ma(e,as,cs,ls,Kr))?!1:($r.crossVectors(di,ui),e=[$r.x,$r.y,$r.z],ma(e,as,cs,ls,Kr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,wn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(wn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Xn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Xn=[new R,new R,new R,new R,new R,new R,new R,new R],wn=new R,Jr=new is,as=new R,cs=new R,ls=new R,di=new R,ui=new R,Pi=new R,nr=new R,Kr=new R,$r=new R,Qi=new R;function ma(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Qi.fromArray(i,r);const a=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),c=t.dot(Qi),l=e.dot(Qi),h=n.dot(Qi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const gf=new is,ir=new R,Ea=new R;class $s{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):gf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ir.subVectors(t,this.center);const e=ir.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ir,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ea.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ir.copy(t.center).add(Ea)),this.expandByPoint(ir.copy(t.center).sub(Ea))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Yn=new R,_a=new R,Zr=new R,fi=new R,xa=new R,jr=new R,va=new R;class WA{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Yn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Yn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Yn.copy(this.origin).addScaledVector(this.direction,e),Yn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){_a.copy(t).add(e).multiplyScalar(.5),Zr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(_a);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Zr),a=fi.dot(this.direction),c=-fi.dot(Zr),l=fi.lengthSq(),h=Math.abs(1-o*o);let A,u,d,f;if(h>0)if(A=o*c-a,u=o*a-c,f=r*h,A>=0)if(u>=-f)if(u<=f){const m=1/h;A*=m,u*=m,d=A*(A+o*u+2*a)+u*(o*A+u+2*c)+l}else u=r,A=Math.max(0,-(o*u+a)),d=-A*A+u*(u+2*c)+l;else u=-r,A=Math.max(0,-(o*u+a)),d=-A*A+u*(u+2*c)+l;else u<=-f?(A=Math.max(0,-(-o*r+a)),u=A>0?-r:Math.min(Math.max(-r,-c),r),d=-A*A+u*(u+2*c)+l):u<=f?(A=0,u=Math.min(Math.max(-r,-c),r),d=u*(u+2*c)+l):(A=Math.max(0,-(o*r+a)),u=A>0?r:Math.min(Math.max(-r,-c),r),d=-A*A+u*(u+2*c)+l);else u=o>0?-r:r,A=Math.max(0,-(o*u+a)),d=-A*A+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,A),s&&s.copy(_a).addScaledVector(Zr,u),d}intersectSphere(t,e){Yn.subVectors(t.center,this.origin);const n=Yn.dot(this.direction),s=Yn.dot(Yn)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,A=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),A>=0?(a=(t.min.z-u.z)*A,c=(t.max.z-u.z)*A):(a=(t.max.z-u.z)*A,c=(t.min.z-u.z)*A),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Yn)!==null}intersectTriangle(t,e,n,s,r){xa.subVectors(e,t),jr.subVectors(n,t),va.crossVectors(xa,jr);let o=this.direction.dot(va),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);const c=a*this.direction.dot(jr.crossVectors(fi,jr));if(c<0)return null;const l=a*this.direction.dot(xa.cross(fi));if(l<0||c+l>o)return null;const h=-a*fi.dot(va);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class re{constructor(t,e,n,s,r,o,a,c,l,h,A,u,d,f,m,g){re.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,A,u,d,f,m,g)}set(t,e,n,s,r,o,a,c,l,h,A,u,d,f,m,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=A,p[14]=u,p[3]=d,p[7]=f,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new re().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/hs.setFromMatrixColumn(t,0).length(),r=1/hs.setFromMatrixColumn(t,1).length(),o=1/hs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),A=Math.sin(r);if(t.order==="XYZ"){const u=o*h,d=o*A,f=a*h,m=a*A;e[0]=c*h,e[4]=-c*A,e[8]=l,e[1]=d+f*l,e[5]=u-m*l,e[9]=-a*c,e[2]=m-u*l,e[6]=f+d*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,d=c*A,f=l*h,m=l*A;e[0]=u+m*a,e[4]=f*a-d,e[8]=o*l,e[1]=o*A,e[5]=o*h,e[9]=-a,e[2]=d*a-f,e[6]=m+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,d=c*A,f=l*h,m=l*A;e[0]=u-m*a,e[4]=-o*A,e[8]=f+d*a,e[1]=d+f*a,e[5]=o*h,e[9]=m-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,d=o*A,f=a*h,m=a*A;e[0]=c*h,e[4]=f*l-d,e[8]=u*l+m,e[1]=c*A,e[5]=m*l+u,e[9]=d*l-f,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,d=o*l,f=a*c,m=a*l;e[0]=c*h,e[4]=m-u*A,e[8]=f*A+d,e[1]=A,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=d*A+f,e[10]=u-m*A}else if(t.order==="XZY"){const u=o*c,d=o*l,f=a*c,m=a*l;e[0]=c*h,e[4]=-A,e[8]=l*h,e[1]=u*A+m,e[5]=o*h,e[9]=d*A-f,e[2]=f*A-d,e[6]=a*h,e[10]=m*A+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,Ef)}lookAt(t,e,n){const s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),pi.crossVectors(n,on),pi.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),pi.crossVectors(n,on)),pi.normalize(),to.crossVectors(on,pi),s[0]=pi.x,s[4]=to.x,s[8]=on.x,s[1]=pi.y,s[5]=to.y,s[9]=on.y,s[2]=pi.z,s[6]=to.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],A=n[5],u=n[9],d=n[13],f=n[2],m=n[6],g=n[10],p=n[14],I=n[3],y=n[7],E=n[11],b=n[15],w=s[0],B=s[4],T=s[8],v=s[12],x=s[1],L=s[5],q=s[9],U=s[13],P=s[2],N=s[6],O=s[10],H=s[14],G=s[3],j=s[7],ct=s[11],dt=s[15];return r[0]=o*w+a*x+c*P+l*G,r[4]=o*B+a*L+c*N+l*j,r[8]=o*T+a*q+c*O+l*ct,r[12]=o*v+a*U+c*H+l*dt,r[1]=h*w+A*x+u*P+d*G,r[5]=h*B+A*L+u*N+d*j,r[9]=h*T+A*q+u*O+d*ct,r[13]=h*v+A*U+u*H+d*dt,r[2]=f*w+m*x+g*P+p*G,r[6]=f*B+m*L+g*N+p*j,r[10]=f*T+m*q+g*O+p*ct,r[14]=f*v+m*U+g*H+p*dt,r[3]=I*w+y*x+E*P+b*G,r[7]=I*B+y*L+E*N+b*j,r[11]=I*T+y*q+E*O+b*ct,r[15]=I*v+y*U+E*H+b*dt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],A=t[6],u=t[10],d=t[14],f=t[3],m=t[7],g=t[11],p=t[15];return f*(+r*c*A-s*l*A-r*a*u+n*l*u+s*a*d-n*c*d)+m*(+e*c*d-e*l*u+r*o*u-s*o*d+s*l*h-r*c*h)+g*(+e*l*A-e*a*d-r*o*A+n*o*d+r*a*h-n*l*h)+p*(-s*a*h-e*c*A+e*a*u+s*o*A-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],A=t[9],u=t[10],d=t[11],f=t[12],m=t[13],g=t[14],p=t[15],I=A*g*l-m*u*l+m*c*d-a*g*d-A*c*p+a*u*p,y=f*u*l-h*g*l-f*c*d+o*g*d+h*c*p-o*u*p,E=h*m*l-f*A*l+f*a*d-o*m*d-h*a*p+o*A*p,b=f*A*c-h*m*c-f*a*u+o*m*u+h*a*g-o*A*g,w=e*I+n*y+s*E+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/w;return t[0]=I*B,t[1]=(m*u*r-A*g*r-m*s*d+n*g*d+A*s*p-n*u*p)*B,t[2]=(a*g*r-m*c*r+m*s*l-n*g*l-a*s*p+n*c*p)*B,t[3]=(A*c*r-a*u*r-A*s*l+n*u*l+a*s*d-n*c*d)*B,t[4]=y*B,t[5]=(h*g*r-f*u*r+f*s*d-e*g*d-h*s*p+e*u*p)*B,t[6]=(f*c*r-o*g*r-f*s*l+e*g*l+o*s*p-e*c*p)*B,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*d+e*c*d)*B,t[8]=E*B,t[9]=(f*A*r-h*m*r-f*n*d+e*m*d+h*n*p-e*A*p)*B,t[10]=(o*m*r-f*a*r+f*n*l-e*m*l-o*n*p+e*a*p)*B,t[11]=(h*a*r-o*A*r-h*n*l+e*A*l+o*n*d-e*a*d)*B,t[12]=b*B,t[13]=(h*m*s-f*A*s+f*n*u-e*m*u-h*n*g+e*A*g)*B,t[14]=(f*a*s-o*m*s-f*n*c+e*m*c+o*n*g-e*a*g)*B,t[15]=(o*A*s-h*a*s+h*n*c-e*A*c-o*n*u+e*a*u)*B,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,A=a+a,u=r*l,d=r*h,f=r*A,m=o*h,g=o*A,p=a*A,I=c*l,y=c*h,E=c*A,b=n.x,w=n.y,B=n.z;return s[0]=(1-(m+p))*b,s[1]=(d+E)*b,s[2]=(f-y)*b,s[3]=0,s[4]=(d-E)*w,s[5]=(1-(u+p))*w,s[6]=(g+I)*w,s[7]=0,s[8]=(f+y)*B,s[9]=(g-I)*B,s[10]=(1-(u+m))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=hs.set(s[0],s[1],s[2]).length();const o=hs.set(s[4],s[5],s[6]).length(),a=hs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Bn.copy(this);const l=1/r,h=1/o,A=1/a;return Bn.elements[0]*=l,Bn.elements[1]*=l,Bn.elements[2]*=l,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=A,Bn.elements[9]*=A,Bn.elements[10]*=A,e.setFromRotationMatrix(Bn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ri){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),A=(e+t)/(e-t),u=(n+s)/(n-s);let d,f;if(a===ri)d=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(a===Ho)d=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=A,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ri){const c=this.elements,l=1/(e-t),h=1/(n-s),A=1/(o-r),u=(e+t)*l,d=(n+s)*h;let f,m;if(a===ri)f=(o+r)*A,m=-2*A;else if(a===Ho)f=r*A,m=-1*A;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=m,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const hs=new R,Bn=new re,mf=new R(0,0,0),Ef=new R(1,1,1),pi=new R,to=new R,on=new R,Yl=new re,Jl=new ns;class In{constructor(t=0,e=0,n=0,s=In.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],A=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-A,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-A,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Jt(A,-1,1)),Math.abs(A)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-A,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Yl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Yl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Jl.setFromEuler(this),this.setFromQuaternion(Jl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class qA{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let _f=0;const Kl=new R,As=new ns,Jn=new re,eo=new R,sr=new R,xf=new R,vf=new ns,$l=new R(1,0,0),Zl=new R(0,1,0),jl=new R(0,0,1),th={type:"added"},yf={type:"removed"},ds={type:"childadded",child:null},ya={type:"childremoved",child:null};class Te extends Ks{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=ai(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new R,e=new In,n=new ns,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new re},normalMatrix:{value:new Ht}}),this.matrix=new re,this.matrixWorld=new re,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qA,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.multiply(As),this}rotateOnWorldAxis(t,e){return As.setFromAxisAngle(t,e),this.quaternion.premultiply(As),this}rotateX(t){return this.rotateOnAxis($l,t)}rotateY(t){return this.rotateOnAxis(Zl,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return Kl.copy(t).applyQuaternion(this.quaternion),this.position.add(Kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis($l,t)}translateY(t){return this.translateOnAxis(Zl,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?eo.copy(t):eo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),sr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Jn.lookAt(sr,eo,this.up):Jn.lookAt(eo,sr,this.up),this.quaternion.setFromRotationMatrix(Jn),s&&(Jn.extractRotation(s.matrixWorld),As.setFromRotationMatrix(Jn),this.quaternion.premultiply(As.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(th),ds.child=t,this.dispatchEvent(ds),ds.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(yf),ya.child=t,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(th),ds.child=t,this.dispatchEvent(ds),ds.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,t,xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sr,vf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const A=c[l];r(t.shapes,A)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),A=o(t.shapes),u=o(t.skeletons),d=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),A.length>0&&(n.shapes=A),u.length>0&&(n.skeletons=u),d.length>0&&(n.animations=d),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Te.DEFAULT_UP=new R(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const bn=new R,Kn=new R,Ca=new R,$n=new R,us=new R,fs=new R,eh=new R,Ia=new R,Ma=new R,Sa=new R,wa=new se,Ba=new se,ba=new se;class yn{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),bn.subVectors(t,e),s.cross(bn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){bn.subVectors(s,e),Kn.subVectors(n,e),Ca.subVectors(t,e);const o=bn.dot(bn),a=bn.dot(Kn),c=bn.dot(Ca),l=Kn.dot(Kn),h=Kn.dot(Ca),A=o*l-a*a;if(A===0)return r.set(0,0,0),null;const u=1/A,d=(l*c-a*h)*u,f=(o*h-a*c)*u;return r.set(1-d-f,f,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return wa.setScalar(0),Ba.setScalar(0),ba.setScalar(0),wa.fromBufferAttribute(t,e),Ba.fromBufferAttribute(t,n),ba.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(wa,r.x),o.addScaledVector(Ba,r.y),o.addScaledVector(ba,r.z),o}static isFrontFacing(t,e,n,s){return bn.subVectors(n,e),Kn.subVectors(t,e),bn.cross(Kn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return bn.subVectors(this.c,this.b),Kn.subVectors(this.a,this.b),bn.cross(Kn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return yn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return yn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return yn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return yn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return yn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;us.subVectors(s,n),fs.subVectors(r,n),Ia.subVectors(t,n);const c=us.dot(Ia),l=fs.dot(Ia);if(c<=0&&l<=0)return e.copy(n);Ma.subVectors(t,s);const h=us.dot(Ma),A=fs.dot(Ma);if(h>=0&&A<=h)return e.copy(s);const u=c*A-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(us,o);Sa.subVectors(t,r);const d=us.dot(Sa),f=fs.dot(Sa);if(f>=0&&d<=f)return e.copy(r);const m=d*l-c*f;if(m<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(fs,a);const g=h*f-d*A;if(g<=0&&A-h>=0&&d-f>=0)return eh.subVectors(r,s),a=(A-h)/(A-h+(d-f)),e.copy(s).addScaledVector(eh,a);const p=1/(g+m+u);return o=m*p,a=u*p,e.copy(n).addScaledVector(us,o).addScaledVector(fs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const XA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},no={h:0,s:0,l:0};function Ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Se){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ie.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ie.workingColorSpace){return this.r=t,this.g=e,this.b=n,ie.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ie.workingColorSpace){if(t=of(t,1),e=Jt(e,0,1),n=Jt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ta(o,r,t+1/3),this.g=Ta(o,r,t),this.b=Ta(o,r,t-1/3)}return ie.toWorkingColorSpace(this,s),this}setStyle(t,e=Se){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Se){const n=XA[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Se){return ie.fromWorkingColorSpace(He.copy(this),t),Math.round(Jt(He.r*255,0,255))*65536+Math.round(Jt(He.g*255,0,255))*256+Math.round(Jt(He.b*255,0,255))}getHexString(t=Se){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ie.workingColorSpace){ie.fromWorkingColorSpace(He.copy(this),e);const n=He.r,s=He.g,r=He.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const A=o-a;switch(l=h<=.5?A/(o+a):A/(2-o-a),o){case n:c=(s-r)/A+(s<r?6:0);break;case s:c=(r-n)/A+2;break;case r:c=(n-s)/A+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ie.workingColorSpace){return ie.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Se){ie.fromWorkingColorSpace(He.copy(this),t);const e=He.r,n=He.g,s=He.b;return t!==Se?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(no);const n=ua(gi.h,no.h,e),s=ua(gi.s,no.s,e),r=ua(gi.l,no.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Ut;Ut.NAMES=XA;let Cf=0;class Ri extends Ks{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=ai(),this.name="",this.type="Material",this.blending=Us,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=Wi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Gs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=rs,this.stencilZFail=rs,this.stencilZPass=rs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==Wi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Gs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==rs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==rs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==rs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class li extends Ri{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=bA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Me=new R,io=new et;class Ce{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Uc,this.updateRanges=[],this.gpuType=je,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)io.fromBufferAttribute(this,e),io.applyMatrix3(t),this.setXY(e,io.x,io.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=On(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=On(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=On(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=On(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Uc&&(t.usage=this.usage),t}}class YA extends Ce{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class JA extends Ce{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class oe extends Ce{constructor(t,e,n){super(new Float32Array(t),e,n)}}let If=0;const En=new re,Ra=new Te,ps=new R,an=new is,rr=new is,Ue=new R;class Le extends Ks{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ai(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(GA(t)?JA:YA)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return En.makeRotationFromQuaternion(t),this.applyMatrix4(En),this}rotateX(t){return En.makeRotationX(t),this.applyMatrix4(En),this}rotateY(t){return En.makeRotationY(t),this.applyMatrix4(En),this}rotateZ(t){return En.makeRotationZ(t),this.applyMatrix4(En),this}translate(t,e,n){return En.makeTranslation(t,e,n),this.applyMatrix4(En),this}scale(t,e,n){return En.makeScale(t,e,n),this.applyMatrix4(En),this}lookAt(t){return Ra.lookAt(t),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ps).negate(),this.translate(ps.x,ps.y,ps.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new oe(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];an.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,an.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,an.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(an.min),this.boundingBox.expandByPoint(an.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(an.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];rr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ue.addVectors(an.min,rr.min),an.expandByPoint(Ue),Ue.addVectors(an.max,rr.max),an.expandByPoint(Ue)):(an.expandByPoint(rr.min),an.expandByPoint(rr.max))}an.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ue.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ue));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ue.fromBufferAttribute(a,l),c&&(ps.fromBufferAttribute(t,l),Ue.add(ps)),s=Math.max(s,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ce(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<n.count;T++)a[T]=new R,c[T]=new R;const l=new R,h=new R,A=new R,u=new et,d=new et,f=new et,m=new R,g=new R;function p(T,v,x){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,v),A.fromBufferAttribute(n,x),u.fromBufferAttribute(r,T),d.fromBufferAttribute(r,v),f.fromBufferAttribute(r,x),h.sub(l),A.sub(l),d.sub(u),f.sub(u);const L=1/(d.x*f.y-f.x*d.y);isFinite(L)&&(m.copy(h).multiplyScalar(f.y).addScaledVector(A,-d.y).multiplyScalar(L),g.copy(A).multiplyScalar(d.x).addScaledVector(h,-f.x).multiplyScalar(L),a[T].add(m),a[v].add(m),a[x].add(m),c[T].add(g),c[v].add(g),c[x].add(g))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let T=0,v=I.length;T<v;++T){const x=I[T],L=x.start,q=x.count;for(let U=L,P=L+q;U<P;U+=3)p(t.getX(U+0),t.getX(U+1),t.getX(U+2))}const y=new R,E=new R,b=new R,w=new R;function B(T){b.fromBufferAttribute(s,T),w.copy(b);const v=a[T];y.copy(v),y.sub(b.multiplyScalar(b.dot(v))).normalize(),E.crossVectors(w,v);const L=E.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,L)}for(let T=0,v=I.length;T<v;++T){const x=I[T],L=x.start,q=x.count;for(let U=L,P=L+q;U<P;U+=3)B(t.getX(U+0)),B(t.getX(U+1)),B(t.getX(U+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ce(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,d=n.count;u<d;u++)n.setXYZ(u,0,0,0);const s=new R,r=new R,o=new R,a=new R,c=new R,l=new R,h=new R,A=new R;if(t)for(let u=0,d=t.count;u<d;u+=3){const f=t.getX(u+0),m=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),A.subVectors(s,r),h.cross(A),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,A=a.normalized,u=new l.constructor(c.length*h);let d=0,f=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?d=c[m]*a.data.stride+a.offset:d=c[m]*h;for(let p=0;p<h;p++)u[f++]=l[d++]}return new Ce(u,h,A)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Le,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,A=l.length;h<A;h++){const u=l[h],d=t(u,n);c.push(d)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let A=0,u=l.length;A<u;A++){const d=l[A];h.push(d.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],A=r[l];for(let u=0,d=A.length;u<d;u++)h.push(A[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const A=o[l];this.addGroup(A.start,A.count,A.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const nh=new re,Fi=new WA,so=new $s,ih=new R,ro=new R,oo=new R,ao=new R,Da=new R,co=new R,sh=new R,lo=new R;class Ot extends Te{constructor(t=new Le,e=new li){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){co.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],A=r[c];h!==0&&(Da.fromBufferAttribute(A,t),o?co.addScaledVector(Da,h):co.addScaledVector(Da.sub(e),h))}e.add(co)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(r),Fi.copy(t.ray).recast(t.near),!(so.containsPoint(Fi.origin)===!1&&(Fi.intersectSphere(so,ih)===null||Fi.origin.distanceToSquared(ih)>(t.far-t.near)**2))&&(nh.copy(r).invert(),Fi.copy(t.ray).applyMatrix4(nh),!(n.boundingBox!==null&&Fi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Fi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,A=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,m=u.length;f<m;f++){const g=u[f],p=o[g.materialIndex],I=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let E=I,b=y;E<b;E+=3){const w=a.getX(E),B=a.getX(E+1),T=a.getX(E+2);s=ho(this,p,t,n,l,h,A,w,B,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const f=Math.max(0,d.start),m=Math.min(a.count,d.start+d.count);for(let g=f,p=m;g<p;g+=3){const I=a.getX(g),y=a.getX(g+1),E=a.getX(g+2);s=ho(this,o,t,n,l,h,A,I,y,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,m=u.length;f<m;f++){const g=u[f],p=o[g.materialIndex],I=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let E=I,b=y;E<b;E+=3){const w=E,B=E+1,T=E+2;s=ho(this,p,t,n,l,h,A,w,B,T),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const f=Math.max(0,d.start),m=Math.min(c.count,d.start+d.count);for(let g=f,p=m;g<p;g+=3){const I=g,y=g+1,E=g+2;s=ho(this,o,t,n,l,h,A,I,y,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function Mf(i,t,e,n,s,r,o,a){let c;if(t.side===qe?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bi,a),c===null)return null;lo.copy(a),lo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(lo);return l<e.near||l>e.far?null:{distance:l,point:lo.clone(),object:i}}function ho(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,ro),i.getVertexPosition(c,oo),i.getVertexPosition(l,ao);const h=Mf(i,t,e,n,ro,oo,ao,sh);if(h){const A=new R;yn.getBarycoord(sh,ro,oo,ao,A),s&&(h.uv=yn.getInterpolatedAttribute(s,a,c,l,A,new et)),r&&(h.uv1=yn.getInterpolatedAttribute(r,a,c,l,A,new et)),o&&(h.normal=yn.getInterpolatedAttribute(o,a,c,l,A,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new R,materialIndex:0};yn.getNormal(ro,oo,ao,u.normal),h.face=u,h.barycoord=A}return h}class pn extends Le{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],A=[];let u=0,d=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new oe(l,3)),this.setAttribute("normal",new oe(h,3)),this.setAttribute("uv",new oe(A,2));function f(m,g,p,I,y,E,b,w,B,T,v){const x=E/B,L=b/T,q=E/2,U=b/2,P=w/2,N=B+1,O=T+1;let H=0,G=0;const j=new R;for(let ct=0;ct<O;ct++){const dt=ct*L-U;for(let bt=0;bt<N;bt++){const Vt=bt*x-q;j[m]=Vt*I,j[g]=dt*y,j[p]=P,l.push(j.x,j.y,j.z),j[m]=0,j[g]=0,j[p]=w>0?1:-1,h.push(j.x,j.y,j.z),A.push(bt/B),A.push(1-ct/T),H+=1}}for(let ct=0;ct<T;ct++)for(let dt=0;dt<B;dt++){const bt=u+dt+N*ct,Vt=u+dt+N*(ct+1),X=u+(dt+1)+N*(ct+1),st=u+(dt+1)+N*ct;c.push(bt,Vt,st),c.push(Vt,X,st),G+=6}a.addGroup(d,G,v),d+=G,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function qs(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){const t={};for(let e=0;e<i.length;e++){const n=qs(i[e]);for(const s in n)t[s]=n[s]}return t}function Sf(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function KA(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ie.workingColorSpace}const $A={clone:qs,merge:$e};var wf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Un extends Ri{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=wf,this.fragmentShader=Bf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qs(t.uniforms),this.uniformsGroups=Sf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class ZA extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new re,this.projectionMatrix=new re,this.projectionMatrixInverse=new re,this.coordinateSystem=ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new R,rh=new et,oh=new et;class un extends ZA{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(da*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pc*2*Math.atan(Math.tan(da*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,rh,oh),e.subVectors(oh,rh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(da*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const gs=-90,ms=1;class bf extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new un(gs,ms,t,e);s.layers=this.layers,this.add(s);const r=new un(gs,ms,t,e);r.layers=this.layers,this.add(r);const o=new un(gs,ms,t,e);o.layers=this.layers,this.add(o);const a=new un(gs,ms,t,e);a.layers=this.layers,this.add(a);const c=new un(gs,ms,t,e);c.layers=this.layers,this.add(c);const l=new un(gs,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ri)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ho)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,A=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(A,u,d),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class jA extends ke{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ki,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Tf extends ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jA(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:en}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new pn(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Si});r.uniforms.tEquirect.value=e;const o=new Ot(s,r),a=e.minFilter;return e.minFilter===Dn&&(e.minFilter=en),new bf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class al{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new al(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Rf extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Df{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Uc,this.updateRanges=[],this.version=0,this.uuid=ai()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ai()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ye=new R;class Wo{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=On(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=On(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=On(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=On(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=On(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),s=ue(s,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ce(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Wo(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Fs extends Ri{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Es;const or=new R,_s=new R,xs=new R,vs=new et,ar=new et,td=new re,Ao=new R,cr=new R,uo=new R,ah=new et,La=new et,ch=new et;class yr extends Te{constructor(t=new Fs){if(super(),this.isSprite=!0,this.type="Sprite",Es===void 0){Es=new Le;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Df(e,5);Es.setIndex([0,1,2,0,2,3]),Es.setAttribute("position",new Wo(n,3,0,!1)),Es.setAttribute("uv",new Wo(n,2,3,!1))}this.geometry=Es,this.material=t,this.center=new et(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),_s.setFromMatrixScale(this.matrixWorld),td.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),xs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&_s.multiplyScalar(-xs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;fo(Ao.set(-.5,-.5,0),xs,o,_s,s,r),fo(cr.set(.5,-.5,0),xs,o,_s,s,r),fo(uo.set(.5,.5,0),xs,o,_s,s,r),ah.set(0,0),La.set(1,0),ch.set(1,1);let a=t.ray.intersectTriangle(Ao,cr,uo,!1,or);if(a===null&&(fo(cr.set(-.5,.5,0),xs,o,_s,s,r),La.set(0,1),a=t.ray.intersectTriangle(Ao,uo,cr,!1,or),a===null))return;const c=t.ray.origin.distanceTo(or);c<t.near||c>t.far||e.push({distance:c,point:or.clone(),uv:yn.getInterpolation(or,Ao,cr,uo,ah,La,ch,new et),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function fo(i,t,e,n,s,r){vs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ar.x=r*vs.x-s*vs.y,ar.y=s*vs.x+r*vs.y):ar.copy(vs),i.copy(t),i.x+=ar.x,i.y+=ar.y,i.applyMatrix4(td)}class cl extends ke{constructor(t=null,e=1,n=1,s,r,o,a,c,l=sn,h=sn,A,u){super(null,o,a,c,l,h,s,r,A,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class lh extends Ce{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new re,hh=new re,po=[],Ah=new is,Lf=new re,lr=new Ot,hr=new $s;class dh extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new lh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Lf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Ah.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Ah)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),hr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(hr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(lr.geometry=this.geometry,lr.material=this.material,lr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),hr.copy(this.boundingSphere),hr.applyMatrix4(n),t.ray.intersectsSphere(hr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ys),hh.multiplyMatrices(n,ys),lr.matrixWorld=hh,lr.raycast(t,po);for(let o=0,a=po.length;o<a;o++){const c=po[o];c.instanceId=r,c.object=this,e.push(c)}po.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new lh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new cl(new Float32Array(s*this.count),s,this.count,si,je));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ua=new R,Uf=new R,Pf=new Ht;class zi{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ua.subVectors(n,e).cross(Uf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ua),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pf.getNormalMatrix(t),s=this.coplanarPoint(Ua).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ni=new $s,go=new R;class ll{constructor(t=new zi,e=new zi,n=new zi,s=new zi,r=new zi,o=new zi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ri){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],A=s[6],u=s[7],d=s[8],f=s[9],m=s[10],g=s[11],p=s[12],I=s[13],y=s[14],E=s[15];if(n[0].setComponents(c-r,u-l,g-d,E-p).normalize(),n[1].setComponents(c+r,u+l,g+d,E+p).normalize(),n[2].setComponents(c+o,u+h,g+f,E+I).normalize(),n[3].setComponents(c-o,u-h,g-f,E-I).normalize(),n[4].setComponents(c-a,u-A,g-m,E-y).normalize(),e===ri)n[5].setComponents(c+a,u+A,g+m,E+y).normalize();else if(e===Ho)n[5].setComponents(a,A,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ni.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ni.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ni)}intersectsSprite(t){return Ni.center.set(0,0,0),Ni.radius=.7071067811865476,Ni.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ni)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(go.x=s.normal.x>0?t.max.x:t.min.x,go.y=s.normal.y>0?t.max.y:t.min.y,go.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(go)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ed extends Ri{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const uh=new re,Qc=new WA,mo=new $s,Eo=new R;class Qf extends Te{constructor(t=new Le,e=new ed){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;uh.copy(s).invert(),Qc.copy(t.ray).applyMatrix4(uh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,A=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let f=u,m=d;f<m;f++){const g=l.getX(f);Eo.fromBufferAttribute(A,g),fh(Eo,g,c,s,t,e,this)}}else{const u=Math.max(0,o.start),d=Math.min(A.count,o.start+o.count);for(let f=u,m=d;f<m;f++)Eo.fromBufferAttribute(A,f),fh(Eo,f,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function fh(i,t,e,n,s,r,o){const a=Qc.distanceSqToPoint(i);if(a<e){const c=new R;Qc.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class te extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}class ea extends ke{constructor(t,e,n,s,r,o,a,c,l,h,A,u){super(null,o,a,c,l,h,s,r,A,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Ff extends ea{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Ci,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Nf extends ea{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ki),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class Zs extends ke{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class nd extends ke{constructor(t,e,n,s,r,o,a,c,l,h=Ps){if(h!==Ps&&h!==Ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ps&&(n=$i),n===void 0&&h===Ws&&(n=Vs),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:sn,this.minFilter=c!==void 0?c:sn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Wn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new et:new R);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,s=[],r=[],o=[],a=new R,c=new re;for(let d=0;d<=t;d++){const f=d/t;s[d]=this.getTangentAt(f,new R)}r[0]=new R,o[0]=new R;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),A=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),A<=l&&(l=A,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();const f=Math.acos(Jt(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(a,f))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Jt(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],d*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class hl extends Wn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new et){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),A=Math.sin(this.aRotation),u=c-this.aX,d=l-this.aY;c=u*h-d*A+this.aX,l=u*A+d*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class kf extends hl{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Al(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,A){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+A)+(c-a)/A;u*=h,d*=h,s(o,a,u,d)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const _o=new R,Pa=new Al,Qa=new Al,Fa=new Al;class kr extends Wn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(_o.subVectors(s[0],s[1]).add(s[0]),l=_o);const A=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(_o.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_o),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let f=Math.pow(l.distanceToSquared(A),d),m=Math.pow(A.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);m<1e-4&&(m=1),f<1e-4&&(f=m),g<1e-4&&(g=m),Pa.initNonuniformCatmullRom(l.x,A.x,u.x,h.x,f,m,g),Qa.initNonuniformCatmullRom(l.y,A.y,u.y,h.y,f,m,g),Fa.initNonuniformCatmullRom(l.z,A.z,u.z,h.z,f,m,g)}else this.curveType==="catmullrom"&&(Pa.initCatmullRom(l.x,A.x,u.x,h.x,this.tension),Qa.initCatmullRom(l.y,A.y,u.y,h.y,this.tension),Fa.initCatmullRom(l.z,A.z,u.z,h.z,this.tension));return n.set(Pa.calc(c),Qa.calc(c),Fa.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ph(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function Of(i,t){const e=1-i;return e*e*t}function Gf(i,t){return 2*(1-i)*i*t}function zf(i,t){return i*i*t}function Cr(i,t,e,n){return Of(i,t)+Gf(i,e)+zf(i,n)}function Hf(i,t){const e=1-i;return e*e*e*t}function Vf(i,t){const e=1-i;return 3*e*e*i*t}function Wf(i,t){return 3*(1-i)*i*i*t}function qf(i,t){return i*i*i*t}function Ir(i,t,e,n,s){return Hf(i,t)+Vf(i,e)+Wf(i,n)+qf(i,s)}class id extends Wn{constructor(t=new et,e=new et,n=new et,s=new et){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Xf extends Wn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ir(t,s.x,r.x,o.x,a.x),Ir(t,s.y,r.y,o.y,a.y),Ir(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class sd extends Wn{constructor(t=new et,e=new et){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new et){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new et){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yf extends Wn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class rd extends Wn{constructor(t=new et,e=new et,n=new et){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new et){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class od extends Wn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Cr(t,s.x,r.x,o.x),Cr(t,s.y,r.y,o.y),Cr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class ad extends Wn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new et){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],A=s[o>s.length-3?s.length-1:o+2];return n.set(ph(a,c.x,l.x,h.x,A.x),ph(a,c.y,l.y,h.y,A.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new et().fromArray(s))}return this}}var qo=Object.freeze({__proto__:null,ArcCurve:kf,CatmullRomCurve3:kr,CubicBezierCurve:id,CubicBezierCurve3:Xf,EllipseCurve:hl,LineCurve:sd,LineCurve3:Yf,QuadraticBezierCurve:rd,QuadraticBezierCurve3:od,SplineCurve:ad});class Jf extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new qo[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new qo[s.type]().fromJSON(s))}return this}}class gh extends Jf{constructor(t){super(),this.type="Path",this.currentPoint=new et,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new sd(this.currentPoint.clone(),new et(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new rd(this.currentPoint.clone(),new et(t,e),new et(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new id(this.currentPoint.clone(),new et(t,e),new et(n,s),new et(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new ad(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new hl(t,e,n,s,r,o,a,c);if(this.curves.length>0){const A=l.getPoint(0);A.equals(this.currentPoint)||this.lineTo(A.x,A.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Or extends Le{constructor(t=[new et(0,-.5),new et(.5,0),new et(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Jt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,A=new R,u=new et,d=new R,f=new R,m=new R;let g=0,p=0;for(let I=0;I<=t.length-1;I++)switch(I){case 0:g=t[I+1].x-t[I].x,p=t[I+1].y-t[I].y,d.x=p*1,d.y=-g,d.z=p*0,m.copy(d),d.normalize(),c.push(d.x,d.y,d.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:g=t[I+1].x-t[I].x,p=t[I+1].y-t[I].y,d.x=p*1,d.y=-g,d.z=p*0,f.copy(d),d.x+=m.x,d.y+=m.y,d.z+=m.z,d.normalize(),c.push(d.x,d.y,d.z),m.copy(f)}for(let I=0;I<=e;I++){const y=n+I*h*s,E=Math.sin(y),b=Math.cos(y);for(let w=0;w<=t.length-1;w++){A.x=t[w].x*E,A.y=t[w].y,A.z=t[w].x*b,o.push(A.x,A.y,A.z),u.x=I/e,u.y=w/(t.length-1),a.push(u.x,u.y);const B=c[3*w+0]*E,T=c[3*w+1],v=c[3*w+0]*b;l.push(B,T,v)}}for(let I=0;I<e;I++)for(let y=0;y<t.length-1;y++){const E=y+I*t.length,b=E,w=E+t.length,B=E+t.length+1,T=E+1;r.push(b,w,T),r.push(B,T,w)}this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("uv",new oe(a,2)),this.setAttribute("normal",new oe(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Or(t.points,t.segments,t.phiStart,t.phiLength)}}class Xs extends Le{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new R,h=new et;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let A=0,u=3;A<=e;A++,u+=3){const d=n+A/e*s;l.x=t*Math.cos(d),l.y=t*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let A=1;A<=e;A++)r.push(A,A+1,0);this.setIndex(r),this.setAttribute("position",new oe(o,3)),this.setAttribute("normal",new oe(a,3)),this.setAttribute("uv",new oe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xs(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Pn extends Le{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],A=[],u=[],d=[];let f=0;const m=[],g=n/2;let p=0;I(),o===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new oe(A,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function I(){const E=new R,b=new R;let w=0;const B=(e-t)/n;for(let T=0;T<=r;T++){const v=[],x=T/r,L=x*(e-t)+t;for(let q=0;q<=s;q++){const U=q/s,P=U*c+a,N=Math.sin(P),O=Math.cos(P);b.x=L*N,b.y=-x*n+g,b.z=L*O,A.push(b.x,b.y,b.z),E.set(N,B,O).normalize(),u.push(E.x,E.y,E.z),d.push(U,1-x),v.push(f++)}m.push(v)}for(let T=0;T<s;T++)for(let v=0;v<r;v++){const x=m[v][T],L=m[v+1][T],q=m[v+1][T+1],U=m[v][T+1];(t>0||v!==0)&&(h.push(x,L,U),w+=3),(e>0||v!==r-1)&&(h.push(L,q,U),w+=3)}l.addGroup(p,w,0),p+=w}function y(E){const b=f,w=new et,B=new R;let T=0;const v=E===!0?t:e,x=E===!0?1:-1;for(let q=1;q<=s;q++)A.push(0,g*x,0),u.push(0,x,0),d.push(.5,.5),f++;const L=f;for(let q=0;q<=s;q++){const P=q/s*c+a,N=Math.cos(P),O=Math.sin(P);B.x=v*O,B.y=g*x,B.z=v*N,A.push(B.x,B.y,B.z),u.push(0,x,0),w.x=N*.5+.5,w.y=O*.5*x+.5,d.push(w.x,w.y),f++}for(let q=0;q<s;q++){const U=b+q,P=L+q;E===!0?h.push(P,P+1,U):h.push(P+1,P,U),T+=3}l.addGroup(p,T,E===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Gn extends Pn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Gn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class cd extends gh{constructor(t){super(t),this.uuid=ai(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new gh().fromJSON(s))}return this}}const Kf={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=ld(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,A,u,d;if(n&&(r=ep(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let f=e;f<s;f+=e)A=i[f],u=i[f+1],A<a&&(a=A),u<c&&(c=u),A>l&&(l=A),u>h&&(h=u);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Lr(r,o,e,a,c,d,0),o}};function ld(i,t,e,n,s){let r,o;if(s===dp(i,t,e,n)>0)for(r=t;r<e;r+=n)o=mh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=mh(r,i[r],i[r+1],o);return o&&na(o,o.next)&&(Pr(o),o=o.next),o}function ts(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(na(e,e.next)||_e(e.prev,e,e.next)===0)){if(Pr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Lr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&op(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Zf(i,n,s,r):$f(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Pr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=jf(ts(i),t,e),Lr(i,t,e,n,s,r,2)):o===2&&tp(i,t,e,n,s,r):Lr(ts(i),t,e,n,s,r,1);break}}}function $f(i){const t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,A=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,d=a>c?a>l?a:l:c>l?c:l;let f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=A&&f.y<=d&&bs(s,a,r,c,o,l,f.x,f.y)&&_e(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Zf(i,t,e,n){const s=i.prev,r=i,o=i.next;if(_e(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,A=r.y,u=o.y,d=a<c?a<l?a:l:c<l?c:l,f=h<A?h<u?h:u:A<u?A:u,m=a>c?a>l?a:l:c>l?c:l,g=h>A?h>u?h:u:A>u?A:u,p=Fc(d,f,t,e,n),I=Fc(m,g,t,e,n);let y=i.prevZ,E=i.nextZ;for(;y&&y.z>=p&&E&&E.z<=I;){if(y.x>=d&&y.x<=m&&y.y>=f&&y.y<=g&&y!==s&&y!==o&&bs(a,h,c,A,l,u,y.x,y.y)&&_e(y.prev,y,y.next)>=0||(y=y.prevZ,E.x>=d&&E.x<=m&&E.y>=f&&E.y<=g&&E!==s&&E!==o&&bs(a,h,c,A,l,u,E.x,E.y)&&_e(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=m&&y.y>=f&&y.y<=g&&y!==s&&y!==o&&bs(a,h,c,A,l,u,y.x,y.y)&&_e(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;E&&E.z<=I;){if(E.x>=d&&E.x<=m&&E.y>=f&&E.y<=g&&E!==s&&E!==o&&bs(a,h,c,A,l,u,E.x,E.y)&&_e(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function jf(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!na(s,r)&&hd(s,n,n.next,r)&&Ur(s,r)&&Ur(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Pr(n),Pr(n.next),n=i=r),n=n.next}while(n!==i);return ts(n)}function tp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&lp(o,a)){let c=Ad(o,a);o=ts(o,o.next),c=ts(c,c.next),Lr(o,t,e,n,s,r,0),Lr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function ep(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=ld(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(cp(l));for(s.sort(np),r=0;r<s.length;r++)e=ip(s[r],e);return e}function np(i,t){return i.x-t.x}function ip(i,t){const e=sp(i,t);if(!e)return t;const n=Ad(e,i);return ts(n,n.next),ts(e,e.next)}function sp(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,A;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&bs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(A=Math.abs(o-e.y)/(r-e.x),Ur(e,i)&&(A<h||A===h&&(e.x>s.x||e.x===s.x&&rp(s,e)))&&(s=e,h=A)),e=e.next;while(e!==a);return s}function rp(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function op(i,t,e,n){let s=i;do s.z===0&&(s.z=Fc(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,ap(s)}function ap(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function Fc(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function cp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function bs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function lp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!hp(i,t)&&(Ur(i,t)&&Ur(t,i)&&Ap(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||na(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function na(i,t){return i.x===t.x&&i.y===t.y}function hd(i,t,e,n){const s=vo(_e(i,t,e)),r=vo(_e(i,t,n)),o=vo(_e(e,n,i)),a=vo(_e(e,n,t));return!!(s!==r&&o!==a||s===0&&xo(i,e,t)||r===0&&xo(i,n,t)||o===0&&xo(e,i,n)||a===0&&xo(e,t,n))}function xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function vo(i){return i>0?1:i<0?-1:0}function hp(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&hd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Ur(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Ap(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Ad(i,t){const e=new Nc(i.i,i.x,i.y),n=new Nc(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function mh(i,t,e,n){const s=new Nc(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Pr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Nc(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function dp(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Mr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Mr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Eh(t),_h(n,t);let o=t.length;e.forEach(Eh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,_h(n,e[c]);const a=Kf.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Eh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function _h(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class dl extends Le{constructor(t=new cd([new et(.5,.5),new et(-.5,.5),new et(-.5,-.5),new et(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new oe(s,3)),this.setAttribute("uv",new oe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,A=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:d-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,I=e.UVGenerator!==void 0?e.UVGenerator:up;let y,E=!1,b,w,B,T;p&&(y=p.getSpacedPoints(h),E=!0,u=!1,b=p.computeFrenetFrames(h,!1),w=new R,B=new R,T=new R),u||(g=0,d=0,f=0,m=0);const v=a.extractPoints(l);let x=v.shape;const L=v.holes;if(!Mr.isClockWise(x)){x=x.reverse();for(let Z=0,at=L.length;Z<at;Z++){const S=L[Z];Mr.isClockWise(S)&&(L[Z]=S.reverse())}}const U=Mr.triangulateShape(x,L),P=x;for(let Z=0,at=L.length;Z<at;Z++){const S=L[Z];x=x.concat(S)}function N(Z,at,S){return at||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(at,S)}const O=x.length,H=U.length;function G(Z,at,S){let Bt,it,xt;const lt=Z.x-at.x,Qt=Z.y-at.y,mt=S.x-Z.x,M=S.y-Z.y,_=lt*lt+Qt*Qt,z=lt*M-Qt*mt;if(Math.abs(z)>Number.EPSILON){const J=Math.sqrt(_),tt=Math.sqrt(mt*mt+M*M),K=at.x-Qt/J,wt=at.y+lt/J,ut=S.x-M/tt,_t=S.y+mt/tt,Kt=((ut-K)*M-(_t-wt)*mt)/(lt*M-Qt*mt);Bt=K+lt*Kt-Z.x,it=wt+Qt*Kt-Z.y;const ot=Bt*Bt+it*it;if(ot<=2)return new et(Bt,it);xt=Math.sqrt(ot/2)}else{let J=!1;lt>Number.EPSILON?mt>Number.EPSILON&&(J=!0):lt<-Number.EPSILON?mt<-Number.EPSILON&&(J=!0):Math.sign(Qt)===Math.sign(M)&&(J=!0),J?(Bt=-Qt,it=lt,xt=Math.sqrt(_)):(Bt=lt,it=Qt,xt=Math.sqrt(_/2))}return new et(Bt/xt,it/xt)}const j=[];for(let Z=0,at=P.length,S=at-1,Bt=Z+1;Z<at;Z++,S++,Bt++)S===at&&(S=0),Bt===at&&(Bt=0),j[Z]=G(P[Z],P[S],P[Bt]);const ct=[];let dt,bt=j.concat();for(let Z=0,at=L.length;Z<at;Z++){const S=L[Z];dt=[];for(let Bt=0,it=S.length,xt=it-1,lt=Bt+1;Bt<it;Bt++,xt++,lt++)xt===it&&(xt=0),lt===it&&(lt=0),dt[Bt]=G(S[Bt],S[xt],S[lt]);ct.push(dt),bt=bt.concat(dt)}for(let Z=0;Z<g;Z++){const at=Z/g,S=d*Math.cos(at*Math.PI/2),Bt=f*Math.sin(at*Math.PI/2)+m;for(let it=0,xt=P.length;it<xt;it++){const lt=N(P[it],j[it],Bt);nt(lt.x,lt.y,-S)}for(let it=0,xt=L.length;it<xt;it++){const lt=L[it];dt=ct[it];for(let Qt=0,mt=lt.length;Qt<mt;Qt++){const M=N(lt[Qt],dt[Qt],Bt);nt(M.x,M.y,-S)}}}const Vt=f+m;for(let Z=0;Z<O;Z++){const at=u?N(x[Z],bt[Z],Vt):x[Z];E?(B.copy(b.normals[0]).multiplyScalar(at.x),w.copy(b.binormals[0]).multiplyScalar(at.y),T.copy(y[0]).add(B).add(w),nt(T.x,T.y,T.z)):nt(at.x,at.y,0)}for(let Z=1;Z<=h;Z++)for(let at=0;at<O;at++){const S=u?N(x[at],bt[at],Vt):x[at];E?(B.copy(b.normals[Z]).multiplyScalar(S.x),w.copy(b.binormals[Z]).multiplyScalar(S.y),T.copy(y[Z]).add(B).add(w),nt(T.x,T.y,T.z)):nt(S.x,S.y,A/h*Z)}for(let Z=g-1;Z>=0;Z--){const at=Z/g,S=d*Math.cos(at*Math.PI/2),Bt=f*Math.sin(at*Math.PI/2)+m;for(let it=0,xt=P.length;it<xt;it++){const lt=N(P[it],j[it],Bt);nt(lt.x,lt.y,A+S)}for(let it=0,xt=L.length;it<xt;it++){const lt=L[it];dt=ct[it];for(let Qt=0,mt=lt.length;Qt<mt;Qt++){const M=N(lt[Qt],dt[Qt],Bt);E?nt(M.x,M.y+y[h-1].y,y[h-1].x+S):nt(M.x,M.y,A+S)}}}X(),st();function X(){const Z=s.length/3;if(u){let at=0,S=O*at;for(let Bt=0;Bt<H;Bt++){const it=U[Bt];Mt(it[2]+S,it[1]+S,it[0]+S)}at=h+g*2,S=O*at;for(let Bt=0;Bt<H;Bt++){const it=U[Bt];Mt(it[0]+S,it[1]+S,it[2]+S)}}else{for(let at=0;at<H;at++){const S=U[at];Mt(S[2],S[1],S[0])}for(let at=0;at<H;at++){const S=U[at];Mt(S[0]+O*h,S[1]+O*h,S[2]+O*h)}}n.addGroup(Z,s.length/3-Z,0)}function st(){const Z=s.length/3;let at=0;It(P,at),at+=P.length;for(let S=0,Bt=L.length;S<Bt;S++){const it=L[S];It(it,at),at+=it.length}n.addGroup(Z,s.length/3-Z,1)}function It(Z,at){let S=Z.length;for(;--S>=0;){const Bt=S;let it=S-1;it<0&&(it=Z.length-1);for(let xt=0,lt=h+g*2;xt<lt;xt++){const Qt=O*xt,mt=O*(xt+1),M=at+Bt+Qt,_=at+it+Qt,z=at+it+mt,J=at+Bt+mt;Gt(M,_,z,J)}}}function nt(Z,at,S){c.push(Z),c.push(at),c.push(S)}function Mt(Z,at,S){Ft(Z),Ft(at),Ft(S);const Bt=s.length/3,it=I.generateTopUV(n,s,Bt-3,Bt-2,Bt-1);Zt(it[0]),Zt(it[1]),Zt(it[2])}function Gt(Z,at,S,Bt){Ft(Z),Ft(at),Ft(Bt),Ft(at),Ft(S),Ft(Bt);const it=s.length/3,xt=I.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);Zt(xt[0]),Zt(xt[1]),Zt(xt[3]),Zt(xt[1]),Zt(xt[2]),Zt(xt[3])}function Ft(Z){s.push(c[Z*3+0]),s.push(c[Z*3+1]),s.push(c[Z*3+2])}function Zt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return fp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new qo[s.type]().fromJSON(s)),new dl(n,t.options)}}const up={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new et(r,o),new et(a,c),new et(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],A=t[n*3+2],u=t[s*3],d=t[s*3+1],f=t[s*3+2],m=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new et(o,1-c),new et(l,1-A),new et(u,1-f),new et(m,1-p)]:[new et(a,1-c),new et(h,1-A),new et(d,1-f),new et(g,1-p)]}};function fp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xn extends Le{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,A=t/a,u=e/c,d=[],f=[],m=[],g=[];for(let p=0;p<h;p++){const I=p*u-o;for(let y=0;y<l;y++){const E=y*A-r;f.push(E,-I,0),m.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let I=0;I<a;I++){const y=I+l*p,E=I+l*(p+1),b=I+1+l*(p+1),w=I+1+l*p;d.push(y,E,w),d.push(E,b,w)}this.setIndex(d),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(m,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new xn(t.width,t.height,t.widthSegments,t.heightSegments)}}class ul extends Le{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let A=t;const u=(e-t)/s,d=new R,f=new et;for(let m=0;m<=s;m++){for(let g=0;g<=n;g++){const p=r+g/n*o;d.x=A*Math.cos(p),d.y=A*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),f.x=(d.x/e+1)/2,f.y=(d.y/e+1)/2,h.push(f.x,f.y)}A+=u}for(let m=0;m<s;m++){const g=m*(n+1);for(let p=0;p<n;p++){const I=p+g,y=I,E=I+n+1,b=I+n+2,w=I+1;a.push(y,E,w),a.push(E,b,w)}}this.setIndex(a),this.setAttribute("position",new oe(c,3)),this.setAttribute("normal",new oe(l,3)),this.setAttribute("uv",new oe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ul(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class oi extends Le{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],A=new R,u=new R,d=[],f=[],m=[],g=[];for(let p=0;p<=n;p++){const I=[],y=p/n;let E=0;p===0&&o===0?E=.5/e:p===n&&c===Math.PI&&(E=-.5/e);for(let b=0;b<=e;b++){const w=b/e;A.x=-t*Math.cos(s+w*r)*Math.sin(o+y*a),A.y=t*Math.cos(o+y*a),A.z=t*Math.sin(s+w*r)*Math.sin(o+y*a),f.push(A.x,A.y,A.z),u.copy(A).normalize(),m.push(u.x,u.y,u.z),g.push(w+E,1-y),I.push(l++)}h.push(I)}for(let p=0;p<n;p++)for(let I=0;I<e;I++){const y=h[p][I+1],E=h[p][I],b=h[p+1][I],w=h[p+1][I+1];(p!==0||o>0)&&d.push(y,E,w),(p!==n-1||c<Math.PI)&&d.push(E,b,w)}this.setIndex(d),this.setAttribute("position",new oe(f,3)),this.setAttribute("normal",new oe(m,3)),this.setAttribute("uv",new oe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new oi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Di extends Le{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new R,A=new R,u=new R;for(let d=0;d<=n;d++)for(let f=0;f<=s;f++){const m=f/s*r,g=d/n*Math.PI*2;A.x=(t+e*Math.cos(g))*Math.cos(m),A.y=(t+e*Math.cos(g))*Math.sin(m),A.z=e*Math.sin(g),a.push(A.x,A.y,A.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),u.subVectors(A,h).normalize(),c.push(u.x,u.y,u.z),l.push(f/s),l.push(d/n)}for(let d=1;d<=n;d++)for(let f=1;f<=s;f++){const m=(s+1)*d+f-1,g=(s+1)*(d-1)+f-1,p=(s+1)*(d-1)+f,I=(s+1)*d+f;o.push(m,g,I),o.push(g,p,I)}this.setIndex(o),this.setAttribute("position",new oe(a,3)),this.setAttribute("normal",new oe(c,3)),this.setAttribute("uv",new oe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ia extends Le{constructor(t=new od(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new R,c=new R,l=new et;let h=new R;const A=[],u=[],d=[],f=[];m(),this.setIndex(f),this.setAttribute("position",new oe(A,3)),this.setAttribute("normal",new oe(u,3)),this.setAttribute("uv",new oe(d,2));function m(){for(let y=0;y<e;y++)g(y);g(r===!1?e:0),I(),p()}function g(y){h=t.getPointAt(y/e,h);const E=o.normals[y],b=o.binormals[y];for(let w=0;w<=s;w++){const B=w/s*Math.PI*2,T=Math.sin(B),v=-Math.cos(B);c.x=v*E.x+T*b.x,c.y=v*E.y+T*b.y,c.z=v*E.z+T*b.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,A.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=e;y++)for(let E=1;E<=s;E++){const b=(s+1)*(y-1)+(E-1),w=(s+1)*y+(E-1),B=(s+1)*y+E,T=(s+1)*(y-1)+E;f.push(b,w,T),f.push(w,B,T)}}function I(){for(let y=0;y<=e;y++)for(let E=0;E<=s;E++)l.x=y/e,l.y=E/s,d.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ia(new qo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class ii extends Ri{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class fl extends Ri{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ut(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class pp extends Ri{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class gp extends Ri{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class mp{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,A){return l.push(h,A),this},this.removeHandler=function(h){const A=l.indexOf(h);return A!==-1&&l.splice(A,2),this},this.getHandler=function(h){for(let A=0,u=l.length;A<u;A+=2){const d=l[A],f=l[A+1];if(d.global&&(d.lastIndex=0),d.test(h))return f}return null}}}const Ep=new mp;class pl{constructor(t){this.manager=t!==void 0?t:Ep,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}pl.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zn={};class _p extends Error{constructor(t,e){super(t),this.response=e}}class Na extends pl{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=xh.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Zn[t]!==void 0){Zn[t].push({onLoad:e,onProgress:n,onError:s});return}Zn[t]=[],Zn[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Zn[t],A=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=u?parseInt(u):0,f=d!==0;let m=0;const g=new ReadableStream({start(p){I();function I(){A.read().then(({done:y,value:E})=>{if(y)p.close();else{m+=E.byteLength;const b=new ProgressEvent("progress",{lengthComputable:f,loaded:m,total:d});for(let w=0,B=h.length;w<B;w++){const T=h[w];T.onProgress&&T.onProgress(b)}p.enqueue(E),I()}},y=>{p.error(y)})}}});return new Response(g)}else throw new _p(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const A=/charset="?([^;"\s]*)"?/i.exec(a),u=A&&A[1]?A[1].toLowerCase():void 0,d=new TextDecoder(u);return l.arrayBuffer().then(f=>d.decode(f))}}}).then(l=>{xh.add(t,l);const h=Zn[t];delete Zn[t];for(let A=0,u=h.length;A<u;A++){const d=h[A];d.onLoad&&d.onLoad(l)}}).catch(l=>{const h=Zn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Zn[t];for(let A=0,u=h.length;A<u;A++){const d=h[A];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class gl extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class xp extends gl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ka=new re,vh=new R,yh=new R;class dd{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new et(512,512),this.map=null,this.mapPass=null,this.matrix=new re,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new et(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;vh.setFromMatrixPosition(t.matrixWorld),e.position.copy(vh),yh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(yh),e.updateMatrixWorld(),ka.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ka),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ka)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Ch=new re,Ar=new R,Oa=new R;class vp extends dd{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new et(4,2),this._viewportCount=6,this._viewports=[new se(2,1,1,1),new se(0,1,1,1),new se(3,1,1,1),new se(1,1,1,1),new se(3,0,1,1),new se(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ar.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ar),Oa.copy(n.position),Oa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Oa),n.updateMatrixWorld(),s.makeTranslation(-Ar.x,-Ar.y,-Ar.z),Ch.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ch)}}class yp extends gl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new vp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class ud extends ZA{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class Cp extends dd{constructor(){super(new ud(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ip extends gl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Cp}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Mp extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function Ih(i,t,e,n){const s=Sp(n);switch(e){case PA:return i*t;case FA:return i*t;case NA:return i*t*2;case si:return i*t/s.components*s.byteLength;case il:return i*t/s.components*s.byteLength;case Xi:return i*t*2/s.components*s.byteLength;case sl:return i*t*2/s.components*s.byteLength;case QA:return i*t*3/s.components*s.byteLength;case Ne:return i*t*4/s.components*s.byteLength;case rl:return i*t*4/s.components*s.byteLength;case Ro:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Do:case xr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gc:case mc:return Math.max(i,16)*Math.max(t,8)/4;case Qo:case Fo:return Math.max(i,8)*Math.max(t,8)/2;case No:case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ec:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case _c:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case xc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case vc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ic:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Sc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case wc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case vr:case Tc:case Go:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kA:case Rc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Dc:case Lc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sp(i){switch(i){case Pe:case DA:return{byteLength:1,components:1};case Tr:case LA:case Ln:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case $i:case tl:case je:return{byteLength:4,components:1};case UA:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jc);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function fd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function wp(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,A=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:A}}function n(a,c,l){const h=c.array,A=c.updateRanges;if(i.bindBuffer(l,a),A.length===0)i.bufferSubData(l,0,h);else{A.sort((d,f)=>d.start-f.start);let u=0;for(let d=1;d<A.length;d++){const f=A[u],m=A[d];m.start<=f.start+f.count+1?f.count=Math.max(f.count,m.start+m.count-f.start):(++u,A[u]=m)}A.length=u+1;for(let d=0,f=A.length;d<f;d++){const m=A[d];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Bp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bp=`#ifdef USE_ALPHAHASH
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
#endif`,Tp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Dp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Up=`#ifdef USE_AOMAP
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
#endif`,Pp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,Fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Np=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,kp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gp=`#ifdef USE_IRIDESCENCE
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
#endif`,zp=`#ifdef USE_BUMPMAP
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
#endif`,Hp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Xp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Jp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Kp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,$p=`#define PI 3.141592653589793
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
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jp=`vec3 transformedNormal = objectNormal;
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
#endif`,t0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,e0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,n0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,i0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,s0="gl_FragColor = linearToOutputTexel( gl_FragColor );",r0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,o0=`#ifdef USE_ENVMAP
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
#endif`,a0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,c0=`#ifdef USE_ENVMAP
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
#endif`,l0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,h0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,d0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,u0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,f0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,p0=`#ifdef USE_GRADIENTMAP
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
}`,g0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,m0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_0=`uniform bool receiveShadow;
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
#endif`,x0=`#ifdef USE_ENVMAP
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
#endif`,v0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,y0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,C0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,I0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,M0=`PhysicalMaterial material;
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
#endif`,S0=`struct PhysicalMaterial {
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
}`,w0=`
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
#endif`,B0=`#if defined( RE_IndirectDiffuse )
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
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,T0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,R0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,D0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,L0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,U0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,F0=`#if defined( USE_POINTS_UV )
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
#endif`,N0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,O0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,G0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,z0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`#ifdef USE_MORPHTARGETS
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
#endif`,V0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,W0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,q0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,X0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Y0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,J0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,K0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Z0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,j0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,eg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ng=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ag=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dg=`float getShadowMask() {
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
}`,ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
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
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,mg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,yg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const wg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bg=`uniform sampler2D t2D;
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
}`,bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lg=`#include <common>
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
}`,Ug=`#if DEPTH_PACKING == 3200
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
}`,Pg=`#define DISTANCE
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
}`,Qg=`#define DISTANCE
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ng=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Og=`uniform vec3 diffuse;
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
}`,Gg=`#include <common>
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
}`,zg=`uniform vec3 diffuse;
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
}`,Hg=`#define LAMBERT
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
}`,Vg=`#define LAMBERT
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
}`,Wg=`#define MATCAP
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
}`,qg=`#define MATCAP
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
}`,Xg=`#define NORMAL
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
}`,Yg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,Kg=`#define PHONG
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
}`,$g=`#define STANDARD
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
}`,Zg=`#define STANDARD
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
}`,jg=`#define TOON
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
}`,tm=`#define TOON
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
}`,em=`uniform float size;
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
}`,nm=`uniform vec3 diffuse;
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
}`,im=`#include <common>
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
}`,sm=`uniform vec3 color;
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
}`,rm=`uniform float rotation;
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
}`,om=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:Bp,alphahash_pars_fragment:bp,alphamap_fragment:Tp,alphamap_pars_fragment:Rp,alphatest_fragment:Dp,alphatest_pars_fragment:Lp,aomap_fragment:Up,aomap_pars_fragment:Pp,batching_pars_vertex:Qp,batching_vertex:Fp,begin_vertex:Np,beginnormal_vertex:kp,bsdfs:Op,iridescence_fragment:Gp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Hp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:qp,color_fragment:Xp,color_pars_fragment:Yp,color_pars_vertex:Jp,color_vertex:Kp,common:$p,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:jp,displacementmap_pars_vertex:t0,displacementmap_vertex:e0,emissivemap_fragment:n0,emissivemap_pars_fragment:i0,colorspace_fragment:s0,colorspace_pars_fragment:r0,envmap_fragment:o0,envmap_common_pars_fragment:a0,envmap_pars_fragment:c0,envmap_pars_vertex:l0,envmap_physical_pars_fragment:x0,envmap_vertex:h0,fog_vertex:A0,fog_pars_vertex:d0,fog_fragment:u0,fog_pars_fragment:f0,gradientmap_pars_fragment:p0,lightmap_pars_fragment:g0,lights_lambert_fragment:m0,lights_lambert_pars_fragment:E0,lights_pars_begin:_0,lights_toon_fragment:v0,lights_toon_pars_fragment:y0,lights_phong_fragment:C0,lights_phong_pars_fragment:I0,lights_physical_fragment:M0,lights_physical_pars_fragment:S0,lights_fragment_begin:w0,lights_fragment_maps:B0,lights_fragment_end:b0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:R0,logdepthbuf_pars_vertex:D0,logdepthbuf_vertex:L0,map_fragment:U0,map_pars_fragment:P0,map_particle_fragment:Q0,map_particle_pars_fragment:F0,metalnessmap_fragment:N0,metalnessmap_pars_fragment:k0,morphinstance_vertex:O0,morphcolor_vertex:G0,morphnormal_vertex:z0,morphtarget_pars_vertex:H0,morphtarget_vertex:V0,normal_fragment_begin:W0,normal_fragment_maps:q0,normal_pars_fragment:X0,normal_pars_vertex:Y0,normal_vertex:J0,normalmap_pars_fragment:K0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:Z0,clearcoat_pars_fragment:j0,iridescence_pars_fragment:tg,opaque_fragment:eg,packing:ng,premultiplied_alpha_fragment:ig,project_vertex:sg,dithering_fragment:rg,dithering_pars_fragment:og,roughnessmap_fragment:ag,roughnessmap_pars_fragment:cg,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:hg,shadowmap_vertex:Ag,shadowmask_pars_fragment:dg,skinbase_vertex:ug,skinning_pars_vertex:fg,skinning_vertex:pg,skinnormal_vertex:gg,specularmap_fragment:mg,specularmap_pars_fragment:Eg,tonemapping_fragment:_g,tonemapping_pars_fragment:xg,transmission_fragment:vg,transmission_pars_fragment:yg,uv_pars_fragment:Cg,uv_pars_vertex:Ig,uv_vertex:Mg,worldpos_vertex:Sg,background_vert:wg,background_frag:Bg,backgroundCube_vert:bg,backgroundCube_frag:Tg,cube_vert:Rg,cube_frag:Dg,depth_vert:Lg,depth_frag:Ug,distanceRGBA_vert:Pg,distanceRGBA_frag:Qg,equirect_vert:Fg,equirect_frag:Ng,linedashed_vert:kg,linedashed_frag:Og,meshbasic_vert:Gg,meshbasic_frag:zg,meshlambert_vert:Hg,meshlambert_frag:Vg,meshmatcap_vert:Wg,meshmatcap_frag:qg,meshnormal_vert:Xg,meshnormal_frag:Yg,meshphong_vert:Jg,meshphong_frag:Kg,meshphysical_vert:$g,meshphysical_frag:Zg,meshtoon_vert:jg,meshtoon_frag:tm,points_vert:em,points_frag:nm,shadow_vert:im,shadow_frag:sm,sprite_vert:rm,sprite_frag:om},At={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Nn={basic:{uniforms:$e([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:$e([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:$e([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:$e([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:$e([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:$e([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:$e([At.points,At.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:$e([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:$e([At.common,At.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:$e([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:$e([At.sprite,At.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:$e([At.common,At.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:$e([At.lights,At.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};Nn.physical={uniforms:$e([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const yo={r:0,b:0,g:0},ki=new In,am=new re;function cm(i,t,e,n,s,r,o){const a=new Ut(0);let c=r===!0?0:1,l,h,A=null,u=0,d=null;function f(y){let E=y.isScene===!0?y.background:null;return E&&E.isTexture&&(E=(y.backgroundBlurriness>0?e:t).get(E)),E}function m(y){let E=!1;const b=f(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),E=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(y,E){const b=f(E);b&&(b.isCubeTexture||b.mapping===ta)?(h===void 0&&(h=new Ot(new pn(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:qs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,B,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ki.copy(E.backgroundRotation),ki.x*=-1,ki.y*=-1,ki.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ki.y*=-1,ki.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(am.makeRotationFromEuler(ki)),h.material.toneMapped=ie.getTransfer(b.colorSpace)!==de,(A!==b||u!==b.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,A=b,u=b.version,d=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ot(new xn(2,2),new Un({name:"BackgroundMaterial",uniforms:qs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ie.getTransfer(b.colorSpace)!==de,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(A!==b||u!==b.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,A=b,u=b.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,E){y.getRGB(yo,KA(i)),n.buffers.color.setClear(yo.r,yo.g,yo.b,E,o)}function I(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(y,E=1){a.set(y),c=E,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:m,addToRenderList:g,dispose:I}}function lm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(x,L,q,U,P){let N=!1;const O=A(U,q,L);r!==O&&(r=O,l(r.object)),N=d(x,U,q,P),N&&f(x,U,q,P),P!==null&&t.update(P,i.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,E(x,L,q,U),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return i.createVertexArray()}function l(x){return i.bindVertexArray(x)}function h(x){return i.deleteVertexArray(x)}function A(x,L,q){const U=q.wireframe===!0;let P=n[x.id];P===void 0&&(P={},n[x.id]=P);let N=P[L.id];N===void 0&&(N={},P[L.id]=N);let O=N[U];return O===void 0&&(O=u(c()),N[U]=O),O}function u(x){const L=[],q=[],U=[];for(let P=0;P<e;P++)L[P]=0,q[P]=0,U[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:q,attributeDivisors:U,object:x,attributes:{},index:null}}function d(x,L,q,U){const P=r.attributes,N=L.attributes;let O=0;const H=q.getAttributes();for(const G in H)if(H[G].location>=0){const ct=P[G];let dt=N[G];if(dt===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(dt=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(dt=x.instanceColor)),ct===void 0||ct.attribute!==dt||dt&&ct.data!==dt.data)return!0;O++}return r.attributesNum!==O||r.index!==U}function f(x,L,q,U){const P={},N=L.attributes;let O=0;const H=q.getAttributes();for(const G in H)if(H[G].location>=0){let ct=N[G];ct===void 0&&(G==="instanceMatrix"&&x.instanceMatrix&&(ct=x.instanceMatrix),G==="instanceColor"&&x.instanceColor&&(ct=x.instanceColor));const dt={};dt.attribute=ct,ct&&ct.data&&(dt.data=ct.data),P[G]=dt,O++}r.attributes=P,r.attributesNum=O,r.index=U}function m(){const x=r.newAttributes;for(let L=0,q=x.length;L<q;L++)x[L]=0}function g(x){p(x,0)}function p(x,L){const q=r.newAttributes,U=r.enabledAttributes,P=r.attributeDivisors;q[x]=1,U[x]===0&&(i.enableVertexAttribArray(x),U[x]=1),P[x]!==L&&(i.vertexAttribDivisor(x,L),P[x]=L)}function I(){const x=r.newAttributes,L=r.enabledAttributes;for(let q=0,U=L.length;q<U;q++)L[q]!==x[q]&&(i.disableVertexAttribArray(q),L[q]=0)}function y(x,L,q,U,P,N,O){O===!0?i.vertexAttribIPointer(x,L,q,P,N):i.vertexAttribPointer(x,L,q,U,P,N)}function E(x,L,q,U){m();const P=U.attributes,N=q.getAttributes(),O=L.defaultAttributeValues;for(const H in N){const G=N[H];if(G.location>=0){let j=P[H];if(j===void 0&&(H==="instanceMatrix"&&x.instanceMatrix&&(j=x.instanceMatrix),H==="instanceColor"&&x.instanceColor&&(j=x.instanceColor)),j!==void 0){const ct=j.normalized,dt=j.itemSize,bt=t.get(j);if(bt===void 0)continue;const Vt=bt.buffer,X=bt.type,st=bt.bytesPerElement,It=X===i.INT||X===i.UNSIGNED_INT||j.gpuType===tl;if(j.isInterleavedBufferAttribute){const nt=j.data,Mt=nt.stride,Gt=j.offset;if(nt.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)p(G.location+Ft,nt.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)g(G.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let Ft=0;Ft<G.locationSize;Ft++)y(G.location+Ft,dt/G.locationSize,X,ct,Mt*st,(Gt+dt/G.locationSize*Ft)*st,It)}else{if(j.isInstancedBufferAttribute){for(let nt=0;nt<G.locationSize;nt++)p(G.location+nt,j.meshPerAttribute);x.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let nt=0;nt<G.locationSize;nt++)g(G.location+nt);i.bindBuffer(i.ARRAY_BUFFER,Vt);for(let nt=0;nt<G.locationSize;nt++)y(G.location+nt,dt/G.locationSize,X,ct,dt*st,dt/G.locationSize*nt*st,It)}}else if(O!==void 0){const ct=O[H];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(G.location,ct);break;case 3:i.vertexAttrib3fv(G.location,ct);break;case 4:i.vertexAttrib4fv(G.location,ct);break;default:i.vertexAttrib1fv(G.location,ct)}}}}I()}function b(){T();for(const x in n){const L=n[x];for(const q in L){const U=L[q];for(const P in U)h(U[P].object),delete U[P];delete L[q]}delete n[x]}}function w(x){if(n[x.id]===void 0)return;const L=n[x.id];for(const q in L){const U=L[q];for(const P in U)h(U[P].object),delete U[P];delete L[q]}delete n[x.id]}function B(x){for(const L in n){const q=n[L];if(q[x.id]===void 0)continue;const U=q[x.id];for(const P in U)h(U[P].object),delete U[P];delete q[x.id]}}function T(){v(),o=!0,r!==s&&(r=s,l(r.object))}function v(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:T,resetDefaultState:v,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:B,initAttributes:m,enableAttribute:g,disableUnusedAttributes:I}}function hm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,A){A!==0&&(i.drawArraysInstanced(n,l,h,A),e.update(h,n,A))}function a(l,h,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,A);let d=0;for(let f=0;f<A;f++)d+=h[f];e.update(d,n,1)}function c(l,h,A,u){if(A===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let f=0;f<l.length;f++)o(l[f],h[f],u[f]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,A);let f=0;for(let m=0;m<A;m++)f+=h[m]*u[m];e.update(f,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Am(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){return!(B!==Ne&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const T=B===Ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==Pe&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==je&&!T)}function c(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const A=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),I=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:A,reverseDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:I,maxVaryings:y,maxFragmentUniforms:E,vertexTextures:b,maxSamples:w}}function dm(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new zi,a=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(A,u){const d=A.length!==0||u||n!==0||s;return s=u,n=A.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(A,u){e=h(A,u,0)},this.setState=function(A,u,d){const f=A.clippingPlanes,m=A.clipIntersection,g=A.clipShadows,p=i.get(A);if(!s||f===null||f.length===0||r&&!g)r?h(null):l();else{const I=r?0:n,y=I*4;let E=p.clippingState||null;c.value=E,E=h(f,u,y,d);for(let b=0;b!==y;++b)E[b]=e[b];p.clippingState=E,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=I}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(A,u,d,f){const m=A!==null?A.length:0;let g=null;if(m!==0){if(g=c.value,f!==!0||g===null){const p=d+m*4,I=u.matrixWorldInverse;a.getNormalMatrix(I),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,E=d;y!==m;++y,E+=4)o.copy(A[y]).applyMatrix4(I,a),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function um(i){let t=new WeakMap;function e(o,a){return a===uc?o.mapping=Ki:a===fc&&(o.mapping=zs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===uc||a===fc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new Tf(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Ts=4,Mh=[.125,.215,.35,.446,.526,.582],qi=20,Ga=new ud,Sh=new Ut;let za=null,Ha=0,Va=0,Wa=!1;const Hi=(1+Math.sqrt(5))/2,Cs=1/Hi,wh=[new R(-Hi,Cs,0),new R(Hi,Cs,0),new R(-Cs,0,Hi),new R(Cs,0,Hi),new R(0,Hi,-Cs),new R(0,Hi,Cs),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class Bh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){za=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(za,Ha,Va),this._renderer.xr.enabled=Wa,t.scissorTest=!1,Co(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ki||t.mapping===zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),za=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),Va=this._renderer.getActiveMipmapLevel(),Wa=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:en,minFilter:en,generateMipmaps:!1,type:Ln,format:Ne,colorSpace:Zi,depthBuffer:!1},s=bh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fm(r)),this._blurMaterial=pm(r,t,e)}return s}_compileMaterial(t){const e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,Ga)}_sceneToCubeUV(t,e,n,s){const a=new un(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,A=h.autoClear,u=h.toneMapping;h.getClearColor(Sh),h.toneMapping=wi,h.autoClear=!1;const d=new li({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),f=new Ot(new pn,d);let m=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,m=!0):(d.color.copy(Sh),m=!0);for(let p=0;p<6;p++){const I=p%3;I===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):I===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const y=this._cubeSize;Co(s,I*y,p>2?y:0,y,y),h.setRenderTarget(s),m&&h.render(f,a),h.render(t,a)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=A,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===Ki||t.mapping===zs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Th());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Co(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ga)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=wh[(s-r-1)%wh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,A=new Ot(this._lodPlanes[s],l),u=l.uniforms,d=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*qi-1),m=r/f,g=isFinite(r)?1+Math.floor(h*m):qi;g>qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qi}`);const p=[];let I=0;for(let B=0;B<qi;++B){const T=B/m,v=Math.exp(-T*T/2);p.push(v),B===0?I+=v:B<g&&(I+=2*v)}for(let B=0;B<p.length;B++)p[B]=p[B]/I;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:y}=this;u.dTheta.value=f,u.mipInt.value=y-n;const E=this._sizeLods[s],b=3*E*(s>y-Ts?s-y+Ts:0),w=4*(this._cubeSize-E);Co(e,b,w,3*E,2*E),c.setRenderTarget(e),c.render(A,Ga)}}function fm(i){const t=[],e=[],n=[];let s=i;const r=i-Ts+1+Mh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Ts?c=Mh[o-i+Ts-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,A=1+l,u=[h,h,A,h,A,A,h,h,A,A,h,A],d=6,f=6,m=3,g=2,p=1,I=new Float32Array(m*f*d),y=new Float32Array(g*f*d),E=new Float32Array(p*f*d);for(let w=0;w<d;w++){const B=w%3*2/3-1,T=w>2?0:-1,v=[B,T,0,B+2/3,T,0,B+2/3,T+1,0,B,T,0,B+2/3,T+1,0,B,T+1,0];I.set(v,m*f*w),y.set(u,g*f*w);const x=[w,w,w,w,w,w];E.set(x,p*f*w)}const b=new Le;b.setAttribute("position",new Ce(I,m)),b.setAttribute("uv",new Ce(y,g)),b.setAttribute("faceIndex",new Ce(E,p)),t.push(b),s>Ts&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bh(i,t,e){const n=new ji(i,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Co(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function pm(i,t,e){const n=new Float32Array(qi),s=new R(0,1,0);return new Un({name:"SphericalGaussianBlur",defines:{n:qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Th(){return new Un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ml(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Rh(){return new Un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function ml(){return`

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
	`}function gm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===uc||c===fc,h=c===Ki||c===zs;if(l||h){let A=t.get(a);const u=A!==void 0?A.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Bh(i)),A=l?e.fromEquirectangular(a,A):e.fromCubemap(a,A),A.texture.pmremVersion=a.pmremVersion,t.set(a,A),A.texture;if(A!==void 0)return A.texture;{const d=a.image;return l&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Bh(i)),A=l?e.fromEquirectangular(a):e.fromCubemap(a),A.texture.pmremVersion=a.pmremVersion,t.set(a,A),a.addEventListener("dispose",r),A.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function mm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Em(i,t,e,n){const s={},r=new WeakMap;function o(A){const u=A.target;u.index!==null&&t.remove(u.index);for(const f in u.attributes)t.remove(u.attributes[f]);u.removeEventListener("dispose",o),delete s[u.id];const d=r.get(u);d&&(t.remove(d),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(A,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(A){const u=A.attributes;for(const d in u)t.update(u[d],i.ARRAY_BUFFER)}function l(A){const u=[],d=A.index,f=A.attributes.position;let m=0;if(d!==null){const I=d.array;m=d.version;for(let y=0,E=I.length;y<E;y+=3){const b=I[y+0],w=I[y+1],B=I[y+2];u.push(b,w,w,B,B,b)}}else if(f!==void 0){const I=f.array;m=f.version;for(let y=0,E=I.length/3-1;y<E;y+=3){const b=y+0,w=y+1,B=y+2;u.push(b,w,w,B,B,b)}}else return;const g=new(GA(u)?JA:YA)(u,1);g.version=m;const p=r.get(A);p&&t.remove(p),r.set(A,g)}function h(A){const u=r.get(A);if(u){const d=A.index;d!==null&&u.version<d.version&&l(A)}else l(A);return r.get(A)}return{get:a,update:c,getWireframeAttribute:h}}function _m(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,d){i.drawElements(n,d,r,u*o),e.update(d,n,1)}function l(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let g=0;for(let p=0;p<f;p++)g+=d[p];e.update(g,n,1)}function A(u,d,f,m){if(f===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,d[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,u,0,m,0,f);let p=0;for(let I=0;I<f;I++)p+=d[I]*m[I];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=A}function xm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function vm(i,t,e){const n=new WeakMap,s=new se;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,A=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==A){let x=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",x)};var d=x;u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],I=a.morphAttributes.normal||[],y=a.morphAttributes.color||[];let E=0;f===!0&&(E=1),m===!0&&(E=2),g===!0&&(E=3);let b=a.attributes.position.count*E,w=1;b>t.maxTextureSize&&(w=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);const B=new Float32Array(b*w*4*A),T=new HA(B,b,w,A);T.type=je,T.needsUpdate=!0;const v=E*4;for(let L=0;L<A;L++){const q=p[L],U=I[L],P=y[L],N=b*w*4*L;for(let O=0;O<q.count;O++){const H=O*v;f===!0&&(s.fromBufferAttribute(q,O),B[N+H+0]=s.x,B[N+H+1]=s.y,B[N+H+2]=s.z,B[N+H+3]=0),m===!0&&(s.fromBufferAttribute(U,O),B[N+H+4]=s.x,B[N+H+5]=s.y,B[N+H+6]=s.z,B[N+H+7]=0),g===!0&&(s.fromBufferAttribute(P,O),B[N+H+8]=s.x,B[N+H+9]=s.y,B[N+H+10]=s.z,B[N+H+11]=P.itemSize===4?s.w:1)}}u={count:A,texture:T,size:new et(b,w)},n.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];const m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function ym(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,A=t.get(c,h);if(s.get(A)!==l&&(t.update(A),s.set(A,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return A}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const pd=new ke,Dh=new nd(1,1),gd=new HA,md=new VA,Ed=new jA,Lh=[],Uh=[],Ph=new Float32Array(16),Qh=new Float32Array(9),Fh=new Float32Array(4);function js(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Lh[s];if(r===void 0&&(r=new Float32Array(s),Lh[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function sa(i,t){let e=Uh[t];e===void 0&&(e=new Int32Array(t),Uh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Cm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Im(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function Mm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function Sm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function wm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Re(e,n))return;Fh.set(n),i.uniformMatrix2fv(this.addr,!1,Fh),De(e,n)}}function Bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Re(e,n))return;Qh.set(n),i.uniformMatrix3fv(this.addr,!1,Qh),De(e,n)}}function bm(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Re(e,n))return;Ph.set(n),i.uniformMatrix4fv(this.addr,!1,Ph),De(e,n)}}function Tm(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function Dm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Lm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Um(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Pm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Qm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Fm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function Nm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(Dh.compareFunction=OA,r=Dh):r=pd,e.setTexture2D(t||r,s)}function km(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||md,s)}function Om(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ed,s)}function Gm(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||gd,s)}function zm(i){switch(i){case 5126:return Cm;case 35664:return Im;case 35665:return Mm;case 35666:return Sm;case 35674:return wm;case 35675:return Bm;case 35676:return bm;case 5124:case 35670:return Tm;case 35667:case 35671:return Rm;case 35668:case 35672:return Dm;case 35669:case 35673:return Lm;case 5125:return Um;case 36294:return Pm;case 36295:return Qm;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return km;case 35680:case 36300:case 36308:case 36293:return Om;case 36289:case 36303:case 36311:case 36292:return Gm}}function Hm(i,t){i.uniform1fv(this.addr,t)}function Vm(i,t){const e=js(t,this.size,2);i.uniform2fv(this.addr,e)}function Wm(i,t){const e=js(t,this.size,3);i.uniform3fv(this.addr,e)}function qm(i,t){const e=js(t,this.size,4);i.uniform4fv(this.addr,e)}function Xm(i,t){const e=js(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ym(i,t){const e=js(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jm(i,t){const e=js(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Km(i,t){i.uniform1iv(this.addr,t)}function $m(i,t){i.uniform2iv(this.addr,t)}function Zm(i,t){i.uniform3iv(this.addr,t)}function jm(i,t){i.uniform4iv(this.addr,t)}function tE(i,t){i.uniform1uiv(this.addr,t)}function eE(i,t){i.uniform2uiv(this.addr,t)}function nE(i,t){i.uniform3uiv(this.addr,t)}function iE(i,t){i.uniform4uiv(this.addr,t)}function sE(i,t,e){const n=this.cache,s=t.length,r=sa(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||pd,r[o])}function rE(i,t,e){const n=this.cache,s=t.length,r=sa(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||md,r[o])}function oE(i,t,e){const n=this.cache,s=t.length,r=sa(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ed,r[o])}function aE(i,t,e){const n=this.cache,s=t.length,r=sa(e,s);Re(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||gd,r[o])}function cE(i){switch(i){case 5126:return Hm;case 35664:return Vm;case 35665:return Wm;case 35666:return qm;case 35674:return Xm;case 35675:return Ym;case 35676:return Jm;case 5124:case 35670:return Km;case 35667:case 35671:return $m;case 35668:case 35672:return Zm;case 35669:case 35673:return jm;case 5125:return tE;case 36294:return eE;case 36295:return nE;case 36296:return iE;case 35678:case 36198:case 36298:case 36306:case 35682:return sE;case 35679:case 36299:case 36307:return rE;case 35680:case 36300:case 36308:case 36293:return oE;case 36289:case 36303:case 36311:case 36292:return aE}}class lE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=zm(e.type)}}class hE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=cE(e.type)}}class AE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const qa=/(\w+)(\])?(\[|\.)?/g;function Nh(i,t){i.seq.push(t),i.map[t.id]=t}function dE(i,t,e){const n=i.name,s=n.length;for(qa.lastIndex=0;;){const r=qa.exec(n),o=qa.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Nh(e,l===void 0?new lE(a,i,t):new hE(a,i,t));break}else{let A=e.map[a];A===void 0&&(A=new AE(a),Nh(e,A)),e=A}}}class Lo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);dE(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function kh(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const uE=37297;let fE=0;function pE(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Oh=new Ht;function gE(i){ie._getMatrix(Oh,ie.workingColorSpace,i);const t=`mat3( ${Oh.elements.map(e=>e.toFixed(4))} )`;switch(ie.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case de:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Gh(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+pE(i.getShaderSource(t),o)}else return s}function mE(i,t){const e=gE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function EE(i,t){let e;switch(t){case zu:e="Linear";break;case Hu:e="Reinhard";break;case Vu:e="Cineon";break;case TA:e="ACESFilmic";break;case qu:e="AgX";break;case Xu:e="Neutral";break;case Wu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Io=new R;function _E(){ie.getLuminanceCoefficients(Io);const i=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Er).join(`
`)}function vE(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function yE(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Er(i){return i!==""}function zh(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const CE=/^[ \t]*#include +<([\w\d./]+)>/gm;function kc(i){return i.replace(CE,ME)}const IE=new Map;function ME(i,t){let e=Xt[t];if(e===void 0){const n=IE.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return kc(e)}const SE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vh(i){return i.replace(SE,wE)}function wE(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function BE(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===BA?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===vu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function bE(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ki:case zs:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function TE(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case zs:t="ENVMAP_MODE_REFRACTION";break}return t}function RE(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case bA:t="ENVMAP_BLENDING_MULTIPLY";break;case Ou:t="ENVMAP_BLENDING_MIX";break;case Gu:t="ENVMAP_BLENDING_ADD";break}return t}function DE(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function LE(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=BE(e),l=bE(e),h=TE(e),A=RE(e),u=DE(e),d=xE(e),f=vE(r),m=s.createProgram();let g,p,I=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Er).join(`
`),p.length>0&&(p+=`
`)):(g=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Er).join(`
`),p=[Wh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+A:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?Xt.tonemapping_pars_fragment:"",e.toneMapping!==wi?EE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,mE("linearToOutputTexel",e.outputColorSpace),_E(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Er).join(`
`)),o=kc(o),o=zh(o,e),o=Hh(o,e),a=kc(a),a=zh(a,e),a=Hh(a,e),o=Vh(o),a=Vh(a),e.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Hl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Hl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=I+g+o,E=I+p+a,b=kh(s,s.VERTEX_SHADER,y),w=kh(s,s.FRAGMENT_SHADER,E);s.attachShader(m,b),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function B(L){if(i.debug.checkShaderErrors){const q=s.getProgramInfoLog(m).trim(),U=s.getShaderInfoLog(b).trim(),P=s.getShaderInfoLog(w).trim();let N=!0,O=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(N=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,b,w);else{const H=Gh(s,b,"vertex"),G=Gh(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+H+`
`+G)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(U===""||P==="")&&(O=!1);O&&(L.diagnostics={runnable:N,programLog:q,vertexShader:{log:U,prefix:g},fragmentShader:{log:P,prefix:p}})}s.deleteShader(b),s.deleteShader(w),T=new Lo(s,m),v=yE(s,m)}let T;this.getUniforms=function(){return T===void 0&&B(this),T};let v;this.getAttributes=function(){return v===void 0&&B(this),v};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(m,uE)),x},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fE++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=w,this}let UE=0;class PE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new QE(t),e.set(t,n)),n}}class QE{constructor(t){this.id=UE++,this.code=t,this.usedTimes=0}}function FE(i,t,e,n,s,r,o){const a=new qA,c=new PE,l=new Set,h=[],A=s.logarithmicDepthBuffer,u=s.vertexTextures;let d=s.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return l.add(v),v===0?"uv":`uv${v}`}function g(v,x,L,q,U){const P=q.fog,N=U.geometry,O=v.isMeshStandardMaterial?q.environment:null,H=(v.isMeshStandardMaterial?e:t).get(v.envMap||O),G=H&&H.mapping===ta?H.image.height:null,j=f[v.type];v.precision!==null&&(d=s.getMaxPrecision(v.precision),d!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",d,"instead."));const ct=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,dt=ct!==void 0?ct.length:0;let bt=0;N.morphAttributes.position!==void 0&&(bt=1),N.morphAttributes.normal!==void 0&&(bt=2),N.morphAttributes.color!==void 0&&(bt=3);let Vt,X,st,It;if(j){const he=Nn[j];Vt=he.vertexShader,X=he.fragmentShader}else Vt=v.vertexShader,X=v.fragmentShader,c.update(v),st=c.getVertexShaderID(v),It=c.getFragmentShaderID(v);const nt=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Gt=U.isInstancedMesh===!0,Ft=U.isBatchedMesh===!0,Zt=!!v.map,Z=!!v.matcap,at=!!H,S=!!v.aoMap,Bt=!!v.lightMap,it=!!v.bumpMap,xt=!!v.normalMap,lt=!!v.displacementMap,Qt=!!v.emissiveMap,mt=!!v.metalnessMap,M=!!v.roughnessMap,_=v.anisotropy>0,z=v.clearcoat>0,J=v.dispersion>0,tt=v.iridescence>0,K=v.sheen>0,wt=v.transmission>0,ut=_&&!!v.anisotropyMap,_t=z&&!!v.clearcoatMap,Kt=z&&!!v.clearcoatNormalMap,ot=z&&!!v.clearcoatRoughnessMap,yt=tt&&!!v.iridescenceMap,Pt=tt&&!!v.iridescenceThicknessMap,Nt=K&&!!v.sheenColorMap,Ct=K&&!!v.sheenRoughnessMap,$t=!!v.specularMap,qt=!!v.specularColorMap,fe=!!v.specularIntensityMap,Q=wt&&!!v.transmissionMap,ft=wt&&!!v.thicknessMap,Y=!!v.gradientMap,$=!!v.alphaMap,Et=v.alphaTest>0,gt=!!v.alphaHash,Wt=!!v.extensions;let xe=wi;v.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(xe=i.toneMapping);const Ge={shaderID:j,shaderType:v.type,shaderName:v.name,vertexShader:Vt,fragmentShader:X,defines:v.defines,customVertexShaderID:st,customFragmentShaderID:It,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:d,batching:Ft,batchingColor:Ft&&U._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&U.instanceColor!==null,instancingMorph:Gt&&U.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:nt===null?i.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Zi,alphaToCoverage:!!v.alphaToCoverage,map:Zt,matcap:Z,envMap:at,envMapMode:at&&H.mapping,envMapCubeUVHeight:G,aoMap:S,lightMap:Bt,bumpMap:it,normalMap:xt,displacementMap:u&&lt,emissiveMap:Qt,normalMapObjectSpace:xt&&v.normalMapType===$u,normalMapTangentSpace:xt&&v.normalMapType===ol,metalnessMap:mt,roughnessMap:M,anisotropy:_,anisotropyMap:ut,clearcoat:z,clearcoatMap:_t,clearcoatNormalMap:Kt,clearcoatRoughnessMap:ot,dispersion:J,iridescence:tt,iridescenceMap:yt,iridescenceThicknessMap:Pt,sheen:K,sheenColorMap:Nt,sheenRoughnessMap:Ct,specularMap:$t,specularColorMap:qt,specularIntensityMap:fe,transmission:wt,transmissionMap:Q,thicknessMap:ft,gradientMap:Y,opaque:v.transparent===!1&&v.blending===Us&&v.alphaToCoverage===!1,alphaMap:$,alphaTest:Et,alphaHash:gt,combine:v.combine,mapUv:Zt&&m(v.map.channel),aoMapUv:S&&m(v.aoMap.channel),lightMapUv:Bt&&m(v.lightMap.channel),bumpMapUv:it&&m(v.bumpMap.channel),normalMapUv:xt&&m(v.normalMap.channel),displacementMapUv:lt&&m(v.displacementMap.channel),emissiveMapUv:Qt&&m(v.emissiveMap.channel),metalnessMapUv:mt&&m(v.metalnessMap.channel),roughnessMapUv:M&&m(v.roughnessMap.channel),anisotropyMapUv:ut&&m(v.anisotropyMap.channel),clearcoatMapUv:_t&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Pt&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:Nt&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Ct&&m(v.sheenRoughnessMap.channel),specularMapUv:$t&&m(v.specularMap.channel),specularColorMapUv:qt&&m(v.specularColorMap.channel),specularIntensityMapUv:fe&&m(v.specularIntensityMap.channel),transmissionMapUv:Q&&m(v.transmissionMap.channel),thicknessMapUv:ft&&m(v.thicknessMap.channel),alphaMapUv:$&&m(v.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(xt||_),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(Zt||$),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:A,reverseDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:dt,morphTextureStride:bt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Zt&&v.map.isVideoTexture===!0&&ie.getTransfer(v.map.colorSpace)===de,decodeVideoTextureEmissive:Qt&&v.emissiveMap.isVideoTexture===!0&&ie.getTransfer(v.emissiveMap.colorSpace)===de,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===vn,flipSided:v.side===qe,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Wt&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&v.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function p(v){const x=[];if(v.shaderID?x.push(v.shaderID):(x.push(v.customVertexShaderID),x.push(v.customFragmentShaderID)),v.defines!==void 0)for(const L in v.defines)x.push(L),x.push(v.defines[L]);return v.isRawShaderMaterial===!1&&(I(x,v),y(x,v),x.push(i.outputColorSpace)),x.push(v.customProgramCacheKey),x.join()}function I(v,x){v.push(x.precision),v.push(x.outputColorSpace),v.push(x.envMapMode),v.push(x.envMapCubeUVHeight),v.push(x.mapUv),v.push(x.alphaMapUv),v.push(x.lightMapUv),v.push(x.aoMapUv),v.push(x.bumpMapUv),v.push(x.normalMapUv),v.push(x.displacementMapUv),v.push(x.emissiveMapUv),v.push(x.metalnessMapUv),v.push(x.roughnessMapUv),v.push(x.anisotropyMapUv),v.push(x.clearcoatMapUv),v.push(x.clearcoatNormalMapUv),v.push(x.clearcoatRoughnessMapUv),v.push(x.iridescenceMapUv),v.push(x.iridescenceThicknessMapUv),v.push(x.sheenColorMapUv),v.push(x.sheenRoughnessMapUv),v.push(x.specularMapUv),v.push(x.specularColorMapUv),v.push(x.specularIntensityMapUv),v.push(x.transmissionMapUv),v.push(x.thicknessMapUv),v.push(x.combine),v.push(x.fogExp2),v.push(x.sizeAttenuation),v.push(x.morphTargetsCount),v.push(x.morphAttributeCount),v.push(x.numDirLights),v.push(x.numPointLights),v.push(x.numSpotLights),v.push(x.numSpotLightMaps),v.push(x.numHemiLights),v.push(x.numRectAreaLights),v.push(x.numDirLightShadows),v.push(x.numPointLightShadows),v.push(x.numSpotLightShadows),v.push(x.numSpotLightShadowsWithMaps),v.push(x.numLightProbes),v.push(x.shadowMapType),v.push(x.toneMapping),v.push(x.numClippingPlanes),v.push(x.numClipIntersection),v.push(x.depthPacking)}function y(v,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),v.push(a.mask)}function E(v){const x=f[v.type];let L;if(x){const q=Nn[x];L=$A.clone(q.uniforms)}else L=v.uniforms;return L}function b(v,x){let L;for(let q=0,U=h.length;q<U;q++){const P=h[q];if(P.cacheKey===x){L=P,++L.usedTimes;break}}return L===void 0&&(L=new LE(i,x,v,r),h.push(L)),L}function w(v){if(--v.usedTimes===0){const x=h.indexOf(v);h[x]=h[h.length-1],h.pop(),v.destroy()}}function B(v){c.remove(v)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:b,releaseProgram:w,releaseShaderCache:B,programs:h,dispose:T}}function NE(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function kE(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function qh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Xh(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(A,u,d,f,m,g){let p=i[t];return p===void 0?(p={id:A.id,object:A,geometry:u,material:d,groupOrder:f,renderOrder:A.renderOrder,z:m,group:g},i[t]=p):(p.id=A.id,p.object=A,p.geometry=u,p.material=d,p.groupOrder=f,p.renderOrder=A.renderOrder,p.z=m,p.group=g),t++,p}function a(A,u,d,f,m,g){const p=o(A,u,d,f,m,g);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function c(A,u,d,f,m,g){const p=o(A,u,d,f,m,g);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function l(A,u){e.length>1&&e.sort(A||kE),n.length>1&&n.sort(u||qh),s.length>1&&s.sort(u||qh)}function h(){for(let A=t,u=i.length;A<u;A++){const d=i[A];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function OE(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new Xh,i.set(n,[o])):s>=r.length?(o=new Xh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function GE(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Ut};break;case"SpotLight":e={position:new R,direction:new R,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function zE(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new et,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let HE=0;function VE(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function WE(i){const t=new GE,e=zE(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);const s=new R,r=new re,o=new re;function a(l){let h=0,A=0,u=0;for(let v=0;v<9;v++)n.probe[v].set(0,0,0);let d=0,f=0,m=0,g=0,p=0,I=0,y=0,E=0,b=0,w=0,B=0;l.sort(VE);for(let v=0,x=l.length;v<x;v++){const L=l[v],q=L.color,U=L.intensity,P=L.distance,N=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=q.r*U,A+=q.g*U,u+=q.b*U;else if(L.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(L.sh.coefficients[O],U);B++}else if(L.isDirectionalLight){const O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const H=L.shadow,G=e.get(L);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=N,n.directionalShadowMatrix[d]=L.shadow.matrix,I++}n.directional[d]=O,d++}else if(L.isSpotLight){const O=t.get(L);O.position.setFromMatrixPosition(L.matrixWorld),O.color.copy(q).multiplyScalar(U),O.distance=P,O.coneCos=Math.cos(L.angle),O.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),O.decay=L.decay,n.spot[m]=O;const H=L.shadow;if(L.map&&(n.spotLightMap[b]=L.map,b++,H.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[m]=H.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,n.spotShadow[m]=G,n.spotShadowMap[m]=N,E++}m++}else if(L.isRectAreaLight){const O=t.get(L);O.color.copy(q).multiplyScalar(U),O.halfWidth.set(L.width*.5,0,0),O.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=O,g++}else if(L.isPointLight){const O=t.get(L);if(O.color.copy(L.color).multiplyScalar(L.intensity),O.distance=L.distance,O.decay=L.decay,L.castShadow){const H=L.shadow,G=e.get(L);G.shadowIntensity=H.intensity,G.shadowBias=H.bias,G.shadowNormalBias=H.normalBias,G.shadowRadius=H.radius,G.shadowMapSize=H.mapSize,G.shadowCameraNear=H.camera.near,G.shadowCameraFar=H.camera.far,n.pointShadow[f]=G,n.pointShadowMap[f]=N,n.pointShadowMatrix[f]=L.shadow.matrix,y++}n.point[f]=O,f++}else if(L.isHemisphereLight){const O=t.get(L);O.skyColor.copy(L.color).multiplyScalar(U),O.groundColor.copy(L.groundColor).multiplyScalar(U),n.hemi[p]=O,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=A,n.ambient[2]=u;const T=n.hash;(T.directionalLength!==d||T.pointLength!==f||T.spotLength!==m||T.rectAreaLength!==g||T.hemiLength!==p||T.numDirectionalShadows!==I||T.numPointShadows!==y||T.numSpotShadows!==E||T.numSpotMaps!==b||T.numLightProbes!==B)&&(n.directional.length=d,n.spot.length=m,n.rectArea.length=g,n.point.length=f,n.hemi.length=p,n.directionalShadow.length=I,n.directionalShadowMap.length=I,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=I,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=E+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=B,T.directionalLength=d,T.pointLength=f,T.spotLength=m,T.rectAreaLength=g,T.hemiLength=p,T.numDirectionalShadows=I,T.numPointShadows=y,T.numSpotShadows=E,T.numSpotMaps=b,T.numLightProbes=B,n.version=HE++)}function c(l,h){let A=0,u=0,d=0,f=0,m=0;const g=h.matrixWorldInverse;for(let p=0,I=l.length;p<I;p++){const y=l[p];if(y.isDirectionalLight){const E=n.directional[A];E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),A++}else if(y.isSpotLight){const E=n.spot[d];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(y.isRectAreaLight){const E=n.rectArea[f];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(y.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(y.width*.5,0,0),E.halfHeight.set(0,y.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),f++}else if(y.isPointLight){const E=n.point[u];E.position.setFromMatrixPosition(y.matrixWorld),E.position.applyMatrix4(g),u++}else if(y.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(y.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Yh(i){const t=new WE(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function qE(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new Yh(i),t.set(s,[a])):r>=o.length?(a=new Yh(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const XE=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,YE=`uniform sampler2D shadow_pass;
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
}`;function JE(i,t,e){let n=new ll;const s=new et,r=new et,o=new se,a=new pp({depthPacking:Ku}),c=new gp,l={},h=e.maxTextureSize,A={[bi]:qe,[qe]:bi,[vn]:vn},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new et},radius:{value:4}},vertexShader:XE,fragmentShader:YE}),d=u.clone();d.defines.HORIZONTAL_PASS=1;const f=new Le;f.setAttribute("position",new Ce(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Ot(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=BA;let p=this.type;this.render=function(w,B,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const v=i.getRenderTarget(),x=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),q=i.state;q.setBlending(Si),q.buffers.color.setClear(1,1,1,1),q.buffers.depth.setTest(!0),q.setScissorTest(!1);const U=p!==ei&&this.type===ei,P=p===ei&&this.type!==ei;for(let N=0,O=w.length;N<O;N++){const H=w[N],G=H.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const j=G.getFrameExtents();if(s.multiply(j),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,G.mapSize.y=r.y)),G.map===null||U===!0||P===!0){const dt=this.type!==ei?{minFilter:sn,magFilter:sn}:{};G.map!==null&&G.map.dispose(),G.map=new ji(s.x,s.y,dt),G.map.texture.name=H.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const ct=G.getViewportCount();for(let dt=0;dt<ct;dt++){const bt=G.getViewport(dt);o.set(r.x*bt.x,r.y*bt.y,r.x*bt.z,r.y*bt.w),q.viewport(o),G.updateMatrices(H,dt),n=G.getFrustum(),E(B,T,G.camera,H,this.type)}G.isPointLightShadow!==!0&&this.type===ei&&I(G,T),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(v,x,L)};function I(w,B){const T=t.update(m);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,d.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ji(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(B,null,T,u,m,null),d.uniforms.shadow_pass.value=w.mapPass.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(B,null,T,d,m,null)}function y(w,B,T,v){let x=null;const L=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)x=L;else if(x=T.isPointLight===!0?c:a,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const q=x.uuid,U=B.uuid;let P=l[q];P===void 0&&(P={},l[q]=P);let N=P[U];N===void 0&&(N=x.clone(),P[U]=N,B.addEventListener("dispose",b)),x=N}if(x.visible=B.visible,x.wireframe=B.wireframe,v===ei?x.side=B.shadowSide!==null?B.shadowSide:B.side:x.side=B.shadowSide!==null?B.shadowSide:A[B.side],x.alphaMap=B.alphaMap,x.alphaTest=B.alphaTest,x.map=B.map,x.clipShadows=B.clipShadows,x.clippingPlanes=B.clippingPlanes,x.clipIntersection=B.clipIntersection,x.displacementMap=B.displacementMap,x.displacementScale=B.displacementScale,x.displacementBias=B.displacementBias,x.wireframeLinewidth=B.wireframeLinewidth,x.linewidth=B.linewidth,T.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const q=i.properties.get(x);q.light=T}return x}function E(w,B,T,v,x){if(w.visible===!1)return;if(w.layers.test(B.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&x===ei)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const U=t.update(w),P=w.material;if(Array.isArray(P)){const N=U.groups;for(let O=0,H=N.length;O<H;O++){const G=N[O],j=P[G.materialIndex];if(j&&j.visible){const ct=y(w,j,v,x);w.onBeforeShadow(i,w,B,T,U,ct,G),i.renderBufferDirect(T,null,U,ct,w,G),w.onAfterShadow(i,w,B,T,U,ct,G)}}}else if(P.visible){const N=y(w,P,v,x);w.onBeforeShadow(i,w,B,T,U,N,null),i.renderBufferDirect(T,null,U,N,w,null),w.onAfterShadow(i,w,B,T,U,N,null)}}const q=w.children;for(let U=0,P=q.length;U<P;U++)E(q[U],B,T,v,x)}function b(w){w.target.removeEventListener("dispose",b);for(const T in l){const v=l[T],x=w.target.uuid;x in v&&(v[x].dispose(),delete v[x])}}}const KE={[oc]:ac,[cc]:Ac,[lc]:dc,[Gs]:hc,[ac]:oc,[Ac]:cc,[dc]:lc,[hc]:Gs};function $E(i,t){function e(){let Q=!1;const ft=new se;let Y=null;const $=new se(0,0,0,0);return{setMask:function(Et){Y!==Et&&!Q&&(i.colorMask(Et,Et,Et,Et),Y=Et)},setLocked:function(Et){Q=Et},setClear:function(Et,gt,Wt,xe,Ge){Ge===!0&&(Et*=xe,gt*=xe,Wt*=xe),ft.set(Et,gt,Wt,xe),$.equals(ft)===!1&&(i.clearColor(Et,gt,Wt,xe),$.copy(ft))},reset:function(){Q=!1,Y=null,$.set(-1,0,0,0)}}}function n(){let Q=!1,ft=!1,Y=null,$=null,Et=null;return{setReversed:function(gt){if(ft!==gt){const Wt=t.get("EXT_clip_control");ft?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const xe=Et;Et=null,this.setClear(xe)}ft=gt},getReversed:function(){return ft},setTest:function(gt){gt?nt(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(gt){Y!==gt&&!Q&&(i.depthMask(gt),Y=gt)},setFunc:function(gt){if(ft&&(gt=KE[gt]),$!==gt){switch(gt){case oc:i.depthFunc(i.NEVER);break;case ac:i.depthFunc(i.ALWAYS);break;case cc:i.depthFunc(i.LESS);break;case Gs:i.depthFunc(i.LEQUAL);break;case lc:i.depthFunc(i.EQUAL);break;case hc:i.depthFunc(i.GEQUAL);break;case Ac:i.depthFunc(i.GREATER);break;case dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}$=gt}},setLocked:function(gt){Q=gt},setClear:function(gt){Et!==gt&&(ft&&(gt=1-gt),i.clearDepth(gt),Et=gt)},reset:function(){Q=!1,Y=null,$=null,Et=null,ft=!1}}}function s(){let Q=!1,ft=null,Y=null,$=null,Et=null,gt=null,Wt=null,xe=null,Ge=null;return{setTest:function(he){Q||(he?nt(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(he){ft!==he&&!Q&&(i.stencilMask(he),ft=he)},setFunc:function(he,Mn,qn){(Y!==he||$!==Mn||Et!==qn)&&(i.stencilFunc(he,Mn,qn),Y=he,$=Mn,Et=qn)},setOp:function(he,Mn,qn){(gt!==he||Wt!==Mn||xe!==qn)&&(i.stencilOp(he,Mn,qn),gt=he,Wt=Mn,xe=qn)},setLocked:function(he){Q=he},setClear:function(he){Ge!==he&&(i.clearStencil(he),Ge=he)},reset:function(){Q=!1,ft=null,Y=null,$=null,Et=null,gt=null,Wt=null,xe=null,Ge=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},A={},u=new WeakMap,d=[],f=null,m=!1,g=null,p=null,I=null,y=null,E=null,b=null,w=null,B=new Ut(0,0,0),T=0,v=!1,x=null,L=null,q=null,U=null,P=null;const N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,H=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(G)[1]),O=H>=1):G.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),O=H>=2);let j=null,ct={};const dt=i.getParameter(i.SCISSOR_BOX),bt=i.getParameter(i.VIEWPORT),Vt=new se().fromArray(dt),X=new se().fromArray(bt);function st(Q,ft,Y,$){const Et=new Uint8Array(4),gt=i.createTexture();i.bindTexture(Q,gt),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<Y;Wt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,$,0,i.RGBA,i.UNSIGNED_BYTE,Et):i.texImage2D(ft+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Et);return gt}const It={};It[i.TEXTURE_2D]=st(i.TEXTURE_2D,i.TEXTURE_2D,1),It[i.TEXTURE_CUBE_MAP]=st(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),It[i.TEXTURE_2D_ARRAY]=st(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),It[i.TEXTURE_3D]=st(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),nt(i.DEPTH_TEST),o.setFunc(Gs),it(!1),xt(kl),nt(i.CULL_FACE),S(Si);function nt(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function Mt(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function Gt(Q,ft){return A[Q]!==ft?(i.bindFramebuffer(Q,ft),A[Q]=ft,Q===i.DRAW_FRAMEBUFFER&&(A[i.FRAMEBUFFER]=ft),Q===i.FRAMEBUFFER&&(A[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function Ft(Q,ft){let Y=d,$=!1;if(Q){Y=u.get(ft),Y===void 0&&(Y=[],u.set(ft,Y));const Et=Q.textures;if(Y.length!==Et.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let gt=0,Wt=Et.length;gt<Wt;gt++)Y[gt]=i.COLOR_ATTACHMENT0+gt;Y.length=Et.length,$=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,$=!0);$&&i.drawBuffers(Y)}function Zt(Q){return f!==Q?(i.useProgram(Q),f=Q,!0):!1}const Z={[Wi]:i.FUNC_ADD,[Cu]:i.FUNC_SUBTRACT,[Iu]:i.FUNC_REVERSE_SUBTRACT};Z[Mu]=i.MIN,Z[Su]=i.MAX;const at={[wu]:i.ZERO,[Bu]:i.ONE,[bu]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[Pu]:i.SRC_ALPHA_SATURATE,[Lu]:i.DST_COLOR,[Ru]:i.DST_ALPHA,[Tu]:i.ONE_MINUS_SRC_COLOR,[rc]:i.ONE_MINUS_SRC_ALPHA,[Uu]:i.ONE_MINUS_DST_COLOR,[Du]:i.ONE_MINUS_DST_ALPHA,[Qu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Nu]:i.CONSTANT_ALPHA,[ku]:i.ONE_MINUS_CONSTANT_ALPHA};function S(Q,ft,Y,$,Et,gt,Wt,xe,Ge,he){if(Q===Si){m===!0&&(Mt(i.BLEND),m=!1);return}if(m===!1&&(nt(i.BLEND),m=!0),Q!==yu){if(Q!==g||he!==v){if((p!==Wi||E!==Wi)&&(i.blendEquation(i.FUNC_ADD),p=Wi,E=Wi),he)switch(Q){case Us:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Us:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ic:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}I=null,y=null,b=null,w=null,B.set(0,0,0),T=0,g=Q,v=he}return}Et=Et||ft,gt=gt||Y,Wt=Wt||$,(ft!==p||Et!==E)&&(i.blendEquationSeparate(Z[ft],Z[Et]),p=ft,E=Et),(Y!==I||$!==y||gt!==b||Wt!==w)&&(i.blendFuncSeparate(at[Y],at[$],at[gt],at[Wt]),I=Y,y=$,b=gt,w=Wt),(xe.equals(B)===!1||Ge!==T)&&(i.blendColor(xe.r,xe.g,xe.b,Ge),B.copy(xe),T=Ge),g=Q,v=!1}function Bt(Q,ft){Q.side===vn?Mt(i.CULL_FACE):nt(i.CULL_FACE);let Y=Q.side===qe;ft&&(Y=!Y),it(Y),Q.blending===Us&&Q.transparent===!1?S(Si):S(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);const $=Q.stencilWrite;a.setTest($),$&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Qt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?nt(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(Q){x!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),x=Q)}function xt(Q){Q!==_u?(nt(i.CULL_FACE),Q!==L&&(Q===kl?i.cullFace(i.BACK):Q===xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),L=Q}function lt(Q){Q!==q&&(O&&i.lineWidth(Q),q=Q)}function Qt(Q,ft,Y){Q?(nt(i.POLYGON_OFFSET_FILL),(U!==ft||P!==Y)&&(i.polygonOffset(ft,Y),U=ft,P=Y)):Mt(i.POLYGON_OFFSET_FILL)}function mt(Q){Q?nt(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function M(Q){Q===void 0&&(Q=i.TEXTURE0+N-1),j!==Q&&(i.activeTexture(Q),j=Q)}function _(Q,ft,Y){Y===void 0&&(j===null?Y=i.TEXTURE0+N-1:Y=j);let $=ct[Y];$===void 0&&($={type:void 0,texture:void 0},ct[Y]=$),($.type!==Q||$.texture!==ft)&&(j!==Y&&(i.activeTexture(Y),j=Y),i.bindTexture(Q,ft||It[Q]),$.type=Q,$.texture=ft)}function z(){const Q=ct[j];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function tt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Pt(){try{i.texImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Nt(Q){Vt.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),Vt.copy(Q))}function Ct(Q){X.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),X.copy(Q))}function $t(Q,ft){let Y=l.get(ft);Y===void 0&&(Y=new WeakMap,l.set(ft,Y));let $=Y.get(Q);$===void 0&&($=i.getUniformBlockIndex(ft,Q.name),Y.set(Q,$))}function qt(Q,ft){const $=l.get(ft).get(Q);c.get(ft)!==$&&(i.uniformBlockBinding(ft,$,Q.__bindingPointIndex),c.set(ft,$))}function fe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},j=null,ct={},A={},u=new WeakMap,d=[],f=null,m=!1,g=null,p=null,I=null,y=null,E=null,b=null,w=null,B=new Ut(0,0,0),T=0,v=!1,x=null,L=null,q=null,U=null,P=null,Vt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:nt,disable:Mt,bindFramebuffer:Gt,drawBuffers:Ft,useProgram:Zt,setBlending:S,setMaterial:Bt,setFlipSided:it,setCullFace:xt,setLineWidth:lt,setPolygonOffset:Qt,setScissorTest:mt,activeTexture:M,bindTexture:_,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:yt,texImage3D:Pt,updateUBOMapping:$t,uniformBlockBinding:qt,texStorage2D:Kt,texStorage3D:ot,texSubImage2D:K,texSubImage3D:wt,compressedTexSubImage2D:ut,compressedTexSubImage3D:_t,scissor:Nt,viewport:Ct,reset:fe}}function ZE(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new et,h=new WeakMap;let A;const u=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(M,_){return d?new OffscreenCanvas(M,_):Vo("canvas")}function m(M,_,z){let J=1;const tt=mt(M);if((tt.width>z||tt.height>z)&&(J=z/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const K=Math.floor(J*tt.width),wt=Math.floor(J*tt.height);A===void 0&&(A=f(K,wt));const ut=_?f(K,wt):A;return ut.width=K,ut.height=wt,ut.getContext("2d").drawImage(M,0,0,K,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+K+"x"+wt+")."),ut}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),M;return M}function g(M){return M.generateMipmaps}function p(M){i.generateMipmap(M)}function I(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(M,_,z,J,tt=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let K=_;if(_===i.RED&&(z===i.FLOAT&&(K=i.R32F),z===i.HALF_FLOAT&&(K=i.R16F),z===i.UNSIGNED_BYTE&&(K=i.R8)),_===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.R8UI),z===i.UNSIGNED_SHORT&&(K=i.R16UI),z===i.UNSIGNED_INT&&(K=i.R32UI),z===i.BYTE&&(K=i.R8I),z===i.SHORT&&(K=i.R16I),z===i.INT&&(K=i.R32I)),_===i.RG&&(z===i.FLOAT&&(K=i.RG32F),z===i.HALF_FLOAT&&(K=i.RG16F),z===i.UNSIGNED_BYTE&&(K=i.RG8)),_===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RG8UI),z===i.UNSIGNED_SHORT&&(K=i.RG16UI),z===i.UNSIGNED_INT&&(K=i.RG32UI),z===i.BYTE&&(K=i.RG8I),z===i.SHORT&&(K=i.RG16I),z===i.INT&&(K=i.RG32I)),_===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGB8UI),z===i.UNSIGNED_SHORT&&(K=i.RGB16UI),z===i.UNSIGNED_INT&&(K=i.RGB32UI),z===i.BYTE&&(K=i.RGB8I),z===i.SHORT&&(K=i.RGB16I),z===i.INT&&(K=i.RGB32I)),_===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),z===i.UNSIGNED_INT&&(K=i.RGBA32UI),z===i.BYTE&&(K=i.RGBA8I),z===i.SHORT&&(K=i.RGBA16I),z===i.INT&&(K=i.RGBA32I)),_===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),_===i.RGBA){const wt=tt?zo:ie.getTransfer(J);z===i.FLOAT&&(K=i.RGBA32F),z===i.HALF_FLOAT&&(K=i.RGBA16F),z===i.UNSIGNED_BYTE&&(K=wt===de?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function E(M,_){let z;return M?_===null||_===$i||_===Vs?z=i.DEPTH24_STENCIL8:_===je?z=i.DEPTH32F_STENCIL8:_===Tr&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===$i||_===Vs?z=i.DEPTH_COMPONENT24:_===je?z=i.DEPTH_COMPONENT32F:_===Tr&&(z=i.DEPTH_COMPONENT16),z}function b(M,_){return g(M)===!0||M.isFramebufferTexture&&M.minFilter!==sn&&M.minFilter!==en?Math.log2(Math.max(_.width,_.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?_.mipmaps.length:1}function w(M){const _=M.target;_.removeEventListener("dispose",w),T(_),_.isVideoTexture&&h.delete(_)}function B(M){const _=M.target;_.removeEventListener("dispose",B),x(_)}function T(M){const _=n.get(M);if(_.__webglInit===void 0)return;const z=M.source,J=u.get(z);if(J){const tt=J[_.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&v(M),Object.keys(J).length===0&&u.delete(z)}n.remove(M)}function v(M){const _=n.get(M);i.deleteTexture(_.__webglTexture);const z=M.source,J=u.get(z);delete J[_.__cacheKey],o.memory.textures--}function x(M){const _=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(_.__webglFramebuffer[J]))for(let tt=0;tt<_.__webglFramebuffer[J].length;tt++)i.deleteFramebuffer(_.__webglFramebuffer[J][tt]);else i.deleteFramebuffer(_.__webglFramebuffer[J]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[J])}else{if(Array.isArray(_.__webglFramebuffer))for(let J=0;J<_.__webglFramebuffer.length;J++)i.deleteFramebuffer(_.__webglFramebuffer[J]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let J=0;J<_.__webglColorRenderbuffer.length;J++)_.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[J]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const z=M.textures;for(let J=0,tt=z.length;J<tt;J++){const K=n.get(z[J]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(z[J])}n.remove(M)}let L=0;function q(){L=0}function U(){const M=L;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),L+=1,M}function P(M){const _=[];return _.push(M.wrapS),_.push(M.wrapT),_.push(M.wrapR||0),_.push(M.magFilter),_.push(M.minFilter),_.push(M.anisotropy),_.push(M.internalFormat),_.push(M.format),_.push(M.type),_.push(M.generateMipmaps),_.push(M.premultiplyAlpha),_.push(M.flipY),_.push(M.unpackAlignment),_.push(M.colorSpace),_.join()}function N(M,_){const z=n.get(M);if(M.isVideoTexture&&lt(M),M.isRenderTargetTexture===!1&&M.version>0&&z.__version!==M.version){const J=M.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,M,_);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+_)}function O(M,_){const z=n.get(M);if(M.version>0&&z.__version!==M.version){X(z,M,_);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+_)}function H(M,_){const z=n.get(M);if(M.version>0&&z.__version!==M.version){X(z,M,_);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+_)}function G(M,_){const z=n.get(M);if(M.version>0&&z.__version!==M.version){st(z,M,_);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+_)}const j={[Hs]:i.REPEAT,[Ci]:i.CLAMP_TO_EDGE,[pc]:i.MIRRORED_REPEAT},ct={[sn]:i.NEAREST,[Yu]:i.NEAREST_MIPMAP_NEAREST,[Yr]:i.NEAREST_MIPMAP_LINEAR,[en]:i.LINEAR,[Aa]:i.LINEAR_MIPMAP_NEAREST,[Dn]:i.LINEAR_MIPMAP_LINEAR},dt={[Zu]:i.NEVER,[rf]:i.ALWAYS,[ju]:i.LESS,[OA]:i.LEQUAL,[tf]:i.EQUAL,[sf]:i.GEQUAL,[ef]:i.GREATER,[nf]:i.NOTEQUAL};function bt(M,_){if(_.type===je&&t.has("OES_texture_float_linear")===!1&&(_.magFilter===en||_.magFilter===Aa||_.magFilter===Yr||_.magFilter===Dn||_.minFilter===en||_.minFilter===Aa||_.minFilter===Yr||_.minFilter===Dn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,j[_.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,j[_.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,j[_.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ct[_.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ct[_.minFilter]),_.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,dt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===sn||_.minFilter!==Yr&&_.minFilter!==Dn||_.type===je&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function Vt(M,_){let z=!1;M.__webglInit===void 0&&(M.__webglInit=!0,_.addEventListener("dispose",w));const J=_.source;let tt=u.get(J);tt===void 0&&(tt={},u.set(J,tt));const K=P(_);if(K!==M.__cacheKey){tt[K]===void 0&&(tt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),tt[K].usedTimes++;const wt=tt[M.__cacheKey];wt!==void 0&&(tt[M.__cacheKey].usedTimes--,wt.usedTimes===0&&v(_)),M.__cacheKey=K,M.__webglTexture=tt[K].texture}return z}function X(M,_,z){let J=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(J=i.TEXTURE_3D);const tt=Vt(M,_),K=_.source;e.bindTexture(J,M.__webglTexture,i.TEXTURE0+z);const wt=n.get(K);if(K.version!==wt.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);const ut=ie.getPrimaries(ie.workingColorSpace),_t=_.colorSpace===kn?null:ie.getPrimaries(_.colorSpace),Kt=_.colorSpace===kn||ut===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let ot=m(_.image,!1,s.maxTextureSize);ot=Qt(_,ot);const yt=r.convert(_.format,_.colorSpace),Pt=r.convert(_.type);let Nt=y(_.internalFormat,yt,Pt,_.colorSpace,_.isVideoTexture);bt(J,_);let Ct;const $t=_.mipmaps,qt=_.isVideoTexture!==!0,fe=wt.__version===void 0||tt===!0,Q=K.dataReady,ft=b(_,ot);if(_.isDepthTexture)Nt=E(_.format===Ws,_.type),fe&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Nt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Nt,ot.width,ot.height,0,yt,Pt,null));else if(_.isDataTexture)if($t.length>0){qt&&fe&&e.texStorage2D(i.TEXTURE_2D,ft,Nt,$t[0].width,$t[0].height);for(let Y=0,$=$t.length;Y<$;Y++)Ct=$t[Y],qt?Q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ct.width,Ct.height,yt,Pt,Ct.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,Ct.width,Ct.height,0,yt,Pt,Ct.data);_.generateMipmaps=!1}else qt?(fe&&e.texStorage2D(i.TEXTURE_2D,ft,Nt,ot.width,ot.height),Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,yt,Pt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Nt,ot.width,ot.height,0,yt,Pt,ot.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){qt&&fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Nt,$t[0].width,$t[0].height,ot.depth);for(let Y=0,$=$t.length;Y<$;Y++)if(Ct=$t[Y],_.format!==Ne)if(yt!==null)if(qt){if(Q)if(_.layerUpdates.size>0){const Et=Ih(Ct.width,Ct.height,_.format,_.type);for(const gt of _.layerUpdates){const Wt=Ct.data.subarray(gt*Et/Ct.data.BYTES_PER_ELEMENT,(gt+1)*Et/Ct.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,gt,Ct.width,Ct.height,1,yt,Wt)}_.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ct.width,Ct.height,ot.depth,yt,Ct.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,Ct.width,Ct.height,ot.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?Q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Ct.width,Ct.height,ot.depth,yt,Pt,Ct.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Nt,Ct.width,Ct.height,ot.depth,0,yt,Pt,Ct.data)}else{qt&&fe&&e.texStorage2D(i.TEXTURE_2D,ft,Nt,$t[0].width,$t[0].height);for(let Y=0,$=$t.length;Y<$;Y++)Ct=$t[Y],_.format!==Ne?yt!==null?qt?Q&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Ct.width,Ct.height,yt,Ct.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Nt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?Q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ct.width,Ct.height,yt,Pt,Ct.data):e.texImage2D(i.TEXTURE_2D,Y,Nt,Ct.width,Ct.height,0,yt,Pt,Ct.data)}else if(_.isDataArrayTexture)if(qt){if(fe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Nt,ot.width,ot.height,ot.depth),Q)if(_.layerUpdates.size>0){const Y=Ih(ot.width,ot.height,_.format,_.type);for(const $ of _.layerUpdates){const Et=ot.data.subarray($*Y/ot.data.BYTES_PER_ELEMENT,($+1)*Y/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,$,ot.width,ot.height,1,yt,Pt,Et)}_.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,yt,Pt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Nt,ot.width,ot.height,ot.depth,0,yt,Pt,ot.data);else if(_.isData3DTexture)qt?(fe&&e.texStorage3D(i.TEXTURE_3D,ft,Nt,ot.width,ot.height,ot.depth),Q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,yt,Pt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Nt,ot.width,ot.height,ot.depth,0,yt,Pt,ot.data);else if(_.isFramebufferTexture){if(fe)if(qt)e.texStorage2D(i.TEXTURE_2D,ft,Nt,ot.width,ot.height);else{let Y=ot.width,$=ot.height;for(let Et=0;Et<ft;Et++)e.texImage2D(i.TEXTURE_2D,Et,Nt,Y,$,0,yt,Pt,null),Y>>=1,$>>=1}}else if($t.length>0){if(qt&&fe){const Y=mt($t[0]);e.texStorage2D(i.TEXTURE_2D,ft,Nt,Y.width,Y.height)}for(let Y=0,$=$t.length;Y<$;Y++)Ct=$t[Y],qt?Q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,yt,Pt,Ct):e.texImage2D(i.TEXTURE_2D,Y,Nt,yt,Pt,Ct);_.generateMipmaps=!1}else if(qt){if(fe){const Y=mt(ot);e.texStorage2D(i.TEXTURE_2D,ft,Nt,Y.width,Y.height)}Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Pt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Nt,yt,Pt,ot);g(_)&&p(J),wt.__version=K.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function st(M,_,z){if(_.image.length!==6)return;const J=Vt(M,_),tt=_.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+z);const K=n.get(tt);if(tt.version!==K.__version||J===!0){e.activeTexture(i.TEXTURE0+z);const wt=ie.getPrimaries(ie.workingColorSpace),ut=_.colorSpace===kn?null:ie.getPrimaries(_.colorSpace),_t=_.colorSpace===kn||wt===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Kt=_.isCompressedTexture||_.image[0].isCompressedTexture,ot=_.image[0]&&_.image[0].isDataTexture,yt=[];for(let $=0;$<6;$++)!Kt&&!ot?yt[$]=m(_.image[$],!0,s.maxCubemapSize):yt[$]=ot?_.image[$].image:_.image[$],yt[$]=Qt(_,yt[$]);const Pt=yt[0],Nt=r.convert(_.format,_.colorSpace),Ct=r.convert(_.type),$t=y(_.internalFormat,Nt,Ct,_.colorSpace),qt=_.isVideoTexture!==!0,fe=K.__version===void 0||J===!0,Q=tt.dataReady;let ft=b(_,Pt);bt(i.TEXTURE_CUBE_MAP,_);let Y;if(Kt){qt&&fe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,$t,Pt.width,Pt.height);for(let $=0;$<6;$++){Y=yt[$].mipmaps;for(let Et=0;Et<Y.length;Et++){const gt=Y[Et];_.format!==Ne?Nt!==null?qt?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Et,0,0,gt.width,gt.height,Nt,gt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Et,$t,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Et,0,0,gt.width,gt.height,Nt,Ct,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Et,$t,gt.width,gt.height,0,Nt,Ct,gt.data)}}}else{if(Y=_.mipmaps,qt&&fe){Y.length>0&&ft++;const $=mt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,$t,$.width,$.height)}for(let $=0;$<6;$++)if(ot){qt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,yt[$].width,yt[$].height,Nt,Ct,yt[$].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,$t,yt[$].width,yt[$].height,0,Nt,Ct,yt[$].data);for(let Et=0;Et<Y.length;Et++){const Wt=Y[Et].image[$].image;qt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Et+1,0,0,Wt.width,Wt.height,Nt,Ct,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Et+1,$t,Wt.width,Wt.height,0,Nt,Ct,Wt.data)}}else{qt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Nt,Ct,yt[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,$t,Nt,Ct,yt[$]);for(let Et=0;Et<Y.length;Et++){const gt=Y[Et];qt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Et+1,0,0,Nt,Ct,gt.image[$]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+$,Et+1,$t,Nt,Ct,gt.image[$])}}}g(_)&&p(i.TEXTURE_CUBE_MAP),K.__version=tt.version,_.onUpdate&&_.onUpdate(_)}M.__version=_.version}function It(M,_,z,J,tt,K){const wt=r.convert(z.format,z.colorSpace),ut=r.convert(z.type),_t=y(z.internalFormat,wt,ut,z.colorSpace),Kt=n.get(_),ot=n.get(z);if(ot.__renderTarget=_,!Kt.__hasExternalTextures){const yt=Math.max(1,_.width>>K),Pt=Math.max(1,_.height>>K);tt===i.TEXTURE_3D||tt===i.TEXTURE_2D_ARRAY?e.texImage3D(tt,K,_t,yt,Pt,_.depth,0,wt,ut,null):e.texImage2D(tt,K,_t,yt,Pt,0,wt,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),xt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,tt,ot.__webglTexture,0,it(_)):(tt===i.TEXTURE_2D||tt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,tt,ot.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function nt(M,_,z){if(i.bindRenderbuffer(i.RENDERBUFFER,M),_.depthBuffer){const J=_.depthTexture,tt=J&&J.isDepthTexture?J.type:null,K=E(_.stencilBuffer,tt),wt=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=it(_);xt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,K,_.width,_.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,K,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,K,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,M)}else{const J=_.textures;for(let tt=0;tt<J.length;tt++){const K=J[tt],wt=r.convert(K.format,K.colorSpace),ut=r.convert(K.type),_t=y(K.internalFormat,wt,ut,K.colorSpace),Kt=it(_);z&&xt(_)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,_t,_.width,_.height):xt(_)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,_t,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,_t,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(M,_){if(_&&_.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(_.depthTexture);J.__renderTarget=_,(!J.__webglTexture||_.depthTexture.image.width!==_.width||_.depthTexture.image.height!==_.height)&&(_.depthTexture.image.width=_.width,_.depthTexture.image.height=_.height,_.depthTexture.needsUpdate=!0),N(_.depthTexture,0);const tt=J.__webglTexture,K=it(_);if(_.depthTexture.format===Ps)xt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,tt,0);else if(_.depthTexture.format===Ws)xt(_)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function Gt(M){const _=n.get(M),z=M.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==M.depthTexture){const J=M.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),J){const tt=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),_.__depthDisposeCallback=tt}_.__boundDepthTexture=J}if(M.depthTexture&&!_.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Mt(_.__webglFramebuffer,M)}else if(z){_.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[J]),_.__webglDepthbuffer[J]===void 0)_.__webglDepthbuffer[J]=i.createRenderbuffer(),nt(_.__webglDepthbuffer[J],M,!1);else{const tt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=_.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,tt,i.RENDERBUFFER,K)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),nt(_.__webglDepthbuffer,M,!1);else{const J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,tt=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,tt),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,tt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(M,_,z){const J=n.get(M);_!==void 0&&It(J.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Gt(M)}function Zt(M){const _=M.texture,z=n.get(M),J=n.get(_);M.addEventListener("dispose",B);const tt=M.textures,K=M.isWebGLCubeRenderTarget===!0,wt=tt.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=_.version,o.memory.textures++),K){z.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer[ut]=[];for(let _t=0;_t<_.mipmaps.length;_t++)z.__webglFramebuffer[ut][_t]=i.createFramebuffer()}else z.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(_.mipmaps&&_.mipmaps.length>0){z.__webglFramebuffer=[];for(let ut=0;ut<_.mipmaps.length;ut++)z.__webglFramebuffer[ut]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ut=0,_t=tt.length;ut<_t;ut++){const Kt=n.get(tt[ut]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&xt(M)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ut=0;ut<tt.length;ut++){const _t=tt[ut];z.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ut]);const Kt=r.convert(_t.format,_t.colorSpace),ot=r.convert(_t.type),yt=y(_t.internalFormat,Kt,ot,_t.colorSpace,M.isXRRenderTarget===!0),Pt=it(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Pt,yt,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,z.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),nt(z.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),bt(i.TEXTURE_CUBE_MAP,_);for(let ut=0;ut<6;ut++)if(_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)It(z.__webglFramebuffer[ut][_t],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,_t);else It(z.__webglFramebuffer[ut],M,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);g(_)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ut=0,_t=tt.length;ut<_t;ut++){const Kt=tt[ut],ot=n.get(Kt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),bt(i.TEXTURE_2D,Kt),It(z.__webglFramebuffer,M,Kt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),g(Kt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ut=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),bt(ut,_),_.mipmaps&&_.mipmaps.length>0)for(let _t=0;_t<_.mipmaps.length;_t++)It(z.__webglFramebuffer[_t],M,_,i.COLOR_ATTACHMENT0,ut,_t);else It(z.__webglFramebuffer,M,_,i.COLOR_ATTACHMENT0,ut,0);g(_)&&p(ut),e.unbindTexture()}M.depthBuffer&&Gt(M)}function Z(M){const _=M.textures;for(let z=0,J=_.length;z<J;z++){const tt=_[z];if(g(tt)){const K=I(M),wt=n.get(tt).__webglTexture;e.bindTexture(K,wt),p(K),e.unbindTexture()}}}const at=[],S=[];function Bt(M){if(M.samples>0){if(xt(M)===!1){const _=M.textures,z=M.width,J=M.height;let tt=i.COLOR_BUFFER_BIT;const K=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(M),ut=_.length>1;if(ut)for(let _t=0;_t<_.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<_.length;_t++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(tt|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(tt|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);const Kt=n.get(_[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,tt,i.NEAREST),c===!0&&(at.length=0,S.length=0,at.push(i.COLOR_ATTACHMENT0+_t),M.depthBuffer&&M.resolveDepthBuffer===!1&&(at.push(K),S.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,S)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let _t=0;_t<_.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);const Kt=n.get(_[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){const _=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function it(M){return Math.min(s.maxSamples,M.samples)}function xt(M){const _=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function lt(M){const _=o.render.frame;h.get(M)!==_&&(h.set(M,_),M.update())}function Qt(M,_){const z=M.colorSpace,J=M.format,tt=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||z!==Zi&&z!==kn&&(ie.getTransfer(z)===de?(J!==Ne||tt!==Pe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),_}function mt(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=U,this.resetTextureUnits=q,this.setTexture2D=N,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=Gt,this.setupFrameBufferTexture=It,this.useMultisampledRTT=xt}function jE(i,t){function e(n,s=kn){let r;const o=ie.getTransfer(s);if(n===Pe)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===UA)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===DA)return i.BYTE;if(n===LA)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===$i)return i.UNSIGNED_INT;if(n===je)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===PA)return i.ALPHA;if(n===QA)return i.RGB;if(n===Ne)return i.RGBA;if(n===FA)return i.LUMINANCE;if(n===NA)return i.LUMINANCE_ALPHA;if(n===Ps)return i.DEPTH_COMPONENT;if(n===Ws)return i.DEPTH_STENCIL;if(n===si)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Xi)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===Ro||n===_r||n===Do||n===xr)if(o===de)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ro)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===xr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===gc||n===Fo||n===mc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===ko||n===Oo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===ko)return o===de?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Oo)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Rr||n===Ec||n===_c||n===xc||n===Dr||n===vc||n===yc||n===Cc||n===Ic||n===Mc||n===Sc||n===wc||n===Bc||n===bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Rr)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ec)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_c)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===xc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Dr)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===vc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ic)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Sc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===wc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Bc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===bc)return o===de?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vr||n===Tc||n===Go)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===vr)return o===de?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Go)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kA||n===Rc||n===Dc||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===vr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const t_={type:"move"};class Xa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const m of t.hand.values()){const g=e.getJointPose(m,n),p=this._getHandJoint(l,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],A=l.joints["thumb-tip"],u=h.position.distanceTo(A.position),d=.02,f=.005;l.inputState.pinching&&u>d+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=d-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(t_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`;class i_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new ke,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Un({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new xn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s_ extends Ks{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,A=null,u=null,d=null,f=null;const m=new i_,g=e.getContextAttributes();let p=null,I=null;const y=[],E=[],b=new et;let w=null;const B=new un;B.viewport=new se;const T=new un;T.viewport=new se;const v=[B,T],x=new Mp;let L=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let st=y[X];return st===void 0&&(st=new Xa,y[X]=st),st.getTargetRaySpace()},this.getControllerGrip=function(X){let st=y[X];return st===void 0&&(st=new Xa,y[X]=st),st.getGripSpace()},this.getHand=function(X){let st=y[X];return st===void 0&&(st=new Xa,y[X]=st),st.getHandSpace()};function U(X){const st=E.indexOf(X.inputSource);if(st===-1)return;const It=y[st];It!==void 0&&(It.update(X.inputSource,X.frame,l||o),It.dispatchEvent({type:X.type,data:X.inputSource}))}function P(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",N);for(let X=0;X<y.length;X++){const st=E[X];st!==null&&(E[X]=null,y[X].disconnect(st))}L=null,q=null,m.reset(),t.setRenderTarget(p),d=null,u=null,A=null,s=null,I=null,Vt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return A},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",P),s.addEventListener("inputsourceschange",N),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),s.renderState.layers===void 0){const st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),I=new ji(d.framebufferWidth,d.framebufferHeight,{format:Ne,type:Pe,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,It=null,nt=null;g.depth&&(nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Ws:Ps,It=g.stencil?Vs:$i);const Mt={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};A=new XRWebGLBinding(s,e),u=A.createProjectionLayer(Mt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),I=new ji(u.textureWidth,u.textureHeight,{format:Ne,type:Pe,depthTexture:new nd(u.textureWidth,u.textureHeight,It,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Vt.setContext(s),Vt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function N(X){for(let st=0;st<X.removed.length;st++){const It=X.removed[st],nt=E.indexOf(It);nt>=0&&(E[nt]=null,y[nt].disconnect(It))}for(let st=0;st<X.added.length;st++){const It=X.added[st];let nt=E.indexOf(It);if(nt===-1){for(let Gt=0;Gt<y.length;Gt++)if(Gt>=E.length){E.push(It),nt=Gt;break}else if(E[Gt]===null){E[Gt]=It,nt=Gt;break}if(nt===-1)break}const Mt=y[nt];Mt&&Mt.connect(It)}}const O=new R,H=new R;function G(X,st,It){O.setFromMatrixPosition(st.matrixWorld),H.setFromMatrixPosition(It.matrixWorld);const nt=O.distanceTo(H),Mt=st.projectionMatrix.elements,Gt=It.projectionMatrix.elements,Ft=Mt[14]/(Mt[10]-1),Zt=Mt[14]/(Mt[10]+1),Z=(Mt[9]+1)/Mt[5],at=(Mt[9]-1)/Mt[5],S=(Mt[8]-1)/Mt[0],Bt=(Gt[8]+1)/Gt[0],it=Ft*S,xt=Ft*Bt,lt=nt/(-S+Bt),Qt=lt*-S;if(st.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Qt),X.translateZ(lt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Mt[10]===-1)X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const mt=Ft+lt,M=Zt+lt,_=it-Qt,z=xt+(nt-Qt),J=Z*Zt/M*mt,tt=at*Zt/M*mt;X.projectionMatrix.makePerspective(_,z,J,tt,mt,M),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function j(X,st){st===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(st.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let st=X.near,It=X.far;m.texture!==null&&(m.depthNear>0&&(st=m.depthNear),m.depthFar>0&&(It=m.depthFar)),x.near=T.near=B.near=st,x.far=T.far=B.far=It,(L!==x.near||q!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),L=x.near,q=x.far),B.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,x.layers.mask=B.layers.mask|T.layers.mask;const nt=X.parent,Mt=x.cameras;j(x,nt);for(let Gt=0;Gt<Mt.length;Gt++)j(Mt[Gt],nt);Mt.length===2?G(x,B,T):x.projectionMatrix.copy(B.projectionMatrix),ct(X,x,nt)};function ct(X,st,It){It===null?X.matrix.copy(st.matrixWorld):(X.matrix.copy(It.matrixWorld),X.matrix.invert(),X.matrix.multiply(st.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(st.projectionMatrix),X.projectionMatrixInverse.copy(st.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Pc*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&d===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(x)};let dt=null;function bt(X,st){if(h=st.getViewerPose(l||o),f=st,h!==null){const It=h.views;d!==null&&(t.setRenderTargetFramebuffer(I,d.framebuffer),t.setRenderTarget(I));let nt=!1;It.length!==x.cameras.length&&(x.cameras.length=0,nt=!0);for(let Gt=0;Gt<It.length;Gt++){const Ft=It[Gt];let Zt=null;if(d!==null)Zt=d.getViewport(Ft);else{const at=A.getViewSubImage(u,Ft);Zt=at.viewport,Gt===0&&(t.setRenderTargetTextures(I,at.colorTexture,u.ignoreDepthValues?void 0:at.depthStencilTexture),t.setRenderTarget(I))}let Z=v[Gt];Z===void 0&&(Z=new un,Z.layers.enable(Gt),Z.viewport=new se,v[Gt]=Z),Z.matrix.fromArray(Ft.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(Ft.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Gt===0&&(x.matrix.copy(Z.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),nt===!0&&x.cameras.push(Z)}const Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){const Gt=A.getDepthInformation(It[0]);Gt&&Gt.isValid&&Gt.texture&&m.init(t,Gt,s.renderState)}}for(let It=0;It<y.length;It++){const nt=E[It],Mt=y[It];nt!==null&&Mt!==void 0&&Mt.update(nt,st,l||o)}dt&&dt(X,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),f=null}const Vt=new fd;Vt.setAnimationLoop(bt),this.setAnimationLoop=function(X){dt=X},this.dispose=function(){}}}const Oi=new In,r_=new re;function o_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,KA(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,I,y,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),A(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&d(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),f(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),m(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,I,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===qe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===qe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const I=t.get(p),y=I.envMap,E=I.envMapRotation;y&&(g.envMap.value=y,Oi.copy(E),Oi.x*=-1,Oi.y*=-1,Oi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Oi.y*=-1,Oi.z*=-1),g.envMapRotation.value.setFromMatrix4(r_.makeRotationFromEuler(Oi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,I,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*I,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function A(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,I){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===qe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=I.texture,g.transmissionSamplerSize.value.set(I.width,I.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){const I=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(I.matrixWorld),g.nearDistance.value=I.shadow.camera.near,g.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function a_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(I,y){const E=y.program;n.uniformBlockBinding(I,E)}function l(I,y){let E=s[I.id];E===void 0&&(f(I),E=h(I),s[I.id]=E,I.addEventListener("dispose",g));const b=y.program;n.updateUBOMapping(I,b);const w=t.render.frame;r[I.id]!==w&&(u(I),r[I.id]=w)}function h(I){const y=A();I.__bindingPointIndex=y;const E=i.createBuffer(),b=I.__size,w=I.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,b,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,E),E}function A(){for(let I=0;I<a;I++)if(o.indexOf(I)===-1)return o.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(I){const y=s[I.id],E=I.uniforms,b=I.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let w=0,B=E.length;w<B;w++){const T=Array.isArray(E[w])?E[w]:[E[w]];for(let v=0,x=T.length;v<x;v++){const L=T[v];if(d(L,w,v,b)===!0){const q=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let P=0;for(let N=0;N<U.length;N++){const O=U[N],H=m(O);typeof O=="number"||typeof O=="boolean"?(L.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,q+P,L.__data)):O.isMatrix3?(L.__data[0]=O.elements[0],L.__data[1]=O.elements[1],L.__data[2]=O.elements[2],L.__data[3]=0,L.__data[4]=O.elements[3],L.__data[5]=O.elements[4],L.__data[6]=O.elements[5],L.__data[7]=0,L.__data[8]=O.elements[6],L.__data[9]=O.elements[7],L.__data[10]=O.elements[8],L.__data[11]=0):(O.toArray(L.__data,P),P+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,q,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(I,y,E,b){const w=I.value,B=y+"_"+E;if(b[B]===void 0)return typeof w=="number"||typeof w=="boolean"?b[B]=w:b[B]=w.clone(),!0;{const T=b[B];if(typeof w=="number"||typeof w=="boolean"){if(T!==w)return b[B]=w,!0}else if(T.equals(w)===!1)return T.copy(w),!0}return!1}function f(I){const y=I.uniforms;let E=0;const b=16;for(let B=0,T=y.length;B<T;B++){const v=Array.isArray(y[B])?y[B]:[y[B]];for(let x=0,L=v.length;x<L;x++){const q=v[x],U=Array.isArray(q.value)?q.value:[q.value];for(let P=0,N=U.length;P<N;P++){const O=U[P],H=m(O),G=E%b,j=G%H.boundary,ct=G+j;E+=j,ct!==0&&b-ct<H.storage&&(E+=b-ct),q.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),q.__offset=E,E+=H.storage}}}const w=E%b;return w>0&&(E+=b-w),I.__size=E,I.__cache={},this}function m(I){const y={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(y.boundary=4,y.storage=4):I.isVector2?(y.boundary=8,y.storage=8):I.isVector3||I.isColor?(y.boundary=16,y.storage=12):I.isVector4?(y.boundary=16,y.storage=16):I.isMatrix3?(y.boundary=48,y.storage=48):I.isMatrix4?(y.boundary=64,y.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),y}function g(I){const y=I.target;y.removeEventListener("dispose",g);const E=o.indexOf(y.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function p(){for(const I in s)i.deleteBuffer(s[I]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class c_{constructor(t={}){const{canvas:e=af(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:A=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;const f=new Uint32Array(4),m=new Int32Array(4);let g=null,p=null;const I=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Se,this.toneMapping=wi,this.toneMappingExposure=1;const E=this;let b=!1,w=0,B=0,T=null,v=-1,x=null;const L=new se,q=new se;let U=null;const P=new Ut(0);let N=0,O=e.width,H=e.height,G=1,j=null,ct=null;const dt=new se(0,0,O,H),bt=new se(0,0,O,H);let Vt=!1;const X=new ll;let st=!1,It=!1;const nt=new re,Mt=new re,Gt=new R,Ft=new se,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function at(){return T===null?G:1}let S=n;function Bt(C,F){return e.getContext(C,F)}try{const C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:A};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jc}`),e.addEventListener("webglcontextlost",$,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",gt,!1),S===null){const F="webgl2";if(S=Bt(F,C),S===null)throw Bt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let it,xt,lt,Qt,mt,M,_,z,J,tt,K,wt,ut,_t,Kt,ot,yt,Pt,Nt,Ct,$t,qt,fe,Q;function ft(){it=new mm(S),it.init(),qt=new jE(S,it),xt=new Am(S,it,t,qt),lt=new $E(S,it),xt.reverseDepthBuffer&&u&&lt.buffers.depth.setReversed(!0),Qt=new xm(S),mt=new NE,M=new ZE(S,it,lt,mt,xt,qt,Qt),_=new um(E),z=new gm(E),J=new wp(S),fe=new lm(S,J),tt=new Em(S,J,Qt,fe),K=new ym(S,tt,J,Qt),Nt=new vm(S,xt,M),ot=new dm(mt),wt=new FE(E,_,z,it,xt,fe,ot),ut=new o_(E,mt),_t=new OE,Kt=new qE(it),Pt=new cm(E,_,z,lt,K,d,c),yt=new JE(E,K,xt),Q=new a_(S,Qt,xt,lt),Ct=new hm(S,it,Qt),$t=new _m(S,it,Qt),Qt.programs=wt.programs,E.capabilities=xt,E.extensions=it,E.properties=mt,E.renderLists=_t,E.shadowMap=yt,E.state=lt,E.info=Qt}ft();const Y=new s_(E,S);this.xr=Y,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const C=it.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=it.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(C){C!==void 0&&(G=C,this.setSize(O,H,!1))},this.getSize=function(C){return C.set(O,H)},this.setSize=function(C,F,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=C,H=F,e.width=Math.floor(C*G),e.height=Math.floor(F*G),V===!0&&(e.style.width=C+"px",e.style.height=F+"px"),this.setViewport(0,0,C,F)},this.getDrawingBufferSize=function(C){return C.set(O*G,H*G).floor()},this.setDrawingBufferSize=function(C,F,V){O=C,H=F,G=V,e.width=Math.floor(C*V),e.height=Math.floor(F*V),this.setViewport(0,0,C,F)},this.getCurrentViewport=function(C){return C.copy(L)},this.getViewport=function(C){return C.copy(dt)},this.setViewport=function(C,F,V,W){C.isVector4?dt.set(C.x,C.y,C.z,C.w):dt.set(C,F,V,W),lt.viewport(L.copy(dt).multiplyScalar(G).round())},this.getScissor=function(C){return C.copy(bt)},this.setScissor=function(C,F,V,W){C.isVector4?bt.set(C.x,C.y,C.z,C.w):bt.set(C,F,V,W),lt.scissor(q.copy(bt).multiplyScalar(G).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(C){lt.setScissorTest(Vt=C)},this.setOpaqueSort=function(C){j=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(Pt.getClearColor())},this.setClearColor=function(){Pt.setClearColor.apply(Pt,arguments)},this.getClearAlpha=function(){return Pt.getClearAlpha()},this.setClearAlpha=function(){Pt.setClearAlpha.apply(Pt,arguments)},this.clear=function(C=!0,F=!0,V=!0){let W=0;if(C){let k=!1;if(T!==null){const rt=T.texture.format;k=rt===rl||rt===sl||rt===il}if(k){const rt=T.texture.type,pt=rt===Pe||rt===$i||rt===Tr||rt===Vs||rt===el||rt===nl,vt=Pt.getClearColor(),St=Pt.getClearAlpha(),kt=vt.r,zt=vt.g,Rt=vt.b;pt?(f[0]=kt,f[1]=zt,f[2]=Rt,f[3]=St,S.clearBufferuiv(S.COLOR,0,f)):(m[0]=kt,m[1]=zt,m[2]=Rt,m[3]=St,S.clearBufferiv(S.COLOR,0,m))}else W|=S.COLOR_BUFFER_BIT}F&&(W|=S.DEPTH_BUFFER_BIT),V&&(W|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",$,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Pt.dispose(),_t.dispose(),Kt.dispose(),mt.dispose(),_.dispose(),z.dispose(),K.dispose(),fe.dispose(),Q.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",Dl),Y.removeEventListener("sessionend",Ll),Li.stop()};function $(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Et(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const C=Qt.autoReset,F=yt.enabled,V=yt.autoUpdate,W=yt.needsUpdate,k=yt.type;ft(),Qt.autoReset=C,yt.enabled=F,yt.autoUpdate=V,yt.needsUpdate=W,yt.type=k}function gt(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Wt(C){const F=C.target;F.removeEventListener("dispose",Wt),xe(F)}function xe(C){Ge(C),mt.remove(C)}function Ge(C){const F=mt.get(C).programs;F!==void 0&&(F.forEach(function(V){wt.releaseProgram(V)}),C.isShaderMaterial&&wt.releaseShaderCache(C))}this.renderBufferDirect=function(C,F,V,W,k,rt){F===null&&(F=Zt);const pt=k.isMesh&&k.matrixWorld.determinant()<0,vt=fu(C,F,V,W,k);lt.setMaterial(W,pt);let St=V.index,kt=1;if(W.wireframe===!0){if(St=tt.getWireframeAttribute(V),St===void 0)return;kt=2}const zt=V.drawRange,Rt=V.attributes.position;let jt=zt.start*kt,ae=(zt.start+zt.count)*kt;rt!==null&&(jt=Math.max(jt,rt.start*kt),ae=Math.min(ae,(rt.start+rt.count)*kt)),St!==null?(jt=Math.max(jt,0),ae=Math.min(ae,St.count)):Rt!=null&&(jt=Math.max(jt,0),ae=Math.min(ae,Rt.count));const Ie=ae-jt;if(Ie<0||Ie===1/0)return;fe.setup(k,W,vt,V,St);let ve,ee=Ct;if(St!==null&&(ve=J.get(St),ee=$t,ee.setIndex(ve)),k.isMesh)W.wireframe===!0?(lt.setLineWidth(W.wireframeLinewidth*at()),ee.setMode(S.LINES)):ee.setMode(S.TRIANGLES);else if(k.isLine){let Dt=W.linewidth;Dt===void 0&&(Dt=1),lt.setLineWidth(Dt*at()),k.isLineSegments?ee.setMode(S.LINES):k.isLineLoop?ee.setMode(S.LINE_LOOP):ee.setMode(S.LINE_STRIP)}else k.isPoints?ee.setMode(S.POINTS):k.isSprite&&ee.setMode(S.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ee.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))ee.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Dt=k._multiDrawStarts,Qe=k._multiDrawCounts,ce=k._multiDrawCount,Sn=St?J.get(St).bytesPerElement:1,ss=mt.get(W).currentProgram.getUniforms();for(let rn=0;rn<ce;rn++)ss.setValue(S,"_gl_DrawID",rn),ee.render(Dt[rn]/Sn,Qe[rn])}else if(k.isInstancedMesh)ee.renderInstances(jt,Ie,k.count);else if(V.isInstancedBufferGeometry){const Dt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Qe=Math.min(V.instanceCount,Dt);ee.renderInstances(jt,Ie,Qe)}else ee.render(jt,Ie)};function he(C,F,V){C.transparent===!0&&C.side===vn&&C.forceSinglePass===!1?(C.side=qe,C.needsUpdate=!0,Xr(C,F,V),C.side=bi,C.needsUpdate=!0,Xr(C,F,V),C.side=vn):Xr(C,F,V)}this.compile=function(C,F,V=null){V===null&&(V=C),p=Kt.get(V),p.init(F),y.push(p),V.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),C!==V&&C.traverseVisible(function(k){k.isLight&&k.layers.test(F.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const W=new Set;return C.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const rt=k.material;if(rt)if(Array.isArray(rt))for(let pt=0;pt<rt.length;pt++){const vt=rt[pt];he(vt,V,k),W.add(vt)}else he(rt,V,k),W.add(rt)}),y.pop(),p=null,W},this.compileAsync=function(C,F,V=null){const W=this.compile(C,F,V);return new Promise(k=>{function rt(){if(W.forEach(function(pt){mt.get(pt).currentProgram.isReady()&&W.delete(pt)}),W.size===0){k(C);return}setTimeout(rt,10)}it.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let Mn=null;function qn(C){Mn&&Mn(C)}function Dl(){Li.stop()}function Ll(){Li.start()}const Li=new fd;Li.setAnimationLoop(qn),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(C){Mn=C,Y.setAnimationLoop(C),C===null?Li.stop():Li.start()},Y.addEventListener("sessionstart",Dl),Y.addEventListener("sessionend",Ll),this.render=function(C,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(F),F=Y.getCamera()),C.isScene===!0&&C.onBeforeRender(E,C,F,T),p=Kt.get(C,y.length),p.init(F),y.push(p),Mt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),X.setFromProjectionMatrix(Mt),It=this.localClippingEnabled,st=ot.init(this.clippingPlanes,It),g=_t.get(C,I.length),g.init(),I.push(g),Y.enabled===!0&&Y.isPresenting===!0){const rt=E.xr.getDepthSensingMesh();rt!==null&&la(rt,F,-1/0,E.sortObjects)}la(C,F,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(j,ct),Z=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Z&&Pt.addToRenderList(g,C),this.info.render.frame++,st===!0&&ot.beginShadows();const V=p.state.shadowsArray;yt.render(V,C,F),st===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=g.opaque,k=g.transmissive;if(p.setupLights(),F.isArrayCamera){const rt=F.cameras;if(k.length>0)for(let pt=0,vt=rt.length;pt<vt;pt++){const St=rt[pt];Pl(W,k,C,St)}Z&&Pt.render(C);for(let pt=0,vt=rt.length;pt<vt;pt++){const St=rt[pt];Ul(g,C,St,St.viewport)}}else k.length>0&&Pl(W,k,C,F),Z&&Pt.render(C),Ul(g,C,F);T!==null&&(M.updateMultisampleRenderTarget(T),M.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(E,C,F),fe.resetDefaultState(),v=-1,x=null,y.pop(),y.length>0?(p=y[y.length-1],st===!0&&ot.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,I.pop(),I.length>0?g=I[I.length-1]:g=null};function la(C,F,V,W){if(C.visible===!1)return;if(C.layers.test(F.layers)){if(C.isGroup)V=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(F);else if(C.isLight)p.pushLight(C),C.castShadow&&p.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){W&&Ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Mt);const pt=K.update(C),vt=C.material;vt.visible&&g.push(C,pt,vt,V,Ft.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){const pt=K.update(C),vt=C.material;if(W&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ft.copy(C.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Ft.copy(pt.boundingSphere.center)),Ft.applyMatrix4(C.matrixWorld).applyMatrix4(Mt)),Array.isArray(vt)){const St=pt.groups;for(let kt=0,zt=St.length;kt<zt;kt++){const Rt=St[kt],jt=vt[Rt.materialIndex];jt&&jt.visible&&g.push(C,pt,jt,V,Ft.z,Rt)}}else vt.visible&&g.push(C,pt,vt,V,Ft.z,null)}}const rt=C.children;for(let pt=0,vt=rt.length;pt<vt;pt++)la(rt[pt],F,V,W)}function Ul(C,F,V,W){const k=C.opaque,rt=C.transmissive,pt=C.transparent;p.setupLightsView(V),st===!0&&ot.setGlobalState(E.clippingPlanes,V),W&&lt.viewport(L.copy(W)),k.length>0&&qr(k,F,V),rt.length>0&&qr(rt,F,V),pt.length>0&&qr(pt,F,V),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Pl(C,F,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new ji(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?Ln:Pe,minFilter:Dn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ie.workingColorSpace}));const rt=p.state.transmissionRenderTarget[W.id],pt=W.viewport||L;rt.setSize(pt.z,pt.w);const vt=E.getRenderTarget();E.setRenderTarget(rt),E.getClearColor(P),N=E.getClearAlpha(),N<1&&E.setClearColor(16777215,.5),E.clear(),Z&&Pt.render(V);const St=E.toneMapping;E.toneMapping=wi;const kt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),st===!0&&ot.setGlobalState(E.clippingPlanes,W),qr(C,V,W),M.updateMultisampleRenderTarget(rt),M.updateRenderTargetMipmap(rt),it.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let Rt=0,jt=F.length;Rt<jt;Rt++){const ae=F[Rt],Ie=ae.object,ve=ae.geometry,ee=ae.material,Dt=ae.group;if(ee.side===vn&&Ie.layers.test(W.layers)){const Qe=ee.side;ee.side=qe,ee.needsUpdate=!0,Ql(Ie,V,W,ve,ee,Dt),ee.side=Qe,ee.needsUpdate=!0,zt=!0}}zt===!0&&(M.updateMultisampleRenderTarget(rt),M.updateRenderTargetMipmap(rt))}E.setRenderTarget(vt),E.setClearColor(P,N),kt!==void 0&&(W.viewport=kt),E.toneMapping=St}function qr(C,F,V){const W=F.isScene===!0?F.overrideMaterial:null;for(let k=0,rt=C.length;k<rt;k++){const pt=C[k],vt=pt.object,St=pt.geometry,kt=W===null?pt.material:W,zt=pt.group;vt.layers.test(V.layers)&&Ql(vt,F,V,St,kt,zt)}}function Ql(C,F,V,W,k,rt){C.onBeforeRender(E,F,V,W,k,rt),C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),k.onBeforeRender(E,F,V,W,C,rt),k.transparent===!0&&k.side===vn&&k.forceSinglePass===!1?(k.side=qe,k.needsUpdate=!0,E.renderBufferDirect(V,F,W,k,C,rt),k.side=bi,k.needsUpdate=!0,E.renderBufferDirect(V,F,W,k,C,rt),k.side=vn):E.renderBufferDirect(V,F,W,k,C,rt),C.onAfterRender(E,F,V,W,k,rt)}function Xr(C,F,V){F.isScene!==!0&&(F=Zt);const W=mt.get(C),k=p.state.lights,rt=p.state.shadowsArray,pt=k.state.version,vt=wt.getParameters(C,k.state,rt,F,V),St=wt.getProgramCacheKey(vt);let kt=W.programs;W.environment=C.isMeshStandardMaterial?F.environment:null,W.fog=F.fog,W.envMap=(C.isMeshStandardMaterial?z:_).get(C.envMap||W.environment),W.envMapRotation=W.environment!==null&&C.envMap===null?F.environmentRotation:C.envMapRotation,kt===void 0&&(C.addEventListener("dispose",Wt),kt=new Map,W.programs=kt);let zt=kt.get(St);if(zt!==void 0){if(W.currentProgram===zt&&W.lightsStateVersion===pt)return Nl(C,vt),zt}else vt.uniforms=wt.getUniforms(C),C.onBeforeCompile(vt,E),zt=wt.acquireProgram(vt,St),kt.set(St,zt),W.uniforms=vt.uniforms;const Rt=W.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Rt.clippingPlanes=ot.uniform),Nl(C,vt),W.needsLights=gu(C),W.lightsStateVersion=pt,W.needsLights&&(Rt.ambientLightColor.value=k.state.ambient,Rt.lightProbe.value=k.state.probe,Rt.directionalLights.value=k.state.directional,Rt.directionalLightShadows.value=k.state.directionalShadow,Rt.spotLights.value=k.state.spot,Rt.spotLightShadows.value=k.state.spotShadow,Rt.rectAreaLights.value=k.state.rectArea,Rt.ltc_1.value=k.state.rectAreaLTC1,Rt.ltc_2.value=k.state.rectAreaLTC2,Rt.pointLights.value=k.state.point,Rt.pointLightShadows.value=k.state.pointShadow,Rt.hemisphereLights.value=k.state.hemi,Rt.directionalShadowMap.value=k.state.directionalShadowMap,Rt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Rt.spotShadowMap.value=k.state.spotShadowMap,Rt.spotLightMatrix.value=k.state.spotLightMatrix,Rt.spotLightMap.value=k.state.spotLightMap,Rt.pointShadowMap.value=k.state.pointShadowMap,Rt.pointShadowMatrix.value=k.state.pointShadowMatrix),W.currentProgram=zt,W.uniformsList=null,zt}function Fl(C){if(C.uniformsList===null){const F=C.currentProgram.getUniforms();C.uniformsList=Lo.seqWithValue(F.seq,C.uniforms)}return C.uniformsList}function Nl(C,F){const V=mt.get(C);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function fu(C,F,V,W,k){F.isScene!==!0&&(F=Zt),M.resetTextureUnits();const rt=F.fog,pt=W.isMeshStandardMaterial?F.environment:null,vt=T===null?E.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Zi,St=(W.isMeshStandardMaterial?z:_).get(W.envMap||pt),kt=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,zt=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Rt=!!V.morphAttributes.position,jt=!!V.morphAttributes.normal,ae=!!V.morphAttributes.color;let Ie=wi;W.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Ie=E.toneMapping);const ve=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ee=ve!==void 0?ve.length:0,Dt=mt.get(W),Qe=p.state.lights;if(st===!0&&(It===!0||C!==x)){const Xe=C===x&&W.id===v;ot.setState(W,C,Xe)}let ce=!1;W.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==Qe.state.version||Dt.outputColorSpace!==vt||k.isBatchedMesh&&Dt.batching===!1||!k.isBatchedMesh&&Dt.batching===!0||k.isBatchedMesh&&Dt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Dt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Dt.instancing===!1||!k.isInstancedMesh&&Dt.instancing===!0||k.isSkinnedMesh&&Dt.skinning===!1||!k.isSkinnedMesh&&Dt.skinning===!0||k.isInstancedMesh&&Dt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Dt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Dt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Dt.instancingMorph===!1&&k.morphTexture!==null||Dt.envMap!==St||W.fog===!0&&Dt.fog!==rt||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==ot.numPlanes||Dt.numIntersection!==ot.numIntersection)||Dt.vertexAlphas!==kt||Dt.vertexTangents!==zt||Dt.morphTargets!==Rt||Dt.morphNormals!==jt||Dt.morphColors!==ae||Dt.toneMapping!==Ie||Dt.morphTargetsCount!==ee)&&(ce=!0):(ce=!0,Dt.__version=W.version);let Sn=Dt.currentProgram;ce===!0&&(Sn=Xr(W,F,k));let ss=!1,rn=!1,er=!1;const me=Sn.getUniforms(),gn=Dt.uniforms;if(lt.useProgram(Sn.program)&&(ss=!0,rn=!0,er=!0),W.id!==v&&(v=W.id,rn=!0),ss||x!==C){lt.buffers.depth.getReversed()?(nt.copy(C.projectionMatrix),lf(nt),hf(nt),me.setValue(S,"projectionMatrix",nt)):me.setValue(S,"projectionMatrix",C.projectionMatrix),me.setValue(S,"viewMatrix",C.matrixWorldInverse);const tn=me.map.cameraPosition;tn!==void 0&&tn.setValue(S,Gt.setFromMatrixPosition(C.matrixWorld)),xt.logarithmicDepthBuffer&&me.setValue(S,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&me.setValue(S,"isOrthographic",C.isOrthographicCamera===!0),x!==C&&(x=C,rn=!0,er=!0)}if(k.isSkinnedMesh){me.setOptional(S,k,"bindMatrix"),me.setOptional(S,k,"bindMatrixInverse");const Xe=k.skeleton;Xe&&(Xe.boneTexture===null&&Xe.computeBoneTexture(),me.setValue(S,"boneTexture",Xe.boneTexture,M))}k.isBatchedMesh&&(me.setOptional(S,k,"batchingTexture"),me.setValue(S,"batchingTexture",k._matricesTexture,M),me.setOptional(S,k,"batchingIdTexture"),me.setValue(S,"batchingIdTexture",k._indirectTexture,M),me.setOptional(S,k,"batchingColorTexture"),k._colorsTexture!==null&&me.setValue(S,"batchingColorTexture",k._colorsTexture,M));const mn=V.morphAttributes;if((mn.position!==void 0||mn.normal!==void 0||mn.color!==void 0)&&Nt.update(k,V,Sn),(rn||Dt.receiveShadow!==k.receiveShadow)&&(Dt.receiveShadow=k.receiveShadow,me.setValue(S,"receiveShadow",k.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(gn.envMap.value=St,gn.flipEnvMap.value=St.isCubeTexture&&St.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&F.environment!==null&&(gn.envMapIntensity.value=F.environmentIntensity),rn&&(me.setValue(S,"toneMappingExposure",E.toneMappingExposure),Dt.needsLights&&pu(gn,er),rt&&W.fog===!0&&ut.refreshFogUniforms(gn,rt),ut.refreshMaterialUniforms(gn,W,G,H,p.state.transmissionRenderTarget[C.id]),Lo.upload(S,Fl(Dt),gn,M)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Lo.upload(S,Fl(Dt),gn,M),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&me.setValue(S,"center",k.center),me.setValue(S,"modelViewMatrix",k.modelViewMatrix),me.setValue(S,"normalMatrix",k.normalMatrix),me.setValue(S,"modelMatrix",k.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const Xe=W.uniformsGroups;for(let tn=0,ha=Xe.length;tn<ha;tn++){const Ui=Xe[tn];Q.update(Ui,Sn),Q.bind(Ui,Sn)}}return Sn}function pu(C,F){C.ambientLightColor.needsUpdate=F,C.lightProbe.needsUpdate=F,C.directionalLights.needsUpdate=F,C.directionalLightShadows.needsUpdate=F,C.pointLights.needsUpdate=F,C.pointLightShadows.needsUpdate=F,C.spotLights.needsUpdate=F,C.spotLightShadows.needsUpdate=F,C.rectAreaLights.needsUpdate=F,C.hemisphereLights.needsUpdate=F}function gu(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,F,V){mt.get(C.texture).__webglTexture=F,mt.get(C.depthTexture).__webglTexture=V;const W=mt.get(C);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,F){const V=mt.get(C);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(C,F=0,V=0){T=C,w=F,B=V;let W=!0,k=null,rt=!1,pt=!1;if(C){const St=mt.get(C);if(St.__useDefaultFramebuffer!==void 0)lt.bindFramebuffer(S.FRAMEBUFFER,null),W=!1;else if(St.__webglFramebuffer===void 0)M.setupRenderTarget(C);else if(St.__hasExternalTextures)M.rebindTextures(C,mt.get(C.texture).__webglTexture,mt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Rt=C.depthTexture;if(St.__boundDepthTexture!==Rt){if(Rt!==null&&mt.has(Rt)&&(C.width!==Rt.image.width||C.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(C)}}const kt=C.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(pt=!0);const zt=mt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(zt[F])?k=zt[F][V]:k=zt[F],rt=!0):C.samples>0&&M.useMultisampledRTT(C)===!1?k=mt.get(C).__webglMultisampledFramebuffer:Array.isArray(zt)?k=zt[V]:k=zt,L.copy(C.viewport),q.copy(C.scissor),U=C.scissorTest}else L.copy(dt).multiplyScalar(G).floor(),q.copy(bt).multiplyScalar(G).floor(),U=Vt;if(lt.bindFramebuffer(S.FRAMEBUFFER,k)&&W&&lt.drawBuffers(C,k),lt.viewport(L),lt.scissor(q),lt.setScissorTest(U),rt){const St=mt.get(C.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+F,St.__webglTexture,V)}else if(pt){const St=mt.get(C.texture),kt=F||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,St.__webglTexture,V||0,kt)}v=-1},this.readRenderTargetPixels=function(C,F,V,W,k,rt,pt){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt){lt.bindFramebuffer(S.FRAMEBUFFER,vt);try{const St=C.texture,kt=St.format,zt=St.type;if(!xt.textureFormatReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=C.width-W&&V>=0&&V<=C.height-k&&S.readPixels(F,V,W,k,qt.convert(kt),qt.convert(zt),rt)}finally{const St=T!==null?mt.get(T).__webglFramebuffer:null;lt.bindFramebuffer(S.FRAMEBUFFER,St)}}},this.readRenderTargetPixelsAsync=async function(C,F,V,W,k,rt,pt){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=mt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&pt!==void 0&&(vt=vt[pt]),vt){const St=C.texture,kt=St.format,zt=St.type;if(!xt.textureFormatReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=C.width-W&&V>=0&&V<=C.height-k){lt.bindFramebuffer(S.FRAMEBUFFER,vt);const Rt=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Rt),S.bufferData(S.PIXEL_PACK_BUFFER,rt.byteLength,S.STREAM_READ),S.readPixels(F,V,W,k,qt.convert(kt),qt.convert(zt),0);const jt=T!==null?mt.get(T).__webglFramebuffer:null;lt.bindFramebuffer(S.FRAMEBUFFER,jt);const ae=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await cf(S,ae,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Rt),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,rt),S.deleteBuffer(Rt),S.deleteSync(ae),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,F=null,V=0){C.isTexture!==!0&&(Ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,C=arguments[1]);const W=Math.pow(2,-V),k=Math.floor(C.image.width*W),rt=Math.floor(C.image.height*W),pt=F!==null?F.x:0,vt=F!==null?F.y:0;M.setTexture2D(C,0),S.copyTexSubImage2D(S.TEXTURE_2D,V,0,0,pt,vt,k,rt),lt.unbindTexture()};const mu=S.createFramebuffer(),Eu=S.createFramebuffer();this.copyTextureToTexture=function(C,F,V=null,W=null,k=0,rt=null){C.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,C=arguments[1],F=arguments[2],rt=arguments[3]||0,V=null),rt===null&&(k!==0?(Ss("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),rt=k,k=0):rt=0);let pt,vt,St,kt,zt,Rt,jt,ae,Ie;const ve=C.isCompressedTexture?C.mipmaps[rt]:C.image;if(V!==null)pt=V.max.x-V.min.x,vt=V.max.y-V.min.y,St=V.isBox3?V.max.z-V.min.z:1,kt=V.min.x,zt=V.min.y,Rt=V.isBox3?V.min.z:0;else{const mn=Math.pow(2,-k);pt=Math.floor(ve.width*mn),vt=Math.floor(ve.height*mn),C.isDataArrayTexture?St=ve.depth:C.isData3DTexture?St=Math.floor(ve.depth*mn):St=1,kt=0,zt=0,Rt=0}W!==null?(jt=W.x,ae=W.y,Ie=W.z):(jt=0,ae=0,Ie=0);const ee=qt.convert(F.format),Dt=qt.convert(F.type);let Qe;F.isData3DTexture?(M.setTexture3D(F,0),Qe=S.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(M.setTexture2DArray(F,0),Qe=S.TEXTURE_2D_ARRAY):(M.setTexture2D(F,0),Qe=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,F.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,F.unpackAlignment);const ce=S.getParameter(S.UNPACK_ROW_LENGTH),Sn=S.getParameter(S.UNPACK_IMAGE_HEIGHT),ss=S.getParameter(S.UNPACK_SKIP_PIXELS),rn=S.getParameter(S.UNPACK_SKIP_ROWS),er=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,ve.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,ve.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,kt),S.pixelStorei(S.UNPACK_SKIP_ROWS,zt),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Rt);const me=C.isDataArrayTexture||C.isData3DTexture,gn=F.isDataArrayTexture||F.isData3DTexture;if(C.isDepthTexture){const mn=mt.get(C),Xe=mt.get(F),tn=mt.get(mn.__renderTarget),ha=mt.get(Xe.__renderTarget);lt.bindFramebuffer(S.READ_FRAMEBUFFER,tn.__webglFramebuffer),lt.bindFramebuffer(S.DRAW_FRAMEBUFFER,ha.__webglFramebuffer);for(let Ui=0;Ui<St;Ui++)me&&(S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,mt.get(C).__webglTexture,k,Rt+Ui),S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,mt.get(F).__webglTexture,rt,Ie+Ui)),S.blitFramebuffer(kt,zt,pt,vt,jt,ae,pt,vt,S.DEPTH_BUFFER_BIT,S.NEAREST);lt.bindFramebuffer(S.READ_FRAMEBUFFER,null),lt.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else if(k!==0||C.isRenderTargetTexture||mt.has(C)){const mn=mt.get(C),Xe=mt.get(F);lt.bindFramebuffer(S.READ_FRAMEBUFFER,mu),lt.bindFramebuffer(S.DRAW_FRAMEBUFFER,Eu);for(let tn=0;tn<St;tn++)me?S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,mn.__webglTexture,k,Rt+tn):S.framebufferTexture2D(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,mn.__webglTexture,k),gn?S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,Xe.__webglTexture,rt,Ie+tn):S.framebufferTexture2D(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_2D,Xe.__webglTexture,rt),k!==0?S.blitFramebuffer(kt,zt,pt,vt,jt,ae,pt,vt,S.COLOR_BUFFER_BIT,S.NEAREST):gn?S.copyTexSubImage3D(Qe,rt,jt,ae,Ie+tn,kt,zt,pt,vt):S.copyTexSubImage2D(Qe,rt,jt,ae,kt,zt,pt,vt);lt.bindFramebuffer(S.READ_FRAMEBUFFER,null),lt.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else gn?C.isDataTexture||C.isData3DTexture?S.texSubImage3D(Qe,rt,jt,ae,Ie,pt,vt,St,ee,Dt,ve.data):F.isCompressedArrayTexture?S.compressedTexSubImage3D(Qe,rt,jt,ae,Ie,pt,vt,St,ee,ve.data):S.texSubImage3D(Qe,rt,jt,ae,Ie,pt,vt,St,ee,Dt,ve):C.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,rt,jt,ae,pt,vt,ee,Dt,ve.data):C.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,rt,jt,ae,ve.width,ve.height,ee,ve.data):S.texSubImage2D(S.TEXTURE_2D,rt,jt,ae,pt,vt,ee,Dt,ve);S.pixelStorei(S.UNPACK_ROW_LENGTH,ce),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Sn),S.pixelStorei(S.UNPACK_SKIP_PIXELS,ss),S.pixelStorei(S.UNPACK_SKIP_ROWS,rn),S.pixelStorei(S.UNPACK_SKIP_IMAGES,er),rt===0&&F.generateMipmaps&&S.generateMipmap(Qe),lt.unbindTexture()},this.copyTextureToTexture3D=function(C,F,V=null,W=null,k=0){return C.isTexture!==!0&&(Ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,C=arguments[2],F=arguments[3],k=arguments[4]||0),Ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,F,V,W,k)},this.initRenderTarget=function(C){mt.get(C).__webglFramebuffer===void 0&&M.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?M.setTextureCube(C,0):C.isData3DTexture?M.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?M.setTexture2DArray(C,0):M.setTexture2D(C,0),lt.unbindTexture()},this.resetState=function(){w=0,B=0,T=null,lt.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ie._getDrawingBufferColorSpace(t),e.unpackColorSpace=ie._getUnpackColorSpace()}}const Ys=60,be=1/Ys,Hn=3,hi=2.4,l_=.15,Oc=10,h_=20,A_=180,d_=1.8,u_=.8,_d=.4,Jh=.35,Xo=32,f_=1.45,Kh=.6,p_=.12,El=3,g_=.5,m_=.55,E_=1.5,Sr=30,__=30,x_=150,Ei=15,xd=1,v_=5,y_=.15,C_=.5,I_=3,M_=.7,S_=2,w_=5,B_=.2,Ns={rat:{strikes:1,from:0,points:10,speed:3,height:.45},thug:{strikes:2,from:300,points:30,speed:1.5,height:1.85},mugger:{strikes:3,from:800,points:60,speed:0,height:1.8}},b_=.5,T_=12,R_=.25,D_=2,vd=1.5,L_=4,Yo=.3,Ze=4,_l=.36,U_=.4,$h=["spring","skate","magnet","whistle","heart"],P_={cap:1,gold:10},Gc={spring:10,skate:30,magnet:10,whistle:8},zc=.25,Hc=3,Q_=3,F_=4,N_=4.5,k_=70,Mo=.8,Uo=2,Zh={street:.1,high:.5},xl=[{id:"standard",name:"Standard",price:0},{id:"harbor-blues",name:"Harbor blues",price:150},{id:"dockworker",name:"Dockworker",price:200},{id:"neon-night",name:"Neon night",price:300},{id:"gold-rush",name:"Gold rush",price:400}],vl=[{id:"fists",name:"Fists",price:0},{id:"newspaper",name:"Rolled-up newspaper",price:250},{id:"foam-bat",name:"Foam bat",price:300},{id:"rubber-chicken",name:"Rubber chicken",price:400}],O_=[200,400,800],yl=(i,t,e)=>i<t?t:i>e?e:i;function G_(i){const t=yl(i,0,1);return t*t*(3-2*t)}function Cl(i){const t=i+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),[((e^e>>>14)>>>0)/4294967296,t]}const jh=.05;function z_(i,t,e){const n=[0];for(const s of i)s.lane===t&&(e>=s.z0&&e<=s.z1&&n.push(s.h),s.plankIn&&e>=s.z0-Ze&&e<s.z0&&n.push(s.plankFrom+(s.h-s.plankFrom)*(e-(s.z0-Ze))/Ze),s.plankDown&&e>s.z1&&e<=s.z1+Ze&&n.push(s.h+(s.plankTo-s.h)*(e-s.z1)/Ze));return n}function tA(i,t,e,n,s=_l){let r=0;for(const o of z_(i,t,e))o<=n+s&&o>r&&(r=o);return r}function H_(i,t,e){let n=0;for(const s of i)s.lane===t&&e>=s.z0&&e<=s.z1&&(n=Math.max(n,s.h));return n}function So(i,t,e,n){return n===0?!i.some(s=>s.lane===t&&s.kind!=="scaffold"&&e>=s.z0-.5&&e<=s.z1+.5):i.some(s=>s.lane===t&&e>=s.z0&&e<=s.z1&&s.h===n)}function V_(i,t,e,n,s,r=_l){for(const o of i)if(!(o.lane!==t||e<o.z0||e>o.z1||o.h<=n+r)&&(o.kind!=="scaffold"||o.h-Yo<n+s))return!0;return!1}function W_(i,t,e,n){let s=1/0;for(const r of i){if(r.lane!==t||r.kind!=="scaffold"||e<r.z0||e>r.z1)continue;const o=r.h-Yo;o>n+_l&&o<s&&(s=o)}return s}const yd=i=>(i-(Hn-1)/2)*hi,dr=i=>{const[t,e]=Cl(i.rng);return i.rng=e,t};function eA(i,t,e){const n=H_(i.platforms,t,e),s=i.platforms.filter(r=>r.lane===t&&e>r.z0-Ze-8&&e<r.z1+Ze+4);return n>0?s.some(r=>r.h===n&&e-r.z0>=6&&r.z1-e>=3)?n:null:s.some(r=>r.kind!=="scaffold"||r.plankIn&&r.plankFrom===0)?null:0}function Vc(i,t,e){for(const n of i){if(n.lane!==t)continue;const s=Gr[n.kind],r=s.pass==="block"?e-10:e-5,o=(s.pass==="block",e+4);if(n.z+s.depth>r&&n.z<o)return!1}return!0}function q_(i,t){const e=Object.keys(Ns).filter(o=>Ns[o].from<=t),n={rat:3,thug:2,mugger:1},s=e.reduce((o,a)=>o+n[a],0),r=Math.floor(dr(i)*(D_+1));for(let o=0;o<r;o++){let a=dr(i)*s,c=e[0];for(const l of e)if(a-=n[l],a<0){c=l;break}for(let l=0;l<4;l++){const h=Math.floor(dr(i)*Hn),A=t+4+Math.floor(dr(i)*(Sr-8)),u=dr(i);if(!Vc(i.obstacles,h,A))continue;const d=eA(i,h,A);if(d===null||c==="rat"&&d!==0||c==="thug"&&d>vd||i.enemies.some(m=>Math.abs(m.z-A)<6))continue;let f=null;if(c==="rat"&&u<.4){const m=h+(u<.2?-1:1);m>=0&&m<Hn&&Vc(i.obstacles,m,A)&&eA(i,m,A)===0&&(f=m)}i.enemies.push({id:i.nextId++,kind:c,lane:h,x:yd(h),z:A,base:d,hp:Ns[c].strikes,state:"active",crossTo:f,stepped:!1,struckTick:-1});break}}}function X_(i,t,e){for(const n of i.enemies){if(n.state!=="active")continue;const s=n.z-t;if(s>45)continue;const r=Ns[n.kind],o=n.z-r.speed*be;r.speed>0&&So(i.platforms,n.lane,o,n.base)&&(n.z=o),n.kind==="rat"&&n.crossTo!==null&&s<15&&(So(i.platforms,n.crossTo,n.z,n.base)&&So(i.platforms,n.crossTo,n.z-3,n.base)&&(n.lane=n.crossTo),n.crossTo=null),n.kind==="mugger"&&!n.stepped&&s<T_&&s>3&&n.lane!==e&&(n.stepped=!0,Vc(i.obstacles,e,n.z)&&So(i.platforms,e,n.z,n.base)&&(n.lane=e));const a=yd(n.lane),c=(n.kind==="rat"?hi/b_:hi/R_)*be,l=a-n.x;n.x=Math.abs(l)<=c?a:n.x+(l>0?c:-c)}}const Gi=i=>{const[t,e]=Cl(i.rng);return i.rng=e,t};function nA(i,t,e,n){for(const s of i.obstacles)if(s.lane===t&&s.z+Gr[s.kind].depth>e-1&&s.z<n+1)return!1;for(const s of i.platforms)if(s.lane===t&&s.z1+5>e&&s.z0-5<n)return!1;return!0}function Y_(i,t,e,n,s,r){for(let o=0;o<s;o++)i.pickups.push({id:i.nextId++,kind:t,lane:e,z:n+o*Uo,y:r,taken:!1})}function J_(i,t,e,n){const s=Math.floor(Gi(i)*Hn),r=t+3+Math.floor(Gi(i)*8),o=5+Math.floor(Gi(i)*4);nA(i,s,r,r+o*Uo)&&Y_(i,"cap",s,r,o,Mo);for(const A of n){const u=A.z1-A.z0-2,d=Math.max(0,Math.floor(u/Uo)),f=A.kind==="scaffold";for(let m=0;m<d;m++){const g=f&&m%5===2;i.pickups.push({id:i.nextId++,kind:g?"gold":"cap",lane:A.lane,z:A.z0+1+m*Uo,y:A.h+Mo,taken:!1})}}const a=n.find(A=>A.kind==="scaffold"&&A.z1-A.z0>10),c=a?Zh.high:Zh.street,l=Gi(i),h=$h[Math.floor(Gi(i)*$h.length)];if(l<c)if(a){const A=a.z0+(a.z1-a.z0)/2+.5;i.pickups=i.pickups.filter(u=>!(u.lane===a.lane&&Math.abs(u.z-A)<1.2&&u.y>a.h)),i.pickups.push({id:i.nextId++,kind:h,lane:a.lane,z:A,y:a.h+Mo,taken:!1})}else for(let A=0;A<3;A++){const u=Math.floor(Gi(i)*Hn),d=t+4+Math.floor(Gi(i)*(e-8));if(!(!nA(i,u,d-2,d+2)||i.pickups.some(f=>f.lane===u&&Math.abs(f.z-d)<2))){i.pickups.push({id:i.nextId++,kind:h,lane:u,z:d,y:Mo,taken:!1});break}}}const Gr={crate:{pass:"jump",yMin:0,yMax:.9,depth:1},fence:{pass:"jump",yMin:0,yMax:1,depth:.3},sign:{pass:"slide",yMin:1,yMax:2.6,depth:.4},pipe:{pass:"slide",yMin:.95,yMax:1.45,depth:.5},car:{pass:"block",yMin:0,yMax:1.6,depth:4.4},wall:{pass:"block",yMin:0,yMax:3.2,depth:.8}},K_={c:"crate",f:"fence",s:"sign",p:"pipe",C:"car",W:"wall"},$_=[{id:"crates",from:0,rows:[[7,".c."],[14,"c.c"],[22,".c."]]},{id:"signs",from:0,rows:[[8,"s.."],[18,".s."],[27,"..s"]]},{id:"parked",from:0,rows:[[4,"C.."],[19,".C."]]},{id:"fence-line",from:0,rows:[[10,"fff"],[22,".p."]]},{id:"pipe-row",from:0,rows:[[8,"ppp"],[22,"c.c"]]},{id:"mixed",from:0,rows:[[7,"c.s"],[17,"W.W"]]},{id:"car-lanes",from:300,rows:[[5,"CC."],[19,"C.C"]]},{id:"zigzag",from:300,rows:[[7,"W.c"],[17,"cW."],[25,".pW"]]},{id:"over-under",from:300,rows:[[6,"sss"],[15,"fff"],[25,"ppp"]]},{id:"gauntlet",from:800,rows:[[3,"C.W"],[17,".WC"],[24,"s.W"]]},{id:"double",from:800,rows:[[7,"ccc"],[17,"sss"],[21,"C.C"]]},{id:"wall-run",from:800,rows:[[3,"W.W"],[12,"WcW"],[21,"WsW"]]},{id:"dumpster-hop",from:0,rows:[[14,"c.c"]],platforms:[[1,6,24,"dumpster",!0]]},{id:"trash-row",from:0,rows:[[15,".s."]],platforms:[[0,6,26,"cans",!1],[2,9,22,"dumpster",!0]]},{id:"scaffold-climb",from:300,length:60,rows:[[8,"C.."],[44,"c.."]],platforms:[[1,6,20,"dumpster",!1],[1,24,40,"scaffold",!1],[1,44,54,"scaffold",!0,!0],[2,24,54,"scaffold",!0]]},{id:"rooftop-run",from:300,length:60,rows:[[10,"..c"],[40,"..s"]],platforms:[[0,5,22,"cans",!1],[0,26,52,"scaffold",!0],[1,26,40,"scaffold",!1]]},{id:"high-road",from:800,length:60,rows:[[12,"..C"],[30,"..W"],[48,"..p"]],platforms:[[0,6,18,"dumpster",!1],[0,22,36,"scaffold",!1],[0,40,54,"scaffold",!0],[1,22,54,"scaffold",!0]]}],iA=i=>i.length??Sr;function Z_(i){return{platforms:[],rng:i>>>0,nextZ:__,recent:[],obstacles:[],enemies:[],pickups:[],nextId:1,laid:[]}}function j_(i){const t=$_.filter(s=>s.from<=i.nextZ&&!i.recent.includes(s.id)),[e,n]=Cl(i.rng);return i.rng=n,t[Math.floor(e*t.length)]}function Cd(i,t){for(;i.nextZ<t+x_;){const e=j_(i);for(const[s,r]of e.rows)for(let o=0;o<Hn;o++){const a=K_[r[o]];a&&i.obstacles.push({id:i.nextId++,kind:a,lane:o,z:i.nextZ+s,hit:!1})}const n=i.platforms.length;ex(i,e,i.nextZ),q_(i,i.nextZ),J_(i,i.nextZ,iA(e),i.platforms.slice(n)),i.laid.push({id:e.id,z:i.nextZ}),i.laid.length>12&&i.laid.shift(),i.recent=[...i.recent,e.id].slice(-2),i.nextZ+=iA(e)}i.platforms.some(e=>e.z1+Ze<t-Ei)&&(i.platforms=i.platforms.filter(e=>e.z1+Ze>=t-Ei)),i.pickups.some(e=>e.z<t-Ei)&&(i.pickups=i.pickups.filter(e=>e.z>=t-Ei)),i.enemies.length&&i.enemies.some(e=>e.z<t-Ei)&&(i.enemies=i.enemies.filter(e=>e.z>=t-Ei)),i.obstacles.length&&i.obstacles[0].z+6<t-Ei&&(i.obstacles=i.obstacles.filter(e=>e.z+Gr[e.kind].depth>t-Ei))}const tx=i=>i==="scaffold"?L_:vd;function sA(i,t,e){let n=0;for(const s of i)s.lane===t&&e>=s.z0&&e<=s.z1&&(n=Math.max(n,s.h));return n}function ex(i,t,e){const s=(t.platforms??[]).map(([r,o,a,c,l,h])=>({id:i.nextId++,kind:c,lane:r,z0:e+o,z1:e+a,h:tx(c),plankIn:!h,plankFrom:0,plankDown:l,plankTo:0}));for(const r of s)r.plankFrom=sA(s,r.lane,r.z0-Ze),r.plankTo=r.plankDown?sA(s,r.lane,r.z1+Ze):0;i.platforms.push(...s)}const ye={LEFT:1,RIGHT:2,JUMP:4,SLIDE:8,STRIKE:16},nx={spring:0,skate:0,magnet:0,whistle:0},Js=i=>(i-(Hn-1)/2)*hi,ix=Math.sqrt(2*Xo*f_),sx=Math.sqrt(2*Xo*Q_),rA=hi/l_;function Id(i,t=nx){const e=Z_(i);return Cd(e,0),{seed:i>>>0,tick:0,z:0,speed:Oc,hearts:El,over:!1,runner:{lane:1,x:0,y:0,vy:0,grounded:!0,slideT:0,slideOnLand:!1,jumpBufferT:0,stumbleT:0,invulnerableT:0,strikeCooldownT:0,combo:2,lastStrikeTick:-1e9},track:e,score:0,multiplier:1,defeatStreak:0,caps:0,defeated:{rat:0,thug:0,mugger:0},power:{spring:0,skate:0,magnet:0,whistle:0},upgrades:{...t}}}function rx(i){return Oc+(h_-Oc)*G_(i/A_)}const Rs=i=>i.slideT>0?u_:d_;function ox(i,t){const e=[];if(i.over)return e;const n=i.runner,s=i.track.platforms;for(const[l,h]of[[ye.LEFT,-1],[ye.RIGHT,1]]){if(!(t&l))continue;const A=n.lane+h;if(!(A<0||A>=Hn)){if(V_(s,A,i.z,n.y,Rs(n),n.grounded?void 0:jh)){e.push({type:"bump",lane:A});continue}n.lane=A,e.push({type:"lane",lane:n.lane})}}const r=Js(n.lane),o=yl(r-n.x,-rA*be,rA*be);n.x=Math.abs(r-n.x-o)<1e-9?r:n.x+o,t&ye.JUMP&&(n.jumpBufferT=p_),n.jumpBufferT>0&&n.grounded&&(n.vy=i.power.spring>0?sx:ix,n.grounded=!1,n.slideT=0,n.slideOnLand=!1,n.jumpBufferT=0,e.push({type:"jump"})),n.jumpBufferT=Math.max(0,n.jumpBufferT-be),t&ye.SLIDE&&(n.grounded?(n.slideT=Kh,e.push({type:"slide"})):(n.vy=Math.min(n.vy,-16),n.slideOnLand=!0));const a=Wc(n.x);if(n.grounded){const l=tA(s,a,i.z,n.y);l>n.y?(l-n.y>.05&&e.push({type:"climb",height:l}),n.y=l):l<n.y-1e-9&&(n.y-l<=U_?n.y=l:(n.grounded=!1,n.vy=0,n.slideT=0,e.push({type:"drop"})))}if(!n.grounded){const l=n.y;n.y+=n.vy*be-.5*Xo*be*be,n.vy-=Xo*be;const h=W_(s,a,i.z,l);n.vy>0&&n.y+Rs(n)>h&&(n.y=h-Rs(n),n.vy=0);const A=tA(s,a,i.z,Math.max(l,n.y),jh);n.vy<=0&&n.y<=A&&(n.y=A,n.vy=0,n.grounded=!0,e.push({type:"land"}),n.slideOnLand&&(n.slideOnLand=!1,n.slideT=Kh,e.push({type:"slide"})))}n.slideT=Math.max(0,n.slideT-be),i.tick++;const c=rx(i.tick/Ys);if(i.speed=n.stumbleT>0?c*m_:c,i.z+=i.speed*be,i.score+=i.speed*be*i.multiplier,n.stumbleT=Math.max(0,n.stumbleT-be),n.invulnerableT=Math.max(0,n.invulnerableT-be),Cd(i.track,i.z),n.invulnerableT<=0){const l=Rs(n);for(const h of i.track.obstacles){if(h.hit)continue;const A=Gr[h.kind];if(h.z>i.z+Jh)break;if(!(h.z+A.depth<i.z-Jh)&&!(Math.abs(Js(h.lane)-n.x)>=xd+_d)&&!(n.y>=A.yMax||n.y+l<=A.yMin)){h.hit=!0,Md(i)?e.push({type:"hit",obstacle:h,hearts:i.hearts}):e.push({type:"absorbed"});break}}}i.over||lx(i,t,e),i.over||cx(i,e);for(const l of["spring","skate","magnet","whistle"])i.power[l]=Math.max(0,i.power[l]-be);return i.hearts<=0&&!i.over&&(i.over=!0,e.push({type:"over"})),e}function Md(i){const t=i.runner;return i.power.skate>0?(i.power.skate=0,t.invulnerableT=1,!1):(i.hearts--,t.stumbleT=g_,t.invulnerableT=E_,i.defeatStreak=0,i.multiplier=1,!0)}const ax=(i,t)=>Gc[t]*(1+zc*i.upgrades[t]);function cx(i,t){const e=i.runner,n=e.y+Rs(e);for(const s of i.track.pickups){if(s.taken)continue;const r=s.z-i.z;if(r<-.8||r>F_)continue;const o=r<=.7&&Math.abs(Js(s.lane)-e.x)<1&&s.y>e.y-.4&&s.y<n+.4,a=!o&&i.power.magnet>0&&(s.kind==="cap"||s.kind==="gold")&&Math.abs(s.y-(e.y+.9))<N_;if(!(!o&&!a))switch(s.taken=!0,t.push({type:"pickup",pickup:s,magnet:a}),s.kind){case"cap":case"gold":{const c=P_[s.kind];i.caps+=c,i.score+=c*i.multiplier;break}case"heart":i.hearts=Math.min(El,i.hearts+1);break;default:i.power[s.kind]=ax(i,s.kind)}}if(i.power.whistle>0)for(const s of i.track.enemies)s.kind==="rat"&&s.state==="active"&&s.z-i.z<k_&&s.z-i.z>-1&&(s.state="scattered",t.push({type:"scatter",enemy:s}))}const Wc=i=>yl(Math.round(i/hi+(Hn-1)/2),0,Hn-1);function lx(i,t,e){const n=i.runner,s=Wc(n.x);if(X_(i.track,i.z,n.lane),n.strikeCooldownT=Math.max(0,n.strikeCooldownT-be),t&ye.STRIKE&&n.strikeCooldownT<=1e-9){n.strikeCooldownT=y_,n.combo=i.tick-n.lastStrikeTick<=C_*Ys?(n.combo+1)%3:0,n.lastStrikeTick=i.tick;let r=null;for(const o of i.track.enemies){if(o.state!=="active"||Wc(o.x)!==s||Math.abs(o.base-n.y)>1.2)continue;const a=o.z-i.z;a<-.3||a>v_||(!r||o.z<r.z)&&(r=o)}if(e.push({type:"strike",combo:n.combo,target:r}),r)if(r.hp--,r.struckTick=i.tick,r.hp>0)r.kind!=="rat"&&(r.z+=I_),e.push({type:"struck",enemy:r,hpLeft:r.hp});else{r.state="defeated";const o=Ns[r.kind].points;i.score+=o*i.multiplier,e.push({type:"defeat",enemy:r,points:o,multiplier:i.multiplier}),i.defeated[r.kind]++,i.defeatStreak++;const a=Math.min(w_,1+Math.floor(i.defeatStreak/S_));a!==i.multiplier&&(i.multiplier=a,e.push({type:"multiplier",multiplier:a}))}}for(const r of i.track.enemies){if(r.state!=="active")continue;const o=r.z-i.z;if(o<-1){r.state="passed";continue}if(o>M_||o<-.5||Math.abs(r.x-n.x)>=.5+_d||n.y>=r.base+Ns[r.kind].height||n.y+Rs(n)<=r.base||n.invulnerableT>0)continue;r.state="passed";const a=r.kind==="mugger"?Math.floor(i.caps*B_):0;i.caps-=a,Md(i)?e.push({type:"reached",enemy:r,hearts:i.hearts,capsLost:a}):(i.caps+=a,e.push({type:"absorbed"}))}}function oA(){return{caps:0,best:{distance:0,score:0},owned:{outfits:["standard"],styles:["fists"]},equipped:{runner:"cargo",outfit:"standard",style:"fists"},upgrades:{spring:0,skate:0,magnet:0,whistle:0},runs:0,totals:{distance:0,rats:0,thugs:0,muggers:0},dailyDays:[]}}function hx(i){if(!i||typeof i!="object")return!1;const t=i,e=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0;return e(t.caps)&&e(t.best?.distance)&&e(t.best?.score)&&Array.isArray(t.owned?.outfits)&&Array.isArray(t.owned?.styles)&&typeof t.equipped?.outfit=="string"&&["spring","skate","magnet","whistle"].every(n=>e(t.upgrades?.[n]))&&e(t.runs)&&Array.isArray(t.dailyDays)}function Ax(i,t){const e=Ml(i);e.caps+=Math.max(0,Math.floor(t.caps));const n={distance:t.distance>e.best.distance,score:t.score>e.best.score};return e.best.distance=Math.max(e.best.distance,Math.floor(t.distance)),e.best.score=Math.max(e.best.score,Math.floor(t.score)),e.runs++,e.totals.distance+=Math.floor(t.distance),e.totals.rats+=t.defeated.rat,e.totals.thugs+=t.defeated.thug,e.totals.muggers+=t.defeated.mugger,{save:e,newBest:n}}function Sd(i,t){if(t.kind==="outfit"){const n=xl.find(s=>s.id===t.id);return n&&!i.owned.outfits.includes(n.id)?n.price:null}if(t.kind==="style"){const n=vl.find(s=>s.id===t.id);return n&&!i.owned.styles.includes(n.id)?n.price:null}const e=i.upgrades[t.id];return e===void 0||e>=Hc?null:O_[e]}function dx(i,t){if(!(t.kind==="outfit"?xl.some(r=>r.id===t.id):t.kind==="style"?vl.some(r=>r.id===t.id):t.id in i.upgrades))return{ok:!1,error:"unknown"};const n=Sd(i,t);if(n===null)return{ok:!1,error:t.kind==="upgrade"?"maxed":"owned"};if(i.caps<n)return{ok:!1,error:"too_few_caps"};const s=Ml(i);return s.caps-=n,t.kind==="outfit"?(s.owned.outfits.push(t.id),s.equipped.outfit=t.id):t.kind==="style"?(s.owned.styles.push(t.id),s.equipped.style=t.id):s.upgrades[t.id]++,{ok:!0,save:s}}function Il(i,t,e){const n=Ml(i);return t==="outfit"&&n.owned.outfits.includes(e)&&(n.equipped.outfit=e),t==="style"&&n.owned.styles.includes(e)&&(n.equipped.style=e),t==="runner"&&(e==="cargo"||e==="joggers")&&(n.equipped.runner=e),n}const Ml=i=>JSON.parse(JSON.stringify(i));function wd(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Le;let l=0;for(let h=0;h<i.length;++h){const A=i[h];let u=0;if(e!==(A.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const d in A.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(A.attributes[d]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==A.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const d in A.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(A.morphAttributes[d])}if(t){let d;if(e)d=A.index.count;else if(A.attributes.position!==void 0)d=A.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(e){let h=0;const A=[];for(let u=0;u<i.length;++u){const d=i[u].index;for(let f=0;f<d.count;++f)A.push(d.getX(f)+h);h+=i[u].attributes.position.count}c.setIndex(A)}for(const h in r){const A=aA(r[h]);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,A)}for(const h in o){const A=o[h][0].length;if(A===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<A;++u){const d=[];for(let m=0;m<o[h].length;++m)d.push(o[h][m][u]);const f=aA(d);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}return c}function aA(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Ce(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const A=c/e;for(let u=0,d=h.count;u<d;u++)for(let f=0;f<e;f++){const m=h.getComponent(u,f);a.setComponent(u+A,f,m)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const ur=new R;function _n(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;ur.copy(t),ur[n]=0,ur.normalize();const l=.5*o/(o+a),h=1-ur.angleTo(i)/c;return Math.sign(ur[e])===1?h*l:a/(o+a)+l+l*(1-h)}class ux extends pn{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new R,c=new R,l=new R(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,A=this.attributes.normal.array,u=this.attributes.uv.array,d=h.length/6,f=new R,m=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,A[g+0]=c.x,A[g+1]=c.y,A[g+2]=c.z,Math.floor(g/d)){case 0:f.set(1,0,0),u[p+0]=_n(f,c,"z","y",r,n),u[p+1]=1-_n(f,c,"y","z",r,e);break;case 1:f.set(-1,0,0),u[p+0]=1-_n(f,c,"z","y",r,n),u[p+1]=1-_n(f,c,"y","z",r,e);break;case 2:f.set(0,1,0),u[p+0]=1-_n(f,c,"x","z",r,t),u[p+1]=_n(f,c,"z","x",r,n);break;case 3:f.set(0,-1,0),u[p+0]=1-_n(f,c,"x","z",r,t),u[p+1]=1-_n(f,c,"z","x",r,n);break;case 4:f.set(0,0,1),u[p+0]=1-_n(f,c,"x","y",r,t),u[p+1]=1-_n(f,c,"y","x",r,e);break;case 5:f.set(0,0,-1),u[p+0]=_n(f,c,"x","y",r,t),u[p+1]=1-_n(f,c,"y","x",r,e);break}}}const Sl=(()=>{const i=new cl(new Uint8Array([105,185,255]),3,1,si);return i.minFilter=i.magFilter=sn,i.generateMipmaps=!1,i.needsUpdate=!0,i})(),ra=new fl({vertexColors:!0,gradientMap:Sl});function fx(i,t=16777215){return new fl({map:i,color:t,gradientMap:Sl})}const wr=(()=>{const i=new li({color:460298,side:qe});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 lineNormal;`),t.vertexShader=t.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
      {
        vec3 ln = lineNormal;
        #ifdef USE_INSTANCING
          ln = mat3(instanceMatrix) * ln;
        #endif
        vec3 nView = normalize(normalMatrix * ln);
        vec2 nClip = (projectionMatrix * vec4(nView, 0.0)).xy;
        float w = 0.0042 * min(1.0, 9.0 / max(gl_Position.w, 0.001));
        gl_Position.xy += normalize(nClip + 1e-6) * w * gl_Position.w;
      }`)},i})();function D(i,t=[0,0,0],e=[0,0,0],n=[1,1,1]){const s=new re().compose(new R(...t),new ns().setFromEuler(new In(...e)),new R(...n));i.applyMatrix4(s);const r=i.attributes.lineNormal;return r&&r.applyNormalMatrix(new Ht().getNormalMatrix(s)),i}const Lt=(i,t=14,e=10)=>new oi(i,t,e);function Bd(i){i.computeBoundingBox();const t=i.boundingBox.getCenter(new R),e=i.attributes.position,n=new Float32Array(e.count*3),s=new R;for(let r=0;r<e.count;r++)s.fromBufferAttribute(e,r).sub(t).normalize(),n.set([s.x,s.y,s.z],r*3);return i.setAttribute("lineNormal",new Ce(n,3)),i}const ht=(i,t,e)=>Bd(new pn(i,t,e)),ge=(i,t,e,n=10)=>Bd(new Pn(i,t,e,n)),le=(i,t,e,n=.02)=>new ux(i,t,e,2,Math.min(n,i/2,t/2,e/2)*.999),cn=(i,t,e=14)=>new Di(i,t,6,e);function We(i,t,e,n=10){const s=[];for(let o=0;o<=4;o++){const a=o/4*(Math.PI/2);s.push(new et(Math.max(1e-4,i*Math.sin(a)),-i+i*Math.cos(a)))}for(let o=0;o<=4;o++){const a=Math.PI/2+o/4*(Math.PI/2);s.push(new et(Math.max(1e-4,t*Math.sin(a)),-(e-t)+t*Math.cos(a)))}return new Or(s.reverse(),n)}function px(i,t=14){const e=[new et(1e-4,i[0][1]),...i.map(([n,s])=>new et(n,s)),new et(1e-4,i[i.length-1][1])];return new Or(e,t)}function Qr(i,t,e=16,n=6){return new ia(new kr(i.map(s=>new R(...s))),e,t,n)}function pe(i,t){const e=new Ut(i);return t<0?e.multiplyScalar(1+t):e.lerp(new Ut(16777215),t),e.getHex()}const gx=new li({vertexColors:!0,fog:!0});class zr{constructor(t=!0){this.outlines=t}parts=new Map;extra=[];bucket(t){let e=this.parts.get(t);return e||this.parts.set(t,e={lined:[],plain:[],glow:[],tex:new Map}),e}add(t,e,n,s=!0){const r=this.bucket(t);return(s?r.lined:r.plain).push({geo:e,color:n}),this}glow(t,e,n){return this.bucket(t).glow.push({geo:e,color:n}),this}addTex(t,e,n,s=16777215,r=!1){const o=this.bucket(t);let a=o.tex.get(n);return a||o.tex.set(n,a={lined:[],plain:[]}),(r?a.lined:a.plain).push({geo:e,color:s}),this}addMesh(t,e,n,s=!0){return this.extra.push({joint:t,mesh:new Ot(e,n),line:s}),this}fold(t,e){const n=this.parts.get(t);if(!n)return this;t.updateMatrix();const s=t.matrix,r=new Ht().getNormalMatrix(s),o=c=>{c.geo.applyMatrix4(s);const l=c.geo.attributes.lineNormal;l&&l.applyNormalMatrix(r)},a=this.bucket(e);for(const c of["lined","plain","glow"])for(const l of n[c])o(l),a[c].push(l);for(const[c,l]of n.tex)for(const h of["lined","plain"])for(const A of l[h])o(A),this.addTex(e,A.geo,c,A.color,h==="lined");return this.parts.delete(t),this}build(){for(const{mesh:t}of this.extra)t.geometry.attributes.lineNormal||t.geometry.setAttribute("lineNormal",t.geometry.attributes.normal.clone());for(const[t,{lined:e,plain:n,glow:s,tex:r}]of this.parts){const o=[...e,...n];o.length&&t.add(new Ot(ws(o),ra)),e.length&&this.outlines&&t.add(new Ot(ws(e),wr)),s.length&&t.add(new Ot(ws(s),gx));for(const[a,c]of r){const l=[...c.lined,...c.plain];l.length&&t.add(new Ot(ws(l,!0),a)),c.lined.length&&this.outlines&&t.add(new Ot(ws(c.lined,!0),wr))}}for(const{joint:t,mesh:e,line:n}of this.extra)t.add(e),n&&this.outlines&&t.add(new Ot(e.geometry,wr));this.parts.clear(),this.extra=[]}}function mx(i){return ws(i)}function ws(i,t=!1){const e=i.map(({geo:s,color:r})=>{const o=s.index?s.toNonIndexed():s.clone();for(const h of Object.keys(o.attributes))h!=="position"&&h!=="normal"&&h!=="lineNormal"&&!(t&&h==="uv")&&o.deleteAttribute(h);o.attributes.lineNormal||o.setAttribute("lineNormal",o.attributes.normal.clone()),t&&!o.attributes.uv&&o.setAttribute("uv",new Ce(new Float32Array(o.attributes.position.count*2),2));const a=new Ut(r),c=o.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c;h++)l[h*3]=a.r,l[h*3+1]=a.g,l[h*3+2]=a.b;return o.setAttribute("color",new Ce(l,3)),o}),n=wd(e,!1);return n.computeBoundingSphere(),n}function oa(i){return new fl({map:i,vertexColors:!0,gradientMap:Sl})}function Vi(i,t,e,n,s=0){const r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,r.getX(o)*(t/n)+s,r.getY(o)*(e/n));return i}class Ex{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const n=this.workersResolve[t];if(n&&n(e),this.queue.length){const{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{const s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const _x=0,cA=2,xx=1,lA=2,vx=0,yx=1,Cx=10,Ix=0,bd=9,Td=15,Rd=16,Dd=22,Ld=37,Ud=43,Pd=76,Qd=83,Fd=97,Nd=100,kd=103,Od=109,Gd=165,zd=166,wl=1000066e3;class Mx{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}}class fr{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e){e===void 0&&(e=0);const n=this._offset;let s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}}const Je=[171,75,84,88,32,50,48,187,13,10,26,10];function hA(i){return new TextDecoder().decode(i)}function Sx(i){const t=new Uint8Array(i.buffer,i.byteOffset,Je.length);if(t[0]!==Je[0]||t[1]!==Je[1]||t[2]!==Je[2]||t[3]!==Je[3]||t[4]!==Je[4]||t[5]!==Je[5]||t[6]!==Je[6]||t[7]!==Je[7]||t[8]!==Je[8]||t[9]!==Je[9]||t[10]!==Je[10]||t[11]!==Je[11])throw new Error("Missing KTX 2.0 identifier.");const e=new Mx,n=17*Uint32Array.BYTES_PER_ELEMENT,s=new fr(i,Je.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32();const r=s._nextUint32();e.supercompressionScheme=s._nextUint32();const o=s._nextUint32(),a=s._nextUint32(),c=s._nextUint32(),l=s._nextUint32(),h=s._nextUint64(),A=s._nextUint64(),u=new fr(i,Je.length+n,3*r*8,!0);for(let H=0;H<r;H++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});const d=new fr(i,o,a,!0),f={vendorId:d._skip(4)._nextUint16(),descriptorType:d._nextUint16(),versionNumber:d._nextUint16(),descriptorBlockSize:d._nextUint16(),colorModel:d._nextUint8(),colorPrimaries:d._nextUint8(),transferFunction:d._nextUint8(),flags:d._nextUint8(),texelBlockDimension:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],bytesPlane:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],samples:[]},m=(f.descriptorBlockSize/4-6)/4;for(let H=0;H<m;H++){const G={bitOffset:d._nextUint16(),bitLength:d._nextUint8(),channelType:d._nextUint8(),samplePosition:[d._nextUint8(),d._nextUint8(),d._nextUint8(),d._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&G.channelType?(G.sampleLower=d._nextInt32(),G.sampleUpper=d._nextInt32()):(G.sampleLower=d._nextUint32(),G.sampleUpper=d._nextUint32()),f.samples[H]=G}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(f);const g=new fr(i,c,l,!0);for(;g._offset<l;){const H=g._nextUint32(),G=g._scan(H),j=hA(G);if(e.keyValue[j]=g._nextUint8Array(H-G.byteLength-1),j.match(/^ktx/i)){const ct=hA(e.keyValue[j]);e.keyValue[j]=ct.substring(0,ct.lastIndexOf("\0"))}g._skip(H%4?4-H%4:0)}if(A<=0)return e;const p=new fr(i,h,A,!0),I=p._nextUint16(),y=p._nextUint16(),E=p._nextUint32(),b=p._nextUint32(),w=p._nextUint32(),B=p._nextUint32(),T=[];for(let H=0;H<r;H++)T.push({imageFlags:p._nextUint32(),rgbSliceByteOffset:p._nextUint32(),rgbSliceByteLength:p._nextUint32(),alphaSliceByteOffset:p._nextUint32(),alphaSliceByteLength:p._nextUint32()});const v=h+p._offset,x=v+E,L=x+b,q=L+w,U=new Uint8Array(i.buffer,i.byteOffset+v,E),P=new Uint8Array(i.buffer,i.byteOffset+x,b),N=new Uint8Array(i.buffer,i.byteOffset+L,w),O=new Uint8Array(i.buffer,i.byteOffset+q,B);return e.globalData={endpointCount:I,selectorCount:y,imageDescs:T,endpointsData:U,selectorsData:P,tablesData:N,extendedData:O},e}let Ya,ni,qc;const Ja={env:{emscripten_notify_memory_growth:function(i){qc=new Uint8Array(ni.exports.memory.buffer)}}};class wx{init(){return Ya||(Ya=typeof fetch<"u"?fetch("data:application/wasm;base64,"+AA).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,Ja)).then(this._init):WebAssembly.instantiate(Buffer.from(AA,"base64"),Ja).then(this._init),Ya)}_init(t){ni=t.instance,Ja.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!ni)throw new Error("ZSTDDecoder: Await .init() before decoding.");const n=t.byteLength,s=ni.exports.malloc(n);qc.set(t,s),e=e||Number(ni.exports.ZSTD_findDecompressedSize(s,n));const r=ni.exports.malloc(e),o=ni.exports.ZSTD_decompress(r,e,s,n),a=qc.slice(r,r+o);return ni.exports.free(s),ni.exports.free(r),a}}const AA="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Bx="display-p3",bx="display-p3-linear",Ka=new WeakMap;let $a=0,Za;class Cn extends pl{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Ex,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const t=new Na(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);const e=t.loadAsync("basis_transcoder.js"),n=new Na(this.manager);n.setPath(this.transcoderPath),n.setResponseType("arraybuffer"),n.setWithCredentials(this.withCredentials);const s=n.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([e,s]).then(([r,o])=>{const a=Cn.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(Cn.EngineFormat),"let _EngineType = "+JSON.stringify(Cn.EngineType),"let _TranscoderFormat = "+JSON.stringify(Cn.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Cn.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const l=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),l})}),$a>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),$a++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const r=new Na(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Ka.has(t))return Ka.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){const{type:n,error:s,data:{faces:r,width:o,height:a,format:c,type:l,dfdFlags:h}}=t;if(n==="error")return Promise.reject(s);let A;if(e.faceCount===6)A=new Nf(r,c,l);else{const u=r[0].mipmaps;A=e.layerCount>1?new Ff(u,o,a,e.layerCount,c,l):new ea(u,o,a,c,l)}return A.minFilter=r[0].mipmaps.length===1?en:Dn,A.magFilter=en,A.generateMipmaps=!1,A.needsUpdate=!0,A.colorSpace=Hd(e),A.premultiplyAlpha=!!(h&xx),A}async _createTexture(t,e={}){const n=Sx(new Uint8Array(t)),s=n.vkFormat===wl&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===Ix||s&&!this.workerConfig.astcHDRSupported))return Rx(n);const o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return Ka.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),$a--,this}}Cn.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};Cn.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};Cn.EngineFormat={RGBAFormat:Ne,RGBA_ASTC_4x4_Format:Rr,RGB_BPTC_UNSIGNED_Format:Go,RGBA_BPTC_Format:vr,RGBA_ETC2_EAC_Format:Oo,RGBA_PVRTC_4BPPV1_Format:Fo,RGBA_S3TC_DXT5_Format:xr,RGB_ETC1_Format:No,RGB_ETC2_Format:ko,RGB_PVRTC_4BPPV1_Format:Qo,RGBA_S3TC_DXT1_Format:_r};Cn.EngineType={UnsignedByteType:Pe,HalfFloatType:Ln,FloatType:je};Cn.BasisWorker=function(){let i,t,e;const n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(f){const m=f.data;switch(m.type){case"init":i=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{const{faces:g,buffers:p,width:I,height:y,hasAlpha:E,format:b,type:w,dfdFlags:B}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:g,width:I,height:y,hasAlpha:E,format:b,type:w,dfdFlags:B}},p)}catch(g){console.error(g),self.postMessage({type:"error",id:m.id,error:g.message})}});break}});function a(f){t=new Promise(m=>{e={wasmBinary:f,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(f){const m=new e.KTX2File(new Uint8Array(f));function g(){m.close(),m.delete()}if(!m.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let p;if(m.isUASTC())p=o.UASTC;else if(m.isETC1S())p=o.ETC1S;else if(m.isHDR())p=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const I=m.getWidth(),y=m.getHeight(),E=m.getLayers()||1,b=m.getLevels(),w=m.getFaces(),B=m.getHasAlpha(),T=m.getDFDFlags(),{transcoderFormat:v,engineFormat:x,engineType:L}=A(p,I,y,B);if(!I||!y||!b)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");const q=[],U=[];for(let P=0;P<w;P++){const N=[];for(let O=0;O<b;O++){const H=[];let G,j;for(let dt=0;dt<E;dt++){const bt=m.getImageLevelInfo(O,dt,P);P===0&&O===0&&dt===0&&(bt.origWidth%4!==0||bt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),b>1?(G=bt.origWidth,j=bt.origHeight):(G=bt.width,j=bt.height);let Vt=new Uint8Array(m.getImageTranscodedSizeInBytes(O,dt,0,v));const X=m.transcodeImage(Vt,O,dt,P,v,0,-1,-1);if(L===s.HalfFloatType&&(Vt=new Uint16Array(Vt.buffer,Vt.byteOffset,Vt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!X)throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");H.push(Vt)}const ct=d(H);N.push({data:ct,width:G,height:j}),U.push(ct.buffer)}q.push({mipmaps:N,width:I,height:y,format:x,type:L})}return g(),{faces:q,buffers:U,width:I,height:y,hasAlpha:B,dfdFlags:T,format:x,type:L}}const l=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[o.ETC1S]:l.filter(f=>f.basisFormat.includes(o.ETC1S)).sort((f,m)=>f.priorityUASTC-m.priorityUASTC),[o.UASTC]:l.filter(f=>f.basisFormat.includes(o.UASTC)).sort((f,m)=>f.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:l.filter(f=>f.basisFormat.includes(o.UASTC_HDR)).sort((f,m)=>f.priorityHDR-m.priorityHDR)};function A(f,m,g,p){const I=h[f];for(let y=0;y<I.length;y++){const E=I[y];if(E.if&&!i[E.if]||!E.basisFormat.includes(f)||p&&E.transcoderFormat.length<2||E.needsPowerOfTwo&&!(u(m)&&u(g)))continue;const b=E.transcoderFormat[p?1:0],w=E.engineFormat[p?1:0],B=E.engineType[0];return{transcoderFormat:b,engineFormat:w,engineType:B}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(f){return f<=2?!0:(f&f-1)===0&&f!==0}function d(f){if(f.length===1)return f[0];let m=0;for(let I=0;I<f.length;I++){const y=f[I];m+=y.byteLength}const g=new Uint8Array(m);let p=0;for(let I=0;I<f.length;I++){const y=f[I];g.set(y,p),p+=y.byteLength}return g}};const Tx=new Set([Ne,Xi,si]),ja={[Od]:Ne,[Fd]:Ne,[Ld]:Ne,[Ud]:Ne,[kd]:Xi,[Qd]:Xi,[Rd]:Xi,[Dd]:Xi,[Nd]:si,[Pd]:si,[Td]:si,[bd]:si,[wl]:Rr,[zd]:Dr,[Gd]:Dr},tc={[Od]:je,[Fd]:Ln,[Ld]:Pe,[Ud]:Pe,[kd]:je,[Qd]:Ln,[Rd]:Pe,[Dd]:Pe,[Nd]:je,[Pd]:Ln,[Td]:Pe,[bd]:Pe,[wl]:Ln,[zd]:Pe,[Gd]:Pe};async function Rx(i){const{vkFormat:t}=i;if(ja[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let e;i.supercompressionScheme===cA&&(Za||(Za=new Promise(async r=>{const o=new wx;await o.init(),r(o)})),e=await Za);const n=[];for(let r=0;r<i.levels.length;r++){const o=Math.max(1,i.pixelWidth>>r),a=Math.max(1,i.pixelHeight>>r),c=i.pixelDepth?Math.max(1,i.pixelDepth>>r):0,l=i.levels[r];let h;if(i.supercompressionScheme===_x)h=l.levelData;else if(i.supercompressionScheme===cA)h=e.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let A;tc[t]===je?A=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):tc[t]===Ln?A=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):A=h,n.push({data:A,width:o,height:a,depth:c})}let s;if(Tx.has(ja[t]))s=i.pixelDepth===0?new cl(n[0].data,i.pixelWidth,i.pixelHeight):new VA(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");s=new ea(n,i.pixelWidth,i.pixelHeight),s.minFilter=n.length===1?en:Dn,s.magFilter=en}return s.mipmaps=n,s.type=tc[t],s.format=ja[t],s.colorSpace=Hd(i),s.needsUpdate=!0,Promise.resolve(s)}function Hd(i){const t=i.dataFormatDescriptor[0];return t.colorPrimaries===yx?t.transferFunction===lA?Se:Zi:t.colorPrimaries===Cx?t.transferFunction===lA?Bx:bx:(t.colorPrimaries===vx||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),kn)}const Ii=1024,Tn=256;function Ai(i,t,e){const n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d")),{image:n}}const Bl=["NOODLES","BAIT","OPEN","LAUNDRY","FISH MKT","TATTOO","DUMPLING","24H","KARAOKE","PAWN","RAMEN","ARCADE","SALVAGE","TEA"],Jo=[16727423,4059903,16765501,10181887,6094734,16747069];function Dx(){return Ai(256,256,i=>{i.fillStyle="#23252e",i.fillRect(0,0,256,256);for(let t=0;t<2600;t++){const e=26+Math.random()*30;i.fillStyle=`rgba(${e},${e+2},${e+9},${.3+Math.random()*.4})`,i.fillRect(Math.random()*256,Math.random()*256,2,2)}for(let t=0;t<3;t++)i.fillStyle="rgba(10,11,16,.25)",i.fillRect(Math.random()*200,Math.random()*200,30+Math.random()*50,20+Math.random()*40);i.strokeStyle="rgba(8,9,12,.75)",i.lineWidth=1.5;for(let t=0;t<6;t++){i.beginPath();let e=Math.random()*256,n=Math.random()*256;i.moveTo(e,n);for(let s=0;s<6;s++)i.lineTo(e+=(Math.random()-.5)*40,n+=(Math.random()-.5)*40);i.stroke()}})}const Lx=()=>Ai(128,128,i=>{i.fillStyle="#d8d0ca",i.fillRect(0,0,128,128);for(let t=0;t<128;t+=16)for(let e=t/16%2?-16:0;e<128;e+=32){const n=200+Math.random()*55;i.fillStyle=`rgb(${n},${n*.95},${n*.92})`,i.fillRect(e+1.5,t+1.5,29,13)}i.fillStyle="rgba(0,0,0,.12)";for(let t=0;t<6;t++)i.fillRect(Math.random()*128,Math.random()*128,10,30)}),Ux=()=>Ai(128,128,i=>{i.fillStyle="#e8e4dc",i.fillRect(0,0,128,128);for(let t=0;t<26;t++)i.fillStyle=`rgba(90,80,70,${.04+Math.random()*.06})`,i.beginPath(),i.ellipse(Math.random()*128,Math.random()*128,6+Math.random()*20,8+Math.random()*30,0,0,Math.PI*2),i.fill();i.strokeStyle="rgba(60,50,45,.35)";for(let t=0;t<3;t++){i.beginPath();let e=Math.random()*128,n=Math.random()*128;i.moveTo(e,n);for(let s=0;s<4;s++)i.lineTo(e+=(Math.random()-.5)*20,n+=Math.random()*15);i.stroke()}}),Px=()=>Ai(64,64,i=>{i.fillStyle="#cfd2d8",i.fillRect(0,0,64,64);for(let t=0;t<64;t+=8)i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,t,64,2),i.fillStyle="rgba(255,255,255,.25)",i.fillRect(0,t+3,64,1)}),Qx=()=>Ai(64,8,i=>{i.fillStyle="#ffffff",i.fillRect(0,0,64,8),i.fillStyle="#b8b8b8";for(let t=0;t<64;t+=16)i.fillRect(t,0,8,8)}),Fx=()=>Ai(64,64,i=>{i.fillStyle="#8a8c94",i.fillRect(0,0,64,64);for(let t=0;t<300;t++){const e=110+Math.random()*40;i.fillStyle=`rgba(${e},${e},${e+6},.35)`,i.fillRect(Math.random()*64,Math.random()*64,2,2)}i.fillStyle="rgba(30,30,36,.6)",i.fillRect(0,0,64,2),i.fillRect(0,0,2,64)});function Nx(i,t){const e=`#${t.toString(16).padStart(6,"0")}`,n=document.createElement("canvas");n.width=256,n.height=96;const s=n.getContext("2d");return s.fillStyle="#0b0c10",s.fillRect(0,0,256,96),s.strokeStyle=e,s.lineWidth=4,s.shadowColor=e,s.shadowBlur=16,s.strokeRect(6,6,244,84),s.font="bold 46px ui-rounded, system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff",s.fillText(i,128,50),s.fillStyle=e,s.globalAlpha=.6,s.fillText(i,128,50),n}const kx=(i,t)=>Ai(64,64,e=>{const n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},${t})`),n.addColorStop(1,`rgba(${i},0)`),e.fillStyle=n,e.fillRect(0,0,64,64)}),Ox=()=>Ai(16,64,i=>{const t=i.createLinearGradient(0,0,0,64);t.addColorStop(0,"#fff"),t.addColorStop(1,"#000"),i.fillStyle=t,i.fillRect(0,0,16,64)}),Gx=()=>Ai(8,8,i=>{i.fillStyle="#fff",i.fillRect(0,0,8,8)}),zx=new Set(["asphalt","brick","plaster","shutter","stripes","slab"]),Ko=[["asphalt",Dx],["brick",Lx],["plaster",Ux],["shutter",Px],["stripes",Qx],["slab",Fx],["white",Gx],["soft",()=>kx("255,255,255",1)],["gradient",Ox]],Bs=16,wo=Bs/Ii,Vd=(i,t,e,n)=>[i/Ii+wo,t/Ii+wo,e/Ii-2*wo,n/Ii-2*wo],$o=i=>[i%4*Tn,Math.floor(i/4)*Tn],Bo=Object.fromEntries(Ko.map(([i],t)=>{const[e,n]=$o(t);return[i,Vd(e,n,Tn,Tn)]})),Hx=Bl.map((i,t)=>{const[e,n]=$o(Ko.length+Math.floor(t/2));return Vd(e,n+16+t%2*128,Tn,96)});function Vx(){const i=document.createElement("canvas");i.width=i.height=Ii;const t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,Ii,Ii),t.imageSmoothingEnabled=!0;const e=Tn-2*Bs;return Ko.forEach(([n,s],r)=>{const[o,a]=$o(r),c=s().image;if(t.save(),t.beginPath(),t.rect(o,a,Tn,Tn),t.clip(),zx.has(n))for(const l of[-1,0,1])for(const h of[-1,0,1])t.drawImage(c,o+Bs+l*e,a+Bs+h*e,e,e);else t.drawImage(c,o,a,Tn,Tn),t.drawImage(c,o+Bs,a+Bs,e,e);t.restore()}),Bl.forEach((n,s)=>{const[r,o]=$o(Ko.length+Math.floor(s/2));t.drawImage(Nx(n,Jo[s%Jo.length]),r,o+16+s%2*128,Tn,96)}),i}const Br=8,Ji={map:{value:qx()},moonDir:{value:new R(-.3,.8,.4).normalize()},runner:{value:new se(0,-100,0,0)}};function Wx(i,t,e,n){Ji.runner.value.set(i,t,e,n)}function qx(){const i=new Zs(Vx());return i.colorSpace=Se,i.flipY=!1,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Dn,i}function Xx(i){const t=new Cn().setTranscoderPath("./basis/").detectSupport(i);t.load("./atlas.ktx2",e=>{e.colorSpace=Se,e.flipY=!1,e.anisotropy=4,e.minFilter=Dn;const n=Ji.map.value;Ji.map.value=e,n.dispose(),t.dispose()},void 0,()=>t.dispose())}const Yx=`
  attribute vec4 tile;
  attribute float emit;
  varying vec2 vUv;
  varying vec4 vTile;
  varying float vEmit;
  varying vec3 vColor;
  varying vec3 vNormal;
  varying vec3 vPos;
  varying vec3 vWorld;
  #include <fog_pars_vertex>
  void main() {
    vUv = uv;
    vTile = tile;
    vEmit = emit;
    vColor = color;
    vNormal = normal;
    vPos = position;
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }
`,Jx=`
  uniform sampler2D map;
  uniform vec3 moonDir;
  uniform vec4 lamps[${Br}];
  uniform vec3 lampColors[${Br}];
  uniform vec4 runner;
  varying vec3 vWorld;
  varying vec2 vUv;
  varying vec4 vTile;
  varying float vEmit;
  varying vec3 vColor;
  varying vec3 vNormal;
  varying vec3 vPos;
  #include <fog_pars_fragment>
  void main() {
    // Repeat inside the tile; gradients from the unwrapped coordinates so mipmaps stay smooth.
    vec2 f = fract(vUv);
    vec2 t = vTile.xy + vec2(f.x, 1.0 - f.y) * vTile.zw;
    // The mip level from the unwrapped coordinates (smooth across the repeat), capped so a
    // far-off sample never reads past the tile's border into its neighbours.
    vec2 dx = dFdx(vUv) * vTile.zw * 1024.0;
    vec2 dy = dFdy(vUv) * vTile.zw * 1024.0;
    float lod = clamp(0.5 * log2(max(dot(dx, dx), dot(dy, dy))), 0.0, 3.5);
    vec4 tex = textureLod(map, t, lod);
    vec3 albedo = tex.rgb * vColor;
    vec3 c;
    if (vEmit > 0.5) c = albedo;
    else {
      vec3 n = normalize(vNormal);
      // Night: a cool sky above, a dark ground bounce, and moonlight in two cel steps.
      vec3 light = mix(vec3(0.10, 0.09, 0.15), vec3(0.30, 0.34, 0.56), n.y * 0.5 + 0.5);
      float m = dot(n, moonDir);
      light += vec3(0.16, 0.19, 0.34) * (m > 0.45 ? 1.0 : m > 0.05 ? 0.5 : 0.0);
      // The chunk's lamps: soft pools of warm light, stepped into bands like the characters.
      vec3 pool = vec3(0.0);
      for (int i = 0; i < ${Br}; i++) {
        vec3 d = lamps[i].xyz - vPos;
        float k = lamps[i].w / (1.0 + dot(d, d) * 0.3) * max(dot(n, normalize(d)), 0.0);
        float b = k > 0.75 ? 1.0 : k > 0.35 ? 0.6 : k > 0.12 ? 0.3 : 0.0;
        pool += lampColors[i] * b;
      }
      vec3 rd = runner.xyz - vWorld;
      float rk = runner.w / (1.0 + dot(rd, rd) * 0.25) * max(dot(n, normalize(rd)), 0.0);
      pool += vec3(1.0, 0.85, 0.69) * (rk > 0.6 ? 0.8 : rk > 0.25 ? 0.45 : rk > 0.08 ? 0.2 : 0.0);
      c = albedo * (light + pool);
    }
    gl_FragColor = vec4(c, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    #include <fog_fragment>
  }
`,Kx=`
  attribute vec4 tile;
  varying vec2 vUv;
  varying vec4 vTile;
  varying vec3 vColor;
  varying float vFade;
  uniform float fogNear;
  uniform float fogFar;
  void main() {
    vUv = uv;
    vTile = tile;
    vColor = color;
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    float depth = -mvPosition.z;
    // Fade out right beside the camera (no haze across the screen) and into the fog.
    vFade = smoothstep(2.0, 7.0, depth) * (1.0 - smoothstep(fogNear, fogFar, depth));
    gl_Position = projectionMatrix * mvPosition;
  }
`,$x=`
  uniform sampler2D map;
  varying vec2 vUv;
  varying vec4 vTile;
  varying vec3 vColor;
  varying float vFade;
  void main() {
    vec2 f = clamp(vUv, 0.0, 1.0);
    float a = texture2D(map, vTile.xy + vec2(f.x, 1.0 - f.y) * vTile.zw).r;
    gl_FragColor = vec4(vColor * a * vFade, 1.0);
    #include <colorspace_fragment>
  }
`,Wd=$A.clone(At.fog);function Zx(i,t){const e=[...i],n=[...t];for(;e.length<Br;)e.push(new se(0,-100,0,0)),n.push(new Ut(0,0,0));return new Un({vertexShader:Yx,fragmentShader:Jx,vertexColors:!0,fog:!0,uniforms:{...Wd,map:Ji.map,moonDir:Ji.moonDir,runner:Ji.runner,lamps:{value:e},lampColors:{value:n}}})}const jx=new Un({vertexShader:Kx,fragmentShader:$x,vertexColors:!0,fog:!0,transparent:!0,depthWrite:!1,blending:ic,side:vn,uniforms:{...Wd,map:Ji.map}});class tv{solid=[];glows=[];lamps=[];lampColors=[];add(t,e,n,s=!1){return this.solid.push({geo:e,color:new Ut(n),tile:Bo.white,emit:0,once:!0}),this}glow(t,e,n){return this.solid.push({geo:e,color:new Ut(n),tile:Bo.white,emit:1,once:!0}),this}addTex(t,e,n,s=16777215,r=!1){return this.solid.push({geo:e,color:new Ut(s),tile:Bo[n],emit:0,once:!1}),this}sign(t,e){return this.solid.push({geo:t,color:new Ut(16777215),tile:Hx[e],emit:1,once:!0}),this}additive(t,e,n,s="soft"){return this.glows.push({geo:t,color:new Ut(e).multiplyScalar(n),tile:Bo[s],emit:0,once:!0}),this}lamp(t,e,n=16761466){return this.lamps.length<Br&&(this.lamps.push(new se(t.x,t.y,t.z,e)),this.lampColors.push(new Ut(n))),this}build(t){this.solid.length&&t.add(new Ot(dA(this.solid),Zx(this.lamps,this.lampColors))),this.glows.length&&t.add(new Ot(dA(this.glows),jx)),this.solid=[],this.glows=[],this.lamps=[],this.lampColors=[]}}function dA(i){const t=i.map(({geo:n,color:s,tile:r,emit:o,once:a})=>{const c=n.index?n.toNonIndexed():n.clone();for(const d of Object.keys(c.attributes))d!=="position"&&d!=="normal"&&d!=="uv"&&c.deleteAttribute(d);const l=c.attributes.position.count;if(c.attributes.uv||c.setAttribute("uv",new Ce(new Float32Array(l*2),2)),c.attributes.normal||c.computeVertexNormals(),a){const d=c.attributes.uv;for(let f=0;f<l;f++)d.setXY(f,.002+Math.min(1,Math.max(0,d.getX(f)))*.996,.002+Math.min(1,Math.max(0,d.getY(f)))*.996)}const h=new Float32Array(l*3),A=new Float32Array(l*4),u=new Float32Array(l);for(let d=0;d<l;d++)h.set([s.r,s.g,s.b],d*3),A.set(r,d*4),u[d]=o;return c.setAttribute("color",new Ce(h,3)),c.setAttribute("tile",new Ce(A,4)),c.setAttribute("emit",new Ce(u,1)),c}),e=wd(t,!1);return e.computeBoundingSphere(),e}const Ve=hi*1.5+1.6,uA=7,pr=1.15,_i=3,Tt=Math.random,Ke=i=>i[Math.floor(Tt()*i.length)];function ev(i,t,e,n){const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"));const r=new Zs(s);return r.colorSpace=Se,r.anisotropy=4,r.wrapS=r.wrapT=Hs,r}const fA=(i,t)=>ev(64,64,e=>{const n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},${t})`),n.addColorStop(1,`rgba(${i},0)`),e.fillStyle=n,e.fillRect(0,0,64,64)}),nv=[10111546,8011318,6967368,8675402,6048344,9059376],iv=[7314068,13081178,11565160,8359856,11051120,9075360],sv=[15260864,3033668,3813952,13682872,5913130],rv=[13119546,3115610,3103400,14191146,8010394],ov=[16762996,16757596,16767386,10473727,16751280,16762996],pA=[16765562,16747114,16773552,9109464,16743120];class av{group=new te;chunks=[];neons;steamTex=fA("220,225,235",.55);haloTex=fA("255,255,255",.9);sky=new te;constructor(t){t.add(this.group),this.neons=Bl.map((e,n)=>({row:n,color:Jo[n%Jo.length]})),this.buildSky(t);for(let e=0;e<uA;e++)this.chunks.push(this.buildChunk(e-1))}buildSky(t){const e=new Ot(new oi(320,24,12),new Un({side:qe,depthWrite:!1,fog:!1,uniforms:{},vertexShader:`varying vec3 vDir; void main() { vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vDir; void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 horizon = vec3(0.078, 0.078, 0.157);
          vec3 glow = vec3(0.16, 0.09, 0.22);
          vec3 top = vec3(0.016, 0.02, 0.05);
          vec3 c = mix(horizon, glow, smoothstep(0.0, 0.12, h) * (1.0 - smoothstep(0.12, 0.4, h)));
          c = mix(c, top, smoothstep(0.15, 0.85, h));
          gl_FragColor = vec4(c, 1.0); }`}));e.renderOrder=-10,this.sky.add(e);const n=new R(.12,Math.sin(.3),Math.cos(.3)).normalize(),s=new Ot(new Xs(9,32),new li({color:16774358,fog:!1}));s.position.copy(n).multiplyScalar(300),s.lookAt(0,0,0),this.sky.add(s);const r=new li({color:15260856,fog:!1});for(const[l,h,A]of[[-2.5,2,2],[3,-1.5,1.4],[-.5,-4,1.1]]){const u=new Ot(new Xs(A,16),r);u.position.set(l,h,.1),s.add(u)}const o=new yr(new Fs({map:this.haloTex,color:9081040,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}));o.position.copy(n).multiplyScalar(305),o.scale.setScalar(70),this.sky.add(o);const a=[];for(let l=0;l<500;l++){const h=Tt()*Math.PI*2,A=.15+Tt()*1.3;a.push(Math.cos(h)*Math.cos(A)*290,Math.sin(A)*290,Math.sin(h)*Math.cos(A)*290)}const c=new Le;c.setAttribute("position",new oe(a,3)),this.sky.add(new Qf(c,new ed({color:14673663,size:1.6,sizeAttenuation:!1,fog:!1}))),t.add(this.sky)}buildChunk(t){const e=new te,n=[];this.group.add(e);const s=new tv,r=Sr;s.addTex(e,Vi(D(new xn(Ve*2,r),[0,0,r/2],[-Math.PI/2,0,0]),Ve*2,r,4),"asphalt",15001842);for(const a of[-1,1]){const c=(d,f,m)=>[a*(Ve-m),f,d],l=-a*(Math.PI/2),h=(d,f,m,g,p)=>D(new xn(d,f),c(m,g,p),[0,l,0]);s.addTex(e,Vi(D(ht(pr,.16,r),c(r/2,.08,pr/2)),1,r,1.2),"slab",16777215,!1),s.add(e,D(ht(.14,.17,r),c(r/2,.085,pr-.02)),10132646);const A=a===1&&t%5===3,u=A?[0,2]:[0,1,2];for(const d of u){const f=r/3,m=d*f;this.building(s,e,a,c,h,m+.15,f-.3,n)}A&&this.harbor(s,e,a,c)}if(Tt()<.6){const a=4+Tt()*(r-8),c=8.4+Tt()*.8,l=[];for(let h=0;h<=12;h++){const A=h/12;l.push([-Ve+A*Ve*2,c-Math.sin(A*Math.PI)*.9,a+(A-.5)*3])}s.add(e,Qr(l,.012,24,3),1381914,!1);for(let h=1;h<12;h++){const A=l[h];s.glow(e,D(Lt(.07,8,6),[A[0],A[1]-.1,A[2]]),pA[h%pA.length])}}for(let a=0;a<2;a++){const c=Tt()*r,l=10+Tt()*3,h=.6+Tt()*.8,A=[];for(let u=0;u<=8;u++){const d=u/8;A.push([-Ve-.5+d*(Ve*2+1),l-Math.sin(d*Math.PI)*h,c+(Tt()-.5)*.4])}s.add(e,Qr(A,.018,16,3),1052948,!1)}if(Tt()<.7){const a=Tt()*r,c=7.6+Tt()*.8;s.add(e,D(ge(.012,.012,Ve*2,3),[0,c,a],[0,0,Math.PI/2]),3816776,!1);for(let l=0;l<6;l++){const h=-Ve+1+l*(Ve*2-2)/5,A=Ke([13130330,5929672,15262416,8038490,14202970,12090056]),u=Tt()<.5;s.add(e,D(ht(u?.55:.4,u?.55:.8,.03),[h,c-(u?.3:.42),a]),A),u&&s.add(e,D(ht(.85,.18,.03),[h,c-.1,a]),A)}}for(let a=0;a<2;a++){const c=a%2?1:-1,l=a*15+6+Tt()*3,h=c*(Ve-.45);s.add(e,D(ht(.5,.06,.08),[c*(Ve-.25),4.45,l]),1842466),s.add(e,D(ge(.08,.26,.2,10),[h,4.35,l]),2310190),s.glow(e,D(Lt(.12,10,6),[h,4.22,l]),16773312),s.additive(D(new Gn(1.25,4.2,18,1,!0),[h,2.1,l]),16761466,.1,"gradient"),s.lamp(new R(h,4.2,l),1.25)}if(Tt()<.7){const a=Tt()<.5?-1:1,c=3+Tt()*(r-6),l=a*(Ve-pr-.6);s.add(e,D(ht(.9,.05,.9),[l,.025,c]),6975096);for(let h=0;h<4;h++)s.add(e,D(ht(.8,.06,.06),[l,.03,c-.3+h*.2]),1447708,!1);for(let h=0;h<3;h++){const A=new yr(new Fs({map:this.steamTex,transparent:!0,depthWrite:!1}));A.position.set(l,.4,c),A.userData={base:new R(l,0,c),t:h/3},e.add(A),n.push(A)}}for(let a=0;a<2;a++){const c=(Math.floor(Tt()*3)-1)*hi,l=Tt()*r;s.add(e,D(new Pn(.55,.55,.03,18),[c,.012,l]),3027e3,!1);for(const h of[.2,.38])s.add(e,D(new Di(h,.025,4,18),[c,.03,l],[Math.PI/2,0,0]),1710881,!1)}for(let a=0;a<3;a++)s.additive(D(new xn(2.6+Tt()*2,2.6+Tt()*2),[(Tt()-.5)*(Ve-pr)*1.8,.02,Tt()*r],[-Math.PI/2,0,Tt()*3],[1,.6+Tt()*.6,1]),3824282,.55);s.build(e);const o={group:e,index:t,steam:n};return e.position.z=t*r,o}building(t,e,n,s,r,o,a,c){const l=3+Math.floor(Tt()*5),h=l*_i+1,A=o+a/2,u=Tt()<.6,d=Ke(u?nv:iv),f=Ke(sv),m=pe(d,-.45);t.add(e,D(ht(5,h,a),s(A,h/2,-2.5)),pe(d,-.55)),t.addTex(e,Vi(r(a,h,A,h/2,.005),a,h,u?1.6:4,Tt()),u?"brick":"plaster",d),t.add(e,D(ht(.5,.35,a+.2),s(A,h-.2,.2)),f),t.add(e,D(ht(.3,.12,a+.1),s(A,h-.48,.12)),pe(f,-.3));for(let b=1;b<l;b++)t.add(e,D(ht(.16,.14,a),s(A,b*_i+.05,.08)),pe(d,-.3));t.add(e,D(ht(.1,.5,a),s(A,.25+.16,.05)),m);const g=Math.max(2,Math.round(a/2.6)),p=1.05,I=1.55;for(let b=1;b<l;b++)for(let w=0;w<g;w++){const B=o+(w+.5)*a/g,T=b*_i+1.55;this.window(t,e,s,r,B,T,p,I,f);const v=Tt();if(v<.13){t.add(e,D(ht(.55,.42,.7),s(B,T-I/2-.35,.3)),12106948);for(let x=0;x<4;x++)t.add(e,D(ht(.02,.3,.6),s(B-.22+x*.15,T-I/2-.35,.58)),5922408,!1)}else if(v<.22){t.add(e,D(ht(.3,.2,p+.1),s(B,T-I/2-.2,.2)),8014378);for(let x=0;x<4;x++)t.add(e,D(Lt(.13,8,6),s(B-.4+x*.27,T-I/2-.05,.22)),Ke([4164154,3041850,14174826,15255610]))}}const y=Tt();if(y<.45){const b=Math.min(a-2,4.2);t.add(e,D(ht(.16,2.1,b+.3),s(A,1.35,.06)),f),t.glow(e,r(b,1.8,A,1.35,.15),Ke([16765066,16770736,12576511])),t.lamp(new R(...s(A,1.4,1)),.6,16767136);for(let T=1;T<3;T++)t.add(e,D(ht(.06,1.8,.07),s(A-b/2+T*b/3,1.35,.17)),f,!1);for(let T=0;T<2;T++)t.add(e,D(ht(.02,.06,b-.2),s(A,.85+T*.5,.16)),6965802,!1);const w=b+.6,B=Ke(rv);t.addTex(e,Vi(D(ht(1.1,.05,w),s(A,2.85,.55),[0,0,n*.38]),w,1,1),"stripes",B,!0),t.addTex(e,Vi(D(ht(.04,.28,w),s(A,2.52,1.08)),w,1,1),"stripes",B,!0),Tt()<.8&&this.neon(e,t,s,A,4+Tt()*.6)}else if(y<.75){const b=o+1.2+Tt()*(a-2.4);t.add(e,D(ht(.14,2.35,1.3),s(b,1.17+.16,.03)),f),t.add(e,D(ht(.1,2.15,1.05),s(b,1.08+.16,.09)),Ke([3037770,5910062,3029594,3815998])),t.add(e,D(Lt(.045,8,6),s(b+.35,1.2,.17)),13676640,!1),t.add(e,D(ht(.5,.16,1.5),s(b,.24,.25)),6974580),t.add(e,D(ht(.22,.14,.22),s(b,2.75,.12)),1842466),t.glow(e,D(Lt(.08,8,6),s(b,2.62,.16)),16773312),t.lamp(new R(...s(b,2.62,.4)),.7),Tt()<.5&&this.neon(e,t,s,b+(Tt()<.5?-2:2),3.6+Tt())}else{const b=Math.min(a-2,3.2),w=o+1+Tt()*(a-2-b)+b/2;t.add(e,D(ht(.18,2.7,b+.3),s(w,1.5,.06)),3816516),t.addTex(e,Vi(r(b,2.4,w,1.36,.16),b,2.4,1.2),"shutter",Ke([11580604,10134708,12101776])),t.add(e,D(ht(.3,.3,b+.3),s(w,2.75,.16)),4869204)}const E=o+(Tt()<.5?.3:a-.3);t.add(e,D(ge(.07,.07,h-.3,8),s(E,(h-.3)/2,.15)),Ke([3820100,4868690,5913136]));for(let b=1;b<l;b++)t.add(e,D(ht(.12,.06,.2),s(E,b*_i+.5,.1)),2237482,!1);l>=4&&Tt()<.55&&this.fireEscape(t,e,s,o+a/2+(Tt()-.5)*2,l),Tt()<.35?this.waterTower(t,e,s,A+(Tt()-.5)*3,h):Tt()<.6&&(t.add(e,D(ht(1.2,.8,1.4),s(A-1,h+.4,-1.5)),4869204),t.add(e,D(ge(.03,.03,3,4),s(A+1.5,h+1.5,-1)),2237482,!1),t.add(e,D(ht(.03,.03,1.2),s(A+1.5,h+2.6,-1)),2237482,!1));for(let b=0;b<2;b++){const w=o+.6+Tt()*(a-1.2),B=Tt();if(B<.45)for(let T=0;T<3;T++)t.add(e,D(Lt(.32,10,8),s(w+(T-1)*.45,.42,.45+T%2*.25),[0,Tt()*3,0],[1,.8,1]),Ke([1316121,1911325,1842216]));else if(B<.75){const T=Ke([3041866,3033722,5921892]);t.add(e,D(ge(.36,.32,.95,12),s(w,.64,.5)),T),t.add(e,D(ge(.39,.39,.06,12),s(w,1.13,.5)),pe(T,-.25))}else for(let T=0;T<2;T++)t.add(e,D(ht(.55,.45,.6),s(w+T*.2,.39+T*.45,.45),[0,Tt()*.5,0]),11042890)}}window(t,e,n,s,r,o,a,c,l){if(t.add(e,D(ht(.1,c+.2,a+.2),n(r,o,.03)),l),Tt()<.55){const A=Ke(ov);t.glow(e,s(a,c,r,o,.085),A);const u=Tt();if(u<.3)for(const d of[-1,1])t.glow(e,s(a*.28,c,r+d*a*.36,o,.09),pe(A,-.45));else u<.5&&t.glow(e,s(a,c*.4,r,o+c*.3,.09),pe(A,-.35))}else t.add(e,s(a,c,r,o,.085),Ke([1053727,1448746,856088]),!1);t.add(e,D(ht(.04,c,.05),n(r,o,.1)),l,!1),t.add(e,D(ht(.04,.05,a),n(r,o+.1,.1)),l,!1),t.add(e,D(ht(.24,.09,a+.4),n(r,o-c/2-.13,.12)),pe(l,-.15)),t.add(e,D(ht(.14,.16,a+.34),n(r,o+c/2+.16,.07)),pe(l,-.15))}neon(t,e,n,s,r){const o=this.neons[Math.floor(Tt()*this.neons.length)],[a,,c]=n(s,r,1),l=Math.sign(a);e.add(t,D(ht(.9,.08,.08),n(s,r+.55,.5)),1842466),e.add(t,D(ht(1.6,.75,.12),n(s,r,1.05)),1052950),e.sign(D(new xn(1.5,.66),[a,r,c-.065],[0,Math.PI,0]),o.row),e.additive(D(new xn(3.4,2.2),[a,r,c-.1],[0,Math.PI,0]),o.color,.35),e.additive(D(new xn(3.6,3.6),[l*(Ve-1.6),.03,c],[-Math.PI/2,0,0]),o.color,.22)}fireEscape(t,e,n,s,r){for(let c=1;c<r;c++){const l=c*_i+.05;t.add(e,D(ht(1.2,.07,3.4),n(s,l,.62)),2502700),t.add(e,D(ht(.05,.05,3.4),n(s,l+.95,1.2)),2502700),t.add(e,D(ht(.04,.04,3.4),n(s,l+.5,1.2)),2502700,!1);for(const h of[-1,1])t.add(e,D(ht(1.2,.05,.05),n(s+h*3.4/2,l+.95,.62)),2502700,!1);for(let h=0;h<=8;h++)t.add(e,D(ht(.025,.95,.025),n(s-3.4/2+h*3.4/8,l+.48,1.2)),2502700,!1);if(c<r-1){const h=c%2?1:-1,A=_i,u=3.4-.8,d=Math.atan2(A,u);t.add(e,D(ht(.6,.06,Math.hypot(A,u)),n(s,l+A/2,.34),[h*d,0,0]),pe(2502700,.1))}}for(const c of[-.22,.22])t.add(e,D(ht(.04,2.2,.04),n(s+3.4/2-.4+c,_i-1.05,1.05)),2502700,!1);for(let c=0;c<6;c++)t.add(e,D(ht(.03,.03,.44),n(s+3.4/2-.4,_i-.2-c*.35,1.05)),2502700,!1)}waterTower(t,e,n,s,r){for(const[c,l]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])t.add(e,D(ge(.06,.06,1.6,5),n(s+c,r+.8,-2.2+l)),2237482);t.add(e,D(ht(1.8,.1,1.8),n(s,r+1.6,-2.2)),2763826),t.add(e,D(ge(1,1,2,14),n(s,r+2.65,-2.2)),6965810);for(const c of[.4,1,1.6])t.add(e,D(ge(1.03,1.03,.06,14),n(s,r+1.65+c,-2.2)),2763826,!1);t.add(e,D(new Gn(1.15,.9,14),n(s,r+4.1,-2.2)),pe(6965810,-.25))}harbor(t,e,n,s){const r=Sr,o=r/2,a=r/3,c=n*Ve,l=new Ot(new xn(60,a+10),new ii({color:727598,roughness:.15,metalness:.6,emissive:397340}));l.rotation.x=-Math.PI/2,l.position.set(c+n*33,-.8,o),e.add(l),t.add(e,D(ht(6,.4,a),[c+n*3,-.2,o]),5921892),t.add(e,D(ht(.06,.06,a),[c+n*5.8,1,o]),13148208);for(let u=0;u<=6;u++)t.add(e,D(ht(.05,1,.05),[c+n*5.8,.5,o-a/2+u*a/6]),13148208,!1);for(const u of[-1,1])t.add(e,D(ge(.18,.22,.5,10),[c+n*5.2,.25,o+u*3]),2763826);for(let u=0;u<24;u++)t.glow(e,D(Lt(.18,6,4),[c+n*(35+Tt()*25),.5+Tt()*6,o+(Tt()-.5)*30]),Ke([16765562,16743034,10475775]));const h=c+n*38,A=1712176;t.add(e,D(ht(.7,16,.7),[h,8,o-2]),A),t.add(e,D(ht(.7,16,.7),[h,8,o+2]),A),t.add(e,D(ht(.6,.6,18),[h,15.5,o-4]),A),t.add(e,D(ht(2,1.6,2),[h,14.5,o]),13148208),t.glow(e,D(Lt(.25,6,4),[h,16.3,o-12]),16726586)}update(t,e){const n=Sr,s=Math.floor(t/n)-1;for(const r of this.chunks){r.index<s&&(r.index+=uA,r.group.position.z=r.index*n);for(const o of r.steam){const a=(e*.35+o.userData.t)%1,c=o.userData.base;o.position.set(c.x+Math.sin(a*6+c.z)*.3,.3+a*3.2,c.z),o.scale.setScalar(.8+a*2.2),o.material.opacity=.7*(1-a)*Math.min(1,a*5)}}this.sky.position.set(0,0,t)}}const cv=26,lv=12,hv=260;class Av{pending=0;onAny=()=>{};constructor(t){const e={KeyA:ye.LEFT,ArrowLeft:ye.LEFT,KeyD:ye.RIGHT,ArrowRight:ye.RIGHT,KeyW:ye.JUMP,ArrowUp:ye.JUMP,Space:ye.JUMP,KeyS:ye.SLIDE,ArrowDown:ye.SLIDE,KeyJ:ye.STRIKE};window.addEventListener("keydown",s=>{const r=e[s.code];r===void 0||s.repeat||(s.preventDefault(),this.press(r))}),t.addEventListener("mousedown",s=>{s.button===0&&this.press(ye.STRIKE)});const n=new Map;t.addEventListener("touchstart",s=>{s.preventDefault();for(const r of Array.from(s.changedTouches))n.set(r.identifier,{x:r.clientX,y:r.clientY,t:performance.now(),done:!1})},{passive:!1}),t.addEventListener("touchmove",s=>{s.preventDefault();for(const r of Array.from(s.changedTouches)){const o=n.get(r.identifier);if(!o||o.done)continue;const a=r.clientX-o.x,c=r.clientY-o.y;Math.max(Math.abs(a),Math.abs(c))<cv||(o.done=!0,Math.abs(a)>Math.abs(c)?this.press(a<0?ye.LEFT:ye.RIGHT):this.press(c<0?ye.JUMP:ye.SLIDE))}},{passive:!1}),t.addEventListener("touchend",s=>{for(const r of Array.from(s.changedTouches)){const o=n.get(r.identifier);if(n.delete(r.identifier),!o||o.done)continue;Math.hypot(r.clientX-o.x,r.clientY-o.y)<lv&&performance.now()-o.t<hv&&this.press(ye.STRIKE)}})}press(t){this.pending|=t,this.onAny()}take(){const t=this.pending;return this.pending=0,t}}const Hr=[{id:"cargo",name:"Cap & cargos"},{id:"joggers",name:"Chain & joggers"}],gr={mugger:{skin:13144415,pants:3026486,shoe:2500140,shoeTrim:2500140,sole:15263976,build:1.05},cargo:{skin:13671016,pants:2241898,shoe:16119280,shoeTrim:16119280,sole:2369068,build:1},joggers:{skin:8014380,pants:4540238,shoe:16119280,shoeTrim:1579293,sole:12068398,build:1.14}},jn=1512207,gA=2895158,dv=16052972,uv=13225684,fv=15777082,Qn=3421246,pv=16513264,gv=2759184;function mv(){const i=document.createElement("canvas");i.width=64,i.height=8;const t=i.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,64,8),t.fillStyle="#d6d2c8";for(let n=0;n<64;n+=4)t.fillRect(n,0,1.3,8);const e=new Zs(i);return e.colorSpace=Se,e.wrapS=e.wrapT=Hs,e.repeat.set(5,1),e}const qd={standard:{},"harbor-blues":{top:10470360,pants:2507870,shoe:15265522},dockworker:{top:16747050,pants:4865839,shoe:3812900,sole:1709330},"neon-night":{top:16727450,pants:1710638,shoe:4059903},"gold-rush":{top:16765501,pants:2829099,shoe:16765501,sole:2829099}};function Ev(i,t,e){if(e==="newspaper"){i.add(t,D(We(.05,.05,.56,10),[0,-0,0]),15460056);for(let n=0;n<4;n++)i.add(t,D(cn(.051,.006,12),[0,-.12-n*.1,0],[Math.PI/2,0,0]),9078392,!1)}else if(e==="foam-bat")i.add(t,D(We(.045,.045,.16),[0,.06,0]),2779903),i.add(t,D(We(.05,.095,.62),[0,-.08,0]),16742954);else if(e==="rubber-chicken"){i.add(t,D(We(.03,.04,.3),[0,.04,0]),16769354),i.add(t,D(Lt(.1),[0,-.34,0],[0,0,0],[.85,1.4,.8]),16769354),i.add(t,D(Lt(.035),[0,.06,.03],[0,0,0],[.5,1,1.2]),14692394),i.add(t,D(new Gn(.025,.06,8),[0,.03,.05],[Math.PI/2,0,0]),16751146);for(const s of[-1,1])i.add(t,D(We(.012,.01,.14),[s*.04,-.5,0]),16751146,!1)}else return!1;return!0}function Xd(i="cargo",t={}){const e=i==="thug"?"joggers":i,n=qd[t.outfit??"standard"]??{},s={...gr[e],skin:t.skin??gr[e].skin,pants:n.pants??gr[e].pants,shoe:n.shoe??gr[e].shoe,sole:n.sole??gr[e].sole},r=e==="cargo",o=e==="mugger",a=e==="joggers",c=s.build,l=s.skin,h=pe(l,-.14),A=s.pants,u=pe(A,-.22),d=o?Qn:l,f=new zr,m=new te,g=new te;m.add(g);const p=new te;if(p.position.y=.98,g.add(p),f.add(p,D(Lt(.2),[0,0,0],[0,0,0],[1.05,.62,.74]),A),a){f.add(p,D(cn(.2,.028,18),[0,.08,0],[Math.PI/2,0,0],[1.02,.74,1]),pe(A,-.1));for(const U of[-1,1])f.add(p,Qr([[U*.01,.07,.15],[U*.035,0,.158],[U*.04,-.09,.155]],.007,8,4),1118484,!1),f.add(p,D(Lt(.012,6,4),[U*.04,-.1,.155]),13684944,!1)}else f.add(p,D(cn(.2,.018,18),[0,.08,0],[Math.PI/2,0,0],[1.02,.74,1]),u,!1),f.add(p,D(le(.012,.14,.01,.004),[.02,-.02,.15]),u,!1);if(r){const U=[[.1,.07,.15],[.16,-.07,.14],[.22,-.14,.07],[.23,-.04,-.02]],P=new kr(U.map(N=>new R(...N)));for(let N=0;N<=12;N++){const O=P.getPoint(N/12);f.add(p,D(cn(.014,.0045,8),[O.x,O.y,O.z],[N%2?Math.PI/2:0,0,N*.4]),uv,!1)}}const I=[],y=[];for(const U of[-1,1]){const P=new te;P.position.set(U*.11,0,0),p.add(P);const N=r?We(.135,.14,.52):We(a?.13:.122,.112,.5);f.add(P,N,A),(r||o&&U>0)&&(f.add(P,D(le(.05,.17,.16,.02),[U*.125,-.3,0]),pe(A,-.06)),f.add(P,D(le(.056,.045,.165,.015),[U*.13,-.215,0]),pe(A,-.1),!1)),f.add(P,D(le(.01,.16,.006,.003),[U*.03,-.2,.13],[0,0,U*.3]),u,!1);const O=new te;if(O.position.y=-.46,P.add(O),r){f.add(O,We(.14,.17,.48),A);for(const j of[-.2,-.36])f.add(O,D(cn(.152+-j*.04,.012,14),[0,j,0],[Math.PI/2+.15,0,0]),u,!1)}else if(a){f.add(O,We(.112,.088,.42),A);for(const j of[-.26,-.33])f.add(O,D(cn(.1,.018,14),[0,j,0],[Math.PI/2+(j+.3)*2,0,0]),pe(A,-.08));f.add(O,D(cn(.085,.026,14),[0,-.4,0],[Math.PI/2,0,0]),pe(A,-.12))}else f.add(O,We(.114,.108,.47),A);const H=new te;H.position.set(0,-.46,.04),O.add(H);const G=s.shoe;f.add(H,D(le(.175,.06,.34,.028),[0,-.033,.04]),r||a?15921902:s.sole),f.add(H,D(le(.178,.022,.345,.01),[0,-.058,.04]),s.sole,!1),f.add(H,D(le(.158,.12,.27,.055),[0,.035,0]),G),f.add(H,D(Lt(.078),[0,0,.13],[0,0,0],[1,.7,1.05]),a?s.shoeTrim:G);for(let j=0;j<3;j++)f.add(H,D(le(.085,.012,.018,.005),[0,.098-j*.012,.03+j*.04],[-.35,0,0]),pe(G,-.12),!1);a&&(f.add(H,D(le(.165,.14,.17,.06),[0,.12,-.05]),12068398),f.add(H,D(le(.164,.1,.09,.04),[0,.04,-.1]),s.shoeTrim),f.add(H,D(le(.162,.05,.14,.02),[0,.04,.03],[0,0,0]),s.shoeTrim,!1)),I.push(P),y.push(O)}const E=new te;E.position.y=1,g.add(E);const b=o?[[.215,-.06],[.226,.05],[.232,.2],[.236,.38],[.228,.48],[.19,.56],[.1,.62]]:a?[[.152,-.02],[.158,.1],[.19,.26],[.225,.4],[.232,.48],[.19,.55],[.09,.6]]:[[.165,-.02],[.168,.08],[.178,.22],[.192,.36],[.198,.46],[.17,.54],[.09,.6]],w=o?.78:.68;if(f.add(E,D(px(b,16),[0,0,0],[0,0,0],[1.1*c,1,w]),o?Qn:l),r){const U=n.top??dv,P=new Or([[.172,-.035],[.176,.08],[.186,.22],[.2,.36],[.206,.44],[.2,.475]].map(([N,O])=>new et(N,O)),16);D(P,[0,0,0],[0,0,0],[1.1*c,1,w]),f.addMesh(E,P,fx(mv(),U));for(const N of[-1,1])for(const O of[-1,1])f.add(E,D(le(.06,.12,.028,.012),[N*.115,.52,O*.095],[O*-.55,0,N*.12]),U);for(const N of[-1,1])f.add(E,D(le(.08,.008,.01,.004),[N*.05,.5,.118],[0,0,N*.25]),h,!1)}else if(a){for(const P of[-1,1])f.add(E,D(Lt(.095),[P*.08,.41,.075],[0,0,0],[1.1,.62,.62]),l);for(let P=0;P<3;P++)for(const N of[-1,1])f.add(E,D(Lt(.038,10,8),[N*.038,.11+P*.075,.088+P*.008],[0,0,0],[1,.8,.45]),h,!1);const U=(P,N)=>{let O=b[0][0];for(let G=1;G<b.length;G++){const[j,ct]=b[G-1],[dt,bt]=b[G];N>=ct&&N<=bt&&(O=j+(dt-j)*(N-ct)/(bt-ct))}const H=O*1.1*c;return w*O*Math.sqrt(Math.max(0,1-(P/H)**2))+.014};for(let P=0;P<17;P++){const N=P/16*Math.PI,O=Math.cos(N)*.12,H=.56-Math.sin(N)*.15;f.add(E,D(cn(.026,.011,8),[O,H,U(O,H)],[0,P%2?Math.PI/2:0,N+Math.PI/2]),fv,!1)}}else{f.add(E,D(cn(.218,.035,18),[0,-.05,0],[Math.PI/2,0,0],[1.1*c,w,1]),pe(Qn,-.2)),f.add(E,D(le(.28,.14,.04,.02),[0,.12,.165]),pe(Qn,.05));for(const U of[-1,1])f.add(E,Qr([[U*.04,.53,.16],[U*.044,.45,.18],[U*.046,.37,.182]],.007,8,4),789518,!1),f.add(E,D(Lt(.011,6,4),[U*.046,.36,.182]),6974064,!1);f.add(E,D(cn(.115,.055,16),[0,.6,-.01],[Math.PI/2-.25,0,0],[1.2,1,1]),Qn),f.add(E,D(Lt(.13),[0,.64,-.14],[0,0,0],[1.15,.85,.6]),Qn)}f.add(E,D(We(a?.074:.066,a?.08:.07,.16),[0,.7,0]),o?Qn:l),a&&f.add(E,D(le(.02,.035,.01,.004),[.055,.63,.05],[0,.7,.3]),1708556,!1);const B=[],T=[];for(const U of[-1,1]){const P=new te;P.position.set(U*.25*c,.5,0),E.add(P),f.add(P,D(Lt(o?.09:.072*c),[0,-.02,0]),d),f.add(P,o?We(.082,.076,.31):We((a?.07:.062)*c,(a?.056:.052)*c,.31),d),a&&f.add(P,D(Lt(.054*c),[0,-.14,.018],[0,0,0],[1,1.45,1]),d);const N=new te;N.position.y=-.29,P.add(N),f.add(N,o?We(.076,.066,.26):We((a?.062:.055)*c,.046*c,.27),d),o&&f.add(N,D(cn(.06,.02,12),[0,-.24,0],[Math.PI/2,0,0]),pe(Qn,-.2));const O=o?1118484:l;if(f.add(N,D(Lt(.06),[0,-.31,.005],[0,0,0],[.88,1.05,1]),O),f.add(N,D(Lt(.024),[-U*.03,-.3,.05],[0,0,0],[.9,1.3,.9]),O,!1),B.push(P),T.push(N),U>0&&t.style){const H=new te;H.position.y=-.3,H.rotation.x=-1.2,Ev(f,H,t.style)&&N.add(H)}}const v=new te;v.position.y=1.79,g.add(v);const x=o?Qn:l;if(f.add(v,D(Lt(.16,18,14),[0,.01,0],[0,0,0],[1,1.06,1.02]),x),f.add(v,D(Lt(a?.13:.124,16,12),[0,-.065,.025],[0,0,0],[a?1.04:1,.9,1]),x),o)f.add(v,D(Lt(.052,16,10),[0,.014,.128],[0,0,0],[2.4,1.05,.62]),l,!1),f.add(v,D(Lt(.036,12,8),[0,-.085,.13],[0,0,0],[1.35,.7,.55]),l,!1),f.add(v,D(le(.04,.008,.01,.004),[.005,-.087,.15],[0,0,-.18]),3807762,!1);else{f.add(v,D(Lt(.026,10,8),[0,-.025,.163],[0,0,0],[.85,1,1.15]),pe(l,-.04),!1);for(const U of[-1,1])f.add(v,D(Lt(.042),[U*.158,-.01,-.005],[0,0,0],[.5,1,.75]),l),f.add(v,D(Lt(.02,8,6),[U*.17,-.01,0],[0,0,0],[.4,.8,.6]),h,!1)}const L=r?.008:o?.01:0,q=o?1.22:1;for(const U of[-1,1]){const P=U*.058,N=.012;if(f.add(v,D(Lt(.033*q,12,10),[P,N,.14],[0,0,0],[1,1.18,.6]),pv,!1),f.add(v,D(Lt(.02*q,10,8),[P+L,N-.002,.156],[0,0,0],[1,1.15,.5]),gv,!1),f.add(v,D(Lt(.007,6,4),[P+L+.006,N+.009,.164]),16777215,!1),a&&(f.add(v,D(new oi(.036,12,6,0,Math.PI*2,0,Math.PI/2),[P,N+.002,.142],[.55,0,0],[1.05,1.15,.66]),l,!1),f.add(v,D(le(.07,.009,.012,.004),[P,N+.004,.162],[0,0,U*.05]),1314056,!1)),o)f.add(v,D(le(.1,.034,.034,.014),[U*.06,N+.046,.152],[0,0,U*.42]),Qn);else{const O=r?-U*.1:U*.14;f.add(v,D(le(.07,.019,.022,.008),[U*.06,r?.07:.058,.146],[0,0,O]),jn,!1)}}if(r?f.add(v,D(new Di(.045,.007,6,12,Math.PI*.75),[.006,-.06,.142],[.15,0,Math.PI+Math.PI*.125]),3807762,!1):a&&(f.add(v,D(le(.05,.009,.012,.004),[0,-.095,.146],[0,0,.04]),2757644,!1),f.add(v,D(le(.07,.014,.02,.006),[0,-.068,.152]),jn,!1),f.add(v,D(Lt(.04,12,8),[0,-.142,.105],[.3,0,0],[1,1.15,.7]),jn)),r){for(let P=0;P<11;P++){const N=-1.15+P/10*2.3,O=.075+P%3*.018,H=new Gn(.03,O,6).translate(0,O/2,0);H.rotateX(2.35+P%2*.2).rotateY(N),H.translate(Math.sin(N)*.145,.095,Math.cos(N)*.135),f.add(v,H,jn)}for(const P of[-1,1]){const N=new Gn(.03,.08,6).translate(0,.04,0);N.rotateX(Math.PI).rotateZ(P*.3).translate(P*.15,.04,.02),f.add(v,N,jn)}f.add(v,D(Lt(.13),[0,-0,-.075],[0,0,0],[1.12,1,.82]),jn);const U=[-.28,0,0];f.add(v,D(new oi(.172,18,10,0,Math.PI*2,0,Math.PI/2),[0,.07,-.015],U,[1.02,.95,1.06]),gA),f.add(v,D(cn(.172,.014,22),[0,.07,-.015],[Math.PI/2-.28,0,0],[1.03,1.08,1]),2895156,!1),f.add(v,D(Lt(.012,8,6),[0,.245,-.06]),2895156,!1),f.add(v,D(le(.21,.026,.15,.012),[0,.04,-.235],[.42,0,0]),gA),f.add(v,D(le(.1,.04,.03,.012),[0,.105,-.175],[.3,0,0]),jn,!1),f.add(v,D(le(.11,.016,.014,.006),[0,.085,-.182],[.3,0,0]),1052692,!1);for(let P=0;P<5;P++)f.add(v,D(Lt(.006,6,4),[-.032+P*.016,.087,-.19]),9079956,!1)}else if(a){f.add(v,D(new oi(.168,18,8,0,Math.PI*2,0,1.12),[0,.02,0],[-.42,0,0],[1,1.06,1.03]),jn),f.add(v,D(new oi(.163,18,6,0,Math.PI*2,1.12,.4),[0,.012,0],[-.42,0,0],[1,1.06,1.03]),pe(l,-.45),!1);for(let U=0;U<22;U++){const P=U*2.4,N=.03+U%4*.025;f.add(v,D(Lt(.02,6,4),[Math.cos(P)*N,.18-N*.25,Math.sin(P)*N]),pe(jn,.05),!1)}}return f.build(),{root:m,pose({time:U,speed:P,airborne:N,vy:O,sliding:H,stumble:G,lean:j,strike:ct,flinch:dt,walk:bt}){const Vt=U*(bt?6:5.2+P*.22),X=Math.sin(Vt),st=Math.cos(Vt);if(g.rotation.set(0,0,0),g.position.set(0,0,0),p.position.y=.98,E.rotation.set(.18,0,0),v.rotation.set(-.1,0,0),P===0&&!bt&&!N&&!H){const nt=Math.sin(U*2.2);for(const Mt of I)Mt.rotation.set(0,0,0);I[0].rotation.z=-.05,I[1].rotation.z=.05;for(const Mt of y)Mt.rotation.set(.04,0,0);B[0].rotation.set(.05,0,-.14-nt*.02),B[1].rotation.set(.05,0,.14+nt*.02),T[0].rotation.x=-.25,T[1].rotation.x=-.25,E.rotation.set(.03+nt*.015,0,0),v.rotation.set(-.02,Math.sin(U*.7)*.15,0),g.position.y=nt*.004}else if(H)g.position.y=-.35,g.rotation.x=-.9,I[0].rotation.set(-1.2,0,0),I[1].rotation.set(-1.05,0,0),y[0].rotation.x=.4,y[1].rotation.x=.1,B[0].rotation.set(-.4,0,-.5),B[1].rotation.set(.6,0,.5),T[0].rotation.x=-.6,T[1].rotation.x=-.3,v.rotation.x=.7;else if(N){const nt=O>0?1:0;I[0].rotation.set(-.9*nt-.3,0,0),I[1].rotation.set(-.2*nt+.3,0,0),y[0].rotation.x=1.2*nt+.4,y[1].rotation.x=.9,B[0].rotation.set(.9,0,-.25),B[1].rotation.set(-1.1,0,.25),T[0].rotation.x=-.8,T[1].rotation.x=-.9}else I[0].rotation.set(X*.85,0,0),I[1].rotation.set(-X*.85,0,0),y[0].rotation.x=Math.max(0,st)*1.3+.15,y[1].rotation.x=Math.max(0,-st)*1.3+.15,B[0].rotation.set(-X*.9,0,-.12),B[1].rotation.set(X*.9,0,.12),T[0].rotation.x=-1.2+X*.2,T[1].rotation.x=-1.2-X*.2,g.position.y=Math.abs(Math.cos(Vt))*.06,E.rotation.y=X*.12;if(bt&&!N&&!H&&(I[0].rotation.set(X*.45,0,0),I[1].rotation.set(-X*.45,0,0),y[0].rotation.x=Math.max(0,st)*.5,y[1].rotation.x=Math.max(0,-st)*.5,B[0].rotation.set(-X*.35,0,-.15),B[1].rotation.set(X*.35,0,.15),T[0].rotation.x=-.3,T[1].rotation.x=-.3,E.rotation.set(.05,X*.15,0),g.position.y=Math.abs(st)*.03),ct&&ct.age<.25){const nt=ct.age/.25,Mt=Math.sin(nt*Math.PI);ct.combo===0?(B[1].rotation.set(-1.6*Mt,0,.1),T[1].rotation.x=-.2,E.rotation.y=-.4*Mt):ct.combo===1?(I[1].rotation.set(-1.6*Mt,0,0),y[1].rotation.x=.15,g.rotation.x=-.25*Mt):(g.rotation.y=nt*Math.PI*2,I[1].rotation.set(-1.4,0,.6),y[1].rotation.x=.1)}dt&&(g.rotation.x-=.5*dt),g.rotation.z=-j*.25+(G>0?Math.sin(U*40)*.18*G:0),G>0&&(g.rotation.x+=.35*G)}}}const mA=[15845542,14724230,13144415,11038783,9066036,7226409,5189404];function _v(){const i=new zr,t=new te,e=new te;t.add(e);const n=5063483,s=3353639,r=7825757,o=14127242;i.add(e,D(Lt(.3,18,14),[0,.32,-.05],[0,0,0],[.95,.82,1.35]),n),i.add(e,D(Lt(.24),[0,.24,.06],[0,0,0],[.8,.62,1.15]),r,!1);for(const d of[-1,1])i.add(e,D(Lt(.16),[d*.2,.24,-.24],[0,0,0],[.8,1,1.1]),n);for(let d=0;d<11;d++){const f=d/10,m=new Gn(.055,.17,6).translate(0,.085,0);m.rotateX(-.9+f*.5).rotateZ((d%2?1:-1)*.35),m.translate(d%2?.05:-.05,.5-Math.abs(f-.4)*.25,.25-f*.68),i.add(e,m,s)}for(const d of[-1,1])for(let f=0;f<3;f++){const m=new Gn(.04,.11,6).translate(0,.055,0);m.rotateZ(d*-1.9).rotateX(-.4),m.translate(d*.27,.3+f*.05,.05-f*.14),i.add(e,m,n)}const a=new te;a.position.set(0,.38,.4),e.add(a),i.add(a,D(Lt(.17,16,12),[0,0,0],[0,0,0],[1,.9,1.05]),n),i.add(a,D(Lt(.1,14,10),[0,-.04,.17],[.15,0,0],[.95,.8,1.9]),n),i.add(a,D(Lt(.04,10,8),[0,-.02,.35]),789259),i.add(a,D(Lt(.009,6,4),[.012,-.005,.385]),16777215,!1);for(const d of[-1,1]){i.add(a,D(Lt(.1,14,10),[d*.13,.15,-.03],[0,d*.4,d*.35],[1,1,.3]),n),i.add(a,D(Lt(.075,12,8),[d*.135,.15,-0],[0,d*.4,d*.35],[1,1,.25]),o,!1),i.add(a,D(Lt(.036,10,8),[d*.075,.045,.125],[0,0,0],[1,1.1,.7]),15913802,!1),i.add(a,D(Lt(.02,8,6),[d*.077,.045,.148],[0,0,0],[.45,1.25,.6]),789259,!1),i.add(a,D(le(.07,.02,.025,.008),[d*.072,.088,.13],[0,0,d*.38]),s);for(let f=0;f<3;f++)i.add(a,D(new Pn(.0035,.002,.26,4),[d*.15,-.035+f*.014,.28],[0,d*.25,Math.PI/2+d*.12*(f-1)]),15131354,!1)}i.add(a,D(new Di(.06,.008,6,12,Math.PI*.8),[.01,-.085,.24],[.3,0,Math.PI+.25]),1708560,!1);for(const d of[-1,1])i.add(a,D(le(.018,.03,.01,.004),[d*.011,-.075,.3]),16050896,!1);const c=[[-.17,.24],[.17,.24],[-.21,-.27],[.21,-.27]],l=[new te,new te];for(const d of l)e.add(d);c.forEach(([d,f],m)=>{const g=l[m%3===0?0:1];i.add(g,D(Lt(.055,10,8),[d,.03,f],[0,0,0],[1,.5,1.45]),o);for(let p=-1;p<=1;p++)i.add(g,D(new Gn(.01,.035,5),[d+p*.025,.025,f+.085],[Math.PI/2,0,0]),16050896,!1)});const h=new te;h.position.set(0,.2,-.42),e.add(h);const A=[[0,0,0],[.1,-.1,-.28],[.35,-.15,-.53],[.55,-.16,-.63],[.62,-.1,-.48]];i.add(h,Qr(A,.038,24,7),o);const u=new kr(A.map(d=>new R(...d)));for(let d=1;d<10;d++){const f=u.getPoint(d/10),m=u.getTangent(d/10),g=cn(.039,.005,10);g.lookAt(m),g.translate(f.x,f.y,f.z),i.add(h,g,pe(o,-.25),!1)}return i.fold(a,e).fold(h,e),i.build(),t.scale.setScalar(1.25),{root:t,pose(d){const f=Math.sin(d*22);e.position.y=Math.abs(f)*.05,l[0].position.z=f*.06,l[1].position.z=-f*.06,e.rotation.y=Math.sin(d*3)*.05}}}function xv(i,t){const e=new te;if(i==="rat"){const s=_v();return e.add(s.root),{kind:i,group:e,rat:s}}const n=Xd(i,i==="thug"?{skin:mA[t*7%mA.length]}:{});if(e.add(n.root),i==="mugger"){const s=Lt(.22);s.setAttribute("color",new Ce(new Float32Array(s.attributes.position.count*3).map((o,a)=>new Ut(10125141).toArray()[a%3]),3)),s.setAttribute("lineNormal",s.attributes.normal.clone());const r=new Ot(s,ra);return r.add(new Ot(s,wr)),r.scale.set(1,1.2,.9),r.position.set(-.32,1.35,-.2),e.add(r),{kind:i,group:e,person:n,sack:r}}return{kind:i,group:e,person:n}}class vv{constructor(t,e){this.parent=t,this.fx=e}live=new Map;scatterStart=new Map;fired=new Map;once(t,e){let n=this.fired.get(t);return n||this.fired.set(t,n=new Set),n.has(e)?!1:(n.add(e),!0)}defeatFx(t,e,n,s){const r=t.group,o=s(e.x);if(t.kind==="rat"){if(n>1.4)return!0;const l=(e.x>0?-1:1)*4.6;if(this.once(e.id,"drain")&&(this.fx?.drain(new R(l,e.base+.02,e.z+6)),this.fx?.dizzy(()=>r.visible?r.position.clone().add(new R(0,.75,0)):null,1.4)),n<.35){const h=n/.35;r.position.set(o,e.base+Math.sin(h*Math.PI)*.9,e.z),r.rotation.set(0,Math.PI,h*Math.PI*2)}else{const h=Math.min(1,(n-.35)/.9);r.rotation.set(0,Math.PI+(l>o?-1:1)*Math.PI/2,Math.sin(n*30)*.15),r.position.set(o+(l-o)*h,e.base-(h>.85?(h-.85)*4:0),e.z+6*h),t.rat.pose(n*3)}return!1}if(t.kind==="thug"){if(n>2.2)return!0;const l=Math.min(1,n/.55),A=(e.x>0?-1:1)*3.9,u=e.z+9;return this.once(e.id,"can")&&this.fx?.trashCan(new R(A,e.base,u)),r.rotation.set(-Math.PI*l,Math.PI,0),r.position.set(o+(A-o)*l,e.base+Math.sin(l*Math.PI)*1.6+l*2.25,e.z+(u-e.z)*l),l>=1&&(r.position.y=e.base+2.15+Math.sin(n*12)*.03),t.person.pose({time:n,speed:0,airborne:!0,vy:1,sliding:!1,stumble:0,lean:0}),!1}if(n>1.6)return!0;const a=Math.min(1,n/.7),c=(e.x>0?-1:1)*3.6;if(r.rotation.set(0,Math.PI+a*Math.PI*4,0),r.position.set(o+(c-o)*a*.7,e.base,e.z+6*a),t.kind==="mugger"&&t.sack){const l=Math.min(1,n/.45);t.sack.position.set(-.32,1.35-l*1.15,-.2),t.sack.visible=n<.5,n>=.45&&this.once(e.id,"caps")&&this.fx?.caps(new R(o+(c-o)*.45,e.base+.4,e.z+4.5))}return t.person.pose({time:n,speed:0,airborne:!1,vy:0,sliding:!1,stumble:0,lean:0,flinch:1-a}),!1}reset(){for(const t of this.live.values())this.parent.remove(t.group);this.live.clear(),this.fired.clear()}sync(t,e,n,s){const r=new Set;for(const o of t){r.add(o.id);let a=this.live.get(o.id);(!a||a.kind!==o.kind)&&(a&&this.parent.remove(a.group),a=xv(o.kind,o.id),this.parent.add(a.group),this.live.set(o.id,a));const c=o.struckTick>=0?(e-o.struckTick)/Ys:99,l=a.group;if(l.position.set(s(o.x),o.base,o.z),l.rotation.set(0,Math.PI,0),l.visible=!0,o.state==="scattered"){const A=this.scatterStart.get(o.id)??n;this.scatterStart.set(o.id,A);const u=Math.min(1,(n-A)/.8),d=(o.x>0?-1:1)*4.8;l.position.set(s(o.x)+(d-s(o.x))*u,o.base,o.z+3*u),l.rotation.set(0,Math.PI+(d>s(o.x)?-1:1)*Math.PI/2,0),a.kind==="rat"&&a.rat.pose(n*2),u>=1&&(l.visible=!1);continue}if(o.state==="defeated"){if(this.defeatFx(a,o,c,s)){l.visible=!1;continue}continue}const h=c<.25?1-c/.25:0;a.kind==="rat"?a.rat.pose(n+o.id):a.person.pose({time:n+o.id*.37,speed:0,airborne:!1,vy:0,sliding:!1,stumble:0,lean:0,flinch:h,walk:a.kind==="thug"||o.stepped})}for(const[o,a]of this.live)r.has(o)||(this.parent.remove(a.group),this.live.delete(o),this.fired.delete(o))}}const Fe=hi-.3,EA=[3111498,2775706,10111530],bo=9081502;function yv(){const i=document.createElement("canvas");i.width=64,i.height=256;const t=i.getContext("2d");t.fillStyle="#c89a62",t.fillRect(0,0,64,256);for(let n=0;n<40;n++)t.fillStyle=`rgba(90,55,25,${.1+Math.random()*.25})`,t.fillRect(Math.random()*64,Math.random()*256,1+Math.random()*2,30+Math.random()*80);t.fillStyle="rgba(40,25,10,.6)";for(const n of[20,236])t.fillRect(8,n,48,6);const e=new Zs(i);return e.colorSpace=Se,e}const Cv=oa(yv());function _A(i,t,e,n){const s=Math.hypot(e-i,n-t),r=new te;r.position.set(0,(t+n)/2-.04,(i+e)/2),r.rotation.x=-Math.atan2(n-t,e-i);const o=new zr;o.addTex(r,ht(Fe*.8,.08,s),Cv,16777215,!0);for(const a of[-.3,0,.3])o.add(r,D(ht(Fe*.8,.04,.08),[0,.06,a*s]),8016944,!1);return o.build(),r}function Iv(i){const t=new te,e=new zr,n=i.z1-i.z0;if(i.kind==="dumpster"){const s=Math.max(1,Math.round(n/3)),r=n/s;for(let o=0;o<s;o++){const a=EA[(i.id+o)%EA.length],c=i.z0+r*o+r/2;e.add(t,D(ht(Fe,i.h-.25,r-.14),[0,(i.h-.25)/2+.17,c]),a),e.add(t,D(ht(Fe+.12,.1,r-.06),[0,i.h-.05,c]),1911330),e.add(t,D(ht(Fe+.14,.12,r-.1),[0,i.h-.3,c]),5922920);for(const l of[-1,1]){e.add(t,D(ht(.06,.08,r*.5),[l*(Fe/2+.06),i.h-.55,c]),3816772);for(const h of[-1,1])e.add(t,D(ge(.09,.09,.08,10),[l*(Fe/2-.2),.09,c+h*(r/2-.3)],[0,0,Math.PI/2]),1579036)}e.add(t,D(ht(Fe*.6,.12,.02),[0,i.h*.55,i.z0+r*o+.06]),15262928,!1)}}else if(i.kind==="cans"){const s=Math.max(1,Math.round(n/.9)),r=n/s;for(let o=0;o<s;o++)for(const a of[-Fe/4,Fe/4]){const c=i.z0+r*o+r/2;e.add(t,D(ge(.42,.37,i.h-.08,14),[a,(i.h-.08)/2,c],[0,o+a,0]),bo);for(const l of[.3,.75])e.add(t,D(ge(.43,.43,.04,14),[a,l*(i.h-.08),c]),6976128,!1);e.add(t,D(ge(.46,.46,.08,14),[a,i.h-.04,c]),7107194),e.add(t,D(ht(.2,.06,.05),[a,i.h+.03,c]),4869718,!1)}}else{e.add(t,D(ht(Fe+.2,Yo,n),[0,i.h-Yo/2,i.z0+n/2]),8018488);for(let r=i.z0;r<=i.z1+.01;r+=1.2)e.add(t,D(ht(Fe+.2,.03,1.05),[0,i.h+.01,Math.min(r+.6,i.z1-.5)]),11569752,!1);const s=Math.max(2,Math.round(n/3)+1);for(let r=0;r<s;r++){const o=i.z0+n*r/(s-1);for(const a of[-Fe/2-.1,Fe/2+.1])e.add(t,D(ge(.055,.055,i.h+1,8),[a,(i.h+1)/2,o]),bo);if(r<s-1){const a=(r%2?-1:1)*(Fe/2+.1);e.add(t,D(ge(.03,.03,Math.hypot(n/(s-1),i.h-.4),5),[a,i.h/2,o+n/(s-1)/2],[Math.atan2(n/(s-1),i.h-.4)*(r%2?1:-1),0,0]),bo,!1)}}e.add(t,D(ht(.06,.06,n),[-Fe/2-.1,i.h+1,i.z0+n/2]),bo),e.add(t,D(ht(.04,.18,n),[-Fe/2-.1,i.h+.1,i.z0+n/2]),14711338)}if(e.build(),i.plankIn){const s=_A(i.z0-Ze,i.plankFrom,i.z0,i.h);s.userData.plank="in",t.add(s)}if(i.plankDown){const s=_A(i.z1,i.h,i.z1+Ze,i.plankTo);s.userData.plank="down",t.add(s)}return t}class Mv{constructor(t){this.parent=t}live=new Map;platforms=[];bending=[];bend(t,e){for(const n of this.platforms){if(n.lane!==t)continue;const s=n.plankIn&&e>=n.z0-Ze-.5&&e<=n.z0+.5,r=n.plankDown&&e>=n.z1-.5&&e<=n.z1+Ze+.5;if(!s&&!r)continue;const a=this.live.get(n.id)?.children.find(c=>c.userData.plank===(s?"in":"down"));a&&!this.bending.some(c=>c.mesh===a)&&this.bending.push({mesh:a,y:a.position.y,t:.35})}}update(t){for(const e of[...this.bending]){e.t-=t;const n=Math.max(0,e.t/.35);e.mesh.position.y=e.y-Math.sin(n*Math.PI)*.08,e.t<=0&&(e.mesh.position.y=e.y,this.bending.splice(this.bending.indexOf(e),1))}}reset(){for(const t of this.live.values())this.parent.remove(t);this.live.clear(),this.bending=[]}sync(t,e){this.platforms=t;const n=new Set;for(const s of t){n.add(s.id);let r=this.live.get(s.id);r||(r=Iv(s),r.position.x=e(Js(s.lane)),this.parent.add(r),this.live.set(s.id,r))}for(const[s,r]of this.live)n.has(s)||(this.parent.remove(r),this.live.delete(s))}}function bl(i,t){const e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"));const n=new Zs(e);return n.colorSpace=Se,n}const Sv=bl(128,i=>{i.beginPath();for(let e=0;e<=12*2;e++){const n=e/24*Math.PI*2,s=e%2?30:60-e%4*4;i.lineTo(64+Math.cos(n)*s,64+Math.sin(n)*s)}i.closePath(),i.fillStyle="#ffd23d",i.fill(),i.lineWidth=5,i.strokeStyle="#2a1606",i.stroke(),i.beginPath(),i.arc(64,64,18,0,Math.PI*2),i.fillStyle="#fff8d8",i.fill()}),wv=bl(64,i=>{i.beginPath();for(let t=0;t<=10;t++){const e=-Math.PI/2+t/10*Math.PI*2,n=t%2?12:28;i.lineTo(32+Math.cos(e)*n,32+Math.sin(e)*n)}i.closePath(),i.fillStyle="#ffe066",i.fill(),i.lineWidth=3,i.strokeStyle="#5a3a06",i.stroke()}),Bv=bl(64,i=>{i.beginPath();for(let t=0;t<=42;t++){const e=t/42*Math.PI*2,n=t%2?26:30;i.lineTo(32+Math.cos(e)*n,32+Math.sin(e)*n)}i.closePath(),i.fillStyle="#e2b33c",i.fill(),i.beginPath(),i.arc(32,32,18,0,Math.PI*2),i.fillStyle="#f6d571",i.fill(),i.lineWidth=2,i.strokeStyle="#8a6512",i.stroke()});class bv{constructor(t){this.scene=t}live=[];add(t,e,n){this.scene.add(t),this.live.push({obj:t,t:0,life:e,tick:n})}burst(t,e){const n=new yr(new Fs({map:Sv,transparent:!0,depthTest:!1}));n.position.copy(t),n.renderOrder=10,this.add(n,e?.3:.28,(s,r)=>{const o=s.material;e?(s.scale.setScalar(.9),o.opacity=1-r):(s.scale.setScalar(.4+1.1*Math.min(1,r*3)),o.rotation=r*.6,o.opacity=r<.6?1:1-(r-.6)/.4)})}dizzy(t,e){const n=new te;for(let s=0;s<3;s++){const r=new yr(new Fs({map:wv,transparent:!0}));r.scale.setScalar(.22),n.add(r)}this.add(n,e,(s,r)=>{const o=t();o&&(s.position.copy(o),s.children.forEach((a,c)=>{const l=r*18+c/3*Math.PI*2;a.position.set(Math.cos(l)*.3,.1+Math.sin(l*2)*.03,Math.sin(l)*.3)}))})}caps(t,e=14){for(let n=0;n<e;n++){const s=new yr(new Fs({map:Bv,transparent:!0}));s.scale.setScalar(.22),s.position.copy(t);const r=new R((Math.random()-.5)*4,3+Math.random()*3,(Math.random()-.5)*4);this.add(s,1,(o,a,c)=>{r.y-=12*c,o.position.addScaledVector(r,c),o.position.y<t.y-1.3&&(o.position.y=t.y-1.3,r.multiplyScalar(.4),r.y=Math.abs(r.y)),o.material.rotation+=c*8,o.material.opacity=a<.8?1:1-(a-.8)/.2})}}trashCan(t){const e=new te,n=new Ot(new Pn(.5,.42,1,10,1,!0),new ii({color:9080984,metalness:.6,roughness:.5,side:vn,flatShading:!0}));n.position.y=.5,e.add(n);const s=new Ot(new Xs(.42,10),new ii({color:2763824}));s.rotation.x=-Math.PI/2,s.position.y=.02,e.add(s);const r=new Ot(new Pn(.55,.55,.06,10),new ii({color:7107194,metalness:.6}));r.position.set(.7,.04,.2),r.rotation.z=.2,e.add(r),e.position.copy(t),this.add(e,2.5,(o,a)=>{o.scale.setScalar(a<.08?a/.08:1)})}drain(t){const e=new Ot(new pn(.8,.04,.6),new ii({color:2105894,metalness:.7,roughness:.4}));e.position.copy(t),this.add(e,2,()=>{})}bags(t){const e=new te,n=new ii({color:1316120,roughness:.25,metalness:.1,flatShading:!0});for(let s=0;s<7;s++){const r=new Ot(new oi(.45,7,6),n);r.scale.set(1,.7+Math.random()*.2,.9),r.position.set((Math.random()-.5)*1.6,.3+(s>4?.4:0),(Math.random()-.5)*1.2),e.add(r)}e.position.copy(t),this.add(e,30,()=>{})}update(t){for(const e of[...this.live]){e.t+=t;const n=Math.min(1,e.t/e.life);e.tick(e.obj,n,t),n>=1&&(this.scene.remove(e.obj),this.live.splice(this.live.indexOf(e),1))}}clear(){for(const t of this.live)this.scene.remove(t.obj);this.live=[]}}const Yd="alleyrunner.settings";function Tv(){const i={sound:!0,haptics:!0,reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches};try{return{...i,...JSON.parse(localStorage.getItem(Yd)??"{}")}}catch{return i}}const Ti=Tv();function Rv(i,t){Ti[i]=t;try{localStorage.setItem(Yd,JSON.stringify(Ti))}catch{}}function Dv(i){for(const t of["sound","haptics","reducedMotion"])typeof i[t]=="boolean"&&(Ti[t]=i[t])}function Is(i){if(!(!Ti.haptics||!("vibrate"in navigator)))try{navigator.vibrate(i)}catch{}}let hn=null,ks=null,Zo=null;function Jd(){if(hn){hn.state==="suspended"&&hn.resume();return}const i=window.AudioContext??window.webkitAudioContext;if(!i)return;hn=new i;const t=hn.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,ks=hn.createGain(),ks.gain.value=.6,ks.connect(t).connect(hn.destination),Zo=hn.createBuffer(1,hn.sampleRate*.6,hn.sampleRate);const e=Zo.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Kd(){return!Ti.sound||!hn||!ks||hn.state!=="running"?null:hn}function Ee(i){const t=Kd();if(!t)return;const e=t.currentTime+(i.at??0),n=t.createOscillator(),s=t.createGain();n.type=i.type??"sine",n.frequency.setValueAtTime(i.freq,e),i.to&&n.frequency.exponentialRampToValueAtTime(i.to,e+i.dur),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(i.vol,e+(i.attack??.004)),s.gain.exponentialRampToValueAtTime(1e-4,e+i.dur),n.connect(s).connect(ks),n.start(e),n.stop(e+i.dur+.02)}function Fn(i){const t=Kd();if(!t||!Zo)return;const e=t.currentTime+(i.at??0),n=t.createBufferSource();n.buffer=Zo;const s=t.createBiquadFilter();s.type=i.type??"bandpass",s.frequency.value=i.freq,s.Q.value=i.q??1;const r=t.createGain();r.gain.setValueAtTime(i.vol,e),r.gain.exponentialRampToValueAtTime(1e-4,e+i.dur),n.connect(s).connect(r).connect(ks),n.start(e,Math.random()*.2),n.stop(e+i.dur+.02)}const Be={bonk(i){const t=220*Math.pow(1.26,i);Ee({type:"sine",freq:t*2.2,to:t,dur:.16,vol:.45}),Ee({type:"triangle",freq:t*4,to:t*1.5,dur:.06,vol:.12}),Fn({dur:.05,vol:.25,freq:1800,q:1.2})},whoosh(){Fn({dur:.14,vol:.12,freq:900,q:.8,type:"bandpass"})},squeak(){Ee({type:"square",freq:1400,to:2400,dur:.09,vol:.06}),Ee({type:"square",freq:2200,to:1500,at:.1,dur:.12,vol:.05})},clatter(){for(let i=0;i<6;i++)Fn({at:i*.05+Math.random()*.03,dur:.12,vol:.18,freq:2500+Math.random()*2500,q:6}),Ee({type:"triangle",freq:600+Math.random()*500,at:i*.05,dur:.1,vol:.05})},coins(){for(let i=0;i<9;i++)Ee({type:"square",freq:1800+Math.random()*1400,at:i*.045,dur:.06,vol:.035})},creak(){Ee({type:"sawtooth",freq:140,to:95,dur:.22,vol:.05,attack:.03}),Fn({dur:.18,vol:.06,freq:500,q:4})},thud(){Ee({type:"sine",freq:120,to:45,dur:.25,vol:.6}),Fn({dur:.12,vol:.25,freq:300,q:.7,type:"lowpass"})},riff(i){const t=392*Math.pow(1.12,i);[0,4,7,12].forEach((e,n)=>Ee({type:"triangle",freq:t*Math.pow(2,e/12),at:n*.055,dur:.12,vol:.12}))},trombone(){[233,220,207,174].forEach((i,t)=>{Ee({type:"sawtooth",freq:i,to:t===3?i*.9:i,at:t*.32,dur:t===3?.8:.3,vol:.09,attack:.04}),Ee({type:"sine",freq:i/2,at:t*.32,dur:t===3?.8:.3,vol:.08,attack:.04})})},strike(i,t){i==="newspaper"?(Fn({dur:.09,vol:.4,freq:2600,q:.7}),Ee({type:"triangle",freq:300+t*60,to:180,dur:.08,vol:.15})):i==="foam-bat"?(Ee({type:"sine",freq:160+t*40,to:90,dur:.2,vol:.45}),Fn({dur:.08,vol:.12,freq:600,q:.5,type:"lowpass"})):i==="rubber-chicken"?(Ee({type:"sawtooth",freq:700+t*120,to:1300,dur:.18,vol:.08,attack:.02}),Ee({type:"square",freq:900+t*120,to:600,at:.12,dur:.12,vol:.05})):this.bonk(t)},cap(){Ee({type:"square",freq:1900+Math.random()*200,dur:.05,vol:.04})},gold(){[0,4,7].forEach((i,t)=>Ee({type:"triangle",freq:1047*Math.pow(2,i/12),at:t*.04,dur:.18,vol:.09}))},powerUp(){for(let i=0;i<6;i++)Ee({type:"triangle",freq:600*Math.pow(1.19,i),at:i*.035,dur:.12,vol:.08})},whistle(){Ee({type:"sine",freq:2600,dur:.45,vol:.12,attack:.02}),Ee({type:"sine",freq:2680,dur:.45,vol:.08,attack:.02})},heart(){Ee({type:"sine",freq:523,to:784,dur:.18,vol:.18})},crack(){Fn({dur:.12,vol:.4,freq:1500,q:2}),Ee({type:"triangle",freq:400,to:150,dur:.15,vol:.15})},jump(){Ee({type:"sine",freq:260,to:520,dur:.12,vol:.12})},land(){Fn({dur:.06,vol:.12,freq:400,q:.8,type:"lowpass"})},slide(){Fn({dur:.3,vol:.08,freq:1200,q:.6,type:"highpass"})},bump(){Ee({type:"sine",freq:180,to:140,dur:.08,vol:.2})}},Lv=`
.ar-gear { position: fixed; top: calc(max(12px, env(safe-area-inset-top)) + 58px); right: 12px; width: 38px; height: 38px;
  border-radius: 12px; border: 0; background: rgba(0,0,0,.4); color: #dde; font-size: 18px; z-index: 6; cursor: pointer; }
.ar-panel { position: fixed; top: calc(max(12px, env(safe-area-inset-top)) + 102px); right: 12px; z-index: 6; display: none;
  background: rgba(12,14,26,.95); border: 2px solid #ffd23d; border-radius: 14px; padding: 6px 14px; min-width: 210px;
  font: 600 16px ui-rounded, system-ui, sans-serif; color: #eef; }
.ar-panel.open { display: block; }
.ar-panel label { display: flex; justify-content: space-between; align-items: center; padding: 10px 0; gap: 14px; cursor: pointer; }
.ar-panel input { appearance: none; width: 44px; height: 26px; border-radius: 13px; background: #3a3d55; position: relative; cursor: pointer; margin: 0; }
.ar-panel input::after { content: ""; position: absolute; top: 3px; left: 3px; width: 20px; height: 20px; border-radius: 50%; background: #fff; transition: transform .15s; }
.ar-panel input:checked { background: #ffd23d; }
.ar-panel input:checked::after { transform: translateX(18px); }
`,Uv=[["sound","Sound"],["haptics","Haptics"],["reducedMotion","Reduced motion"]];function Pv(i=null,t=()=>{}){const e=document.createElement("style");e.textContent=Lv,document.head.appendChild(e);const n=document.createElement("button");n.className="ar-gear",n.setAttribute("aria-label","Settings"),n.textContent="⚙";const s=document.createElement("div");s.className="ar-panel";const r=()=>s.innerHTML=(i?.html()??"")+Uv.map(([a,c])=>`<label>${c}<input type="checkbox" data-k="${a}" ${Ti[a]?"checked":""}></label>`).join("");r();const o=()=>document.body.classList.toggle("rm",Ti.reducedMotion);o(),n.addEventListener("click",a=>{a.stopPropagation(),s.classList.toggle("open")});for(const a of["touchstart","mousedown"])n.addEventListener(a,c=>c.stopPropagation()),s.addEventListener(a,c=>c.stopPropagation());return s.addEventListener("change",a=>{const c=a.target;if(!c.dataset.k)return i?.change?.(c);Rv(c.dataset.k,c.checked),o(),t(c.dataset.k,c.checked)}),s.addEventListener("click",a=>{const c=a.target.closest("button");c&&i?.click(c)}),s.addEventListener("keydown",a=>a.stopPropagation()),document.body.append(n,s),{refresh(){r(),o()}}}class Qv{ws=null;waiting=[];onResult=()=>{};onSaved=()=>{};onLost=()=>{};run=null;connect(){return this.ws&&this.ws.readyState===WebSocket.OPEN?Promise.resolve(this.ws):new Promise((t,e)=>{const n=location.protocol==="https:"?"wss:":"ws:",s=new WebSocket(`${n}//${location.host}/ws`),r=setTimeout(()=>{s.close(),e(new Error("timeout"))},6e3);s.onopen=()=>{clearTimeout(r),this.ws=s,t(s)},s.onerror=()=>{clearTimeout(r),e(new Error("unreachable"))},s.onclose=()=>{this.ws===s&&(this.ws=null);for(const o of this.waiting.splice(0))o({type:"error",error:"closed"});this.run&&(this.run=null,this.onLost())},s.onmessage=o=>this.receive(JSON.parse(String(o.data)))})}receive(t){if(t.type==="saved")return this.onSaved(t.receipt,t.me);if(t.type==="result")return this.run=null,this.onResult(t.result);(t.type==="started"||t.type==="error")&&this.waiting.shift()?.(t)}async start(t){const e=await this.connect(),n=await new Promise(s=>{this.waiting.push(s),e.send(JSON.stringify({type:"start",mode:t}))});if(n.type!=="started")throw new Error(String(n.error??"refused"));return this.run=n,this.run}input(t,e){!this.run||!this.ws||this.ws.send(JSON.stringify({type:"input",runId:this.run.runId,tick:t,input:e}))}end(t){!this.run||!this.ws||this.ws.send(JSON.stringify({type:"end",runId:this.run.runId,tick:t}))}}async function Fv(){try{const i=await fetch("/api/me",{cache:"no-store"});return i.ok?await i.json():{loggedIn:!1}}catch{return{loggedIn:!1}}}async function zn(i,t={}){try{const e=await fetch(i,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});return e.ok||e.status===400||e.status===403?await e.json():null}catch{return null}}async function Nv(){try{const i=await fetch("/auth/providers");return i.ok?(await i.json()).providers:[]}catch{return[]}}const Mi=i=>i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),kv=`
.ar-modal { position: fixed; inset: 0; z-index: 30; background: rgba(6,8,16,.75); display: flex; align-items: center;
  justify-content: center; font: 600 15px ui-rounded, system-ui, sans-serif; color: #eef; padding: 16px; }
.ar-modal .box { background: #12152a; border: 2px solid #ffd23d; border-radius: 18px; padding: 20px; width: min(340px, 100%); }
.ar-modal h2 { margin: 0 0 6px; font-size: 21px; }
.ar-modal p { margin: 0 0 14px; color: #c9cde0; font-weight: 500; line-height: 1.4; }
.ar-btn { display: block; width: 100%; margin-top: 8px; padding: 12px; border-radius: 12px; border: 0; cursor: pointer;
  font: 800 16px ui-rounded, system-ui, sans-serif; background: #ffd23d; color: #2a1606; }
.ar-btn.alt { background: rgba(255,255,255,.1); color: #eef; }
.ar-acct { padding: 8px 0 10px; border-bottom: 1px solid rgba(255,255,255,.12); margin-bottom: 4px; max-width: 260px; }
.ar-acct .who { font-size: 15px; } .ar-acct .st { font-size: 13px; color: #a9afc8; margin-top: 2px; font-weight: 500; line-height: 1.35; }
.ar-acct .st.warn { color: #ffd66b; } .ar-acct .st.bad { color: #ff9a8a; }
.ar-acct .row { display: flex; gap: 8px; margin-top: 8px; flex-wrap: wrap; }
.ar-acct .row button, .ar-acct input { flex: 1 1 auto; padding: 9px 10px; border-radius: 10px; border: 0; cursor: pointer;
  font: 700 14px ui-rounded, system-ui, sans-serif; background: #ffd23d; color: #2a1606; min-width: 0; }
.ar-acct .row button.alt { background: rgba(255,255,255,.1); color: #eef; }
.ar-acct label.fr { font-size: 14px; padding: 8px 0 2px; }
.ar-acct input[type=checkbox] { flex: 0 0 auto; padding: 0; }
.ar-acct input { background: #080a14; color: #eef; border: 1px solid #3a3d55; cursor: text; font-weight: 500; font-size: 16px; }
.ar-banner { position: fixed; left: 50%; transform: translateX(-50%); bottom: max(10px, env(safe-area-inset-bottom)); z-index: 20;
  background: #3a2f12; color: #ffe7a8; border: 1px solid #ffd66b; border-radius: 12px; padding: 8px 12px;
  font: 700 13px ui-rounded, system-ui, sans-serif; display: flex; gap: 10px; align-items: center; max-width: calc(100vw - 24px); }
.ar-banner button { border: 0; border-radius: 8px; padding: 6px 10px; font: inherit; cursor: pointer; background: #ffd66b; color: #241c05; }
.ar-toast { position: fixed; left: 50%; top: 22%; transform: translateX(-50%); z-index: 25; background: rgba(12,14,26,.94);
  border: 2px solid #ffd23d; color: #fff; padding: 10px 16px; border-radius: 14px; font: 800 16px ui-rounded, system-ui, sans-serif;
  pointer-events: none; animation: arToast 3.2s forwards; text-align: center; }
@keyframes arToast { 0% { opacity: 0; transform: translate(-50%, 10px); } 10%, 85% { opacity: 1; transform: translate(-50%, 0); } 100% { opacity: 0; } }
`;let xA=!1;function aa(){if(xA)return;xA=!0;const i=document.createElement("style");i.textContent=kv,document.head.appendChild(i)}function es(i){aa();const t=document.createElement("div");t.className="ar-toast",t.textContent=i,document.body.appendChild(t),setTimeout(()=>t.remove(),3300)}function $d(i,t,e){return aa(),new Promise(n=>{const s=document.createElement("div");s.className="ar-modal",s.innerHTML=`<div class="box" role="dialog" aria-modal="true"><h2>${Mi(i)}</h2><p>${Mi(t)}</p>${e.map(r=>`<button class="ar-btn${r.alt?" alt":""}" data-v="${Mi(r.value)}">${Mi(r.label)}</button>`).join("")}</div>`;for(const r of["touchstart","touchend","mousedown"])s.addEventListener(r,o=>o.stopPropagation());s.addEventListener("click",r=>{r.stopPropagation();const o=r.target.closest("[data-v]")?.dataset.v;o!==void 0&&(s.remove(),n(o))}),document.body.appendChild(s)})}async function Ov(){return await $d("How old are you?","Your answer is saved in your own pod, not on our servers. Everyone can play; players under 13 can't publish to the public leaderboard.",[{label:"Under 13",value:"under-13",alt:!0},{label:"13 to 17",value:"13+",alt:!0},{label:"18 or over",value:"18+"}])}function Gv(i,t){if(aa(),!i.loggedIn)return`<div class="ar-acct"><div class="who">Playing as a guest</div>
      <div class="st">Log in with your Solid pod to keep your caps, outfits and Daily Alley results. Nothing is kept on our servers.</div>
      <div class="row">${t.map(s=>`<button data-login="${Mi(s.issuer)}">Log in: ${Mi(s.name)}</button>`).join("")}</div>
      <div class="row"><input id="ar-webid" type="url" placeholder="Or your WebID" autocomplete="url"><button class="alt" data-login-webid>Go</button></div></div>`;const e=i.status?.kind,n=e==="loaded"||e==="new"?'<div class="st">✓ Saved to your pod</div>':e==="pending"?`<div class="st warn">Not backed up yet: your pod can't be reached. Retrying.</div>`:e==="revoked"?`<div class="st bad">Alley Runner can't write to your pod any more. Log in again to keep saving.</div>`:`<div class="st bad">Your save couldn't be verified, so it wasn't loaded.</div>`;return`<div class="ar-acct"><div class="who">${Mi(i.name??"Player")}</div>${n}
    <label class="fr">Friends on the boards<input type="checkbox" data-friends ${i.settings?.importFriends?"checked":""}></label>
    <div class="row"><button class="alt" data-logout>Log out</button></div></div>`}const zv=`
.boards { position: fixed; inset: 0; z-index: 8; background: #080a14; color: #eef; overflow-y: auto;
  font: 600 15px ui-rounded, system-ui, sans-serif; padding: max(14px, env(safe-area-inset-top)) 14px 24px; }
.boards .w { max-width: 520px; margin: 0 auto; }
.boards .top { display: flex; justify-content: space-between; align-items: center; }
.boards h2 { margin: 0; font-size: 26px; color: #ffd23d; }
.boards .x { border: 0; background: rgba(255,255,255,.1); color: #fff; width: 42px; height: 42px; border-radius: 12px; font-size: 18px; cursor: pointer; }
.boards .tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 12px 0 8px; }
.boards .tabs button, .boards select { border: 0; border-radius: 10px; padding: 10px 12px; min-height: 42px; font: 700 14px ui-rounded, system-ui, sans-serif;
  background: rgba(255,255,255,.08); color: #ccd; cursor: pointer; }
.boards .tabs button.on { background: #ffd23d; color: #2a1606; }
.boards table { width: 100%; border-collapse: collapse; margin-top: 6px; }
.boards td { padding: 9px 6px; border-bottom: 1px solid rgba(255,255,255,.07); }
.boards td.n { width: 36px; color: #9aa3c2; text-align: right; }
.boards td.v { text-align: right; font-variant-numeric: tabular-nums; }
.boards tr.me td { color: #ffd23d; }
.boards .empty, .boards .note { color: #9aa3c2; font-weight: 500; margin: 14px 2px; line-height: 1.45; }
.boards .res { display: grid; grid-template-columns: minmax(0,1fr) auto; gap: 10px; align-items: center;
  background: rgba(255,255,255,.06); border-radius: 12px; padding: 10px; margin-bottom: 8px; }
.boards .res small { display: block; color: #9aa3c2; font-weight: 500; }
.boards .act { border: 0; border-radius: 10px; padding: 10px 14px; min-height: 42px; font: 800 14px ui-rounded, system-ui, sans-serif; cursor: pointer;
  background: #ffd23d; color: #2a1606; }
.boards .act.alt { background: rgba(255,255,255,.12); color: #eef; }
`;let vA=!1;const ec=()=>new Date().toISOString().slice(0,10);function Hv(i){if(!vA){const d=document.createElement("style");d.textContent=zv,document.head.appendChild(d),vA=!0}let t="boards",e="distance",n="all",s=ec(),r=[ec()],o=null,a=null,c="";const l=document.createElement("div");l.className="boards";for(const d of["touchstart","touchend","mousedown"])l.addEventListener(d,f=>f.stopPropagation());document.body.appendChild(l);const h=async()=>{o=null,c="",u();try{const d=n==="friends"?(i.friends??[]).map(g=>g.webId):void 0,f={period:s,board:e},m=d?await fetch("/lb/boards",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...f,friends:d})}):await fetch(`/lb/boards?${new URLSearchParams(f)}`);o=m.ok?(await m.json()).rows:[],m.ok||(c="The leaderboard can't be reached right now.")}catch{o=[],c="The leaderboard can't be reached right now."}u()},A=async()=>{a=null,u();try{const d=await fetch("/api/results",{cache:"no-store"});a=d.ok?(await d.json()).results:[]}catch{a=[]}u()},u=()=>{let d="";if(t==="boards"){const f=e==="distance"?" m":"";d=`<div class="tabs">
          <button data-board="distance" class="${e==="distance"?"on":""}">Farthest</button>
          <button data-board="score" class="${e==="score"?"on":""}">Top score</button>
          ${i.loggedIn?`<button data-who="${n==="all"?"friends":"all"}">${n==="all"?"Everyone":"Friends"}</button>`:""}
          <select data-period aria-label="Day">${r.map(m=>`<option ${m===s?"selected":""}>${m}</option>`).join("")}</select></div>`,o===null?d+='<div class="empty">Loading…</div>':o.length?d+=`<table>${o.map(m=>`<tr class="${m.subject===i.webId?"me":""}"><td class="n">${m.rank}</td><td>${Mi(m.displayName)}</td><td class="v">${Math.floor(m.value).toLocaleString("en-US")}${f}</td></tr>`).join("")}</table>`:d+=`<div class="empty">${c||(n==="friends"?i.friends?"None of your friends have published a run for this day.":'Turn on "Friends on the boards" in ⚙ to see your friends from your pod.':"Nobody has published a run for this day yet. Be the first!")}</div>`,d+='<div class="note">Only runs players chose to publish. Play the Daily Alley and publish your best from "My results".</div>'}else a===null?d='<div class="empty">Loading…</div>':a.length?d=a.map(f=>`<div class="res"><div>${f.period}<small>${Math.floor(f.distance).toLocaleString("en-US")} m · ${Math.floor(f.score).toLocaleString("en-US")} pts${f.published?" · on the leaderboard":""}</small></div>${f.published?`<button class="act alt" data-unpub="${f.period}">Unpublish</button>`:i.canPublish?`<button class="act" data-pub="${f.period}">Publish</button>`:""}</div>`).join("")+(i.canPublish?"":`<div class="note">Players under 13 can't publish to the public leaderboard.</div>`):d='<div class="empty">No Daily Alley results yet. Your best run each day is signed and kept in your pod.</div>';l.innerHTML=`<div class="w"><div class="top"><h2>Daily Alley</h2><button class="x" aria-label="Close">✕</button></div>
      ${i.loggedIn?`<div class="tabs"><button data-tab="boards" class="${t==="boards"?"on":""}">Leaderboard</button><button data-tab="mine" class="${t==="mine"?"on":""}">My results</button></div>`:""}
      ${d}</div>`};l.addEventListener("change",d=>{const f=d.target;f.dataset.period!==void 0&&(s=f.value,h())}),l.addEventListener("click",async d=>{const f=d.target.closest("button");if(f){if(f.classList.contains("x"))return l.remove();if(f.dataset.tab)return t=f.dataset.tab,t==="mine"?void A():void h();if(f.dataset.board)return e=f.dataset.board,void h();if(f.dataset.who)return n=f.dataset.who,void h();if(f.dataset.pub||f.dataset.unpub){f.disabled=!0;const m=!!f.dataset.pub,g=await zn(m?"/api/publish":"/api/unpublish",{period:f.dataset.pub??f.dataset.unpub});return g?.ok?es(m?"Published to the leaderboard":"Taken off the leaderboard"):es(g?.error==="under_13"?"Players under 13 can't publish.":"That didn't work. Try again."),void A()}}}),u(),(async()=>{try{const d=await fetch("/lb/periods");if(d.ok){const f=(await d.json()).periods;r=[...new Set([ec(),...f])].sort().reverse()}}catch{}await h()})()}const ti=(i,t={})=>new ii({color:i,roughness:.4,flatShading:!0,...t});function yA(i,t){const e=i?.32:.2,n=[{geo:D(ge(e,e,.07,16),[0,0,0],[Math.PI/2,0,0]),color:i?16763176:14212324}];if(!t)for(const s of[-1,1])n.push({geo:D(ge(e*.72,e*.72,.01,16),[0,0,s*.036],[Math.PI/2,0,0]),color:i?16773280:14169130}),n.push({geo:D(ge(e*.3,e*.3,.012,12),[0,0,s*.038],[Math.PI/2,0,0]),color:i?16763176:16052454});return mx(n)}class CA{mesh;line;m=new re;q=new ns;e=new In;n=0;constructor(t,e){this.mesh=new dh(yA(e,!1),e?Zd:ra,256),this.line=new dh(yA(e,!0),wr,256);for(const n of[this.mesh,this.line])n.frustumCulled=!1,n.count=0,t.add(n)}begin(){this.n=0}put(t,e,n){this.n>=256||(this.m.compose(t,this.q.setFromEuler(this.e.set(0,e,0)),new R(n,n,n)),this.mesh.setMatrixAt(this.n,this.m),this.line.setMatrixAt(this.n,this.m),this.n++)}end(){for(const t of[this.mesh,this.line])t.count=this.n,t.instanceMatrix.needsUpdate=!0}}const Zd=ra.clone();Zd.emissive=new Ut(5913088);function Vv(i){const t=new te;switch(i){case"spring":{const n=new Ot(new pn(.3,.16,.5),ti(15987695));n.position.y=.2,t.add(n);const s=new Ot(new ia(new kr(Array.from({length:24},(r,o)=>new R(Math.cos(o*.9)*.1,-.1+o*.012,Math.sin(o*.9)*.1))),60,.015,4),ti(10134448,{metalness:.8}));t.add(s);break}case"skate":{const n=new Ot(new pn(.3,.05,.85),ti(14692394));t.add(n);for(const s of[-.28,.28])for(const r of[-.12,.12]){const o=new Ot(new Pn(.05,.05,.05,8),ti(15985096));o.rotation.z=Math.PI/2,o.position.set(r,-.06,s),t.add(o)}t.rotation.x=-.5;break}case"magnet":{const n=new Ot(new Di(.2,.07,6,12,Math.PI),ti(14166058));n.rotation.z=Math.PI,t.add(n);for(const s of[-.2,.2]){const r=new Ot(new pn(.14,.12,.14),ti(15263976,{metalness:.7}));r.position.set(s,.04,0),t.add(r)}break}case"whistle":{const n=new Ot(new Pn(.12,.12,.2,10),ti(14212580,{metalness:.9,roughness:.2}));n.rotation.x=Math.PI/2,t.add(n);const s=new Ot(new pn(.08,.06,.22),ti(14212580,{metalness:.9}));s.position.set(0,.06,.18),t.add(s);break}case"heart":{const n=new cd;n.moveTo(0,-.18),n.bezierCurveTo(-.32,.02,-.18,.26,0,.1),n.bezierCurveTo(.18,.26,.32,.02,0,-.18);const s=new Ot(new dl(n,{depth:.08,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02}),ti(16726602,{emissive:4194312}));s.position.z=-.04,s.scale.setScalar(1.3),t.add(s);break}}const e=new Ot(new ul(.42,.5,20),new li({color:10289136,transparent:!0,opacity:.55,side:vn}));return e.name="halo",t.add(e),t}class Wv{constructor(t){this.parent=t,this.caps=new CA(t,!1),this.golds=new CA(t,!0)}live=new Map;caps;golds;reset(){for(const t of this.live.values())t.g&&this.parent.remove(t.g);this.live.clear(),this.caps.begin(),this.caps.end(),this.golds.begin(),this.golds.end()}sync(t,e,n,s,r){const o=new Set;this.caps.begin(),this.golds.begin();const a=new R(n.x,n.y+1.1,n.z+.3);for(const c of t){o.add(c.id);let l=this.live.get(c.id);if(!l){const m=c.kind==="cap"||c.kind==="gold"?null:Vv(c.kind),g=new R(s(Js(c.lane)),c.y,c.z);m&&(m.position.copy(g),this.parent.add(m)),l={g:m,pos:g,taken:0,gold:c.kind==="gold"},this.live.set(c.id,l)}let h=1;if(c.taken){l.taken+=r;const f=Math.min(1,l.taken/.18);if(l.pos.lerp(a,Math.min(1,f*.6+.2)),h=Math.max(.01,1-f),f>=1){l.g&&(l.g.visible=!1);continue}}else l.pos.y=c.y+Math.sin(e*3+c.id)*.08;const A=e*3+c.id;if(!l.g){(l.gold?this.golds:this.caps).put(l.pos,A,h);continue}const u=l.g;u.position.copy(l.pos),u.scale.setScalar(h),u.rotation.y=A;const d=u.getObjectByName("halo");d&&(d.rotation.y=-u.rotation.y,d.scale.setScalar(1+Math.sin(e*5)*.08))}this.caps.end(),this.golds.end();for(const[c,l]of this.live)o.has(c)||(l.g&&this.parent.remove(l.g),this.live.delete(c))}}const jd="alleyrunner.save";function tu(){try{const i=JSON.parse(localStorage.getItem(jd)??"null");if(hx(i))return{...oA(),...i}}catch{}return oA()}function qv(i){try{localStorage.setItem(jd,JSON.stringify(i))}catch{}}const Xv=Array.from({length:24},(i,t)=>{const e=t/24*Math.PI*2,n=t%2?9:10.5;return`${(12+Math.cos(e)*n).toFixed(1)},${(12+Math.sin(e)*n).toFixed(1)}`}).join(" "),Ds=`<svg class="capicon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" style="vertical-align:-0.15em"><polygon points="${Xv}" fill="#e2b33c" stroke="#8a6512" stroke-width="1"/><circle cx="12" cy="12" r="6" fill="#f6d571" stroke="#8a6512" stroke-width="1"/></svg>`,Yv=`
.shop { position: fixed; inset: 0; z-index: 8; background: #080a14; color: #eef; overflow-y: auto;
  font: 600 15px ui-rounded, system-ui, sans-serif; padding: max(14px, env(safe-area-inset-top)) 14px 24px; }
.shop .w { max-width: 520px; margin: 0 auto; }
.shop .top { display: flex; justify-content: space-between; align-items: center; }
.shop h2 { margin: 0; font-size: 26px; color: #ffd23d; }
.shop .caps { font-size: 20px; }
.shop .x { border: 0; background: rgba(255,255,255,.1); color: #fff; width: 42px; height: 42px; border-radius: 12px; font-size: 18px; cursor: pointer; }
.shop .tabs { display: flex; gap: 6px; flex-wrap: wrap; margin: 12px 0; }
.shop .tabs button { border: 0; border-radius: 10px; padding: 10px 12px; min-height: 42px; font: 700 14px ui-rounded, system-ui, sans-serif;
  background: rgba(255,255,255,.08); color: #ccd; cursor: pointer; }
.shop .tabs button.on { background: #ffd23d; color: #2a1606; }
.shop .item { display: grid; grid-template-columns: 44px minmax(0,1fr) auto; gap: 10px; align-items: center;
  background: rgba(255,255,255,.06); border-radius: 12px; padding: 10px; margin-bottom: 8px; }
.shop .sw { width: 44px; height: 44px; border-radius: 10px; display: flex; overflow: hidden; }
.shop .sw i { flex: 1; }
.shop .ico { width: 44px; height: 44px; border-radius: 10px; background: rgba(255,255,255,.08); display: flex; align-items: center; justify-content: center; font-size: 24px; }
.shop small { display: block; color: #9aa3c2; font-weight: 500; }
.shop .act { border: 0; border-radius: 10px; padding: 10px 14px; min-height: 42px; font: 800 14px ui-rounded, system-ui, sans-serif; cursor: pointer;
  background: #ffd23d; color: #2a1606; white-space: nowrap; }
.shop .act.alt { background: rgba(255,255,255,.12); color: #eef; }
.shop .act:disabled { opacity: .45; cursor: default; }
.shop .pips { letter-spacing: 3px; color: #ffd23d; }
.shop .msg { min-height: 20px; color: #ff9a8a; margin: 4px 0 8px; }
`,nc=(i,t)=>i===void 0?t:`#${i.toString(16).padStart(6,"0")}`,IA={fists:"👊",newspaper:"📰","foam-bat":"🏏","rubber-chicken":"🐔",spring:"👟",skate:"🛹",magnet:"🧲",whistle:"📯"},Jv={spring:"Spring sneakers",skate:"Skateboard",magnet:"Cap magnet",whistle:"Whistle"};let MA=!1;const eu={buy:async(i,t)=>dx(i,t),equip:async(i,t,e)=>Il(i,t,e)};function Kv(i,t,e=eu){if(!MA){const A=document.createElement("style");A.textContent=Yv,document.head.appendChild(A),MA=!0}let n=i,s="outfits",r="";const o=document.createElement("div");o.className="shop";for(const A of["touchstart","touchend","mousedown"])o.addEventListener(A,u=>u.stopPropagation());document.body.appendChild(o);const a=(A,u,d,f)=>`<div class="item">${A}<div>${u}<small>${d}</small></div>${f}</div>`,c=(A,u="Buy")=>{const d=Sd(n,A);return d===null?"":`<button class="act" data-buy='${JSON.stringify(A)}' ${n.caps<d?"disabled":""}>${u} · ${d} ${Ds}</button>`},l=()=>{let A="";s==="outfits"&&(A=xl.map(u=>{const d=qd[u.id]??{},f=`<div class="sw"><i style="background:${nc(d.top,"#f1efe8")}"></i><i style="background:${nc(d.pants,"#1f2f5c")}"></i><i style="background:${nc(d.shoe,"#f3f3ef")}"></i></div>`,m=n.owned.outfits.includes(u.id),g=m?n.equipped.outfit===u.id?'<button class="act alt" disabled>Wearing</button>':`<button class="act alt" data-equip="outfit:${u.id}">Wear</button>`:c({kind:"outfit",id:u.id});return a(f,u.name,m?"Owned":"Colours for your runner",g)}).join("")),s==="styles"&&(A=vl.map(u=>{const f=n.owned.styles.includes(u.id)?n.equipped.style===u.id?'<button class="act alt" disabled>Using</button>':`<button class="act alt" data-equip="style:${u.id}">Use</button>`:c({kind:"style",id:u.id});return a(`<div class="ico">${IA[u.id]}</div>`,u.name,"Look and sound only: same strikes",f)}).join("")),s==="upgrades"&&(A=["spring","skate","magnet","whistle"].map(u=>{const d=n.upgrades[u],f=(Gc[u]*(1+zc*d)).toFixed(1).replace(/\.0$/,""),m="●".repeat(d)+"○".repeat(Hc-d);return a(`<div class="ico">${IA[u]}</div>`,`${Jv[u]} <span class="pips">${m}</span>`,`Lasts ${f} s${d<Hc?` → ${(Gc[u]*(1+zc*(d+1))).toFixed(1).replace(/\.0$/,"")} s`:" (max)"}`,c({kind:"upgrade",id:u},"Upgrade"))}).join("")),s==="runner"&&(A=Hr.map(u=>a('<div class="ico">🏃</div>',u.name,"Both runners wear your outfit",n.equipped.runner===u.id?'<button class="act alt" disabled>Running</button>':`<button class="act alt" data-equip="runner:${u.id}">Pick</button>`)).join("")),o.innerHTML=`<div class="w"><div class="top"><h2>Shop</h2><span class="caps">${Ds} ${n.caps.toLocaleString("en-US")}</span><button class="x" aria-label="Close">✕</button></div>
      <div class="tabs">${[["outfits","Outfits"],["styles","Strike styles"],["upgrades","Power-ups"],["runner","Runner"]].map(([u,d])=>`<button data-tab="${u}" class="${s===u?"on":""}">${d}</button>`).join("")}</div><div class="msg">${r}</div>${A}</div>`};let h=!1;o.addEventListener("click",async A=>{const u=A.target.closest("button");if(!(!u||h)){if(r="",u.classList.contains("x"))return o.remove();u.dataset.tab&&(s=u.dataset.tab),h=!0;try{if(u.dataset.buy){u.disabled=!0;const d=await e.buy(n,JSON.parse(u.dataset.buy));d.ok?(n=d.save,t(n)):r=d.error==="too_few_caps"?"Not enough caps yet: run, fight and climb for more.":d.error==="offline"?"Can't reach the game server to save that. Try again.":"Can't buy that."}if(u.dataset.equip){const[d,f]=u.dataset.equip.split(":");n=await e.equip(n,d,f),t(n)}}finally{h=!1}l()}}),l()}const $v=`
.hud { position: fixed; inset: 0; pointer-events: none; font: 800 18px ui-rounded, system-ui, sans-serif; color: #fff;
  text-shadow: 0 2px 6px rgba(0,0,0,.6); user-select: none; -webkit-user-select: none; }
.hud .top { position: absolute; top: max(12px, env(safe-area-inset-top)); left: 14px; right: 14px; display: flex;
  justify-content: space-between; align-items: center; }
.hud .hearts { font-size: 26px; letter-spacing: 2px; }
.hud .hearts span { display: inline-block; }
.hud .hearts .lost { opacity: .25; filter: grayscale(1); }
.hud .hearts .crack { animation: crack .7s ease-out forwards; }
@keyframes crack { 0% { transform: scale(1.5) rotate(-12deg); filter: none; opacity: 1; } 30% { transform: scale(1.2) rotate(10deg); }
  100% { transform: scale(1) rotate(0); filter: grayscale(1); opacity: .25; } }
.hud .hearts .fade { animation: fadeHeart .6s forwards; }
@keyframes fadeHeart { to { opacity: .25; filter: grayscale(1); } }
.hud .dist { font-size: 30px; font-variant-numeric: tabular-nums; }
.hud .dist small { font-size: 15px; opacity: .75; margin-left: 3px; }
.hud .right { text-align: right; }
.hud .capsrun { position: absolute; top: calc(max(12px, env(safe-area-inset-top)) + 76px); left: 14px; font-size: 18px; }
.hud .powers { position: absolute; top: calc(max(12px, env(safe-area-inset-top)) + 104px); left: 14px; display: flex; flex-direction: column; gap: 6px; }
.hud .powers div { display: flex; align-items: center; gap: 6px; font-size: 20px; }
.hud .powers b { display: block; width: 54px; height: 6px; border-radius: 3px; background: rgba(255,255,255,.2); overflow: hidden; }
.hud .powers b i { display: block; height: 100%; background: #9cfff0; }
.card .row { display: flex; gap: 10px; justify-content: center; }
.card button.alt { background: rgba(255,255,255,.12); color: #eef; box-shadow: none; }
.hud .score { font-size: 16px; opacity: .9; font-variant-numeric: tabular-nums; }
.hud .mult { position: absolute; top: calc(max(12px, env(safe-area-inset-top)) + 40px); left: 14px; font-size: 22px; color: #ffd23d;
  transition: transform .15s, color .3s; padding: 2px 10px; border-radius: 10px; background: rgba(0,0,0,.35); }
.hud .mult:empty { display: none; }
.hud .pop { position: absolute; left: 50%; top: 38%; transform: translateX(-50%); font-size: 26px; color: #ffd23d; opacity: 0;
  transition: opacity .5s, top .5s; }
.hud .pop.on { opacity: 1; top: 34%; transition: none; }
.hud .flash { position: absolute; inset: 0; box-shadow: inset 0 0 80px 20px rgba(255,40,40,.0); transition: box-shadow .25s; }
.hud .flash.on { box-shadow: inset 0 0 90px 30px rgba(255,40,40,.55); transition: none; }
.hud .flash.soft { box-shadow: inset 0 0 90px 30px rgba(255,40,40,.25); transition: box-shadow .4s; }
.card { position: fixed; inset: 0; display: flex; align-items: center; justify-content: center; z-index: 5;
  background: radial-gradient(ellipse at center, rgba(8,10,20,.55), rgba(8,10,20,.85)); font: 600 16px ui-rounded, system-ui, sans-serif; color: #eef; }
.card .in { text-align: center; padding: 22px; max-width: 360px; }
.card.results .in { animation: slideUp .45s cubic-bezier(.2,1.3,.4,1) both; }
@keyframes slideUp { from { transform: translateY(70vh); } to { transform: none; } }
.rm .card.results .in { animation: fadeIn .4s both; }
@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
.card h1 { margin: 0 0 4px; font-size: 40px; letter-spacing: .04em; color: #ffd23d; text-shadow: 0 0 18px rgba(255,210,61,.6), 0 3px 0 #b3402e; }
.card h2 { margin: 0 0 6px; font-size: 26px; }
.card p { margin: 6px 0; color: #c9cde0; line-height: 1.45; }
.card .big { font-size: 52px; font-weight: 900; color: #fff; }
.card .status { min-height: 22px; font-size: 14px; }
.card .status .ok { color: #7dffa8; } .card .status .no { color: #ffb08a; }
.card button.mini { margin: 0 0 0 6px; padding: 6px 12px; font-size: 14px; box-shadow: 0 2px 0 #b3402e; }
.card .who { font-size: 13px; color: #9aa3c2; margin-top: 12px; }
.card .row button { padding-left: 22px; padding-right: 22px; }
.card .keys { font-size: 14px; color: #9aa3c2; margin-top: 14px; }
.card .pick { display: flex; gap: 10px; justify-content: center; margin-top: 14px; }
.card .pick button { margin: 0; padding: 10px 12px; font-size: 14px; background: rgba(255,255,255,.1); color: #eef; box-shadow: none;
  border: 2px solid rgba(255,255,255,.2); }
.card .pick button.on { border-color: #ffd23d; background: rgba(255,210,61,.18); }
.card button { margin-top: 18px; padding: 14px 34px; border: 0; border-radius: 14px; font: 900 20px ui-rounded, system-ui, sans-serif;
  background: #ffd23d; color: #2a1606; cursor: pointer; box-shadow: 0 4px 0 #b3402e; }
`;class Zv{hearts;dist;flashEl;card=null;constructor(){const t=document.createElement("style");t.textContent=$v,document.head.appendChild(t);const e=document.createElement("div");e.className="hud",e.innerHTML='<div class="flash"></div><div class="top"><div class="hearts"></div><div class="right"><div class="dist"></div><div class="score"></div></div></div><div class="mult"></div><div class="capsrun"></div><div class="powers"></div><div class="pop"></div>',document.body.appendChild(e),this.hearts=e.querySelector(".hearts"),this.dist=e.querySelector(".dist"),this.flashEl=e.querySelector(".flash"),this.scoreEl=e.querySelector(".score"),this.multEl=e.querySelector(".mult"),this.popEl=e.querySelector(".pop"),this.capsEl=e.querySelector(".capsrun"),this.powersEl=e.querySelector(".powers")}capsEl;powersEl;rewards(t,e,n){this.capsEl.innerHTML=t?`${Ds} ${t}`:"";const s={spring:"👟",skate:"🛹",magnet:"🧲",whistle:"📯"};this.powersEl.innerHTML=Object.entries(e).filter(([,r])=>r>0).map(([r,o])=>`<div>${s[r]}<b><i style="width:${Math.round(o/(n[r]||1)*100)}%"></i></b></div>`).join("")}scoreEl;multEl;popEl;lastMult=1;points(t){this.popEl.textContent=`+${t}`,this.popEl.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>this.popEl.classList.remove("on")))}update(t,e,n,s){if(this.scoreEl.textContent=`${Math.floor(n).toLocaleString("en-US")} pts`,this.multEl.textContent=s>1?`×${s}`:"",this.multEl.style.color=["#ffd23d","#ffd23d","#7dffa8","#3df2ff","#ff6adf","#ffb43d"][s]??"#ffd23d",s>this.lastMult&&!document.body.classList.contains("rm")&&(this.multEl.style.transform="scale(1.6)",setTimeout(()=>this.multEl.style.transform="",160)),this.lastMult=s,t!==this.lastHearts){const r=document.body.classList.contains("rm"),o=this.lastHearts>t?t:-1;this.hearts.innerHTML=Array.from({length:El},(a,c)=>c===o?`<span class="${r?"fade":"crack"}">${r?"❤️":"💔"}</span>`:`<span class="${c<t?"":"lost"}">❤️</span>`).join(""),this.lastHearts=t}this.dist.innerHTML=`${Math.floor(e)}<small>m</small>`}lastHearts=-1;hit(t=!1){const e=t?"soft":"on";this.flashEl.classList.add(e),setTimeout(()=>this.flashEl.classList.remove(e),t?350:30)}title(t,e,n,s,r,o,a,c){this.show(`<h1>ALLEY RUNNER</h1><p>Run the back alleys of the harbor district. Jump the crates, slide under the signs, and take on the rats, thugs and muggers, or dodge them.</p>
       <div class="pick">${s.map(l=>`<button data-runner="${l.id}" class="${l.id===r?"on":""}">${l.name}</button>`).join("")}</div>
       <div class="row"><button data-go>Run</button><button data-daily>Daily Alley</button></div>
       <div class="row"><button class="alt" data-shop>Shop · ${Ds} ${e.toLocaleString("en-US")}</button><button class="alt" data-boards>Boards</button></div>
       <p class="who">${c.who?`Playing as ${c.who}`:"Playing as a guest · log in from ⚙"}</p>
       <div class="keys">${t?"Swipe ← → change lane · ↑ jump · ↓ slide · tap to strike":"A / D or ← → change lane · W, ↑ or Space jump · S or ↓ slide · J or click strike"}</div>`,a),this.on("[data-shop]",n),this.on("[data-boards]",c.onBoards),this.on("[data-daily]",()=>{this.close(),c.onDaily()}),this.card.querySelectorAll("[data-runner]").forEach(l=>l.addEventListener("click",h=>{h.stopPropagation(),this.card.querySelectorAll("[data-runner]").forEach(A=>A.classList.toggle("on",A===l)),o(l.dataset.runner)}))}on(t,e){const n=this.card?.querySelector(t);if(!n)return;const s=r=>{r.preventDefault(),r.stopPropagation(),e()};n.addEventListener("click",s);for(const r of["touchstart","mousedown"])n.addEventListener(r,o=>o.stopPropagation())}close(){this.card?.remove(),this.card=null}resultStatus(t,e){const n=this.card?.querySelector(".status");n&&(n.innerHTML=t+(e?` <button class="mini" data-act>${e.label}</button>`:""),e&&this.on("[data-act]",e.fn))}resultCaps(t,e){const n=this.card?.querySelector(".capsline");n&&(n.innerHTML=`${Ds} +${t} caps · ${e.toLocaleString("en-US")} to spend`)}results(t,e,n,s,r,o,a,c,l=!1,h=()=>{}){const A=[r.rat?`${r.rat} rat${r.rat>1?"s":""}`:"",r.thug?`${r.thug} thug${r.thug>1?"s":""}`:"",r.mugger?`${r.mugger} mugger${r.mugger>1?"s":""}`:""].filter(Boolean);this.show(`<h2>${l?"Daily Alley · out of hearts!":"Out of hearts!"}</h2><div class="big">${Math.floor(n).toLocaleString("en-US")}</div>
       <p>${n>s?"New best score!":`Best ${Math.floor(s).toLocaleString("en-US")}`}</p>
       <p>${Math.floor(t)} m${Math.floor(t)>Math.floor(e)?" (best distance)":""}${A.length?` · beat ${A.join(", ")}`:""}</p>
       <p class="capsline">${Ds} +${o.run} caps · ${o.total.toLocaleString("en-US")} to spend</p>
       <p class="status"></p>
       <div class="row"><button data-go>${l?"Try again":"Run again"}</button><button class="alt" data-shop>Shop</button><button class="alt" data-menu>Menu</button></div>`,a),this.card.classList.add("results"),this.on("[data-shop]",c),this.on("[data-menu]",()=>{this.close(),h()})}show(t,e){this.card?.remove();const n=document.createElement("div");n.className="card",n.innerHTML=`<div class="in">${t}</div>`;const s=r=>{r.preventDefault(),r.stopPropagation(),n.remove(),this.card=null,e()};n.querySelector("[data-go]").addEventListener("click",s),n.querySelector("[data-go]").addEventListener("touchend",s),document.body.appendChild(n),this.card=n}get showingResults(){return!!this.card?.classList.contains("results")}get showing(){return!!this.card}}const Ae=xd*2;function ca(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new Zs(n);return s.colorSpace=Se,s}const jv=ca(128,128,i=>{i.fillStyle="#8a6238",i.fillRect(0,0,128,128);for(let t=0;t<128;t+=32){i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,t,128,3);for(let e=0;e<30;e++)i.fillStyle=`rgba(60,35,15,${.15+Math.random()*.2})`,i.fillRect(Math.random()*128,t+4+Math.random()*26,20+Math.random()*40,1)}i.strokeStyle="#5a3d20",i.lineWidth=8,i.strokeRect(4,4,120,120),i.beginPath(),i.moveTo(8,8),i.lineTo(120,120),i.stroke()}),ty=ca(128,128,i=>{i.fillStyle="#6e3b2e",i.fillRect(0,0,128,128),i.fillStyle="#3b2520";for(let t=0;t<128;t+=12){i.fillRect(0,t,128,2);for(let e=t/12%2?0:12;e<128;e+=24)i.fillRect(e,t,2,12)}i.globalAlpha=.8,i.fillStyle="#3df2ff",i.beginPath(),i.arc(40,70,18,0,Math.PI*2),i.fill(),i.fillStyle="#ff3d7f",i.fillRect(64,50,40,14),i.strokeStyle="#ffd23d",i.lineWidth=5,i.beginPath(),i.moveTo(70,95),i.quadraticCurveTo(82,82,94,95),i.quadraticCurveTo(106,82,118,95),i.stroke()}),ey=["NOODLES","BAIT SHOP","LOW BRIDGE","WATCH YOUR HEAD","DUCK!","HARBOR TEA"],ny=i=>ca(256,128,t=>{t.fillStyle="#1c2230",t.fillRect(0,0,256,128),t.strokeStyle="#ffd23d",t.lineWidth=8,t.strokeRect(6,6,244,116),t.fillStyle="#ffe9a8",t.font="bold 40px ui-rounded, system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,66,230)}),iy=ey.map(ny),SA=[12073530,3828408,14200890,3840618,9079446,14711338],sy=oa(jv),ry=oa(ty),Xc=ca(64,16,i=>{i.fillStyle="#ffd23d",i.fillRect(0,0,64,16),i.fillStyle="#1a1a1a";for(let t=-16;t<64;t+=16)i.beginPath(),i.moveTo(t,16),i.lineTo(t+8,16),i.lineTo(t+16,0),i.lineTo(t+8,0),i.fill()});Xc.wrapS=Xc.wrapT=Hs;const oy=oa(Xc),wA=iy.map(i=>new li({map:i}));function ay(i,t){const e=new te,n=new zr,s=Gr[i],r=s.depth;switch(i){case"crate":{for(const o of[-1,1])n.addTex(e,D(ht(Ae/2-.06,s.yMax,r),[o*Ae/4,s.yMax/2,r/2],[0,o*.05,0]),sy,16777215,!0);break}case"fence":{for(const o of[-Ae/2+.08,Ae/2-.08])n.add(e,D(ht(.12,s.yMax,.12),[o,s.yMax/2,r/2]),9071162),n.add(e,D(ht(.16,.08,r+.3),[o,.04,r/2]),6965802);n.add(e,D(ht(Ae,.14,.07),[0,.38,r/2]),10123850),n.addTex(e,Vi(D(ht(Ae,.24,.08),[0,s.yMax-.14,r/2]),Ae,1,.5),oy,16777215,!0);break}case"sign":{const o=s.yMax-s.yMin;n.add(e,D(ht(Ae,o,r*.5),[0,(s.yMin+s.yMax)/2,r/2]),1843760),n.add(e,D(ht(Ae+.08,.08,r*.55),[0,s.yMax,r/2]),9080728);const a=new Ot(new xn(Ae-.12,o-.12),wA[t%wA.length]);a.position.set(0,(s.yMin+s.yMax)/2,r/2-r*.25-.006),a.rotation.y=Math.PI,e.add(a);for(const c of[-Ae/2+.2,Ae/2-.2])n.add(e,D(ge(.025,.025,4.5-s.yMax,5),[c,s.yMax+(4.5-s.yMax)/2,r/2]),9080728,!1);n.add(e,D(ht(Ae+.6,.12,.12),[0,4.5,r/2]),3816772);break}case"pipe":{const o=(s.yMax-s.yMin)/2,a=(s.yMin+s.yMax)/2;n.add(e,D(ge(o,o,Ae+.4,14),[0,a,r/2],[0,0,Math.PI/2]),10119754);for(const c of[-Ae/4,Ae/4])n.add(e,D(ge(o+.04,o+.04,.1,14),[c,a,r/2],[0,0,Math.PI/2]),6965812);for(const c of[-Ae/2-.1,Ae/2+.1])n.add(e,D(ht(.14,s.yMax,.14),[c,s.yMax/2,r/2]),3816772);n.add(e,D(ge(.04,.04,.16,6),[.4,s.yMax+.05,r/2]),3816772),n.add(e,D(new Di(.16,.035,6,14),[.4,s.yMax+.13,r/2],[Math.PI/2,0,0]),14169130);break}case"car":{const o=SA[t%SA.length];n.add(e,D(le(Ae-.1,.72,r,.16),[0,.6,r/2]),o),n.add(e,D(le(Ae-.4,.62,r*.52,.14),[0,1.22,r*.53]),o),n.add(e,D(ht(Ae-.5,.5,.02),[0,1.22,r*.27-.01],[-.35,0,0]),2241098,!1),n.add(e,D(ht(.08,.42,.03),[-.3,1.25,r*.27-.03],[-.35,0,.3]),9416920,!1);for(const a of[-1,1])n.add(e,D(ht(.02,.42,r*.4),[a*((Ae-.4)/2+.01),1.22,r*.53]),2241098,!1),n.add(e,D(le(.1,.08,.14,.03),[a*(Ae/2),1,r*.3]),o);for(const a of[-.02,r+.02])n.add(e,D(le(Ae,.16,.12,.05),[0,.3,a]),12633292);for(const a of[-Ae/2+.12,Ae/2-.12])for(const c of[.85,r-.85])n.add(e,D(ge(.34,.34,.24,14),[a,.34,c],[0,0,Math.PI/2]),1579036),n.add(e,D(ge(.15,.15,.25,10),[a,.34,c],[0,0,Math.PI/2]),10133160,!1);for(const a of[-.62,.62])n.glow(e,D(Lt(.13,10,8),[a,.68,0],[0,0,0],[1.1,.8,.5]),16773312),n.glow(e,D(Lt(.1,8,6),[a,.68,r],[0,0,0],[1.3,.7,.5]),14168112);n.add(e,D(ht(.5,.16,.02),[0,.42,-.06]),15262928,!1);break}case"wall":{n.addTex(e,D(ht(Ae,s.yMax,r),[0,s.yMax/2,r/2]),ry,16777215,!0),n.add(e,D(ht(Ae+.14,.14,r+.14),[0,s.yMax+.07,r/2]),6974837);break}}return n.build(),e}class cy{constructor(t){this.parent=t}live=new Map;pool=new Map;sync(t,e){const n=new Set;for(const s of t){n.add(s.id);let r=this.live.get(s.id);r&&r.userData.kind!==s.kind&&(this.release(s.id,r),r=void 0),r||(r=this.pool.get(s.kind)?.pop()??ay(s.kind,s.id),r.userData.kind=s.kind,r.visible=!0,this.parent.add(r),this.live.set(s.id,r)),r.position.set(e(Js(s.lane)),0,s.z),r.rotation.z=s.hit?.12:0}for(const[s,r]of this.live)n.has(s)||this.release(s,r)}reset(){for(const[t,e]of this.live)this.release(t,e)}release(t,e){this.live.delete(t),e.visible=!1;const n=e.userData.kind;this.pool.has(n)||this.pool.set(n,[]),this.pool.get(n).push(e)}}let we=tu(),ne={loggedIn:!1};const Bi=()=>ne.loggedIn&&!!ne.save;function Tl(i){we=i,Bi()||qv(i)}const nu=new URLSearchParams(location.search).has("low"),Vn=new c_({antialias:!nu,powerPreference:"high-performance"});Vn.setPixelRatio(Math.min(devicePixelRatio,nu?1:2));Vn.setSize(innerWidth,innerHeight);Vn.toneMapping=TA;Vn.toneMappingExposure=1.15;document.body.appendChild(Vn.domElement);const Oe=new Rf,ly=724248;Oe.background=new Ut(ly);Oe.fog=new al(1315880,25,150);Oe.add(new xp(7372992,2761776,1.4));const iu=new Ip(10465535,.5);iu.position.set(-20,40,-10);Oe.add(iu);const ln=new un(62,innerWidth/innerHeight,.1,400),hy=new av(Oe);Xx(Vn);const su=new cy(Oe),Os=new bv(Oe),ru=new vv(Oe,Os),jo=new Mv(Oe),ou=new Wv(Oe);let Vr=Hr.some(i=>i.id===we.equipped.runner)?we.equipped.runner:"cargo";const au=()=>Xd(Vr,{outfit:we.equipped.outfit,style:we.equipped.style});let dn=au();Oe.add(dn.root);function Rl(){Oe.remove(dn.root),dn=au(),Oe.add(dn.root)}function Ay(i){Hr.some(t=>t.id===i)&&(Vr=i,Tl(Il(we,"runner",i)),Bi()&&zn("/api/equip",{what:"runner",id:i}),Rl())}const dy={async buy(i,t){const e=await zn("/api/buy",{item:t});return e?(e.me&&(ne=e.me),e.ok&&e.me?.save?{ok:!0,save:e.me.save}:{ok:!1,error:e.error??"failed"}):{ok:!1,error:"offline"}},async equip(i,t,e){const n=await zn("/api/equip",{what:t,id:e});return n?.save?(ne=n,n.save):Il(i,t,e)}};function cu(){Kv(we,i=>{Tl(i),Vr=we.equipped.runner,Rl(),nn.showing&&!fn&&Wr()},Bi()?dy:eu)}const Yi=new te;{const i=new Ot(new pn(.45,.06,1.1),new ii({color:14692394,roughness:.5}));i.position.y=.09,Yi.add(i);for(const t of[-.36,.36])for(const e of[-.16,.16]){const n=new Ot(new Pn(.06,.06,.06,8),new ii({color:15985096}));n.rotation.z=Math.PI/2,n.position.set(e,.05,t),Yi.add(n)}Yi.visible=!1,Oe.add(Yi)}const Fr=new Ot(new Xs(.45,16),new li({color:0,transparent:!0,opacity:.45,depthWrite:!1}));Fr.rotation.x=-Math.PI/2;Fr.position.y=.015;Oe.add(Fr);const lu=new yp(16767408,9,9,1.4);Oe.add(lu);const An=i=>-i,Yc=new Av(Vn.domElement),nn=new Zv,uy=matchMedia("(pointer: coarse)").matches;let Yt=Id(Math.random()*2**32>>>0),hu=[],fn=!1,Jc="endless",Nr=!1,To=!1;const tr=new Qv;let Ls=0,Ms=0,vi={x:0,y:0,z:0},xi=0;async function Kc(i=Jc){if(To||fn)return;To=!0,Jc=i;let t=Math.random()*2**32>>>0,e=we.upgrades;if(Nr=!1,i==="daily"||Bi())try{const n=await tr.start(i);t=n.seed,e=n.upgrades,Nr=!0}catch{if(i==="daily"){To=!1,es("The Daily Alley needs a connection to the game server."),Wr();return}es("Can't reach the game server: this run won't be saved to your pod.")}To=!1,Rn=null,fy(t,e)}function fy(i,t){su.reset(),ru.reset(),jo.reset(),ou.reset(),Os.clear(),br=0,Yt=Id(i,t),hu=[],Ls=0,vi={x:0,y:0,z:0},fn=!0,Yc.take()}let $c=0,Po=0,br=0;const mr=()=>Ti.reducedMotion;function py(i){const t=Yt.runner;for(const e of i)switch(e.type){case"strike":e.target||Be.whoosh();break;case"struck":case"defeat":{const n=e.enemy,s=n.kind==="rat"?.5:1.3;Os.burst(new R(An(n.x),n.base+s,n.z-.3),mr()),Be.strike(we.equipped.style,t.combo),mr()||($c=.05),Is(15),e.type==="defeat"&&(nn.points(e.points*e.multiplier),n.kind==="rat"&&Be.squeak(),n.kind==="thug"&&setTimeout(()=>Be.clatter(),350),n.kind==="mugger"&&setTimeout(()=>Be.coins(),450));break}case"pickup":{const n=e.pickup.kind;n==="cap"?Be.cap():n==="gold"?Be.gold():n==="heart"?Be.heart():n==="whistle"?Be.whistle():Be.powerUp(),n!=="cap"&&Is(20);break}case"absorbed":Be.crack(),Os.burst(new R(An(t.x),t.y+.3,Yt.z+.5),mr()),Is(40);break;case"multiplier":Be.riff(e.multiplier);break;case"jump":Be.jump();break;case"land":Be.land();break;case"slide":Be.slide();break;case"bump":Be.bump(),Is(10);break;case"climb":Be.creak(),jo.bend(t.lane,Yt.z);break;case"hit":case"reached":Be.thud(),nn.hit(mr()),Is(60),mr()||(Po=.3);break;case"over":{fn=!1,br=1e-4,Os.bags(new R(An(t.x),t.y,Yt.z+1.6)),Be.trombone(),Is([40,60,120]);const n=Yt.z,s=Yt.score,r={...Yt.defeated},o=Yt.caps,a=we,c=Ax(we,{caps:o,score:s,distance:n,defeated:r}).save;Nr?(tr.end(Yt.tick),Rn??={html:"Checking your run…"}):Bi()&&(Rn={html:`<span class="no">Not saved: the game server couldn't be reached.</span>`}),Bi()||Tl(c);const l=Jc==="daily";setTimeout(()=>{nn.results(n,a.best.distance,s,a.best.score,r,{run:o,total:Bi()?a.caps+o:we.caps},()=>void Kc(),cu,l,Wr),Rn&&nn.resultStatus(Rn.html,Rn.action)},1100);break}}}let Rn=null;function yi(i,t){Rn={html:i,action:t},nn.resultStatus(i,t)}const gy={bad_inputs:"the inputs didn't make sense",clock_ahead:"it ran faster than real time",clock_behind:"the game was paused or lagged too long",too_fast:"the inputs came faster than a person can swipe"};let Au=null;tr.onResult=i=>{Au=i;const t=i.mode==="daily"?"counts for today's Daily Alley":"checked";i.reason?yi(`<span class="no">${i.mode==="daily"?"Not ranked":"Not counted"}: ${gy[i.reason??"bad_inputs"]}.</span>`):ne.loggedIn?yi(`<span class="ok">✓ Checked: ${t}</span> · saving…`):yi(`<span class="ok">✓ Checked</span>${i.mode==="daily"?" · log in from ⚙ to keep it and publish it":""}`)};tr.onSaved=(i,t)=>{ne=t,ne.save&&(we=ne.save),nn.resultCaps(i.caps,we.caps);for(const o of i.achievements)es(`🏆 ${o.name}`);const e=Au,n=i.saved==="saved"?"saved to your pod":i.saved==="pending"?"your pod can't be reached; it'll be saved when it can":"couldn't be saved";if(!e||e.reason)return yi(e?.reason==="clock_ahead"||e?.reason==="clock_behind"?`${Rn?.html??""} Caps and bests ${n.replace("saved to your pod","saved to your pod anyway")}.`:`${Rn?.html??""} Nothing was saved.`);const s=`<span class="ok">✓ Checked${e.mode==="daily"?": today's Daily Alley":""}</span> · ${n}`;if(e.mode!=="daily"||!i.signedResult)return yi(s);if(!ne.canPublish)return yi(`${s} · your best today is kept in your pod`);const r=async()=>{nn.resultStatus(`${s} · publishing…`);const o=await zn("/api/publish",{period:e.period});yi(o?.ok?`${s} · <span class="ok">on the leaderboard</span>`:`${s} · publishing failed`,o?.ok?void 0:{label:"Try again",fn:r})};yi(`${s} · your best today is signed`,{label:"Publish",fn:r})};tr.onLost=()=>{fn&&(Nr=!1),Rn={html:`<span class="no">Lost the connection: this run couldn't be checked.</span>`},nn.resultStatus(Rn.html)};let Zc=performance.now();Vn.setAnimationLoop(()=>{const i=performance.now();let t=Math.min(1,(i-Zc)/1e3);if(Zc=i,fn&&(Ls+=t),$c>0&&($c-=t,t=0),Ms+=t,fn&&t>0)for(;Ls>=be&&fn;){Ls-=be,vi={x:Yt.runner.x,y:Yt.runner.y,z:Yt.z};const c=Yc.take();c&&(hu.push({tick:Yt.tick,input:c}),Nr&&tr.input(Yt.tick,c)),py(ox(Yt,c))}else fn||Yc.take();const e=fn?Ls/be:1,n=Yt.runner,s=vi.x+(n.x-vi.x)*e,r=vi.y+(n.y-vi.y)*e,o=vi.z+(Yt.z-vi.z)*e;if(dn.root.position.set(An(s),r,o),dn.pose({time:Ms,speed:fn?Yt.speed:0,airborne:!n.grounded,vy:n.vy,sliding:n.slideT>0,stumble:n.stumbleT>0?n.stumbleT/.5:0,lean:Math.max(-1,Math.min(1,(n.x-(n.lane-1)*2.4)/-1.2)),strike:Yt.tick-n.lastStrikeTick<Ys*.3?{combo:n.combo,age:(Yt.tick-n.lastStrikeTick+e)/Ys}:null}),dn.root.visible=!(n.invulnerableT>0&&Math.floor(Ms*12)%2===0)||Yt.over,br>0){br+=t;const c=Math.min(1,br/.5);dn.root.rotation.x=c*1.35,dn.root.position.z+=c*.9,dn.root.position.y+=Math.sin(c*Math.PI)*.3}else dn.root.rotation.x=0;Fr.position.set(An(s),(n.grounded?r:0)+.015,o),lu.position.set(An(s),r+2.4,o-2.2),Wx(An(s),r+2.4,o-1.2,1.3),Fr.scale.setScalar(Math.max(.4,1-r*.3));const a=An(s)*.7;if(ln.position.x+=(a-ln.position.x)*Math.min(1,t*8),xi+=((n.grounded?r:Math.min(xi,r)+Math.max(0,r-xi)*.3)-xi)*Math.min(1,t*5),ln.position.y=3.1+xi+(r-xi)*.35+(n.slideT>0?-.3:0),ln.position.z=o-6.3,Po>0){Po-=t;const c=Po*.6;ln.position.x+=(Math.random()-.5)*c,ln.position.y+=(Math.random()-.5)*c}ln.fov=60+(Yt.speed-10)*.7,ln.updateProjectionMatrix(),ln.lookAt(ln.position.x*.6,1.2+xi+(r-xi)*.25,o+9),hy.update(o,Ms),Os.update(t),jo.update(t),su.sync(Yt.track.obstacles,An),ru.sync(Yt.track.enemies,Yt.tick,Ms,An),jo.sync(Yt.track.platforms,An),ou.sync(Yt.track.pickups,Ms,dn.root.position,An,t),nn.rewards(Yt.caps,Yt.power,{spring:10*(1+.25*Yt.upgrades.spring),skate:30*(1+.25*Yt.upgrades.skate),magnet:10*(1+.25*Yt.upgrades.magnet),whistle:8*(1+.25*Yt.upgrades.whistle)}),Yi.visible=Yt.power.skate>0&&!Yt.over,Yi.position.set(An(s),(n.grounded?r:r-.05)-.12,o),Yi.rotation.z=dn.root.rotation.z,nn.update(Yt.hearts,Yt.z,Yt.score,Yt.multiplier),Vn.render(Oe,ln)});addEventListener("resize",()=>{Vn.setSize(innerWidth,innerHeight),ln.aspect=innerWidth/innerHeight,ln.updateProjectionMatrix()});document.addEventListener("visibilitychange",()=>{document.hidden&&(Ls=0),Zc=performance.now()});function Wr(){fn||nn.title(uy,we.caps,cu,Hr,Vr,Ay,()=>void Kc("endless"),{onDaily:()=>void Kc("daily"),onBoards:()=>Hv(ne),who:ne.loggedIn?ne.name??"Player":null})}Wr();let du=[];const my=Pv({html:()=>Gv(ne,du),click(i){if(i.dataset.login)location.href=`/auth/login?issuer=${encodeURIComponent(i.dataset.login)}`;else if(i.dataset.loginWebid!==void 0){const t=document.getElementById("ar-webid")?.value.trim();t&&(location.href=`/auth/login?webId=${encodeURIComponent(t)}`)}else i.dataset.logout!==void 0&&zn("/auth/logout").then(()=>{ne={loggedIn:!1},we=tu(),uu()})},change(i){i.dataset.friends!==void 0&&zn("/api/settings",{importFriends:i.checked}).then(t=>{t&&(ne=t)})}},(i,t)=>{ne.loggedIn&&zn("/api/settings",{[i]:t})});function uu(){Bi()&&ne.save&&(we=ne.save),ne.settings&&Dv(ne.settings),Vr=Hr.some(i=>i.id===we.equipped.runner)?we.equipped.runner:"cargo",Rl(),my.refresh(),nn.showing&&!fn&&!nn.showingResults&&Wr()}const Ey={not_json:"it couldn't be read",bad_signature:"its signature doesn't match: it was changed, or signed with another key",wrong_issuer:"it wasn't made by Alley Runner",wrong_type:"it isn't a game save",wrong_subject:"it belongs to someone else",stale_seq:"it's older than the last save the game wrote",unknown_schema:"it's from a newer version of the game",bad_payload:"its contents are damaged"};async function _y(){aa();const i=new URLSearchParams(location.search),t=i.get("login_error");if(t&&(es(t==="issuer_not_allowed"?"That pod provider isn't supported.":"Logging in didn't work. Try again."),i.delete("login_error"),history.replaceState(null,"",`${location.pathname}${i.size?`?${i}`:""}`)),[ne,du]=await Promise.all([Fv(),Nv()]),ne.loggedIn&&ne.needsAge){const e=await Ov();ne=await zn("/api/age",{bracket:e})??ne}ne.loggedIn&&ne.status?.kind==="rejected"&&await $d("Your save couldn't be loaded",`The save in your pod didn't pass its check (${Ey[ne.status.reason??""]??"it couldn't be read"}), so it wasn't used. You can start fresh (the old one is kept aside in your pod) or play without saving for now.`,[{label:"Start fresh",value:"fresh"},{label:"Play without saving",value:"skip",alt:!0}])==="fresh"&&(ne=await zn("/api/fresh-start")??ne),ne.notice&&es(ne.notice),uu()}_y();addEventListener("pointerdown",Jd);addEventListener("keydown",Jd);"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});
