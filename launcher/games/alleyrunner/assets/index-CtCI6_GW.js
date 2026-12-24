(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const yl="171",Yu=0,ah=1,Xu=2,jd=1,Ju=2,li=3,Ni=0,$e=1,Sn=2,Pi=0,Xs=1,Cc=2,ch=3,lh=4,Ku=5,ts=100,$u=101,Zu=102,ju=103,tf=104,ef=200,nf=201,sf=202,rf=203,Ic=204,Mc=205,of=206,af=207,cf=208,lf=209,hf=210,df=211,Af=212,uf=213,ff=214,Sc=0,wc=1,bc=2,Zs=3,Bc=4,Tc=5,Rc=6,Dc=7,tA=0,pf=1,gf=2,Ui=0,mf=1,Ef=2,_f=3,eA=4,xf=5,vf=6,yf=7,nA=300,as=301,js=302,Lc=303,Pc=304,fa=306,tr=1e3,Ri=1001,Uc=1002,dn=1003,Cf=1004,so=1005,ln=1006,Sa=1007,Gn=1008,ke=1009,iA=1010,sA=1011,Or=1012,Cl=1013,cs=1014,on=1015,zn=1016,Il=1017,Ml=1018,er=1020,rA=35902,oA=1021,aA=1022,ze=1023,cA=1024,lA=1025,Js=1026,nr=1027,ui=1028,Sl=1029,ns=1030,wl=1031,bl=1033,Wo=33776,Rr=33777,qo=33778,Dr=33779,Ko=35840,Fc=35841,$o=35842,Qc=35843,Zo=36196,jo=37492,ta=37496,Gr=37808,Nc=37809,kc=37810,Oc=37811,zr=37812,Gc=37813,zc=37814,Hc=37815,Vc=37816,Wc=37817,qc=37818,Yc=37819,Xc=37820,Jc=37821,Lr=36492,Kc=36494,ea=36495,hA=36283,$c=36284,Zc=36285,jc=36286,If=3200,Mf=3201,Bl=0,Sf=1,Yn="",Te="srgb",ls="srgb-linear",na="linear",fe="srgb",gs=7680,hh=519,wf=512,bf=513,Bf=514,dA=515,Tf=516,Rf=517,Df=518,Lf=519,tl=35044,dh="300 es",fi=2e3,ia=2001;class ar{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],wa=Math.PI/180,el=180/Math.PI;function mi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(qe[i&255]+qe[i>>8&255]+qe[i>>16&255]+qe[i>>24&255]+"-"+qe[t&255]+qe[t>>8&255]+"-"+qe[t>>16&15|64]+qe[t>>24&255]+"-"+qe[e&63|128]+qe[e>>8&255]+"-"+qe[e>>16&255]+qe[e>>24&255]+qe[n&255]+qe[n>>8&255]+qe[n>>16&255]+qe[n>>24&255]).toLowerCase()}function Kt(i,t,e){return Math.max(t,Math.min(e,i))}function Pf(i,t){return(i%t+t)%t}function ba(i,t,e){return(1-e)*i+e*t}function Xn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function pe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,n,s,r,o,a,c,l){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],u=n[2],A=n[5],f=n[8],m=s[0],g=s[3],p=s[6],C=s[1],v=s[4],E=s[7],S=s[2],w=s[5],B=s[8];return r[0]=o*m+a*C+c*S,r[3]=o*g+a*v+c*w,r[6]=o*p+a*E+c*B,r[1]=l*m+h*C+d*S,r[4]=l*g+h*v+d*w,r[7]=l*p+h*E+d*B,r[2]=u*m+A*C+f*S,r[5]=u*g+A*v+f*w,r[8]=u*p+A*E+f*B,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,A=l*r-o*c,f=e*d+n*u+s*A;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/f;return t[0]=d*m,t[1]=(s*l-h*n)*m,t[2]=(a*n-s*o)*m,t[3]=u*m,t[4]=(h*e-s*c)*m,t[5]=(s*r-a*e)*m,t[6]=A*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ba=new Wt;function AA(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function sa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Uf(){const i=sa("canvas");return i.style.display="block",i}const Ah={};function Fs(i){i in Ah||(Ah[i]=!0,console.warn(i))}function Ff(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Qf(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Nf(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const uh=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),fh=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kf(){const i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===fe&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===fe&&(s.r=Ks(s.r),s.g=Ks(s.g),s.b=Ks(s.b))),s},fromWorkingColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},toWorkingColorSpace:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?na:this.spaces[s].transfer},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:t,whitePoint:n,transfer:na,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Te},outputColorSpaceConfig:{drawingBufferColorSpace:Te}},[Te]:{primaries:t,whitePoint:n,transfer:fe,toXYZ:uh,fromXYZ:fh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Te}}}),i}const se=kf();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ks(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let ms;class Of{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ms===void 0&&(ms=sa("canvas")),ms.width=t.width,ms.height=t.height;const n=ms.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ms}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=sa("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ei(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Ei(e[n]/255)*255):e[n]=Ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gf=0;class uA{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=mi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Ta(s[o].image)):r.push(Ta(s[o]))}else r=Ta(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ta(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Of.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zf=0;class He extends ar{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Ri,s=Ri,r=ln,o=Gn,a=ze,c=ke,l=He.DEFAULT_ANISOTROPY,h=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=mi(),this.name="",this.source=new uA(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nA)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case tr:t.x=t.x-Math.floor(t.x);break;case Ri:t.x=t.x<0?0:1;break;case Uc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case tr:t.y=t.y-Math.floor(t.y);break;case Ri:t.y=t.y<0?0:1;break;case Uc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=nA;He.DEFAULT_ANISOTROPY=1;class re{constructor(t=0,e=0,n=0,s=1){re.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],A=c[5],f=c[9],m=c[2],g=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-m)<.01&&Math.abs(f-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+m)<.1&&Math.abs(f+g)<.1&&Math.abs(l+A+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const v=(l+1)/2,E=(A+1)/2,S=(p+1)/2,w=(h+u)/4,B=(d+m)/4,R=(f+g)/4;return v>E&&v>S?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=w/n,r=B/n):E>S?E<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(E),n=w/s,r=R/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=B/r,s=R/r),this.set(n,s,r,e),this}let C=Math.sqrt((g-f)*(g-f)+(d-m)*(d-m)+(u-h)*(u-h));return Math.abs(C)<.001&&(C=1),this.x=(g-f)/C,this.y=(d-m)/C,this.z=(u-h)/C,this.w=Math.acos((l+A+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this.w=Kt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this.w=Kt(this.w,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hf extends ar{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new re(0,0,t,e),this.scissorTest=!1,this.viewport=new re(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ln,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new uA(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class hs extends Hf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class fA extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class pA extends He{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class us{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3];const u=r[o+0],A=r[o+1],f=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=A,t[e+2]=f,t[e+3]=m;return}if(d!==m||c!==u||l!==A||h!==f){let g=1-a;const p=c*u+l*A+h*f+d*m,C=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){const S=Math.sqrt(v),w=Math.atan2(S,p*C);g=Math.sin(g*w)/S,a=Math.sin(a*w)/S}const E=a*C;if(c=c*g+u*E,l=l*g+A*E,h=h*g+f*E,d=d*g+m*E,g===1-a){const S=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=S,l*=S,h*=S,d*=S}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],u=r[o+1],A=r[o+2],f=r[o+3];return t[e]=a*f+h*d+c*A-l*u,t[e+1]=c*f+h*u+l*d-a*A,t[e+2]=l*f+h*A+a*u-c*d,t[e+3]=h*f-a*d-c*u-l*A,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),u=c(n/2),A=c(s/2),f=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*A*f,this._y=l*A*d-u*h*f,this._z=l*h*f+u*A*d,this._w=l*h*d-u*A*f;break;case"YXZ":this._x=u*h*d+l*A*f,this._y=l*A*d-u*h*f,this._z=l*h*f-u*A*d,this._w=l*h*d+u*A*f;break;case"ZXY":this._x=u*h*d-l*A*f,this._y=l*A*d+u*h*f,this._z=l*h*f+u*A*d,this._w=l*h*d-u*A*f;break;case"ZYX":this._x=u*h*d-l*A*f,this._y=l*A*d+u*h*f,this._z=l*h*f-u*A*d,this._w=l*h*d+u*A*f;break;case"YZX":this._x=u*h*d+l*A*f,this._y=l*A*d+u*h*f,this._z=l*h*f-u*A*d,this._w=l*h*d-u*A*f;break;case"XZY":this._x=u*h*d-l*A*f,this._y=l*A*d-u*h*f,this._z=l*h*f+u*A*d,this._w=l*h*d+u*A*f;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=n+a+d;if(u>0){const A=.5/Math.sqrt(u+1);this._w=.25/A,this._x=(h-c)*A,this._y=(r-l)*A,this._z=(o-s)*A}else if(n>a&&n>d){const A=2*Math.sqrt(1+n-a-d);this._w=(h-c)/A,this._x=.25*A,this._y=(s+o)/A,this._z=(r+l)/A}else if(a>d){const A=2*Math.sqrt(1+a-n-d);this._w=(r-l)/A,this._x=(s+o)/A,this._y=.25*A,this._z=(c+h)/A}else{const A=2*Math.sqrt(1+d-n-a);this._w=(o-s)/A,this._x=(r+l)/A,this._y=(c+h)/A,this._z=.25*A}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Kt(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const A=1-e;return this._w=A*o+e*this._w,this._x=A*n+e*this._x,this._y=A*s+e*this._y,this._z=A*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=n*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ph.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ph.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Kt(this.x,t.x,e.x),this.y=Kt(this.y,t.y,e.y),this.z=Kt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Kt(this.x,t,e),this.y=Kt(this.y,t,e),this.z=Kt(this.z,t,e),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Kt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ra.copy(this).projectOnVector(t),this.sub(Ra)}reflect(t){return this.sub(Ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Kt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ra=new T,ph=new us;class fs{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ln.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ln.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Ln.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Ln):Ln.fromBufferAttribute(r,o),Ln.applyMatrix4(t.matrixWorld),this.expandByPoint(Ln);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ro.copy(n.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ln),Ln.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ur),oo.subVectors(this.max,ur),Es.subVectors(t.a,ur),_s.subVectors(t.b,ur),xs.subVectors(t.c,ur),vi.subVectors(_s,Es),yi.subVectors(xs,_s),Vi.subVectors(Es,xs);let e=[0,-vi.z,vi.y,0,-yi.z,yi.y,0,-Vi.z,Vi.y,vi.z,0,-vi.x,yi.z,0,-yi.x,Vi.z,0,-Vi.x,-vi.y,vi.x,0,-yi.y,yi.x,0,-Vi.y,Vi.x,0];return!Da(e,Es,_s,xs,oo)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Es,_s,xs,oo))?!1:(ao.crossVectors(vi,yi),e=[ao.x,ao.y,ao.z],Da(e,Es,_s,xs,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ln).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ln).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ei=[new T,new T,new T,new T,new T,new T,new T,new T],Ln=new T,ro=new fs,Es=new T,_s=new T,xs=new T,vi=new T,yi=new T,Vi=new T,ur=new T,oo=new T,ao=new T,Wi=new T;function Da(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Wi.fromArray(i,r);const a=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),c=t.dot(Wi),l=e.dot(Wi),h=n.dot(Wi);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const Vf=new fs,fr=new T,La=new T;class cr{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Vf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;fr.subVectors(t,this.center);const e=fr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(fr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(fr.copy(t.center).add(La)),this.expandByPoint(fr.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ni=new T,Pa=new T,co=new T,Ci=new T,Ua=new T,lo=new T,Fa=new T;class gA{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Pa.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),Ci.copy(this.origin).sub(Pa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(co),a=Ci.dot(this.direction),c=-Ci.dot(co),l=Ci.lengthSq(),h=Math.abs(1-o*o);let d,u,A,f;if(h>0)if(d=o*c-a,u=o*a-c,f=r*h,d>=0)if(u>=-f)if(u<=f){const m=1/h;d*=m,u*=m,A=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),A=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),A=-d*d+u*(u+2*c)+l;else u<=-f?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),A=-d*d+u*(u+2*c)+l):u<=f?(d=0,u=Math.min(Math.max(-r,-c),r),A=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),A=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),A=-d*d+u*(u+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Pa).addScaledVector(co,u),A}intersectSphere(t,e){ni.subVectors(t.center,this.origin);const n=ni.dot(this.direction),s=ni.dot(ni)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(n=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(n=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,n,s,r){Ua.subVectors(e,t),lo.subVectors(n,t),Fa.crossVectors(Ua,lo);let o=this.direction.dot(Fa),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ci.subVectors(this.origin,t);const c=a*this.direction.dot(lo.crossVectors(Ci,lo));if(c<0)return null;const l=a*this.direction.dot(Ua.cross(Ci));if(l<0||c+l>o)return null;const h=-a*Ci.dot(Fa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,n,s,r,o,a,c,l,h,d,u,A,f,m,g){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,u,A,f,m,g)}set(t,e,n,s,r,o,a,c,l,h,d,u,A,f,m,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=A,p[7]=f,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/vs.setFromMatrixColumn(t,0).length(),r=1/vs.setFromMatrixColumn(t,1).length(),o=1/vs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,A=o*d,f=a*h,m=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=A+f*l,e[5]=u-m*l,e[9]=-a*c,e[2]=m-u*l,e[6]=f+A*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,A=c*d,f=l*h,m=l*d;e[0]=u+m*a,e[4]=f*a-A,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=A*a-f,e[6]=m+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,A=c*d,f=l*h,m=l*d;e[0]=u-m*a,e[4]=-o*d,e[8]=f+A*a,e[1]=A+f*a,e[5]=o*h,e[9]=m-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,A=o*d,f=a*h,m=a*d;e[0]=c*h,e[4]=f*l-A,e[8]=u*l+m,e[1]=c*d,e[5]=m*l+u,e[9]=A*l-f,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,A=o*l,f=a*c,m=a*l;e[0]=c*h,e[4]=m-u*d,e[8]=f*d+A,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=A*d+f,e[10]=u-m*d}else if(t.order==="XZY"){const u=o*c,A=o*l,f=a*c,m=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+m,e[5]=o*h,e[9]=A*d-f,e[2]=f*d-A,e[6]=a*h,e[10]=m*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,qf)}lookAt(t,e,n){const s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Ii.crossVectors(n,un),Ii.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Ii.crossVectors(n,un)),Ii.normalize(),ho.crossVectors(un,Ii),s[0]=Ii.x,s[4]=ho.x,s[8]=un.x,s[1]=Ii.y,s[5]=ho.y,s[9]=un.y,s[2]=Ii.z,s[6]=ho.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],u=n[9],A=n[13],f=n[2],m=n[6],g=n[10],p=n[14],C=n[3],v=n[7],E=n[11],S=n[15],w=s[0],B=s[4],R=s[8],I=s[12],_=s[1],L=s[5],W=s[9],G=s[13],q=s[2],O=s[6],P=s[10],U=s[14],F=s[3],K=s[7],ct=s[11],lt=s[15];return r[0]=o*w+a*_+c*q+l*F,r[4]=o*B+a*L+c*O+l*K,r[8]=o*R+a*W+c*P+l*ct,r[12]=o*I+a*G+c*U+l*lt,r[1]=h*w+d*_+u*q+A*F,r[5]=h*B+d*L+u*O+A*K,r[9]=h*R+d*W+u*P+A*ct,r[13]=h*I+d*G+u*U+A*lt,r[2]=f*w+m*_+g*q+p*F,r[6]=f*B+m*L+g*O+p*K,r[10]=f*R+m*W+g*P+p*ct,r[14]=f*I+m*G+g*U+p*lt,r[3]=C*w+v*_+E*q+S*F,r[7]=C*B+v*L+E*O+S*K,r[11]=C*R+v*W+E*P+S*ct,r[15]=C*I+v*G+E*U+S*lt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],A=t[14],f=t[3],m=t[7],g=t[11],p=t[15];return f*(+r*c*d-s*l*d-r*a*u+n*l*u+s*a*A-n*c*A)+m*(+e*c*A-e*l*u+r*o*u-s*o*A+s*l*h-r*c*h)+g*(+e*l*d-e*a*A-r*o*d+n*o*A+r*a*h-n*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*o*d-n*o*u+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],A=t[11],f=t[12],m=t[13],g=t[14],p=t[15],C=d*g*l-m*u*l+m*c*A-a*g*A-d*c*p+a*u*p,v=f*u*l-h*g*l-f*c*A+o*g*A+h*c*p-o*u*p,E=h*m*l-f*d*l+f*a*A-o*m*A-h*a*p+o*d*p,S=f*d*c-h*m*c-f*a*u+o*m*u+h*a*g-o*d*g,w=e*C+n*v+s*E+r*S;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/w;return t[0]=C*B,t[1]=(m*u*r-d*g*r-m*s*A+n*g*A+d*s*p-n*u*p)*B,t[2]=(a*g*r-m*c*r+m*s*l-n*g*l-a*s*p+n*c*p)*B,t[3]=(d*c*r-a*u*r-d*s*l+n*u*l+a*s*A-n*c*A)*B,t[4]=v*B,t[5]=(h*g*r-f*u*r+f*s*A-e*g*A-h*s*p+e*u*p)*B,t[6]=(f*c*r-o*g*r-f*s*l+e*g*l+o*s*p-e*c*p)*B,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*A+e*c*A)*B,t[8]=E*B,t[9]=(f*d*r-h*m*r-f*n*A+e*m*A+h*n*p-e*d*p)*B,t[10]=(o*m*r-f*a*r+f*n*l-e*m*l-o*n*p+e*a*p)*B,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*A-e*a*A)*B,t[12]=S*B,t[13]=(h*m*s-f*d*s+f*n*u-e*m*u-h*n*g+e*d*g)*B,t[14]=(f*a*s-o*m*s-f*n*c+e*m*c+o*n*g-e*a*g)*B,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*u+e*a*u)*B,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,A=r*h,f=r*d,m=o*h,g=o*d,p=a*d,C=c*l,v=c*h,E=c*d,S=n.x,w=n.y,B=n.z;return s[0]=(1-(m+p))*S,s[1]=(A+E)*S,s[2]=(f-v)*S,s[3]=0,s[4]=(A-E)*w,s[5]=(1-(u+p))*w,s[6]=(g+C)*w,s[7]=0,s[8]=(f+v)*B,s[9]=(g-C)*B,s[10]=(1-(u+m))*B,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=vs.set(s[0],s[1],s[2]).length();const o=vs.set(s[4],s[5],s[6]).length(),a=vs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Pn.copy(this);const l=1/r,h=1/o,d=1/a;return Pn.elements[0]*=l,Pn.elements[1]*=l,Pn.elements[2]*=l,Pn.elements[4]*=h,Pn.elements[5]*=h,Pn.elements[6]*=h,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=fi){const c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),u=(n+s)/(n-s);let A,f;if(a===fi)A=-(o+r)/(o-r),f=-2*o*r/(o-r);else if(a===ia)A=-o/(o-r),f=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=A,c[14]=f,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=fi){const c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),u=(e+t)*l,A=(n+s)*h;let f,m;if(a===fi)f=(o+r)*d,m=-2*d;else if(a===ia)f=r*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-A,c[2]=0,c[6]=0,c[10]=m,c[14]=-f,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const vs=new T,Pn=new oe,Wf=new T(0,0,0),qf=new T(1,1,1),Ii=new T,ho=new T,un=new T,gh=new oe,mh=new us;class Bn{constructor(t=0,e=0,n=0,s=Bn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],A=s[10];switch(e){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,A),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,A),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,A),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Kt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,A),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,A));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,A),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return gh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(gh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return mh.setFromEuler(this),this.setFromQuaternion(mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bn.DEFAULT_ORDER="XYZ";class mA{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Yf=0;const Eh=new T,ys=new us,ii=new oe,Ao=new T,pr=new T,Xf=new T,Jf=new us,_h=new T(1,0,0),xh=new T(0,1,0),vh=new T(0,0,1),yh={type:"added"},Kf={type:"removed"},Cs={type:"childadded",child:null},Qa={type:"childremoved",child:null};class Pe extends ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=mi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Pe.DEFAULT_UP.clone();const t=new T,e=new Bn,n=new us,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Wt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Pe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mA,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(_h,t)}rotateY(t){return this.rotateOnAxis(xh,t)}rotateZ(t){return this.rotateOnAxis(vh,t)}translateOnAxis(t,e){return Eh.copy(t).applyQuaternion(this.quaternion),this.position.add(Eh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_h,t)}translateY(t){return this.translateOnAxis(xh,t)}translateZ(t){return this.translateOnAxis(vh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ao.copy(t):Ao.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),pr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(pr,Ao,this.up):ii.lookAt(Ao,pr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ii),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Kf),Qa.child=t,this.dispatchEvent(Qa),Qa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yh),Cs.child=t,this.dispatchEvent(Cs),Cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,t,Xf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pr,Jf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),A=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),u.length>0&&(n.skeletons=u),A.length>0&&(n.animations=A),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}Pe.DEFAULT_UP=new T(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new T,si=new T,Na=new T,ri=new T,Is=new T,Ms=new T,Ch=new T,ka=new T,Oa=new T,Ga=new T,za=new re,Ha=new re,Va=new re;class wn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),si.subVectors(n,e),Na.subVectors(t,e);const o=Un.dot(Un),a=Un.dot(si),c=Un.dot(Na),l=si.dot(si),h=si.dot(Na),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,A=(l*c-a*h)*u,f=(o*h-a*c)*u;return r.set(1-A-f,f,A)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,ri.x),c.addScaledVector(o,ri.y),c.addScaledVector(a,ri.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return za.setScalar(0),Ha.setScalar(0),Va.setScalar(0),za.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),Va.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(za,r.x),o.addScaledVector(Ha,r.y),o.addScaledVector(Va,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),si.subVectors(t,e),Un.cross(si).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Un.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Is.subVectors(s,n),Ms.subVectors(r,n),ka.subVectors(t,n);const c=Is.dot(ka),l=Ms.dot(ka);if(c<=0&&l<=0)return e.copy(n);Oa.subVectors(t,s);const h=Is.dot(Oa),d=Ms.dot(Oa);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Is,o);Ga.subVectors(t,r);const A=Is.dot(Ga),f=Ms.dot(Ga);if(f>=0&&A<=f)return e.copy(r);const m=A*l-c*f;if(m<=0&&l>=0&&f<=0)return a=l/(l-f),e.copy(n).addScaledVector(Ms,a);const g=h*f-A*d;if(g<=0&&d-h>=0&&A-f>=0)return Ch.subVectors(r,s),a=(d-h)/(d-h+(A-f)),e.copy(s).addScaledVector(Ch,a);const p=1/(g+m+u);return o=m*p,a=u*p,e.copy(n).addScaledVector(Is,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const EA={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},uo={h:0,s:0,l:0};function Wa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Te){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,se.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=se.workingColorSpace){return this.r=t,this.g=e,this.b=n,se.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=se.workingColorSpace){if(t=Pf(t,1),e=Kt(e,0,1),n=Kt(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Wa(o,r,t+1/3),this.g=Wa(o,r,t),this.b=Wa(o,r,t-1/3)}return se.toWorkingColorSpace(this,s),this}setStyle(t,e=Te){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Te){const n=EA[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ei(t.r),this.g=Ei(t.g),this.b=Ei(t.b),this}copyLinearToSRGB(t){return this.r=Ks(t.r),this.g=Ks(t.g),this.b=Ks(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Te){return se.fromWorkingColorSpace(Ye.copy(this),t),Math.round(Kt(Ye.r*255,0,255))*65536+Math.round(Kt(Ye.g*255,0,255))*256+Math.round(Kt(Ye.b*255,0,255))}getHexString(t=Te){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=se.workingColorSpace){se.fromWorkingColorSpace(Ye.copy(this),e);const n=Ye.r,s=Ye.g,r=Ye.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=se.workingColorSpace){return se.fromWorkingColorSpace(Ye.copy(this),e),t.r=Ye.r,t.g=Ye.g,t.b=Ye.b,t}getStyle(t=Te){se.fromWorkingColorSpace(Ye.copy(this),t);const e=Ye.r,n=Ye.g,s=Ye.b;return t!==Te?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(uo);const n=ba(Mi.h,uo.h,e),s=ba(Mi.s,uo.s,e),r=ba(Mi.l,uo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ye=new Ut;Ut.NAMES=EA;let $f=0;class Oi extends ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=mi(),this.name="",this.type="Material",this.blending=Xs,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ic,this.blendDst=Mc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=Zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gs,this.stencilZFail=gs,this.stencilZPass=gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ic&&(n.blendSrc=this.blendSrc),this.blendDst!==Mc&&(n.blendDst=this.blendDst),this.blendEquation!==ts&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Zs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==gs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==gs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==gs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class _i extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=tA,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new T,fo=new nt;class Se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tl,this.updateRanges=[],this.gpuType=on,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)fo.fromBufferAttribute(this,e),fo.applyMatrix3(t),this.setXY(e,fo.x,fo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xn(e,this.array)),e}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xn(e,this.array)),e}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xn(e,this.array)),e}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tl&&(t.usage=this.usage),t}}class _A extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class xA extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ae extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Zf=0;const vn=new oe,qa=new Pe,Ss=new T,fn=new fs,gr=new fs,Ne=new T;class Qe extends ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=mi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(AA(t)?xA:_A)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Wt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return vn.makeRotationFromQuaternion(t),this.applyMatrix4(vn),this}rotateX(t){return vn.makeRotationX(t),this.applyMatrix4(vn),this}rotateY(t){return vn.makeRotationY(t),this.applyMatrix4(vn),this}rotateZ(t){return vn.makeRotationZ(t),this.applyMatrix4(vn),this}translate(t,e,n){return vn.makeTranslation(t,e,n),this.applyMatrix4(vn),this}scale(t,e,n){return vn.makeScale(t,e,n),this.applyMatrix4(vn),this}lookAt(t){return qa.lookAt(t),qa.updateMatrix(),this.applyMatrix4(qa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ae(n,3))}else{const n=Math.min(t.length,e.count);for(let s=0;s<n;s++){const r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new fs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new cr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Ne.addVectors(fn.min,gr.min),fn.expandByPoint(Ne),Ne.addVectors(fn.max,gr.max),fn.expandByPoint(Ne)):(fn.expandByPoint(gr.min),fn.expandByPoint(gr.max))}fn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Ne.fromBufferAttribute(a,l),c&&(Ss.fromBufferAttribute(t,l),Ne.add(Ss)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new T,c[R]=new T;const l=new T,h=new T,d=new T,u=new nt,A=new nt,f=new nt,m=new T,g=new T;function p(R,I,_){l.fromBufferAttribute(n,R),h.fromBufferAttribute(n,I),d.fromBufferAttribute(n,_),u.fromBufferAttribute(r,R),A.fromBufferAttribute(r,I),f.fromBufferAttribute(r,_),h.sub(l),d.sub(l),A.sub(u),f.sub(u);const L=1/(A.x*f.y-f.x*A.y);isFinite(L)&&(m.copy(h).multiplyScalar(f.y).addScaledVector(d,-A.y).multiplyScalar(L),g.copy(d).multiplyScalar(A.x).addScaledVector(h,-f.x).multiplyScalar(L),a[R].add(m),a[I].add(m),a[_].add(m),c[R].add(g),c[I].add(g),c[_].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let R=0,I=C.length;R<I;++R){const _=C[R],L=_.start,W=_.count;for(let G=L,q=L+W;G<q;G+=3)p(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const v=new T,E=new T,S=new T,w=new T;function B(R){S.fromBufferAttribute(s,R),w.copy(S);const I=a[R];v.copy(I),v.sub(S.multiplyScalar(S.dot(I))).normalize(),E.crossVectors(w,I);const L=E.dot(c[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,L)}for(let R=0,I=C.length;R<I;++R){const _=C[R],L=_.start,W=_.count;for(let G=L,q=L+W;G<q;G+=3)B(t.getX(G+0)),B(t.getX(G+1)),B(t.getX(G+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let u=0,A=n.count;u<A;u++)n.setXYZ(u,0,0,0);const s=new T,r=new T,o=new T,a=new T,c=new T,l=new T,h=new T,d=new T;if(t)for(let u=0,A=t.count;u<A;u+=3){const f=t.getX(u+0),m=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,f),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let u=0,A=e.count;u<A;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let A=0,f=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?A=c[m]*a.data.stride+a.offset:A=c[m]*h;for(let p=0;p<h;p++)u[f++]=l[A++]}return new Se(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Qe,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],A=t(u,n);c.push(A)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const A=l[d];h.push(A.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,A=d.length;u<A;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Ih=new oe,qi=new gA,po=new cr,Mh=new T,go=new T,mo=new T,Eo=new T,Ya=new T,_o=new T,Sh=new T,xo=new T;class zt extends Pe{constructor(t=new Qe,e=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){_o.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(Ya.fromBufferAttribute(d,t),o?_o.addScaledVector(Ya,h):_o.addScaledVector(Ya.sub(e),h))}e.add(_o)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),po.copy(n.boundingSphere),po.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(po.containsPoint(qi.origin)===!1&&(qi.intersectSphere(po,Mh)===null||qi.origin.distanceToSquared(Mh)>(t.far-t.near)**2))&&(Ih.copy(r).invert(),qi.copy(t.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,A=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,m=u.length;f<m;f++){const g=u[f],p=o[g.materialIndex],C=Math.max(g.start,A.start),v=Math.min(a.count,Math.min(g.start+g.count,A.start+A.count));for(let E=C,S=v;E<S;E+=3){const w=a.getX(E),B=a.getX(E+1),R=a.getX(E+2);s=vo(this,p,t,n,l,h,d,w,B,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const f=Math.max(0,A.start),m=Math.min(a.count,A.start+A.count);for(let g=f,p=m;g<p;g+=3){const C=a.getX(g),v=a.getX(g+1),E=a.getX(g+2);s=vo(this,o,t,n,l,h,d,C,v,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let f=0,m=u.length;f<m;f++){const g=u[f],p=o[g.materialIndex],C=Math.max(g.start,A.start),v=Math.min(c.count,Math.min(g.start+g.count,A.start+A.count));for(let E=C,S=v;E<S;E+=3){const w=E,B=E+1,R=E+2;s=vo(this,p,t,n,l,h,d,w,B,R),s&&(s.faceIndex=Math.floor(E/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const f=Math.max(0,A.start),m=Math.min(c.count,A.start+A.count);for(let g=f,p=m;g<p;g+=3){const C=g,v=g+1,E=g+2;s=vo(this,o,t,n,l,h,d,C,v,E),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function jf(i,t,e,n,s,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===Ni,a),c===null)return null;xo.copy(a),xo.applyMatrix4(i.matrixWorld);const l=e.ray.origin.distanceTo(xo);return l<e.near||l>e.far?null:{distance:l,point:xo.clone(),object:i}}function vo(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,go),i.getVertexPosition(c,mo),i.getVertexPosition(l,Eo);const h=jf(i,t,e,n,go,mo,Eo,Sh);if(h){const d=new T;wn.getBarycoord(Sh,go,mo,Eo,d),s&&(h.uv=wn.getInterpolatedAttribute(s,a,c,l,d,new nt)),r&&(h.uv1=wn.getInterpolatedAttribute(r,a,c,l,d,new nt)),o&&(h.normal=wn.getInterpolatedAttribute(o,a,c,l,d,new T),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new T,materialIndex:0};wn.getNormal(go,mo,Eo,u.normal),h.face=u,h.barycoord=d}return h}class En extends Qe{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,A=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new ae(l,3)),this.setAttribute("normal",new ae(h,3)),this.setAttribute("uv",new ae(d,2));function f(m,g,p,C,v,E,S,w,B,R,I){const _=E/B,L=S/R,W=E/2,G=S/2,q=w/2,O=B+1,P=R+1;let U=0,F=0;const K=new T;for(let ct=0;ct<P;ct++){const lt=ct*L-G;for(let Tt=0;Tt<O;Tt++){const Jt=Tt*_-W;K[m]=Jt*C,K[g]=lt*v,K[p]=q,l.push(K.x,K.y,K.z),K[m]=0,K[g]=0,K[p]=w>0?1:-1,h.push(K.x,K.y,K.z),d.push(Tt/B),d.push(1-ct/R),U+=1}}for(let ct=0;ct<R;ct++)for(let lt=0;lt<B;lt++){const Tt=u+lt+O*ct,Jt=u+lt+O*(ct+1),X=u+(lt+1)+O*(ct+1),at=u+(lt+1)+O*ct;c.push(Tt,Jt,at),c.push(Jt,X,at),F+=6}a.addGroup(A,F,I),A+=F,u+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new En(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ir(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function nn(i){const t={};for(let e=0;e<i.length;e++){const n=ir(i[e]);for(const s in n)t[s]=n[s]}return t}function tp(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function vA(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:se.workingColorSpace}const yA={clone:ir,merge:nn};var ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Hn extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ir(t.uniforms),this.uniformsGroups=tp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class CA extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Si=new T,wh=new nt,bh=new nt;class mn extends CA{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=el*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return el*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Si.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Si.x,Si.y).multiplyScalar(-t/Si.z),Si.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Si.x,Si.y).multiplyScalar(-t/Si.z)}getViewSize(t,e){return this.getViewBounds(t,wh,bh),e.subVectors(bh,wh)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(wa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ws=-90,bs=1;class ip extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(ws,bs,t,e);s.layers=this.layers,this.add(s);const r=new mn(ws,bs,t,e);r.layers=this.layers,this.add(r);const o=new mn(ws,bs,t,e);o.layers=this.layers,this.add(o);const a=new mn(ws,bs,t,e);a.layers=this.layers,this.add(a);const c=new mn(ws,bs,t,e);c.layers=this.layers,this.add(c);const l=new mn(ws,bs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===fi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ia)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),A=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,u,A),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}}class IA extends He{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:as,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class sp extends hs{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new IA(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ln}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new En(5,5,5),r=new Hn({name:"CubemapFromEquirect",uniforms:ir(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Pi});r.uniforms.tEquirect.value=e;const o=new zt(s,r),a=e.minFilter;return e.minFilter===Gn&&(e.minFilter=ln),new ip(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}class Tl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ut(t),this.near=e,this.far=n}clone(){return new Tl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class rp extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class op{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=tl,this.updateRanges=[],this.version=0,this.uuid=mi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=mi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const je=new T;class ra{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyMatrix4(t),this.setXYZ(e,je.x,je.y,je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.applyNormalMatrix(t),this.setXYZ(e,je.x,je.y,je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)je.fromBufferAttribute(this,e),je.transformDirection(t),this.setXYZ(e,je.x,je.y,je.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Xn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=pe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=pe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Xn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Xn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Xn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Xn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=pe(e,this.array),n=pe(n,this.array),s=pe(s,this.array),r=pe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ra(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class is extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Bs;const mr=new T,Ts=new T,Rs=new T,Ds=new nt,Er=new nt,MA=new oe,yo=new T,_r=new T,Co=new T,Bh=new nt,Xa=new nt,Th=new nt;class Gs extends Pe{constructor(t=new is){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new Qe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new op(e,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new ra(n,3,0,!1)),Bs.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=Bs,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),MA.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Rs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-Rs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Io(yo.set(-.5,-.5,0),Rs,o,Ts,s,r),Io(_r.set(.5,-.5,0),Rs,o,Ts,s,r),Io(Co.set(.5,.5,0),Rs,o,Ts,s,r),Bh.set(0,0),Xa.set(1,0),Th.set(1,1);let a=t.ray.intersectTriangle(yo,_r,Co,!1,mr);if(a===null&&(Io(_r.set(-.5,.5,0),Rs,o,Ts,s,r),Xa.set(0,1),a=t.ray.intersectTriangle(yo,Co,_r,!1,mr),a===null))return;const c=t.ray.origin.distanceTo(mr);c<t.near||c>t.far||e.push({distance:c,point:mr.clone(),uv:wn.getInterpolation(mr,yo,_r,Co,Bh,Xa,Th,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Io(i,t,e,n,s,r){Ds.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Er.x=r*Ds.x-s*Ds.y,Er.y=s*Ds.x+r*Ds.y):Er.copy(Ds),i.copy(t),i.x+=Er.x,i.y+=Er.y,i.applyMatrix4(MA)}class Rl extends He{constructor(t=null,e=1,n=1,s,r,o,a,c,l=dn,h=dn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rh extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Ls=new oe,Dh=new oe,Mo=[],Lh=new fs,ap=new oe,xr=new zt,vr=new cr;class Ph extends zt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ap)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new fs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),Lh.copy(t.boundingBox).applyMatrix4(Ls),this.boundingBox.union(Lh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new cr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ls),vr.copy(t.boundingSphere).applyMatrix4(Ls),this.boundingSphere.union(vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vr.copy(this.boundingSphere),vr.applyMatrix4(n),t.ray.intersectsSphere(vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ls),Dh.multiplyMatrices(n,Ls),xr.matrixWorld=Dh,xr.raycast(t,Mo);for(let o=0,a=Mo.length;o<a;o++){const c=Mo[o];c.instanceId=r,c.object=this,e.push(c)}Mo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rl(new Float32Array(s*this.count),s,this.count,ui,on));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const Ja=new T,cp=new T,lp=new Wt;class $i{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Ja.subVectors(n,e).cross(cp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ja),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||lp.getNormalMatrix(t),s=this.coplanarPoint(Ja).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yi=new cr,So=new T;class Dl{constructor(t=new $i,e=new $i,n=new $i,s=new $i,r=new $i,o=new $i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fi){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],A=s[8],f=s[9],m=s[10],g=s[11],p=s[12],C=s[13],v=s[14],E=s[15];if(n[0].setComponents(c-r,u-l,g-A,E-p).normalize(),n[1].setComponents(c+r,u+l,g+A,E+p).normalize(),n[2].setComponents(c+o,u+h,g+f,E+C).normalize(),n[3].setComponents(c-o,u-h,g-f,E-C).normalize(),n[4].setComponents(c-a,u-d,g-m,E-v).normalize(),e===fi)n[5].setComponents(c+a,u+d,g+m,E+v).normalize();else if(e===ia)n[5].setComponents(a,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){return Yi.center.set(0,0,0),Yi.radius=.7071067811865476,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class SA extends Oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Uh=new oe,nl=new gA,wo=new cr,bo=new T;class hp extends Pe{constructor(t=new Qe,e=new SA){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(s),wo.radius+=r,t.ray.intersectsSphere(wo)===!1)return;Uh.copy(s).invert(),nl.copy(t.ray).applyMatrix4(Uh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),A=Math.min(l.count,o.start+o.count);for(let f=u,m=A;f<m;f++){const g=l.getX(f);bo.fromBufferAttribute(d,g),Fh(bo,g,c,s,t,e,this)}}else{const u=Math.max(0,o.start),A=Math.min(d.count,o.start+o.count);for(let f=u,m=A;f<m;f++)bo.fromBufferAttribute(d,f),Fh(bo,f,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Fh(i,t,e,n,s,r,o){const a=nl.distanceSqToPoint(i);if(a<e){const c=new T;nl.closestPointToPoint(i,c),c.applyMatrix4(n);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ee extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}}class pa extends He{constructor(t,e,n,s,r,o,a,c,l,h,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class dp extends pa{constructor(t,e,n,s,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=s,this.wrapR=Ri,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ap extends pa{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,as),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class lr extends He{constructor(t,e,n,s,r,o,a,c,l){super(t,e,n,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class wA extends He{constructor(t,e,n,s,r,o,a,c,l,h=Js){if(h!==Js&&h!==nr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Js&&(n=cs),n===void 0&&h===nr&&(n=er),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class jn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=n[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);const h=n[s],u=n[s+1]-h,A=(o-h)/u;return(s+A)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new nt:new T);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new T,s=[],r=[],o=[],a=new T,c=new oe;for(let A=0;A<=t;A++){const f=A/t;s[A]=this.getTangentAt(f,new T)}r[0]=new T,o[0]=new T;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),u<=l&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let A=1;A<=t;A++){if(r[A]=r[A-1].clone(),o[A]=o[A-1].clone(),a.crossVectors(s[A-1],s[A]),a.length()>Number.EPSILON){a.normalize();const f=Math.acos(Kt(s[A-1].dot(s[A]),-1,1));r[A].applyMatrix4(c.makeRotationAxis(a,f))}o[A].crossVectors(s[A],r[A])}if(e===!0){let A=Math.acos(Kt(r[0].dot(r[t]),-1,1));A/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(A=-A);for(let f=1;f<=t;f++)r[f].applyMatrix4(c.makeRotationAxis(s[f],A*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Ll extends jn{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new nt){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,A=l-this.aY;c=u*h-A*d+this.aX,l=u*d+A*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class up extends Ll{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pl(){let i=0,t=0,e=0,n=0;function s(r,o,a,c){i=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,A=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,A*=h,s(o,a,u,A)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const Bo=new T,Ka=new Pl,$a=new Pl,Za=new Pl;class Jr extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(Bo.subVectors(s[0],s[1]).add(s[0]),l=Bo);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(Bo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bo),this.curveType==="centripetal"||this.curveType==="chordal"){const A=this.curveType==="chordal"?.5:.25;let f=Math.pow(l.distanceToSquared(d),A),m=Math.pow(d.distanceToSquared(u),A),g=Math.pow(u.distanceToSquared(h),A);m<1e-4&&(m=1),f<1e-4&&(f=m),g<1e-4&&(g=m),Ka.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,f,m,g),$a.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,f,m,g),Za.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,f,m,g)}else this.curveType==="catmullrom"&&(Ka.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),$a.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Za.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return n.set(Ka.calc(c),$a.calc(c),Za.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Qh(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,c=i*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*i+e}function fp(i,t){const e=1-i;return e*e*t}function pp(i,t){return 2*(1-i)*i*t}function gp(i,t){return i*i*t}function Pr(i,t,e,n){return fp(i,t)+pp(i,e)+gp(i,n)}function mp(i,t){const e=1-i;return e*e*e*t}function Ep(i,t){const e=1-i;return 3*e*e*i*t}function _p(i,t){return 3*(1-i)*i*i*t}function xp(i,t){return i*i*i*t}function Ur(i,t,e,n,s){return mp(i,t)+Ep(i,e)+_p(i,n)+xp(i,s)}class bA extends jn{constructor(t=new nt,e=new nt,n=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new nt){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class vp extends jn{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ur(t,s.x,r.x,o.x,a.x),Ur(t,s.y,r.y,o.y,a.y),Ur(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class BA extends jn{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class yp extends jn{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class TA extends jn{constructor(t=new nt,e=new nt,n=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new nt){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class RA extends jn{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Pr(t,s.x,r.x,o.x),Pr(t,s.y,r.y,o.y),Pr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class DA extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Qh(a,c.x,l.x,h.x,d.x),Qh(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new nt().fromArray(s))}return this}}var oa=Object.freeze({__proto__:null,ArcCurve:up,CatmullRomCurve3:Jr,CubicBezierCurve:bA,CubicBezierCurve3:vp,EllipseCurve:Ll,LineCurve:BA,LineCurve3:yp,QuadraticBezierCurve:TA,QuadraticBezierCurve3:RA,SplineCurve:DA});class Cp extends jn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new oa[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=n){const o=s[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const s=t.curves[e];this.curves.push(new oa[s.type]().fromJSON(s))}return this}}class Nh extends Cp{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new BA(this.currentPoint.clone(),new nt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){const r=new TA(this.currentPoint.clone(),new nt(t,e),new nt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){const a=new bA(this.currentPoint.clone(),new nt(t,e),new nt(n,s),new nt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new DA(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,s,r,o,a,c),this}absellipse(t,e,n,s,r,o,a,c){const l=new Ll(t,e,n,s,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Kr extends Qe{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Kt(s,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new T,u=new nt,A=new T,f=new T,m=new T;let g=0,p=0;for(let C=0;C<=t.length-1;C++)switch(C){case 0:g=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,A.x=p*1,A.y=-g,A.z=p*0,m.copy(A),A.normalize(),c.push(A.x,A.y,A.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:g=t[C+1].x-t[C].x,p=t[C+1].y-t[C].y,A.x=p*1,A.y=-g,A.z=p*0,f.copy(A),A.x+=m.x,A.y+=m.y,A.z+=m.z,A.normalize(),c.push(A.x,A.y,A.z),m.copy(f)}for(let C=0;C<=e;C++){const v=n+C*h*s,E=Math.sin(v),S=Math.cos(v);for(let w=0;w<=t.length-1;w++){d.x=t[w].x*E,d.y=t[w].y,d.z=t[w].x*S,o.push(d.x,d.y,d.z),u.x=C/e,u.y=w/(t.length-1),a.push(u.x,u.y);const B=c[3*w+0]*E,R=c[3*w+1],I=c[3*w+0]*S;l.push(B,R,I)}}for(let C=0;C<e;C++)for(let v=0;v<t.length-1;v++){const E=v+C*t.length,S=E,w=E+t.length,B=E+t.length+1,R=E+1;r.push(S,w,R),r.push(B,R,w)}this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("uv",new ae(a,2)),this.setAttribute("normal",new ae(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kr(t.points,t.segments,t.phiStart,t.phiLength)}}class sr extends Qe{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new T,h=new nt;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const A=n+d/e*s;l.x=t*Math.cos(A),l.y=t*Math.sin(A),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ae(o,3)),this.setAttribute("normal",new ae(a,3)),this.setAttribute("uv",new ae(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new sr(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Vn extends Qe{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],A=[];let f=0;const m=[],g=n/2;let p=0;C(),o===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(A,2));function C(){const E=new T,S=new T;let w=0;const B=(e-t)/n;for(let R=0;R<=r;R++){const I=[],_=R/r,L=_*(e-t)+t;for(let W=0;W<=s;W++){const G=W/s,q=G*c+a,O=Math.sin(q),P=Math.cos(q);S.x=L*O,S.y=-_*n+g,S.z=L*P,d.push(S.x,S.y,S.z),E.set(O,B,P).normalize(),u.push(E.x,E.y,E.z),A.push(G,1-_),I.push(f++)}m.push(I)}for(let R=0;R<s;R++)for(let I=0;I<r;I++){const _=m[I][R],L=m[I+1][R],W=m[I+1][R+1],G=m[I][R+1];(t>0||I!==0)&&(h.push(_,L,G),w+=3),(e>0||I!==r-1)&&(h.push(L,W,G),w+=3)}l.addGroup(p,w,0),p+=w}function v(E){const S=f,w=new nt,B=new T;let R=0;const I=E===!0?t:e,_=E===!0?1:-1;for(let W=1;W<=s;W++)d.push(0,g*_,0),u.push(0,_,0),A.push(.5,.5),f++;const L=f;for(let W=0;W<=s;W++){const q=W/s*c+a,O=Math.cos(q),P=Math.sin(q);B.x=I*P,B.y=g*_,B.z=I*O,d.push(B.x,B.y,B.z),u.push(0,_,0),w.x=O*.5+.5,w.y=P*.5*_+.5,A.push(w.x,w.y),f++}for(let W=0;W<s;W++){const G=S+W,q=L+W;E===!0?h.push(q,q+1,G):h.push(q+1,q,G),R+=3}l.addGroup(p,R,E===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vn(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Jn extends Vn{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Jn(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class LA extends Nh{constructor(t){super(t),this.uuid=mi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const s=t.holes[e];this.holes.push(new Nh().fromJSON(s))}return this}}const Ip={triangulate:function(i,t,e=2){const n=t&&t.length,s=n?t[0]*e:i.length;let r=PA(i,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,u,A;if(n&&(r=Bp(i,t,r,e)),i.length>80*e){a=l=i[0],c=h=i[1];for(let f=e;f<s;f+=e)d=i[f],u=i[f+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);A=Math.max(l-a,h-c),A=A!==0?32767/A:0}return Hr(r,o,e,a,c,A,0),o}};function PA(i,t,e,n,s){let r,o;if(s===Op(i,t,e,n)>0)for(r=t;r<e;r+=n)o=kh(r,i[r],i[r+1],o);else for(r=e-n;r>=t;r-=n)o=kh(r,i[r],i[r+1],o);return o&&ga(o,o.next)&&(Wr(o),o=o.next),o}function ds(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(ga(e,e.next)||ye(e.prev,e,e.next)===0)){if(Wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Hr(i,t,e,n,s,r,o){if(!i)return;!o&&r&&Pp(i,n,s,r);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,r?Sp(i,n,s,r):Mp(i)){t.push(c.i/e|0),t.push(i.i/e|0),t.push(l.i/e|0),Wr(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=wp(ds(i),t,e),Hr(i,t,e,n,s,r,2)):o===2&&bp(i,t,e,n,s,r):Hr(ds(i),t,e,n,s,r,1);break}}}function Mp(i){const t=i.prev,e=i,n=i.next;if(ye(t,e,n)>=0)return!1;const s=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,A=a>c?a>l?a:l:c>l?c:l;let f=n.next;for(;f!==t;){if(f.x>=h&&f.x<=u&&f.y>=d&&f.y<=A&&zs(s,a,r,c,o,l,f.x,f.y)&&ye(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Sp(i,t,e,n){const s=i.prev,r=i,o=i.next;if(ye(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,A=a<c?a<l?a:l:c<l?c:l,f=h<d?h<u?h:u:d<u?d:u,m=a>c?a>l?a:l:c>l?c:l,g=h>d?h>u?h:u:d>u?d:u,p=il(A,f,t,e,n),C=il(m,g,t,e,n);let v=i.prevZ,E=i.nextZ;for(;v&&v.z>=p&&E&&E.z<=C;){if(v.x>=A&&v.x<=m&&v.y>=f&&v.y<=g&&v!==s&&v!==o&&zs(a,h,c,d,l,u,v.x,v.y)&&ye(v.prev,v,v.next)>=0||(v=v.prevZ,E.x>=A&&E.x<=m&&E.y>=f&&E.y<=g&&E!==s&&E!==o&&zs(a,h,c,d,l,u,E.x,E.y)&&ye(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;v&&v.z>=p;){if(v.x>=A&&v.x<=m&&v.y>=f&&v.y<=g&&v!==s&&v!==o&&zs(a,h,c,d,l,u,v.x,v.y)&&ye(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;E&&E.z<=C;){if(E.x>=A&&E.x<=m&&E.y>=f&&E.y<=g&&E!==s&&E!==o&&zs(a,h,c,d,l,u,E.x,E.y)&&ye(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function wp(i,t,e){let n=i;do{const s=n.prev,r=n.next.next;!ga(s,r)&&UA(s,n,n.next,r)&&Vr(s,r)&&Vr(r,s)&&(t.push(s.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),Wr(n),Wr(n.next),n=i=r),n=n.next}while(n!==i);return ds(n)}function bp(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qp(o,a)){let c=FA(o,a);o=ds(o,o.next),c=ds(c,c.next),Hr(o,t,e,n,s,r,0),Hr(c,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Bp(i,t,e,n){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:i.length,l=PA(i,a,c,n,!1),l===l.next&&(l.steiner=!0),s.push(Fp(l));for(s.sort(Tp),r=0;r<s.length;r++)e=Rp(s[r],e);return e}function Tp(i,t){return i.x-t.x}function Rp(i,t){const e=Dp(i,t);if(!e)return t;const n=FA(e,i);return ds(n,n.next),ds(e,e.next)}function Dp(i,t){let e=t,n=-1/0,s;const r=i.x,o=i.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>n&&(n=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&zs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),Vr(e,i)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&Lp(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function Lp(i,t){return ye(i.prev,i,t.prev)<0&&ye(t.next,i,i.next)<0}function Pp(i,t,e,n){let s=i;do s.z===0&&(s.z=il(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Up(s)}function Up(i){let t,e,n,s,r,o,a,c,l=1;do{for(e=i,i=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(s=e,e=e.nextZ,a--):(s=n,n=n.nextZ,c--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;e=n}r.nextZ=null,l*=2}while(o>1);return i}function il(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Fp(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function zs(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function Qp(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Np(i,t)&&(Vr(i,t)&&Vr(t,i)&&kp(i,t)&&(ye(i.prev,i,t.prev)||ye(i,t.prev,t))||ga(i,t)&&ye(i.prev,i,i.next)>0&&ye(t.prev,t,t.next)>0)}function ye(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function ga(i,t){return i.x===t.x&&i.y===t.y}function UA(i,t,e,n){const s=Ro(ye(i,t,e)),r=Ro(ye(i,t,n)),o=Ro(ye(e,n,i)),a=Ro(ye(e,n,t));return!!(s!==r&&o!==a||s===0&&To(i,e,t)||r===0&&To(i,n,t)||o===0&&To(e,i,n)||a===0&&To(e,t,n))}function To(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ro(i){return i>0?1:i<0?-1:0}function Np(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&UA(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Vr(i,t){return ye(i.prev,i,i.next)<0?ye(i,t,i.next)>=0&&ye(i,i.prev,t)>=0:ye(i,t,i.prev)<0||ye(i,i.next,t)<0}function kp(i,t){let e=i,n=!1;const s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function FA(i,t){const e=new sl(i.i,i.x,i.y),n=new sl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function kh(i,t,e,n){const s=new sl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Wr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function sl(i,t,e){this.i=i,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Op(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}class Fr{static area(t){const e=t.length;let n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return Fr.area(t)<0}static triangulateShape(t,e){const n=[],s=[],r=[];Oh(t),Gh(n,t);let o=t.length;e.forEach(Oh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Gh(n,e[c]);const a=Ip.triangulate(n,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Oh(i){const t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Gh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}class Ul extends Qe{constructor(t=new LA([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new ae(s,3)),this.setAttribute("uv",new ae(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,A=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:A-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,C=e.UVGenerator!==void 0?e.UVGenerator:Gp;let v,E=!1,S,w,B,R;p&&(v=p.getSpacedPoints(h),E=!0,u=!1,S=p.computeFrenetFrames(h,!1),w=new T,B=new T,R=new T),u||(g=0,A=0,f=0,m=0);const I=a.extractPoints(l);let _=I.shape;const L=I.holes;if(!Fr.isClockWise(_)){_=_.reverse();for(let j=0,ot=L.length;j<ot;j++){const b=L[j];Fr.isClockWise(b)&&(L[j]=b.reverse())}}const G=Fr.triangulateShape(_,L),q=_;for(let j=0,ot=L.length;j<ot;j++){const b=L[j];_=_.concat(b)}function O(j,ot,b){return ot||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ot,b)}const P=_.length,U=G.length;function F(j,ot,b){let bt,it,vt;const ht=j.x-ot.x,Qt=j.y-ot.y,Et=b.x-j.x,M=b.y-j.y,x=ht*ht+Qt*Qt,z=ht*M-Qt*Et;if(Math.abs(z)>Number.EPSILON){const J=Math.sqrt(x),et=Math.sqrt(Et*Et+M*M),$=ot.x-Qt/J,wt=ot.y+ht/J,ft=b.x-M/et,xt=b.y+Et/et,$t=((ft-$)*M-(xt-wt)*Et)/(ht*M-Qt*Et);bt=$+ht*$t-j.x,it=wt+Qt*$t-j.y;const rt=bt*bt+it*it;if(rt<=2)return new nt(bt,it);vt=Math.sqrt(rt/2)}else{let J=!1;ht>Number.EPSILON?Et>Number.EPSILON&&(J=!0):ht<-Number.EPSILON?Et<-Number.EPSILON&&(J=!0):Math.sign(Qt)===Math.sign(M)&&(J=!0),J?(bt=-Qt,it=ht,vt=Math.sqrt(x)):(bt=ht,it=Qt,vt=Math.sqrt(x/2))}return new nt(bt/vt,it/vt)}const K=[];for(let j=0,ot=q.length,b=ot-1,bt=j+1;j<ot;j++,b++,bt++)b===ot&&(b=0),bt===ot&&(bt=0),K[j]=F(q[j],q[b],q[bt]);const ct=[];let lt,Tt=K.concat();for(let j=0,ot=L.length;j<ot;j++){const b=L[j];lt=[];for(let bt=0,it=b.length,vt=it-1,ht=bt+1;bt<it;bt++,vt++,ht++)vt===it&&(vt=0),ht===it&&(ht=0),lt[bt]=F(b[bt],b[vt],b[ht]);ct.push(lt),Tt=Tt.concat(lt)}for(let j=0;j<g;j++){const ot=j/g,b=A*Math.cos(ot*Math.PI/2),bt=f*Math.sin(ot*Math.PI/2)+m;for(let it=0,vt=q.length;it<vt;it++){const ht=O(q[it],K[it],bt);dt(ht.x,ht.y,-b)}for(let it=0,vt=L.length;it<vt;it++){const ht=L[it];lt=ct[it];for(let Qt=0,Et=ht.length;Qt<Et;Qt++){const M=O(ht[Qt],lt[Qt],bt);dt(M.x,M.y,-b)}}}const Jt=f+m;for(let j=0;j<P;j++){const ot=u?O(_[j],Tt[j],Jt):_[j];E?(B.copy(S.normals[0]).multiplyScalar(ot.x),w.copy(S.binormals[0]).multiplyScalar(ot.y),R.copy(v[0]).add(B).add(w),dt(R.x,R.y,R.z)):dt(ot.x,ot.y,0)}for(let j=1;j<=h;j++)for(let ot=0;ot<P;ot++){const b=u?O(_[ot],Tt[ot],Jt):_[ot];E?(B.copy(S.normals[j]).multiplyScalar(b.x),w.copy(S.binormals[j]).multiplyScalar(b.y),R.copy(v[j]).add(B).add(w),dt(R.x,R.y,R.z)):dt(b.x,b.y,d/h*j)}for(let j=g-1;j>=0;j--){const ot=j/g,b=A*Math.cos(ot*Math.PI/2),bt=f*Math.sin(ot*Math.PI/2)+m;for(let it=0,vt=q.length;it<vt;it++){const ht=O(q[it],K[it],bt);dt(ht.x,ht.y,d+b)}for(let it=0,vt=L.length;it<vt;it++){const ht=L[it];lt=ct[it];for(let Qt=0,Et=ht.length;Qt<Et;Qt++){const M=O(ht[Qt],lt[Qt],bt);E?dt(M.x,M.y+v[h-1].y,v[h-1].x+b):dt(M.x,M.y,d+b)}}}X(),at();function X(){const j=s.length/3;if(u){let ot=0,b=P*ot;for(let bt=0;bt<U;bt++){const it=G[bt];Rt(it[2]+b,it[1]+b,it[0]+b)}ot=h+g*2,b=P*ot;for(let bt=0;bt<U;bt++){const it=G[bt];Rt(it[0]+b,it[1]+b,it[2]+b)}}else{for(let ot=0;ot<U;ot++){const b=G[ot];Rt(b[2],b[1],b[0])}for(let ot=0;ot<U;ot++){const b=G[ot];Rt(b[0]+P*h,b[1]+P*h,b[2]+P*h)}}n.addGroup(j,s.length/3-j,0)}function at(){const j=s.length/3;let ot=0;St(q,ot),ot+=q.length;for(let b=0,bt=L.length;b<bt;b++){const it=L[b];St(it,ot),ot+=it.length}n.addGroup(j,s.length/3-j,1)}function St(j,ot){let b=j.length;for(;--b>=0;){const bt=b;let it=b-1;it<0&&(it=j.length-1);for(let vt=0,ht=h+g*2;vt<ht;vt++){const Qt=P*vt,Et=P*(vt+1),M=ot+bt+Qt,x=ot+it+Qt,z=ot+it+Et,J=ot+bt+Et;Ht(M,x,z,J)}}}function dt(j,ot,b){c.push(j),c.push(ot),c.push(b)}function Rt(j,ot,b){kt(j),kt(ot),kt(b);const bt=s.length/3,it=C.generateTopUV(n,s,bt-3,bt-2,bt-1);jt(it[0]),jt(it[1]),jt(it[2])}function Ht(j,ot,b,bt){kt(j),kt(ot),kt(bt),kt(ot),kt(b),kt(bt);const it=s.length/3,vt=C.generateSideWallUV(n,s,it-6,it-3,it-2,it-1);jt(vt[0]),jt(vt[1]),jt(vt[3]),jt(vt[1]),jt(vt[2]),jt(vt[3])}function kt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function jt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return zp(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new oa[s.type]().fromJSON(s)),new Ul(n,t.options)}}const Gp={generateTopUV:function(i,t,e,n,s){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[s*3],h=t[s*3+1];return[new nt(r,o),new nt(a,c),new nt(l,h)]},generateSideWallUV:function(i,t,e,n,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],u=t[s*3],A=t[s*3+1],f=t[s*3+2],m=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new nt(o,1-c),new nt(l,1-d),new nt(u,1-f),new nt(m,1-p)]:[new nt(a,1-c),new nt(h,1-d),new nt(A,1-f),new nt(g,1-p)]}};function zp(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){const r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Mn extends Qe{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,A=[],f=[],m=[],g=[];for(let p=0;p<h;p++){const C=p*u-o;for(let v=0;v<l;v++){const E=v*d-r;f.push(E,-C,0),m.push(0,0,1),g.push(v/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<a;C++){const v=C+l*p,E=C+l*(p+1),S=C+1+l*(p+1),w=C+1+l*p;A.push(v,E,w),A.push(E,S,w)}this.setIndex(A),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(m,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Mn(t.width,t.height,t.widthSegments,t.heightSegments)}}class Fl extends Qe{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,A=new T,f=new nt;for(let m=0;m<=s;m++){for(let g=0;g<=n;g++){const p=r+g/n*o;A.x=d*Math.cos(p),A.y=d*Math.sin(p),c.push(A.x,A.y,A.z),l.push(0,0,1),f.x=(A.x/e+1)/2,f.y=(A.y/e+1)/2,h.push(f.x,f.y)}d+=u}for(let m=0;m<s;m++){const g=m*(n+1);for(let p=0;p<n;p++){const C=p+g,v=C,E=C+n+1,S=C+n+2,w=C+1;a.push(v,E,w),a.push(E,S,w)}}this.setIndex(a),this.setAttribute("position",new ae(c,3)),this.setAttribute("normal",new ae(l,3)),this.setAttribute("uv",new ae(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class pi extends Qe{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new T,u=new T,A=[],f=[],m=[],g=[];for(let p=0;p<=n;p++){const C=[],v=p/n;let E=0;p===0&&o===0?E=.5/e:p===n&&c===Math.PI&&(E=-.5/e);for(let S=0;S<=e;S++){const w=S/e;d.x=-t*Math.cos(s+w*r)*Math.sin(o+v*a),d.y=t*Math.cos(o+v*a),d.z=t*Math.sin(s+w*r)*Math.sin(o+v*a),f.push(d.x,d.y,d.z),u.copy(d).normalize(),m.push(u.x,u.y,u.z),g.push(w+E,1-v),C.push(l++)}h.push(C)}for(let p=0;p<n;p++)for(let C=0;C<e;C++){const v=h[p][C+1],E=h[p][C],S=h[p+1][C],w=h[p+1][C+1];(p!==0||o>0)&&A.push(v,E,w),(p!==n-1||c<Math.PI)&&A.push(E,S,w)}this.setIndex(A),this.setAttribute("position",new ae(f,3)),this.setAttribute("normal",new ae(m,3)),this.setAttribute("uv",new ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new pi(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Gi extends Qe{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new T,d=new T,u=new T;for(let A=0;A<=n;A++)for(let f=0;f<=s;f++){const m=f/s*r,g=A/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(m),d.y=(t+e*Math.cos(g))*Math.sin(m),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(f/s),l.push(A/n)}for(let A=1;A<=n;A++)for(let f=1;f<=s;f++){const m=(s+1)*A+f-1,g=(s+1)*(A-1)+f-1,p=(s+1)*(A-1)+f,C=(s+1)*A+f;o.push(m,g,C),o.push(g,p,C)}this.setIndex(o),this.setAttribute("position",new ae(a,3)),this.setAttribute("normal",new ae(c,3)),this.setAttribute("uv",new ae(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ma extends Qe{constructor(t=new RA(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new T,c=new T,l=new nt;let h=new T;const d=[],u=[],A=[],f=[];m(),this.setIndex(f),this.setAttribute("position",new ae(d,3)),this.setAttribute("normal",new ae(u,3)),this.setAttribute("uv",new ae(A,2));function m(){for(let v=0;v<e;v++)g(v);g(r===!1?e:0),C(),p()}function g(v){h=t.getPointAt(v/e,h);const E=o.normals[v],S=o.binormals[v];for(let w=0;w<=s;w++){const B=w/s*Math.PI*2,R=Math.sin(B),I=-Math.cos(B);c.x=I*E.x+R*S.x,c.y=I*E.y+R*S.y,c.z=I*E.z+R*S.z,c.normalize(),u.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function p(){for(let v=1;v<=e;v++)for(let E=1;E<=s;E++){const S=(s+1)*(v-1)+(E-1),w=(s+1)*v+(E-1),B=(s+1)*v+E,R=(s+1)*(v-1)+E;f.push(S,w,R),f.push(w,B,R)}}function C(){for(let v=0;v<=e;v++)for(let E=0;E<=s;E++)l.x=v/e,l.y=E/s,A.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new ma(new oa[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ai extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ql extends Oi{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Ut(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Bl,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}class Hp extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=If,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vp extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const zh={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};class Wp{constructor(t,e,n){const s=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const A=l[d],f=l[d+1];if(A.global&&(A.lastIndex=0),A.test(h))return f}return null}}}const qp=new Wp;class Nl{constructor(t){this.manager=t!==void 0?t:qp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";const oi={};class Yp extends Error{constructor(t,e){super(t),this.response=e}}class ja extends Nl{constructor(t){super(t)}load(t,e,n,s){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=zh.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(oi[t]!==void 0){oi[t].push({onLoad:e,onProgress:n,onError:s});return}oi[t]=[],oi[t].push({onLoad:e,onProgress:n,onError:s});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=oi[t],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),A=u?parseInt(u):0,f=A!==0;let m=0;const g=new ReadableStream({start(p){C();function C(){d.read().then(({done:v,value:E})=>{if(v)p.close();else{m+=E.byteLength;const S=new ProgressEvent("progress",{lengthComputable:f,loaded:m,total:A});for(let w=0,B=h.length;w<B;w++){const R=h[w];R.onProgress&&R.onProgress(S)}p.enqueue(E),C()}},v=>{p.error(v)})}}});return new Response(g)}else throw new Yp(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),u=d&&d[1]?d[1].toLowerCase():void 0,A=new TextDecoder(u);return l.arrayBuffer().then(f=>A.decode(f))}}}).then(l=>{zh.add(t,l);const h=oi[t];delete oi[t];for(let d=0,u=h.length;d<u;d++){const A=h[d];A.onLoad&&A.onLoad(l)}}).catch(l=>{const h=oi[t];if(h===void 0)throw this.manager.itemError(t),l;delete oi[t];for(let d=0,u=h.length;d<u;d++){const A=h[d];A.onError&&A.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class kl extends Pe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Xp extends kl{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ut(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const tc=new oe,Hh=new T,Vh=new T;class QA{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Dl,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new re(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hh),Vh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Vh),e.updateMatrixWorld(),tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Wh=new oe,yr=new T,ec=new T;class Jp extends QA{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new re(2,1,1,1),new re(0,1,1,1),new re(3,1,1,1),new re(1,1,1,1),new re(3,0,1,1),new re(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),yr.setFromMatrixPosition(t.matrixWorld),n.position.copy(yr),ec.copy(n.position),ec.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ec),n.updateMatrixWorld(),s.makeTranslation(-yr.x,-yr.y,-yr.z),Wh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wh)}}class Kp extends kl{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Jp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class NA extends CA{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class $p extends QA{constructor(){super(new NA(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Zp extends kl{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pe.DEFAULT_UP),this.updateMatrix(),this.target=new Pe,this.shadow=new $p}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class jp extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}function qh(i,t,e,n){const s=t0(n);switch(e){case oA:return i*t;case cA:return i*t;case lA:return i*t*2;case ui:return i*t/s.components*s.byteLength;case Sl:return i*t/s.components*s.byteLength;case ns:return i*t*2/s.components*s.byteLength;case wl:return i*t*2/s.components*s.byteLength;case aA:return i*t*3/s.components*s.byteLength;case ze:return i*t*4/s.components*s.byteLength;case bl:return i*t*4/s.components*s.byteLength;case Wo:case Rr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case qo:case Dr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Fc:case Qc:return Math.max(i,16)*Math.max(t,8)/4;case Ko:case $o:return Math.max(i,8)*Math.max(t,8)/2;case Zo:case jo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Nc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case kc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Oc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Gc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case zc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Hc:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Wc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case qc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Yc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Jc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Lr:case Kc:case ea:return Math.ceil(i/4)*Math.ceil(t/4)*16;case hA:case $c:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zc:case jc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function t0(i){switch(i){case ke:case iA:return{byteLength:1,components:1};case Or:case sA:case zn:return{byteLength:2,components:1};case Il:case Ml:return{byteLength:2,components:4};case cs:case Cl:case on:return{byteLength:4,components:1};case rA:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:yl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=yl);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function kA(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function e0(i){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,l,h),a.onUploadCallback();let A;if(l instanceof Float32Array)A=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?A=i.HALF_FLOAT:A=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)A=i.SHORT;else if(l instanceof Uint32Array)A=i.UNSIGNED_INT;else if(l instanceof Int32Array)A=i.INT;else if(l instanceof Int8Array)A=i.BYTE;else if(l instanceof Uint8Array)A=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)A=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:A,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((A,f)=>A.start-f.start);let u=0;for(let A=1;A<d.length;A++){const f=d[u],m=d[A];m.start<=f.start+f.count+1?f.count=Math.max(f.count,m.start+m.count-f.start):(++u,d[u]=m)}d.length=u+1;for(let A=0,f=d.length;A<f;A++){const m=d[A];i.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var n0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,i0=`#ifdef USE_ALPHAHASH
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
#endif`,s0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,r0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,o0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,a0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,c0=`#ifdef USE_AOMAP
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
#endif`,l0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,h0=`#ifdef USE_BATCHING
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
#endif`,d0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,A0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,u0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,f0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,p0=`#ifdef USE_IRIDESCENCE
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
#endif`,g0=`#ifdef USE_BUMPMAP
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
#endif`,m0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,E0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,x0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,v0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,y0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,C0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,M0=`#define PI 3.141592653589793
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
} // validated`,S0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,w0=`vec3 transformedNormal = objectNormal;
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
#endif`,b0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,B0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,T0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,R0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,D0="gl_FragColor = linearToOutputTexel( gl_FragColor );",L0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,P0=`#ifdef USE_ENVMAP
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
#endif`,U0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,F0=`#ifdef USE_ENVMAP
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
#endif`,Q0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,N0=`#ifdef USE_ENVMAP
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
#endif`,k0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,O0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,G0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,z0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,H0=`#ifdef USE_GRADIENTMAP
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
}`,V0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,W0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,q0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Y0=`uniform bool receiveShadow;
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
#endif`,X0=`#ifdef USE_ENVMAP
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
#endif`,J0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,K0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,$0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Z0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,j0=`PhysicalMaterial material;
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
#endif`,tg=`struct PhysicalMaterial {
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
}`,eg=`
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
#endif`,ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,ig=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sg=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,rg=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,og=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ag=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,lg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dg=`#if defined( USE_POINTS_UV )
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
#endif`,Ag=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ug=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,fg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,pg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,gg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,mg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,vg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ig=`#ifdef USE_NORMALMAP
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
#endif`,Mg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,wg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Lg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ug=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ng=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Og=`float getShadowMask() {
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
}`,Gg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zg=`#ifdef USE_SKINNING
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
#endif`,Hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vg=`#ifdef USE_SKINNING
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
#endif`,Wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Xg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jg=`#ifdef USE_TRANSMISSION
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
#endif`,Kg=`#ifdef USE_TRANSMISSION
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
#endif`,$g=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const em=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nm=`uniform sampler2D t2D;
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
}`,im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,sm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,om=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`#include <common>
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
}`,cm=`#if DEPTH_PACKING == 3200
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
}`,lm=`#define DISTANCE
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
}`,hm=`#define DISTANCE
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
}`,dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,um=`uniform float scale;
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
}`,fm=`uniform vec3 diffuse;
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
}`,pm=`#include <common>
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
}`,gm=`uniform vec3 diffuse;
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
}`,mm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,_m=`#define MATCAP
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
}`,xm=`#define MATCAP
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
}`,vm=`#define NORMAL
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
}`,ym=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Im=`#define PHONG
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
}`,Mm=`#define STANDARD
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
}`,Sm=`#define STANDARD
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
}`,wm=`#define TOON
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
}`,bm=`#define TOON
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
}`,Bm=`uniform float size;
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
}`,Tm=`uniform vec3 diffuse;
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
}`,Rm=`#include <common>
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
}`,Dm=`uniform vec3 color;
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
}`,Lm=`uniform float rotation;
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
}`,Pm=`uniform vec3 diffuse;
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
}`,Xt={alphahash_fragment:n0,alphahash_pars_fragment:i0,alphamap_fragment:s0,alphamap_pars_fragment:r0,alphatest_fragment:o0,alphatest_pars_fragment:a0,aomap_fragment:c0,aomap_pars_fragment:l0,batching_pars_vertex:h0,batching_vertex:d0,begin_vertex:A0,beginnormal_vertex:u0,bsdfs:f0,iridescence_fragment:p0,bumpmap_pars_fragment:g0,clipping_planes_fragment:m0,clipping_planes_pars_fragment:E0,clipping_planes_pars_vertex:_0,clipping_planes_vertex:x0,color_fragment:v0,color_pars_fragment:y0,color_pars_vertex:C0,color_vertex:I0,common:M0,cube_uv_reflection_fragment:S0,defaultnormal_vertex:w0,displacementmap_pars_vertex:b0,displacementmap_vertex:B0,emissivemap_fragment:T0,emissivemap_pars_fragment:R0,colorspace_fragment:D0,colorspace_pars_fragment:L0,envmap_fragment:P0,envmap_common_pars_fragment:U0,envmap_pars_fragment:F0,envmap_pars_vertex:Q0,envmap_physical_pars_fragment:X0,envmap_vertex:N0,fog_vertex:k0,fog_pars_vertex:O0,fog_fragment:G0,fog_pars_fragment:z0,gradientmap_pars_fragment:H0,lightmap_pars_fragment:V0,lights_lambert_fragment:W0,lights_lambert_pars_fragment:q0,lights_pars_begin:Y0,lights_toon_fragment:J0,lights_toon_pars_fragment:K0,lights_phong_fragment:$0,lights_phong_pars_fragment:Z0,lights_physical_fragment:j0,lights_physical_pars_fragment:tg,lights_fragment_begin:eg,lights_fragment_maps:ng,lights_fragment_end:ig,logdepthbuf_fragment:sg,logdepthbuf_pars_fragment:rg,logdepthbuf_pars_vertex:og,logdepthbuf_vertex:ag,map_fragment:cg,map_pars_fragment:lg,map_particle_fragment:hg,map_particle_pars_fragment:dg,metalnessmap_fragment:Ag,metalnessmap_pars_fragment:ug,morphinstance_vertex:fg,morphcolor_vertex:pg,morphnormal_vertex:gg,morphtarget_pars_vertex:mg,morphtarget_vertex:Eg,normal_fragment_begin:_g,normal_fragment_maps:xg,normal_pars_fragment:vg,normal_pars_vertex:yg,normal_vertex:Cg,normalmap_pars_fragment:Ig,clearcoat_normal_fragment_begin:Mg,clearcoat_normal_fragment_maps:Sg,clearcoat_pars_fragment:wg,iridescence_pars_fragment:bg,opaque_fragment:Bg,packing:Tg,premultiplied_alpha_fragment:Rg,project_vertex:Dg,dithering_fragment:Lg,dithering_pars_fragment:Pg,roughnessmap_fragment:Ug,roughnessmap_pars_fragment:Fg,shadowmap_pars_fragment:Qg,shadowmap_pars_vertex:Ng,shadowmap_vertex:kg,shadowmask_pars_fragment:Og,skinbase_vertex:Gg,skinning_pars_vertex:zg,skinning_vertex:Hg,skinnormal_vertex:Vg,specularmap_fragment:Wg,specularmap_pars_fragment:qg,tonemapping_fragment:Yg,tonemapping_pars_fragment:Xg,transmission_fragment:Jg,transmission_pars_fragment:Kg,uv_pars_fragment:$g,uv_pars_vertex:Zg,uv_vertex:jg,worldpos_vertex:tm,background_vert:em,background_frag:nm,backgroundCube_vert:im,backgroundCube_frag:sm,cube_vert:rm,cube_frag:om,depth_vert:am,depth_frag:cm,distanceRGBA_vert:lm,distanceRGBA_frag:hm,equirect_vert:dm,equirect_frag:Am,linedashed_vert:um,linedashed_frag:fm,meshbasic_vert:pm,meshbasic_frag:gm,meshlambert_vert:mm,meshlambert_frag:Em,meshmatcap_vert:_m,meshmatcap_frag:xm,meshnormal_vert:vm,meshnormal_frag:ym,meshphong_vert:Cm,meshphong_frag:Im,meshphysical_vert:Mm,meshphysical_frag:Sm,meshtoon_vert:wm,meshtoon_frag:bm,points_vert:Bm,points_frag:Tm,shadow_vert:Rm,shadow_frag:Dm,sprite_vert:Lm,sprite_frag:Pm},ut={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},qn={basic:{uniforms:nn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Xt.meshbasic_vert,fragmentShader:Xt.meshbasic_frag},lambert:{uniforms:nn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Xt.meshlambert_vert,fragmentShader:Xt.meshlambert_frag},phong:{uniforms:nn([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Xt.meshphong_vert,fragmentShader:Xt.meshphong_frag},standard:{uniforms:nn([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag},toon:{uniforms:nn([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Xt.meshtoon_vert,fragmentShader:Xt.meshtoon_frag},matcap:{uniforms:nn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Xt.meshmatcap_vert,fragmentShader:Xt.meshmatcap_frag},points:{uniforms:nn([ut.points,ut.fog]),vertexShader:Xt.points_vert,fragmentShader:Xt.points_frag},dashed:{uniforms:nn([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xt.linedashed_vert,fragmentShader:Xt.linedashed_frag},depth:{uniforms:nn([ut.common,ut.displacementmap]),vertexShader:Xt.depth_vert,fragmentShader:Xt.depth_frag},normal:{uniforms:nn([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Xt.meshnormal_vert,fragmentShader:Xt.meshnormal_frag},sprite:{uniforms:nn([ut.sprite,ut.fog]),vertexShader:Xt.sprite_vert,fragmentShader:Xt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xt.background_vert,fragmentShader:Xt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:Xt.backgroundCube_vert,fragmentShader:Xt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xt.cube_vert,fragmentShader:Xt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xt.equirect_vert,fragmentShader:Xt.equirect_frag},distanceRGBA:{uniforms:nn([ut.common,ut.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xt.distanceRGBA_vert,fragmentShader:Xt.distanceRGBA_frag},shadow:{uniforms:nn([ut.lights,ut.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Xt.shadow_vert,fragmentShader:Xt.shadow_frag}};qn.physical={uniforms:nn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:Xt.meshphysical_vert,fragmentShader:Xt.meshphysical_frag};const Do={r:0,b:0,g:0},Xi=new Bn,Um=new oe;function Fm(i,t,e,n,s,r,o){const a=new Ut(0);let c=r===!0?0:1,l,h,d=null,u=0,A=null;function f(v){let E=v.isScene===!0?v.background:null;return E&&E.isTexture&&(E=(v.backgroundBlurriness>0?e:t).get(E)),E}function m(v){let E=!1;const S=f(v);S===null?p(a,c):S&&S.isColor&&(p(S,1),E=!0);const w=i.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(v,E){const S=f(E);S&&(S.isCubeTexture||S.mapping===fa)?(h===void 0&&(h=new zt(new En(1,1,1),new Hn({name:"BackgroundCubeMaterial",uniforms:ir(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,B,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xi.copy(E.backgroundRotation),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),h.material.uniforms.envMap.value=S,h.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Um.makeRotationFromEuler(Xi)),h.material.toneMapped=se.getTransfer(S.colorSpace)!==fe,(d!==S||u!==S.version||A!==i.toneMapping)&&(h.material.needsUpdate=!0,d=S,u=S.version,A=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):S&&S.isTexture&&(l===void 0&&(l=new zt(new Mn(2,2),new Hn({name:"BackgroundMaterial",uniforms:ir(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=S,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=se.getTransfer(S.colorSpace)!==fe,S.matrixAutoUpdate===!0&&S.updateMatrix(),l.material.uniforms.uvTransform.value.copy(S.matrix),(d!==S||u!==S.version||A!==i.toneMapping)&&(l.material.needsUpdate=!0,d=S,u=S.version,A=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,E){v.getRGB(Do,vA(i)),n.buffers.color.setClear(Do.r,Do.g,Do.b,E,o)}function C(){h!==void 0&&(h.geometry.dispose(),h.material.dispose()),l!==void 0&&(l.geometry.dispose(),l.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),c=E,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:m,addToRenderList:g,dispose:C}}function Qm(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(_,L,W,G,q){let O=!1;const P=d(G,W,L);r!==P&&(r=P,l(r.object)),O=A(_,G,W,q),O&&f(_,G,W,q),q!==null&&t.update(q,i.ELEMENT_ARRAY_BUFFER),(O||o)&&(o=!1,E(_,L,W,G),q!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function c(){return i.createVertexArray()}function l(_){return i.bindVertexArray(_)}function h(_){return i.deleteVertexArray(_)}function d(_,L,W){const G=W.wireframe===!0;let q=n[_.id];q===void 0&&(q={},n[_.id]=q);let O=q[L.id];O===void 0&&(O={},q[L.id]=O);let P=O[G];return P===void 0&&(P=u(c()),O[G]=P),P}function u(_){const L=[],W=[],G=[];for(let q=0;q<e;q++)L[q]=0,W[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:W,attributeDivisors:G,object:_,attributes:{},index:null}}function A(_,L,W,G){const q=r.attributes,O=L.attributes;let P=0;const U=W.getAttributes();for(const F in U)if(U[F].location>=0){const ct=q[F];let lt=O[F];if(lt===void 0&&(F==="instanceMatrix"&&_.instanceMatrix&&(lt=_.instanceMatrix),F==="instanceColor"&&_.instanceColor&&(lt=_.instanceColor)),ct===void 0||ct.attribute!==lt||lt&&ct.data!==lt.data)return!0;P++}return r.attributesNum!==P||r.index!==G}function f(_,L,W,G){const q={},O=L.attributes;let P=0;const U=W.getAttributes();for(const F in U)if(U[F].location>=0){let ct=O[F];ct===void 0&&(F==="instanceMatrix"&&_.instanceMatrix&&(ct=_.instanceMatrix),F==="instanceColor"&&_.instanceColor&&(ct=_.instanceColor));const lt={};lt.attribute=ct,ct&&ct.data&&(lt.data=ct.data),q[F]=lt,P++}r.attributes=q,r.attributesNum=P,r.index=G}function m(){const _=r.newAttributes;for(let L=0,W=_.length;L<W;L++)_[L]=0}function g(_){p(_,0)}function p(_,L){const W=r.newAttributes,G=r.enabledAttributes,q=r.attributeDivisors;W[_]=1,G[_]===0&&(i.enableVertexAttribArray(_),G[_]=1),q[_]!==L&&(i.vertexAttribDivisor(_,L),q[_]=L)}function C(){const _=r.newAttributes,L=r.enabledAttributes;for(let W=0,G=L.length;W<G;W++)L[W]!==_[W]&&(i.disableVertexAttribArray(W),L[W]=0)}function v(_,L,W,G,q,O,P){P===!0?i.vertexAttribIPointer(_,L,W,q,O):i.vertexAttribPointer(_,L,W,G,q,O)}function E(_,L,W,G){m();const q=G.attributes,O=W.getAttributes(),P=L.defaultAttributeValues;for(const U in O){const F=O[U];if(F.location>=0){let K=q[U];if(K===void 0&&(U==="instanceMatrix"&&_.instanceMatrix&&(K=_.instanceMatrix),U==="instanceColor"&&_.instanceColor&&(K=_.instanceColor)),K!==void 0){const ct=K.normalized,lt=K.itemSize,Tt=t.get(K);if(Tt===void 0)continue;const Jt=Tt.buffer,X=Tt.type,at=Tt.bytesPerElement,St=X===i.INT||X===i.UNSIGNED_INT||K.gpuType===Cl;if(K.isInterleavedBufferAttribute){const dt=K.data,Rt=dt.stride,Ht=K.offset;if(dt.isInstancedInterleavedBuffer){for(let kt=0;kt<F.locationSize;kt++)p(F.location+kt,dt.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let kt=0;kt<F.locationSize;kt++)g(F.location+kt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let kt=0;kt<F.locationSize;kt++)v(F.location+kt,lt/F.locationSize,X,ct,Rt*at,(Ht+lt/F.locationSize*kt)*at,St)}else{if(K.isInstancedBufferAttribute){for(let dt=0;dt<F.locationSize;dt++)p(F.location+dt,K.meshPerAttribute);_.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let dt=0;dt<F.locationSize;dt++)g(F.location+dt);i.bindBuffer(i.ARRAY_BUFFER,Jt);for(let dt=0;dt<F.locationSize;dt++)v(F.location+dt,lt/F.locationSize,X,ct,lt*at,lt/F.locationSize*dt*at,St)}}else if(P!==void 0){const ct=P[U];if(ct!==void 0)switch(ct.length){case 2:i.vertexAttrib2fv(F.location,ct);break;case 3:i.vertexAttrib3fv(F.location,ct);break;case 4:i.vertexAttrib4fv(F.location,ct);break;default:i.vertexAttrib1fv(F.location,ct)}}}}C()}function S(){R();for(const _ in n){const L=n[_];for(const W in L){const G=L[W];for(const q in G)h(G[q].object),delete G[q];delete L[W]}delete n[_]}}function w(_){if(n[_.id]===void 0)return;const L=n[_.id];for(const W in L){const G=L[W];for(const q in G)h(G[q].object),delete G[q];delete L[W]}delete n[_.id]}function B(_){for(const L in n){const W=n[L];if(W[_.id]===void 0)continue;const G=W[_.id];for(const q in G)h(G[q].object),delete G[q];delete W[_.id]}}function R(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:I,dispose:S,releaseStatesOfGeometry:w,releaseStatesOfProgram:B,initAttributes:m,enableAttribute:g,disableUnusedAttributes:C}}function Nm(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let A=0;for(let f=0;f<d;f++)A+=h[f];e.update(A,n,1)}function c(l,h,d,u){if(d===0)return;const A=t.get("WEBGL_multi_draw");if(A===null)for(let f=0;f<l.length;f++)o(l[f],h[f],u[f]);else{A.multiDrawArraysInstancedWEBGL(n,l,0,h,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=h[m]*u[m];e.update(f,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function km(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const B=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(B.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(B){return!(B!==ze&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(B){const R=B===zn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(B!==ke&&n.convert(B)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&B!==on&&!R)}function c(B){if(B==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";B="mediump"}return B==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),A=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),C=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),E=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=f>0,w=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:A,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:C,maxVaryings:v,maxFragmentUniforms:E,vertexTextures:S,maxSamples:w}}function Om(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new $i,a=new Wt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const A=d.length!==0||u||n!==0||s;return s=u,n=d.length,A},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,A){const f=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,p=i.get(d);if(!s||f===null||f.length===0||r&&!g)r?h(null):l();else{const C=r?0:n,v=C*4;let E=p.clippingState||null;c.value=E,E=h(f,u,v,A);for(let S=0;S!==v;++S)E[S]=e[S];p.clippingState=E,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=C}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,u,A,f){const m=d!==null?d.length:0;let g=null;if(m!==0){if(g=c.value,f!==!0||g===null){const p=A+m*4,C=u.matrixWorldInverse;a.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let v=0,E=A;v!==m;++v,E+=4)o.copy(d[v]).applyMatrix4(C,a),o.normal.toArray(g,E),g[E+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function Gm(i){let t=new WeakMap;function e(o,a){return a===Lc?o.mapping=as:a===Pc&&(o.mapping=js),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Lc||a===Pc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new sp(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}const Hs=4,Yh=[.125,.215,.35,.446,.526,.582],es=20,nc=new NA,Xh=new Ut;let ic=null,sc=0,rc=0,oc=!1;const Zi=(1+Math.sqrt(5))/2,Ps=1/Zi,Jh=[new T(-Zi,Ps,0),new T(Zi,Ps,0),new T(-Ps,0,Zi),new T(Ps,0,Zi),new T(0,Zi,-Ps),new T(0,Zi,Ps),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Kh{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ic,sc,rc),this._renderer.xr.enabled=oc,t.scissorTest=!1,Lo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===as||t.mapping===js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ic=this._renderer.getRenderTarget(),sc=this._renderer.getActiveCubeFace(),rc=this._renderer.getActiveMipmapLevel(),oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ln,minFilter:ln,generateMipmaps:!1,type:zn,format:ze,colorSpace:ls,depthBuffer:!1},s=$h(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$h(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zm(r)),this._blurMaterial=Hm(r,t,e)}return s}_compileMaterial(t){const e=new zt(this._lodPlanes[0],t);this._renderer.compile(e,nc)}_sceneToCubeUV(t,e,n,s){const a=new mn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Xh),h.toneMapping=Ui,h.autoClear=!1;const A=new _i({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),f=new zt(new En,A);let m=!1;const g=t.background;g?g.isColor&&(A.color.copy(g),t.background=null,m=!0):(A.color.copy(Xh),m=!0);for(let p=0;p<6;p++){const C=p%3;C===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):C===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const v=this._cubeSize;Lo(s,C*v,p>2?v:0,v,v),h.setRenderTarget(s),m&&h.render(f,a),h.render(t,a)}f.geometry.dispose(),f.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===as||t.mapping===js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=jh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zh());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new zt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Lo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,nc)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Jh[(s-r-1)%Jh.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new zt(this._lodPlanes[s],l),u=l.uniforms,A=this._sizeLods[n]-1,f=isFinite(r)?Math.PI/(2*A):2*Math.PI/(2*es-1),m=r/f,g=isFinite(r)?1+Math.floor(h*m):es;g>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${es}`);const p=[];let C=0;for(let B=0;B<es;++B){const R=B/m,I=Math.exp(-R*R/2);p.push(I),B===0?C+=I:B<g&&(C+=2*I)}for(let B=0;B<p.length;B++)p[B]=p[B]/C;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:v}=this;u.dTheta.value=f,u.mipInt.value=v-n;const E=this._sizeLods[s],S=3*E*(s>v-Hs?s-v+Hs:0),w=4*(this._cubeSize-E);Lo(e,S,w,3*E,2*E),c.setRenderTarget(e),c.render(d,nc)}}function zm(i){const t=[],e=[],n=[];let s=i;const r=i-Hs+1+Yh.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>i-Hs?c=Yh[o-i+Hs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],A=6,f=6,m=3,g=2,p=1,C=new Float32Array(m*f*A),v=new Float32Array(g*f*A),E=new Float32Array(p*f*A);for(let w=0;w<A;w++){const B=w%3*2/3-1,R=w>2?0:-1,I=[B,R,0,B+2/3,R,0,B+2/3,R+1,0,B,R,0,B+2/3,R+1,0,B,R+1,0];C.set(I,m*f*w),v.set(u,g*f*w);const _=[w,w,w,w,w,w];E.set(_,p*f*w)}const S=new Qe;S.setAttribute("position",new Se(C,m)),S.setAttribute("uv",new Se(v,g)),S.setAttribute("faceIndex",new Se(E,p)),t.push(S),s>Hs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $h(i,t,e){const n=new hs(i,t,e);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Lo(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Hm(i,t,e){const n=new Float32Array(es),s=new T(0,1,0);return new Hn({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Zh(){return new Hn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function jh(){return new Hn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function Vm(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Lc||c===Pc,h=c===as||c===js;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Kh(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const A=a.image;return l&&A&&A.height>0||h&&A&&s(A)?(e===null&&(e=new Kh(i)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Wm(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&Fs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function qm(i,t,e,n){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const f in u.attributes)t.remove(u.attributes[f]);u.removeEventListener("dispose",o),delete s[u.id];const A=r.get(u);A&&(t.remove(A),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const A in u)t.update(u[A],i.ARRAY_BUFFER)}function l(d){const u=[],A=d.index,f=d.attributes.position;let m=0;if(A!==null){const C=A.array;m=A.version;for(let v=0,E=C.length;v<E;v+=3){const S=C[v+0],w=C[v+1],B=C[v+2];u.push(S,w,w,B,B,S)}}else if(f!==void 0){const C=f.array;m=f.version;for(let v=0,E=C.length/3-1;v<E;v+=3){const S=v+0,w=v+1,B=v+2;u.push(S,w,w,B,B,S)}}else return;const g=new(AA(u)?xA:_A)(u,1);g.version=m;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const u=r.get(d);if(u){const A=d.index;A!==null&&u.version<A.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Ym(i,t,e){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,A){i.drawElements(n,A,r,u*o),e.update(A,n,1)}function l(u,A,f){f!==0&&(i.drawElementsInstanced(n,A,r,u*o,f),e.update(A,n,f))}function h(u,A,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,A,0,r,u,0,f);let g=0;for(let p=0;p<f;p++)g+=A[p];e.update(g,n,1)}function d(u,A,f,m){if(f===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<u.length;p++)l(u[p]/o,A[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(n,A,0,r,u,0,m,0,f);let p=0;for(let C=0;C<f;C++)p+=A[C]*m[C];e.update(p,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Xm(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Jm(i,t,e){const n=new WeakMap,s=new re;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=n.get(a);if(u===void 0||u.count!==d){let _=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",_)};var A=_;u!==void 0&&u.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],C=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let E=0;f===!0&&(E=1),m===!0&&(E=2),g===!0&&(E=3);let S=a.attributes.position.count*E,w=1;S>t.maxTextureSize&&(w=Math.ceil(S/t.maxTextureSize),S=t.maxTextureSize);const B=new Float32Array(S*w*4*d),R=new fA(B,S,w,d);R.type=on,R.needsUpdate=!0;const I=E*4;for(let L=0;L<d;L++){const W=p[L],G=C[L],q=v[L],O=S*w*4*L;for(let P=0;P<W.count;P++){const U=P*I;f===!0&&(s.fromBufferAttribute(W,P),B[O+U+0]=s.x,B[O+U+1]=s.y,B[O+U+2]=s.z,B[O+U+3]=0),m===!0&&(s.fromBufferAttribute(G,P),B[O+U+4]=s.x,B[O+U+5]=s.y,B[O+U+6]=s.z,B[O+U+7]=0),g===!0&&(s.fromBufferAttribute(q,P),B[O+U+8]=s.x,B[O+U+9]=s.y,B[O+U+10]=s.z,B[O+U+11]=q.itemSize===4?s.w:1)}}u={count:d,texture:R,size:new nt(S,w)},n.set(a,u),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let f=0;for(let g=0;g<l.length;g++)f+=l[g];const m=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Km(i,t,e,n){let s=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}const OA=new He,td=new wA(1,1),GA=new fA,zA=new pA,HA=new IA,ed=[],nd=[],id=new Float32Array(16),sd=new Float32Array(9),rd=new Float32Array(4);function hr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=ed[s];if(r===void 0&&(r=new Float32Array(s),ed[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ue(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Fe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ea(i,t){let e=nd[t];e===void 0&&(e=new Int32Array(t),nd[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function $m(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Zm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2fv(this.addr,t),Fe(e,t)}}function jm(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;i.uniform3fv(this.addr,t),Fe(e,t)}}function tE(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4fv(this.addr,t),Fe(e,t)}}function eE(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;rd.set(n),i.uniformMatrix2fv(this.addr,!1,rd),Fe(e,n)}}function nE(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;sd.set(n),i.uniformMatrix3fv(this.addr,!1,sd),Fe(e,n)}}function iE(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;id.set(n),i.uniformMatrix4fv(this.addr,!1,id),Fe(e,n)}}function sE(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function rE(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2iv(this.addr,t),Fe(e,t)}}function oE(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3iv(this.addr,t),Fe(e,t)}}function aE(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4iv(this.addr,t),Fe(e,t)}}function cE(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function lE(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;i.uniform2uiv(this.addr,t),Fe(e,t)}}function hE(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;i.uniform3uiv(this.addr,t),Fe(e,t)}}function dE(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;i.uniform4uiv(this.addr,t),Fe(e,t)}}function AE(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(td.compareFunction=dA,r=td):r=OA,e.setTexture2D(t||r,s)}function uE(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zA,s)}function fE(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||HA,s)}function pE(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||GA,s)}function gE(i){switch(i){case 5126:return $m;case 35664:return Zm;case 35665:return jm;case 35666:return tE;case 35674:return eE;case 35675:return nE;case 35676:return iE;case 5124:case 35670:return sE;case 35667:case 35671:return rE;case 35668:case 35672:return oE;case 35669:case 35673:return aE;case 5125:return cE;case 36294:return lE;case 36295:return hE;case 36296:return dE;case 35678:case 36198:case 36298:case 36306:case 35682:return AE;case 35679:case 36299:case 36307:return uE;case 35680:case 36300:case 36308:case 36293:return fE;case 36289:case 36303:case 36311:case 36292:return pE}}function mE(i,t){i.uniform1fv(this.addr,t)}function EE(i,t){const e=hr(t,this.size,2);i.uniform2fv(this.addr,e)}function _E(i,t){const e=hr(t,this.size,3);i.uniform3fv(this.addr,e)}function xE(i,t){const e=hr(t,this.size,4);i.uniform4fv(this.addr,e)}function vE(i,t){const e=hr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yE(i,t){const e=hr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function CE(i,t){const e=hr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function IE(i,t){i.uniform1iv(this.addr,t)}function ME(i,t){i.uniform2iv(this.addr,t)}function SE(i,t){i.uniform3iv(this.addr,t)}function wE(i,t){i.uniform4iv(this.addr,t)}function bE(i,t){i.uniform1uiv(this.addr,t)}function BE(i,t){i.uniform2uiv(this.addr,t)}function TE(i,t){i.uniform3uiv(this.addr,t)}function RE(i,t){i.uniform4uiv(this.addr,t)}function DE(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||OA,r[o])}function LE(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zA,r[o])}function PE(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||HA,r[o])}function UE(i,t,e){const n=this.cache,s=t.length,r=Ea(e,s);Ue(n,r)||(i.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||GA,r[o])}function FE(i){switch(i){case 5126:return mE;case 35664:return EE;case 35665:return _E;case 35666:return xE;case 35674:return vE;case 35675:return yE;case 35676:return CE;case 5124:case 35670:return IE;case 35667:case 35671:return ME;case 35668:case 35672:return SE;case 35669:case 35673:return wE;case 5125:return bE;case 36294:return BE;case 36295:return TE;case 36296:return RE;case 35678:case 36198:case 36298:case 36306:case 35682:return DE;case 35679:case 36299:case 36307:return LE;case 35680:case 36300:case 36308:case 36293:return PE;case 36289:case 36303:case 36311:case 36292:return UE}}class QE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=gE(e.type)}}class NE{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=FE(e.type)}}class kE{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ac=/(\w+)(\])?(\[|\.)?/g;function od(i,t){i.seq.push(t),i.map[t.id]=t}function OE(i,t,e){const n=i.name,s=n.length;for(ac.lastIndex=0;;){const r=ac.exec(n),o=ac.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){od(e,l===void 0?new QE(a,i,t):new NE(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new kE(a),od(e,d)),e=d}}}class Yo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);OE(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function ad(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const GE=37297;let zE=0;function HE(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const cd=new Wt;function VE(i){se._getMatrix(cd,se.workingColorSpace,i);const t=`mat3( ${cd.elements.map(e=>e.toFixed(4))} )`;switch(se.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case fe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ld(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+HE(i.getShaderSource(t),o)}else return s}function WE(i,t){const e=VE(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function qE(i,t){let e;switch(t){case mf:e="Linear";break;case Ef:e="Reinhard";break;case _f:e="Cineon";break;case eA:e="ACESFilmic";break;case vf:e="AgX";break;case yf:e="Neutral";break;case xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Po=new T;function YE(){se.getLuminanceCoefficients(Po);const i=Po.x.toFixed(4),t=Po.y.toFixed(4),e=Po.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XE(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tr).join(`
`)}function JE(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function KE(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Tr(i){return i!==""}function hd(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dd(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const $E=/^[ \t]*#include +<([\w\d./]+)>/gm;function rl(i){return i.replace($E,jE)}const ZE=new Map;function jE(i,t){let e=Xt[t];if(e===void 0){const n=ZE.get(t);if(n!==void 0)e=Xt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return rl(e)}const t_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ad(i){return i.replace(t_,e_)}function e_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ud(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function n_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===jd?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ju?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function i_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case as:case js:t="ENVMAP_TYPE_CUBE";break;case fa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function s_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case js:t="ENVMAP_MODE_REFRACTION";break}return t}function r_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case tA:t="ENVMAP_BLENDING_MULTIPLY";break;case pf:t="ENVMAP_BLENDING_MIX";break;case gf:t="ENVMAP_BLENDING_ADD";break}return t}function o_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function a_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=n_(e),l=i_(e),h=s_(e),d=r_(e),u=o_(e),A=XE(e),f=JE(r),m=s.createProgram();let g,p,C=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Tr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Tr).join(`
`),p.length>0&&(p+=`
`)):(g=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tr).join(`
`),p=[ud(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ui?"#define TONE_MAPPING":"",e.toneMapping!==Ui?Xt.tonemapping_pars_fragment:"",e.toneMapping!==Ui?qE("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Xt.colorspace_pars_fragment,WE("linearToOutputTexel",e.outputColorSpace),YE(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Tr).join(`
`)),o=rl(o),o=hd(o,e),o=dd(o,e),a=rl(a),a=hd(a,e),a=dd(a,e),o=Ad(o),a=Ad(a),e.isRawShaderMaterial!==!0&&(C=`#version 300 es
`,g=[A,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===dh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===dh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const v=C+g+o,E=C+p+a,S=ad(s,s.VERTEX_SHADER,v),w=ad(s,s.FRAGMENT_SHADER,E);s.attachShader(m,S),s.attachShader(m,w),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function B(L){if(i.debug.checkShaderErrors){const W=s.getProgramInfoLog(m).trim(),G=s.getShaderInfoLog(S).trim(),q=s.getShaderInfoLog(w).trim();let O=!0,P=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,S,w);else{const U=ld(s,S,"vertex"),F=ld(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+W+`
`+U+`
`+F)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(G===""||q==="")&&(P=!1);P&&(L.diagnostics={runnable:O,programLog:W,vertexShader:{log:G,prefix:g},fragmentShader:{log:q,prefix:p}})}s.deleteShader(S),s.deleteShader(w),R=new Yo(s,m),I=KE(s,m)}let R;this.getUniforms=function(){return R===void 0&&B(this),R};let I;this.getAttributes=function(){return I===void 0&&B(this),I};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=s.getProgramParameter(m,GE)),_},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zE++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=S,this.fragmentShader=w,this}let c_=0;class l_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new h_(t),e.set(t,n)),n}}class h_{constructor(t){this.id=c_++,this.code=t,this.usedTimes=0}}function d_(i,t,e,n,s,r,o){const a=new mA,c=new l_,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let A=s.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(I){return l.add(I),I===0?"uv":`uv${I}`}function g(I,_,L,W,G){const q=W.fog,O=G.geometry,P=I.isMeshStandardMaterial?W.environment:null,U=(I.isMeshStandardMaterial?e:t).get(I.envMap||P),F=U&&U.mapping===fa?U.image.height:null,K=f[I.type];I.precision!==null&&(A=s.getMaxPrecision(I.precision),A!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",A,"instead."));const ct=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,lt=ct!==void 0?ct.length:0;let Tt=0;O.morphAttributes.position!==void 0&&(Tt=1),O.morphAttributes.normal!==void 0&&(Tt=2),O.morphAttributes.color!==void 0&&(Tt=3);let Jt,X,at,St;if(K){const de=qn[K];Jt=de.vertexShader,X=de.fragmentShader}else Jt=I.vertexShader,X=I.fragmentShader,c.update(I),at=c.getVertexShaderID(I),St=c.getFragmentShaderID(I);const dt=i.getRenderTarget(),Rt=i.state.buffers.depth.getReversed(),Ht=G.isInstancedMesh===!0,kt=G.isBatchedMesh===!0,jt=!!I.map,j=!!I.matcap,ot=!!U,b=!!I.aoMap,bt=!!I.lightMap,it=!!I.bumpMap,vt=!!I.normalMap,ht=!!I.displacementMap,Qt=!!I.emissiveMap,Et=!!I.metalnessMap,M=!!I.roughnessMap,x=I.anisotropy>0,z=I.clearcoat>0,J=I.dispersion>0,et=I.iridescence>0,$=I.sheen>0,wt=I.transmission>0,ft=x&&!!I.anisotropyMap,xt=z&&!!I.clearcoatMap,$t=z&&!!I.clearcoatNormalMap,rt=z&&!!I.clearcoatRoughnessMap,Ct=et&&!!I.iridescenceMap,Ft=et&&!!I.iridescenceThicknessMap,Ot=$&&!!I.sheenColorMap,It=$&&!!I.sheenRoughnessMap,Zt=!!I.specularMap,Yt=!!I.specularColorMap,me=!!I.specularIntensityMap,Q=wt&&!!I.transmissionMap,pt=wt&&!!I.thicknessMap,Y=!!I.gradientMap,Z=!!I.alphaMap,_t=I.alphaTest>0,mt=!!I.alphaHash,qt=!!I.extensions;let Ce=Ui;I.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ce=i.toneMapping);const We={shaderID:K,shaderType:I.type,shaderName:I.name,vertexShader:Jt,fragmentShader:X,defines:I.defines,customVertexShaderID:at,customFragmentShaderID:St,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:A,batching:kt,batchingColor:kt&&G._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&G.instanceColor!==null,instancingMorph:Ht&&G.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:dt===null?i.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:ls,alphaToCoverage:!!I.alphaToCoverage,map:jt,matcap:j,envMap:ot,envMapMode:ot&&U.mapping,envMapCubeUVHeight:F,aoMap:b,lightMap:bt,bumpMap:it,normalMap:vt,displacementMap:u&&ht,emissiveMap:Qt,normalMapObjectSpace:vt&&I.normalMapType===Sf,normalMapTangentSpace:vt&&I.normalMapType===Bl,metalnessMap:Et,roughnessMap:M,anisotropy:x,anisotropyMap:ft,clearcoat:z,clearcoatMap:xt,clearcoatNormalMap:$t,clearcoatRoughnessMap:rt,dispersion:J,iridescence:et,iridescenceMap:Ct,iridescenceThicknessMap:Ft,sheen:$,sheenColorMap:Ot,sheenRoughnessMap:It,specularMap:Zt,specularColorMap:Yt,specularIntensityMap:me,transmission:wt,transmissionMap:Q,thicknessMap:pt,gradientMap:Y,opaque:I.transparent===!1&&I.blending===Xs&&I.alphaToCoverage===!1,alphaMap:Z,alphaTest:_t,alphaHash:mt,combine:I.combine,mapUv:jt&&m(I.map.channel),aoMapUv:b&&m(I.aoMap.channel),lightMapUv:bt&&m(I.lightMap.channel),bumpMapUv:it&&m(I.bumpMap.channel),normalMapUv:vt&&m(I.normalMap.channel),displacementMapUv:ht&&m(I.displacementMap.channel),emissiveMapUv:Qt&&m(I.emissiveMap.channel),metalnessMapUv:Et&&m(I.metalnessMap.channel),roughnessMapUv:M&&m(I.roughnessMap.channel),anisotropyMapUv:ft&&m(I.anisotropyMap.channel),clearcoatMapUv:xt&&m(I.clearcoatMap.channel),clearcoatNormalMapUv:$t&&m(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&m(I.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&m(I.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&m(I.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&m(I.sheenColorMap.channel),sheenRoughnessMapUv:It&&m(I.sheenRoughnessMap.channel),specularMapUv:Zt&&m(I.specularMap.channel),specularColorMapUv:Yt&&m(I.specularColorMap.channel),specularIntensityMapUv:me&&m(I.specularIntensityMap.channel),transmissionMapUv:Q&&m(I.transmissionMap.channel),thicknessMapUv:pt&&m(I.thicknessMap.channel),alphaMapUv:Z&&m(I.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(vt||x),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!O.attributes.uv&&(jt||Z),fog:!!q,useFog:I.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Rt,skinning:G.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Tt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ce,decodeVideoTexture:jt&&I.map.isVideoTexture===!0&&se.getTransfer(I.map.colorSpace)===fe,decodeVideoTextureEmissive:Qt&&I.emissiveMap.isVideoTexture===!0&&se.getTransfer(I.emissiveMap.colorSpace)===fe,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===Sn,flipSided:I.side===$e,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:qt&&I.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&I.extensions.multiDraw===!0||kt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function p(I){const _=[];if(I.shaderID?_.push(I.shaderID):(_.push(I.customVertexShaderID),_.push(I.customFragmentShaderID)),I.defines!==void 0)for(const L in I.defines)_.push(L),_.push(I.defines[L]);return I.isRawShaderMaterial===!1&&(C(_,I),v(_,I),_.push(i.outputColorSpace)),_.push(I.customProgramCacheKey),_.join()}function C(I,_){I.push(_.precision),I.push(_.outputColorSpace),I.push(_.envMapMode),I.push(_.envMapCubeUVHeight),I.push(_.mapUv),I.push(_.alphaMapUv),I.push(_.lightMapUv),I.push(_.aoMapUv),I.push(_.bumpMapUv),I.push(_.normalMapUv),I.push(_.displacementMapUv),I.push(_.emissiveMapUv),I.push(_.metalnessMapUv),I.push(_.roughnessMapUv),I.push(_.anisotropyMapUv),I.push(_.clearcoatMapUv),I.push(_.clearcoatNormalMapUv),I.push(_.clearcoatRoughnessMapUv),I.push(_.iridescenceMapUv),I.push(_.iridescenceThicknessMapUv),I.push(_.sheenColorMapUv),I.push(_.sheenRoughnessMapUv),I.push(_.specularMapUv),I.push(_.specularColorMapUv),I.push(_.specularIntensityMapUv),I.push(_.transmissionMapUv),I.push(_.thicknessMapUv),I.push(_.combine),I.push(_.fogExp2),I.push(_.sizeAttenuation),I.push(_.morphTargetsCount),I.push(_.morphAttributeCount),I.push(_.numDirLights),I.push(_.numPointLights),I.push(_.numSpotLights),I.push(_.numSpotLightMaps),I.push(_.numHemiLights),I.push(_.numRectAreaLights),I.push(_.numDirLightShadows),I.push(_.numPointLightShadows),I.push(_.numSpotLightShadows),I.push(_.numSpotLightShadowsWithMaps),I.push(_.numLightProbes),I.push(_.shadowMapType),I.push(_.toneMapping),I.push(_.numClippingPlanes),I.push(_.numClipIntersection),I.push(_.depthPacking)}function v(I,_){a.disableAll(),_.supportsVertexTextures&&a.enable(0),_.instancing&&a.enable(1),_.instancingColor&&a.enable(2),_.instancingMorph&&a.enable(3),_.matcap&&a.enable(4),_.envMap&&a.enable(5),_.normalMapObjectSpace&&a.enable(6),_.normalMapTangentSpace&&a.enable(7),_.clearcoat&&a.enable(8),_.iridescence&&a.enable(9),_.alphaTest&&a.enable(10),_.vertexColors&&a.enable(11),_.vertexAlphas&&a.enable(12),_.vertexUv1s&&a.enable(13),_.vertexUv2s&&a.enable(14),_.vertexUv3s&&a.enable(15),_.vertexTangents&&a.enable(16),_.anisotropy&&a.enable(17),_.alphaHash&&a.enable(18),_.batching&&a.enable(19),_.dispersion&&a.enable(20),_.batchingColor&&a.enable(21),I.push(a.mask),a.disableAll(),_.fog&&a.enable(0),_.useFog&&a.enable(1),_.flatShading&&a.enable(2),_.logarithmicDepthBuffer&&a.enable(3),_.reverseDepthBuffer&&a.enable(4),_.skinning&&a.enable(5),_.morphTargets&&a.enable(6),_.morphNormals&&a.enable(7),_.morphColors&&a.enable(8),_.premultipliedAlpha&&a.enable(9),_.shadowMapEnabled&&a.enable(10),_.doubleSided&&a.enable(11),_.flipSided&&a.enable(12),_.useDepthPacking&&a.enable(13),_.dithering&&a.enable(14),_.transmission&&a.enable(15),_.sheen&&a.enable(16),_.opaque&&a.enable(17),_.pointsUvs&&a.enable(18),_.decodeVideoTexture&&a.enable(19),_.decodeVideoTextureEmissive&&a.enable(20),_.alphaToCoverage&&a.enable(21),I.push(a.mask)}function E(I){const _=f[I.type];let L;if(_){const W=qn[_];L=yA.clone(W.uniforms)}else L=I.uniforms;return L}function S(I,_){let L;for(let W=0,G=h.length;W<G;W++){const q=h[W];if(q.cacheKey===_){L=q,++L.usedTimes;break}}return L===void 0&&(L=new a_(i,_,I,r),h.push(L)),L}function w(I){if(--I.usedTimes===0){const _=h.indexOf(I);h[_]=h[h.length-1],h.pop(),I.destroy()}}function B(I){c.remove(I)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:E,acquireProgram:S,releaseProgram:w,releaseShaderCache:B,programs:h,dispose:R}}function A_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function u_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function fd(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function pd(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,u,A,f,m,g){let p=i[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:A,groupOrder:f,renderOrder:d.renderOrder,z:m,group:g},i[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=A,p.groupOrder=f,p.renderOrder=d.renderOrder,p.z=m,p.group=g),t++,p}function a(d,u,A,f,m,g){const p=o(d,u,A,f,m,g);A.transmission>0?n.push(p):A.transparent===!0?s.push(p):e.push(p)}function c(d,u,A,f,m,g){const p=o(d,u,A,f,m,g);A.transmission>0?n.unshift(p):A.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||u_),n.length>1&&n.sort(u||fd),s.length>1&&s.sort(u||fd)}function h(){for(let d=t,u=i.length;d<u;d++){const A=i[d];if(A.id===null)break;A.id=null,A.object=null,A.geometry=null,A.material=null,A.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function f_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new pd,i.set(n,[o])):s>=r.length?(o=new pd,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function p_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Ut};break;case"SpotLight":e={position:new T,direction:new T,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function g_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let m_=0;function E_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function __(i){const t=new p_,e=g_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new T);const s=new T,r=new oe,o=new oe;function a(l){let h=0,d=0,u=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let A=0,f=0,m=0,g=0,p=0,C=0,v=0,E=0,S=0,w=0,B=0;l.sort(E_);for(let I=0,_=l.length;I<_;I++){const L=l[I],W=L.color,G=L.intensity,q=L.distance,O=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=W.r*G,d+=W.g*G,u+=W.b*G;else if(L.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(L.sh.coefficients[P],G);B++}else if(L.isDirectionalLight){const P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const U=L.shadow,F=e.get(L);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.directionalShadow[A]=F,n.directionalShadowMap[A]=O,n.directionalShadowMatrix[A]=L.shadow.matrix,C++}n.directional[A]=P,A++}else if(L.isSpotLight){const P=t.get(L);P.position.setFromMatrixPosition(L.matrixWorld),P.color.copy(W).multiplyScalar(G),P.distance=q,P.coneCos=Math.cos(L.angle),P.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),P.decay=L.decay,n.spot[m]=P;const U=L.shadow;if(L.map&&(n.spotLightMap[S]=L.map,S++,U.updateMatrices(L),L.castShadow&&w++),n.spotLightMatrix[m]=U.matrix,L.castShadow){const F=e.get(L);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,n.spotShadow[m]=F,n.spotShadowMap[m]=O,E++}m++}else if(L.isRectAreaLight){const P=t.get(L);P.color.copy(W).multiplyScalar(G),P.halfWidth.set(L.width*.5,0,0),P.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=P,g++}else if(L.isPointLight){const P=t.get(L);if(P.color.copy(L.color).multiplyScalar(L.intensity),P.distance=L.distance,P.decay=L.decay,L.castShadow){const U=L.shadow,F=e.get(L);F.shadowIntensity=U.intensity,F.shadowBias=U.bias,F.shadowNormalBias=U.normalBias,F.shadowRadius=U.radius,F.shadowMapSize=U.mapSize,F.shadowCameraNear=U.camera.near,F.shadowCameraFar=U.camera.far,n.pointShadow[f]=F,n.pointShadowMap[f]=O,n.pointShadowMatrix[f]=L.shadow.matrix,v++}n.point[f]=P,f++}else if(L.isHemisphereLight){const P=t.get(L);P.skyColor.copy(L.color).multiplyScalar(G),P.groundColor.copy(L.groundColor).multiplyScalar(G),n.hemi[p]=P,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==A||R.pointLength!==f||R.spotLength!==m||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==C||R.numPointShadows!==v||R.numSpotShadows!==E||R.numSpotMaps!==S||R.numLightProbes!==B)&&(n.directional.length=A,n.spot.length=m,n.rectArea.length=g,n.point.length=f,n.hemi.length=p,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=C,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=E+S-w,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=B,R.directionalLength=A,R.pointLength=f,R.spotLength=m,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=C,R.numPointShadows=v,R.numSpotShadows=E,R.numSpotMaps=S,R.numLightProbes=B,n.version=m_++)}function c(l,h){let d=0,u=0,A=0,f=0,m=0;const g=h.matrixWorldInverse;for(let p=0,C=l.length;p<C;p++){const v=l[p];if(v.isDirectionalLight){const E=n.directional[d];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),d++}else if(v.isSpotLight){const E=n.spot[A];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),A++}else if(v.isRectAreaLight){const E=n.rectArea[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),o.identity(),r.copy(v.matrixWorld),r.premultiply(g),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),f++}else if(v.isPointLight){const E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(g),u++}else if(v.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function gd(i){const t=new __(i),e=[],n=[];function s(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function x_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new gd(i),t.set(s,[a])):r>=o.length?(a=new gd(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}const v_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,y_=`uniform sampler2D shadow_pass;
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
}`;function C_(i,t,e){let n=new Dl;const s=new nt,r=new nt,o=new re,a=new Hp({depthPacking:Mf}),c=new Vp,l={},h=e.maxTextureSize,d={[Ni]:$e,[$e]:Ni,[Sn]:Sn},u=new Hn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:v_,fragmentShader:y_}),A=u.clone();A.defines.HORIZONTAL_PASS=1;const f=new Qe;f.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new zt(f,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jd;let p=this.type;this.render=function(w,B,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const I=i.getRenderTarget(),_=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Pi),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const G=p!==li&&this.type===li,q=p===li&&this.type!==li;for(let O=0,P=w.length;O<P;O++){const U=w[O],F=U.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);const K=F.getFrameExtents();if(s.multiply(K),r.copy(F.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,F.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,F.mapSize.y=r.y)),F.map===null||G===!0||q===!0){const lt=this.type!==li?{minFilter:dn,magFilter:dn}:{};F.map!==null&&F.map.dispose(),F.map=new hs(s.x,s.y,lt),F.map.texture.name=U.name+".shadowMap",F.camera.updateProjectionMatrix()}i.setRenderTarget(F.map),i.clear();const ct=F.getViewportCount();for(let lt=0;lt<ct;lt++){const Tt=F.getViewport(lt);o.set(r.x*Tt.x,r.y*Tt.y,r.x*Tt.z,r.y*Tt.w),W.viewport(o),F.updateMatrices(U,lt),n=F.getFrustum(),E(B,R,F.camera,U,this.type)}F.isPointLightShadow!==!0&&this.type===li&&C(F,R),F.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(I,_,L)};function C(w,B){const R=t.update(m);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,A.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,A.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new hs(s.x,s.y)),u.uniforms.shadow_pass.value=w.map.texture,u.uniforms.resolution.value=w.mapSize,u.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(B,null,R,u,m,null),A.uniforms.shadow_pass.value=w.mapPass.texture,A.uniforms.resolution.value=w.mapSize,A.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(B,null,R,A,m,null)}function v(w,B,R,I){let _=null;const L=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)_=L;else if(_=R.isPointLight===!0?c:a,i.localClippingEnabled&&B.clipShadows===!0&&Array.isArray(B.clippingPlanes)&&B.clippingPlanes.length!==0||B.displacementMap&&B.displacementScale!==0||B.alphaMap&&B.alphaTest>0||B.map&&B.alphaTest>0){const W=_.uuid,G=B.uuid;let q=l[W];q===void 0&&(q={},l[W]=q);let O=q[G];O===void 0&&(O=_.clone(),q[G]=O,B.addEventListener("dispose",S)),_=O}if(_.visible=B.visible,_.wireframe=B.wireframe,I===li?_.side=B.shadowSide!==null?B.shadowSide:B.side:_.side=B.shadowSide!==null?B.shadowSide:d[B.side],_.alphaMap=B.alphaMap,_.alphaTest=B.alphaTest,_.map=B.map,_.clipShadows=B.clipShadows,_.clippingPlanes=B.clippingPlanes,_.clipIntersection=B.clipIntersection,_.displacementMap=B.displacementMap,_.displacementScale=B.displacementScale,_.displacementBias=B.displacementBias,_.wireframeLinewidth=B.wireframeLinewidth,_.linewidth=B.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){const W=i.properties.get(_);W.light=R}return _}function E(w,B,R,I,_){if(w.visible===!1)return;if(w.layers.test(B.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&_===li)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const G=t.update(w),q=w.material;if(Array.isArray(q)){const O=G.groups;for(let P=0,U=O.length;P<U;P++){const F=O[P],K=q[F.materialIndex];if(K&&K.visible){const ct=v(w,K,I,_);w.onBeforeShadow(i,w,B,R,G,ct,F),i.renderBufferDirect(R,null,G,ct,w,F),w.onAfterShadow(i,w,B,R,G,ct,F)}}}else if(q.visible){const O=v(w,q,I,_);w.onBeforeShadow(i,w,B,R,G,O,null),i.renderBufferDirect(R,null,G,O,w,null),w.onAfterShadow(i,w,B,R,G,O,null)}}const W=w.children;for(let G=0,q=W.length;G<q;G++)E(W[G],B,R,I,_)}function S(w){w.target.removeEventListener("dispose",S);for(const R in l){const I=l[R],_=w.target.uuid;_ in I&&(I[_].dispose(),delete I[_])}}}const I_={[Sc]:wc,[bc]:Rc,[Bc]:Dc,[Zs]:Tc,[wc]:Sc,[Rc]:bc,[Dc]:Bc,[Tc]:Zs};function M_(i,t){function e(){let Q=!1;const pt=new re;let Y=null;const Z=new re(0,0,0,0);return{setMask:function(_t){Y!==_t&&!Q&&(i.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){Q=_t},setClear:function(_t,mt,qt,Ce,We){We===!0&&(_t*=Ce,mt*=Ce,qt*=Ce),pt.set(_t,mt,qt,Ce),Z.equals(pt)===!1&&(i.clearColor(_t,mt,qt,Ce),Z.copy(pt))},reset:function(){Q=!1,Y=null,Z.set(-1,0,0,0)}}}function n(){let Q=!1,pt=!1,Y=null,Z=null,_t=null;return{setReversed:function(mt){if(pt!==mt){const qt=t.get("EXT_clip_control");pt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const Ce=_t;_t=null,this.setClear(Ce)}pt=mt},getReversed:function(){return pt},setTest:function(mt){mt?dt(i.DEPTH_TEST):Rt(i.DEPTH_TEST)},setMask:function(mt){Y!==mt&&!Q&&(i.depthMask(mt),Y=mt)},setFunc:function(mt){if(pt&&(mt=I_[mt]),Z!==mt){switch(mt){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case bc:i.depthFunc(i.LESS);break;case Zs:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case Tc:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Dc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=mt}},setLocked:function(mt){Q=mt},setClear:function(mt){_t!==mt&&(pt&&(mt=1-mt),i.clearDepth(mt),_t=mt)},reset:function(){Q=!1,Y=null,Z=null,_t=null,pt=!1}}}function s(){let Q=!1,pt=null,Y=null,Z=null,_t=null,mt=null,qt=null,Ce=null,We=null;return{setTest:function(de){Q||(de?dt(i.STENCIL_TEST):Rt(i.STENCIL_TEST))},setMask:function(de){pt!==de&&!Q&&(i.stencilMask(de),pt=de)},setFunc:function(de,Rn,ti){(Y!==de||Z!==Rn||_t!==ti)&&(i.stencilFunc(de,Rn,ti),Y=de,Z=Rn,_t=ti)},setOp:function(de,Rn,ti){(mt!==de||qt!==Rn||Ce!==ti)&&(i.stencilOp(de,Rn,ti),mt=de,qt=Rn,Ce=ti)},setLocked:function(de){Q=de},setClear:function(de){We!==de&&(i.clearStencil(de),We=de)},reset:function(){Q=!1,pt=null,Y=null,Z=null,_t=null,mt=null,qt=null,Ce=null,We=null}}}const r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,A=[],f=null,m=!1,g=null,p=null,C=null,v=null,E=null,S=null,w=null,B=new Ut(0,0,0),R=0,I=!1,_=null,L=null,W=null,G=null,q=null;const O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,U=0;const F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(F)[1]),P=U>=1):F.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),P=U>=2);let K=null,ct={};const lt=i.getParameter(i.SCISSOR_BOX),Tt=i.getParameter(i.VIEWPORT),Jt=new re().fromArray(lt),X=new re().fromArray(Tt);function at(Q,pt,Y,Z){const _t=new Uint8Array(4),mt=i.createTexture();i.bindTexture(Q,mt),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<Y;qt++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(pt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(pt+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return mt}const St={};St[i.TEXTURE_2D]=at(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=at(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=at(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=at(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),dt(i.DEPTH_TEST),o.setFunc(Zs),it(!1),vt(ah),dt(i.CULL_FACE),b(Pi);function dt(Q){h[Q]!==!0&&(i.enable(Q),h[Q]=!0)}function Rt(Q){h[Q]!==!1&&(i.disable(Q),h[Q]=!1)}function Ht(Q,pt){return d[Q]!==pt?(i.bindFramebuffer(Q,pt),d[Q]=pt,Q===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=pt),Q===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=pt),!0):!1}function kt(Q,pt){let Y=A,Z=!1;if(Q){Y=u.get(pt),Y===void 0&&(Y=[],u.set(pt,Y));const _t=Q.textures;if(Y.length!==_t.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,qt=_t.length;mt<qt;mt++)Y[mt]=i.COLOR_ATTACHMENT0+mt;Y.length=_t.length,Z=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,Z=!0);Z&&i.drawBuffers(Y)}function jt(Q){return f!==Q?(i.useProgram(Q),f=Q,!0):!1}const j={[ts]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};j[ju]=i.MIN,j[tf]=i.MAX;const ot={[ef]:i.ZERO,[nf]:i.ONE,[sf]:i.SRC_COLOR,[Ic]:i.SRC_ALPHA,[hf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[rf]:i.ONE_MINUS_SRC_COLOR,[Mc]:i.ONE_MINUS_SRC_ALPHA,[lf]:i.ONE_MINUS_DST_COLOR,[af]:i.ONE_MINUS_DST_ALPHA,[df]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[uf]:i.CONSTANT_ALPHA,[ff]:i.ONE_MINUS_CONSTANT_ALPHA};function b(Q,pt,Y,Z,_t,mt,qt,Ce,We,de){if(Q===Pi){m===!0&&(Rt(i.BLEND),m=!1);return}if(m===!1&&(dt(i.BLEND),m=!0),Q!==Ku){if(Q!==g||de!==I){if((p!==ts||E!==ts)&&(i.blendEquation(i.FUNC_ADD),p=ts,E=ts),de)switch(Q){case Xs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFunc(i.ONE,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Xs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Cc:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case ch:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case lh:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}C=null,v=null,S=null,w=null,B.set(0,0,0),R=0,g=Q,I=de}return}_t=_t||pt,mt=mt||Y,qt=qt||Z,(pt!==p||_t!==E)&&(i.blendEquationSeparate(j[pt],j[_t]),p=pt,E=_t),(Y!==C||Z!==v||mt!==S||qt!==w)&&(i.blendFuncSeparate(ot[Y],ot[Z],ot[mt],ot[qt]),C=Y,v=Z,S=mt,w=qt),(Ce.equals(B)===!1||We!==R)&&(i.blendColor(Ce.r,Ce.g,Ce.b,We),B.copy(Ce),R=We),g=Q,I=!1}function bt(Q,pt){Q.side===Sn?Rt(i.CULL_FACE):dt(i.CULL_FACE);let Y=Q.side===$e;pt&&(Y=!Y),it(Y),Q.blending===Xs&&Q.transparent===!1?b(Pi):b(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),r.setMask(Q.colorWrite);const Z=Q.stencilWrite;a.setTest(Z),Z&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Qt(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?dt(i.SAMPLE_ALPHA_TO_COVERAGE):Rt(i.SAMPLE_ALPHA_TO_COVERAGE)}function it(Q){_!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),_=Q)}function vt(Q){Q!==Yu?(dt(i.CULL_FACE),Q!==L&&(Q===ah?i.cullFace(i.BACK):Q===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Rt(i.CULL_FACE),L=Q}function ht(Q){Q!==W&&(P&&i.lineWidth(Q),W=Q)}function Qt(Q,pt,Y){Q?(dt(i.POLYGON_OFFSET_FILL),(G!==pt||q!==Y)&&(i.polygonOffset(pt,Y),G=pt,q=Y)):Rt(i.POLYGON_OFFSET_FILL)}function Et(Q){Q?dt(i.SCISSOR_TEST):Rt(i.SCISSOR_TEST)}function M(Q){Q===void 0&&(Q=i.TEXTURE0+O-1),K!==Q&&(i.activeTexture(Q),K=Q)}function x(Q,pt,Y){Y===void 0&&(K===null?Y=i.TEXTURE0+O-1:Y=K);let Z=ct[Y];Z===void 0&&(Z={type:void 0,texture:void 0},ct[Y]=Z),(Z.type!==Q||Z.texture!==pt)&&(K!==Y&&(i.activeTexture(Y),K=Y),i.bindTexture(Q,pt||St[Q]),Z.type=Q,Z.texture=pt)}function z(){const Q=ct[K];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function wt(){try{i.texSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function $t(){try{i.texStorage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ct(){try{i.texImage2D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ft(){try{i.texImage3D.apply(i,arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Ot(Q){Jt.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),Jt.copy(Q))}function It(Q){X.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),X.copy(Q))}function Zt(Q,pt){let Y=l.get(pt);Y===void 0&&(Y=new WeakMap,l.set(pt,Y));let Z=Y.get(Q);Z===void 0&&(Z=i.getUniformBlockIndex(pt,Q.name),Y.set(Q,Z))}function Yt(Q,pt){const Z=l.get(pt).get(Q);c.get(pt)!==Z&&(i.uniformBlockBinding(pt,Z,Q.__bindingPointIndex),c.set(pt,Z))}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},K=null,ct={},d={},u=new WeakMap,A=[],f=null,m=!1,g=null,p=null,C=null,v=null,E=null,S=null,w=null,B=new Ut(0,0,0),R=0,I=!1,_=null,L=null,W=null,G=null,q=null,Jt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:dt,disable:Rt,bindFramebuffer:Ht,drawBuffers:kt,useProgram:jt,setBlending:b,setMaterial:bt,setFlipSided:it,setCullFace:vt,setLineWidth:ht,setPolygonOffset:Qt,setScissorTest:Et,activeTexture:M,bindTexture:x,unbindTexture:z,compressedTexImage2D:J,compressedTexImage3D:et,texImage2D:Ct,texImage3D:Ft,updateUBOMapping:Zt,uniformBlockBinding:Yt,texStorage2D:$t,texStorage3D:rt,texSubImage2D:$,texSubImage3D:wt,compressedTexSubImage2D:ft,compressedTexSubImage3D:xt,scissor:Ot,viewport:It,reset:me}}function S_(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new nt,h=new WeakMap;let d;const u=new WeakMap;let A=!1;try{A=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function f(M,x){return A?new OffscreenCanvas(M,x):sa("canvas")}function m(M,x,z){let J=1;const et=Et(M);if((et.width>z||et.height>z)&&(J=z/Math.max(et.width,et.height)),J<1)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const $=Math.floor(J*et.width),wt=Math.floor(J*et.height);d===void 0&&(d=f($,wt));const ft=x?f($,wt):d;return ft.width=$,ft.height=wt,ft.getContext("2d").drawImage(M,0,0,$,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+wt+")."),ft}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),M;return M}function g(M){return M.generateMipmaps}function p(M){i.generateMipmap(M)}function C(M){return M.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?i.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(M,x,z,J,et=!1){if(M!==null){if(i[M]!==void 0)return i[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let $=x;if(x===i.RED&&(z===i.FLOAT&&($=i.R32F),z===i.HALF_FLOAT&&($=i.R16F),z===i.UNSIGNED_BYTE&&($=i.R8)),x===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.R8UI),z===i.UNSIGNED_SHORT&&($=i.R16UI),z===i.UNSIGNED_INT&&($=i.R32UI),z===i.BYTE&&($=i.R8I),z===i.SHORT&&($=i.R16I),z===i.INT&&($=i.R32I)),x===i.RG&&(z===i.FLOAT&&($=i.RG32F),z===i.HALF_FLOAT&&($=i.RG16F),z===i.UNSIGNED_BYTE&&($=i.RG8)),x===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RG8UI),z===i.UNSIGNED_SHORT&&($=i.RG16UI),z===i.UNSIGNED_INT&&($=i.RG32UI),z===i.BYTE&&($=i.RG8I),z===i.SHORT&&($=i.RG16I),z===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGB8UI),z===i.UNSIGNED_SHORT&&($=i.RGB16UI),z===i.UNSIGNED_INT&&($=i.RGB32UI),z===i.BYTE&&($=i.RGB8I),z===i.SHORT&&($=i.RGB16I),z===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&($=i.RGBA8UI),z===i.UNSIGNED_SHORT&&($=i.RGBA16UI),z===i.UNSIGNED_INT&&($=i.RGBA32UI),z===i.BYTE&&($=i.RGBA8I),z===i.SHORT&&($=i.RGBA16I),z===i.INT&&($=i.RGBA32I)),x===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),x===i.RGBA){const wt=et?na:se.getTransfer(J);z===i.FLOAT&&($=i.RGBA32F),z===i.HALF_FLOAT&&($=i.RGBA16F),z===i.UNSIGNED_BYTE&&($=wt===fe?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function E(M,x){let z;return M?x===null||x===cs||x===er?z=i.DEPTH24_STENCIL8:x===on?z=i.DEPTH32F_STENCIL8:x===Or&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===cs||x===er?z=i.DEPTH_COMPONENT24:x===on?z=i.DEPTH_COMPONENT32F:x===Or&&(z=i.DEPTH_COMPONENT16),z}function S(M,x){return g(M)===!0||M.isFramebufferTexture&&M.minFilter!==dn&&M.minFilter!==ln?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function w(M){const x=M.target;x.removeEventListener("dispose",w),R(x),x.isVideoTexture&&h.delete(x)}function B(M){const x=M.target;x.removeEventListener("dispose",B),_(x)}function R(M){const x=n.get(M);if(x.__webglInit===void 0)return;const z=M.source,J=u.get(z);if(J){const et=J[x.__cacheKey];et.usedTimes--,et.usedTimes===0&&I(M),Object.keys(J).length===0&&u.delete(z)}n.remove(M)}function I(M){const x=n.get(M);i.deleteTexture(x.__webglTexture);const z=M.source,J=u.get(z);delete J[x.__cacheKey],o.memory.textures--}function _(M){const x=n.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),n.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(x.__webglFramebuffer[J]))for(let et=0;et<x.__webglFramebuffer[J].length;et++)i.deleteFramebuffer(x.__webglFramebuffer[J][et]);else i.deleteFramebuffer(x.__webglFramebuffer[J]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[J])}else{if(Array.isArray(x.__webglFramebuffer))for(let J=0;J<x.__webglFramebuffer.length;J++)i.deleteFramebuffer(x.__webglFramebuffer[J]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let J=0;J<x.__webglColorRenderbuffer.length;J++)x.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[J]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const z=M.textures;for(let J=0,et=z.length;J<et;J++){const $=n.get(z[J]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(z[J])}n.remove(M)}let L=0;function W(){L=0}function G(){const M=L;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),L+=1,M}function q(M){const x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function O(M,x){const z=n.get(M);if(M.isVideoTexture&&ht(M),M.isRenderTargetTexture===!1&&M.version>0&&z.__version!==M.version){const J=M.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(z,M,x);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+x)}function P(M,x){const z=n.get(M);if(M.version>0&&z.__version!==M.version){X(z,M,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+x)}function U(M,x){const z=n.get(M);if(M.version>0&&z.__version!==M.version){X(z,M,x);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+x)}function F(M,x){const z=n.get(M);if(M.version>0&&z.__version!==M.version){at(z,M,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+x)}const K={[tr]:i.REPEAT,[Ri]:i.CLAMP_TO_EDGE,[Uc]:i.MIRRORED_REPEAT},ct={[dn]:i.NEAREST,[Cf]:i.NEAREST_MIPMAP_NEAREST,[so]:i.NEAREST_MIPMAP_LINEAR,[ln]:i.LINEAR,[Sa]:i.LINEAR_MIPMAP_NEAREST,[Gn]:i.LINEAR_MIPMAP_LINEAR},lt={[wf]:i.NEVER,[Lf]:i.ALWAYS,[bf]:i.LESS,[dA]:i.LEQUAL,[Bf]:i.EQUAL,[Df]:i.GEQUAL,[Tf]:i.GREATER,[Rf]:i.NOTEQUAL};function Tt(M,x){if(x.type===on&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ln||x.magFilter===Sa||x.magFilter===so||x.magFilter===Gn||x.minFilter===ln||x.minFilter===Sa||x.minFilter===so||x.minFilter===Gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(M,i.TEXTURE_WRAP_S,K[x.wrapS]),i.texParameteri(M,i.TEXTURE_WRAP_T,K[x.wrapT]),(M===i.TEXTURE_3D||M===i.TEXTURE_2D_ARRAY)&&i.texParameteri(M,i.TEXTURE_WRAP_R,K[x.wrapR]),i.texParameteri(M,i.TEXTURE_MAG_FILTER,ct[x.magFilter]),i.texParameteri(M,i.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(i.texParameteri(M,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(M,i.TEXTURE_COMPARE_FUNC,lt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===dn||x.minFilter!==so&&x.minFilter!==Gn||x.type===on&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(M,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Jt(M,x){let z=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",w));const J=x.source;let et=u.get(J);et===void 0&&(et={},u.set(J,et));const $=q(x);if($!==M.__cacheKey){et[$]===void 0&&(et[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,z=!0),et[$].usedTimes++;const wt=et[M.__cacheKey];wt!==void 0&&(et[M.__cacheKey].usedTimes--,wt.usedTimes===0&&I(x)),M.__cacheKey=$,M.__webglTexture=et[$].texture}return z}function X(M,x,z){let J=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(J=i.TEXTURE_3D);const et=Jt(M,x),$=x.source;e.bindTexture(J,M.__webglTexture,i.TEXTURE0+z);const wt=n.get($);if($.version!==wt.__version||et===!0){e.activeTexture(i.TEXTURE0+z);const ft=se.getPrimaries(se.workingColorSpace),xt=x.colorSpace===Yn?null:se.getPrimaries(x.colorSpace),$t=x.colorSpace===Yn||ft===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let rt=m(x.image,!1,s.maxTextureSize);rt=Qt(x,rt);const Ct=r.convert(x.format,x.colorSpace),Ft=r.convert(x.type);let Ot=v(x.internalFormat,Ct,Ft,x.colorSpace,x.isVideoTexture);Tt(J,x);let It;const Zt=x.mipmaps,Yt=x.isVideoTexture!==!0,me=wt.__version===void 0||et===!0,Q=$.dataReady,pt=S(x,rt);if(x.isDepthTexture)Ot=E(x.format===nr,x.type),me&&(Yt?e.texStorage2D(i.TEXTURE_2D,1,Ot,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Ot,rt.width,rt.height,0,Ct,Ft,null));else if(x.isDataTexture)if(Zt.length>0){Yt&&me&&e.texStorage2D(i.TEXTURE_2D,pt,Ot,Zt[0].width,Zt[0].height);for(let Y=0,Z=Zt.length;Y<Z;Y++)It=Zt[Y],Yt?Q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,It.width,It.height,Ct,Ft,It.data):e.texImage2D(i.TEXTURE_2D,Y,Ot,It.width,It.height,0,Ct,Ft,It.data);x.generateMipmaps=!1}else Yt?(me&&e.texStorage2D(i.TEXTURE_2D,pt,Ot,rt.width,rt.height),Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,Ct,Ft,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Ot,rt.width,rt.height,0,Ct,Ft,rt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Yt&&me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ot,Zt[0].width,Zt[0].height,rt.depth);for(let Y=0,Z=Zt.length;Y<Z;Y++)if(It=Zt[Y],x.format!==ze)if(Ct!==null)if(Yt){if(Q)if(x.layerUpdates.size>0){const _t=qh(It.width,It.height,x.format,x.type);for(const mt of x.layerUpdates){const qt=It.data.subarray(mt*_t/It.data.BYTES_PER_ELEMENT,(mt+1)*_t/It.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,mt,It.width,It.height,1,Ct,qt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,It.width,It.height,rt.depth,Ct,It.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ot,It.width,It.height,rt.depth,0,It.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Yt?Q&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,It.width,It.height,rt.depth,Ct,Ft,It.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ot,It.width,It.height,rt.depth,0,Ct,Ft,It.data)}else{Yt&&me&&e.texStorage2D(i.TEXTURE_2D,pt,Ot,Zt[0].width,Zt[0].height);for(let Y=0,Z=Zt.length;Y<Z;Y++)It=Zt[Y],x.format!==ze?Ct!==null?Yt?Q&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,It.width,It.height,Ct,It.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ot,It.width,It.height,0,It.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?Q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,It.width,It.height,Ct,Ft,It.data):e.texImage2D(i.TEXTURE_2D,Y,Ot,It.width,It.height,0,Ct,Ft,It.data)}else if(x.isDataArrayTexture)if(Yt){if(me&&e.texStorage3D(i.TEXTURE_2D_ARRAY,pt,Ot,rt.width,rt.height,rt.depth),Q)if(x.layerUpdates.size>0){const Y=qh(rt.width,rt.height,x.format,x.type);for(const Z of x.layerUpdates){const _t=rt.data.subarray(Z*Y/rt.data.BYTES_PER_ELEMENT,(Z+1)*Y/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,rt.width,rt.height,1,Ct,Ft,_t)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Ct,Ft,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ot,rt.width,rt.height,rt.depth,0,Ct,Ft,rt.data);else if(x.isData3DTexture)Yt?(me&&e.texStorage3D(i.TEXTURE_3D,pt,Ot,rt.width,rt.height,rt.depth),Q&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Ct,Ft,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Ot,rt.width,rt.height,rt.depth,0,Ct,Ft,rt.data);else if(x.isFramebufferTexture){if(me)if(Yt)e.texStorage2D(i.TEXTURE_2D,pt,Ot,rt.width,rt.height);else{let Y=rt.width,Z=rt.height;for(let _t=0;_t<pt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ot,Y,Z,0,Ct,Ft,null),Y>>=1,Z>>=1}}else if(Zt.length>0){if(Yt&&me){const Y=Et(Zt[0]);e.texStorage2D(i.TEXTURE_2D,pt,Ot,Y.width,Y.height)}for(let Y=0,Z=Zt.length;Y<Z;Y++)It=Zt[Y],Yt?Q&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Ct,Ft,It):e.texImage2D(i.TEXTURE_2D,Y,Ot,Ct,Ft,It);x.generateMipmaps=!1}else if(Yt){if(me){const Y=Et(rt);e.texStorage2D(i.TEXTURE_2D,pt,Ot,Y.width,Y.height)}Q&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Ct,Ft,rt)}else e.texImage2D(i.TEXTURE_2D,0,Ot,Ct,Ft,rt);g(x)&&p(J),wt.__version=$.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function at(M,x,z){if(x.image.length!==6)return;const J=Jt(M,x),et=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,M.__webglTexture,i.TEXTURE0+z);const $=n.get(et);if(et.version!==$.__version||J===!0){e.activeTexture(i.TEXTURE0+z);const wt=se.getPrimaries(se.workingColorSpace),ft=x.colorSpace===Yn?null:se.getPrimaries(x.colorSpace),xt=x.colorSpace===Yn||wt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const $t=x.isCompressedTexture||x.image[0].isCompressedTexture,rt=x.image[0]&&x.image[0].isDataTexture,Ct=[];for(let Z=0;Z<6;Z++)!$t&&!rt?Ct[Z]=m(x.image[Z],!0,s.maxCubemapSize):Ct[Z]=rt?x.image[Z].image:x.image[Z],Ct[Z]=Qt(x,Ct[Z]);const Ft=Ct[0],Ot=r.convert(x.format,x.colorSpace),It=r.convert(x.type),Zt=v(x.internalFormat,Ot,It,x.colorSpace),Yt=x.isVideoTexture!==!0,me=$.__version===void 0||J===!0,Q=et.dataReady;let pt=S(x,Ft);Tt(i.TEXTURE_CUBE_MAP,x);let Y;if($t){Yt&&me&&e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Zt,Ft.width,Ft.height);for(let Z=0;Z<6;Z++){Y=Ct[Z].mipmaps;for(let _t=0;_t<Y.length;_t++){const mt=Y[_t];x.format!==ze?Ot!==null?Yt?Q&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Ot,mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Zt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Yt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,0,0,mt.width,mt.height,Ot,It,mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t,Zt,mt.width,mt.height,0,Ot,It,mt.data)}}}else{if(Y=x.mipmaps,Yt&&me){Y.length>0&&pt++;const Z=Et(Ct[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,pt,Zt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(rt){Yt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ct[Z].width,Ct[Z].height,Ot,It,Ct[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Zt,Ct[Z].width,Ct[Z].height,0,Ot,It,Ct[Z].data);for(let _t=0;_t<Y.length;_t++){const qt=Y[_t].image[Z].image;Yt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,qt.width,qt.height,Ot,It,qt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Zt,qt.width,qt.height,0,Ot,It,qt.data)}}else{Yt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ot,It,Ct[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Zt,Ot,It,Ct[Z]);for(let _t=0;_t<Y.length;_t++){const mt=Y[_t];Yt?Q&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,0,0,Ot,It,mt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,_t+1,Zt,Ot,It,mt.image[Z])}}}g(x)&&p(i.TEXTURE_CUBE_MAP),$.__version=et.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function St(M,x,z,J,et,$){const wt=r.convert(z.format,z.colorSpace),ft=r.convert(z.type),xt=v(z.internalFormat,wt,ft,z.colorSpace),$t=n.get(x),rt=n.get(z);if(rt.__renderTarget=x,!$t.__hasExternalTextures){const Ct=Math.max(1,x.width>>$),Ft=Math.max(1,x.height>>$);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,$,xt,Ct,Ft,x.depth,0,wt,ft,null):e.texImage2D(et,$,xt,Ct,Ft,0,wt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,M),vt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,et,rt.__webglTexture,0,it(x)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,et,rt.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function dt(M,x,z){if(i.bindRenderbuffer(i.RENDERBUFFER,M),x.depthBuffer){const J=x.depthTexture,et=J&&J.isDepthTexture?J.type:null,$=E(x.stencilBuffer,et),wt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=it(x);vt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,$,x.width,x.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,M)}else{const J=x.textures;for(let et=0;et<J.length;et++){const $=J[et],wt=r.convert($.format,$.colorSpace),ft=r.convert($.type),xt=v($.internalFormat,wt,ft,$.colorSpace),$t=it(x);z&&vt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$t,xt,x.width,x.height):vt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$t,xt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,xt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Rt(M,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(x.depthTexture);J.__renderTarget=x,(!J.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),O(x.depthTexture,0);const et=J.__webglTexture,$=it(x);if(x.depthTexture.format===Js)vt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(x.depthTexture.format===nr)vt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ht(M){const x=n.get(M),z=M.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==M.depthTexture){const J=M.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),J){const et=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,J.removeEventListener("dispose",et)};J.addEventListener("dispose",et),x.__depthDisposeCallback=et}x.__boundDepthTexture=J}if(M.depthTexture&&!x.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");Rt(x.__webglFramebuffer,M)}else if(z){x.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[J]),x.__webglDepthbuffer[J]===void 0)x.__webglDepthbuffer[J]=i.createRenderbuffer(),dt(x.__webglDepthbuffer[J],M,!1);else{const et=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),dt(x.__webglDepthbuffer,M,!1);else{const J=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(M,x,z){const J=n.get(M);x!==void 0&&St(J.__webglFramebuffer,M,M.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ht(M)}function jt(M){const x=M.texture,z=n.get(M),J=n.get(x);M.addEventListener("dispose",B);const et=M.textures,$=M.isWebGLCubeRenderTarget===!0,wt=et.length>1;if(wt||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=x.version,o.memory.textures++),$){z.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer[ft]=[];for(let xt=0;xt<x.mipmaps.length;xt++)z.__webglFramebuffer[ft][xt]=i.createFramebuffer()}else z.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){z.__webglFramebuffer=[];for(let ft=0;ft<x.mipmaps.length;ft++)z.__webglFramebuffer[ft]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(wt)for(let ft=0,xt=et.length;ft<xt;ft++){const $t=n.get(et[ft]);$t.__webglTexture===void 0&&($t.__webglTexture=i.createTexture(),o.memory.textures++)}if(M.samples>0&&vt(M)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){const xt=et[ft];z.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[ft]);const $t=r.convert(xt.format,xt.colorSpace),rt=r.convert(xt.type),Ct=v(xt.internalFormat,$t,rt,xt.colorSpace,M.isXRRenderTarget===!0),Ft=it(M);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ft,Ct,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,z.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),M.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),dt(z.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Tt(i.TEXTURE_CUBE_MAP,x);for(let ft=0;ft<6;ft++)if(x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)St(z.__webglFramebuffer[ft][xt],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,xt);else St(z.__webglFramebuffer[ft],M,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);g(x)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let ft=0,xt=et.length;ft<xt;ft++){const $t=et[ft],rt=n.get($t);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Tt(i.TEXTURE_2D,$t),St(z.__webglFramebuffer,M,$t,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),g($t)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(ft=M.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,J.__webglTexture),Tt(ft,x),x.mipmaps&&x.mipmaps.length>0)for(let xt=0;xt<x.mipmaps.length;xt++)St(z.__webglFramebuffer[xt],M,x,i.COLOR_ATTACHMENT0,ft,xt);else St(z.__webglFramebuffer,M,x,i.COLOR_ATTACHMENT0,ft,0);g(x)&&p(ft),e.unbindTexture()}M.depthBuffer&&Ht(M)}function j(M){const x=M.textures;for(let z=0,J=x.length;z<J;z++){const et=x[z];if(g(et)){const $=C(M),wt=n.get(et).__webglTexture;e.bindTexture($,wt),p($),e.unbindTexture()}}}const ot=[],b=[];function bt(M){if(M.samples>0){if(vt(M)===!1){const x=M.textures,z=M.width,J=M.height;let et=i.COLOR_BUFFER_BIT;const $=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(M),ft=x.length>1;if(ft)for(let xt=0;xt<x.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let xt=0;xt<x.length;xt++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);const $t=n.get(x[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,$t,0)}i.blitFramebuffer(0,0,z,J,0,0,z,J,et,i.NEAREST),c===!0&&(ot.length=0,b.length=0,ot.push(i.COLOR_ATTACHMENT0+xt),M.depthBuffer&&M.resolveDepthBuffer===!1&&(ot.push($),b.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,b)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let xt=0;xt<x.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);const $t=n.get(x[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,$t,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&c){const x=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function it(M){return Math.min(s.maxSamples,M.samples)}function vt(M){const x=n.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function ht(M){const x=o.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function Qt(M,x){const z=M.colorSpace,J=M.format,et=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||z!==ls&&z!==Yn&&(se.getTransfer(z)===fe?(J!==ze||et!==ke)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),x}function Et(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(l.width=M.naturalWidth||M.width,l.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(l.width=M.displayWidth,l.height=M.displayHeight):(l.width=M.width,l.height=M.height),l}this.allocateTextureUnit=G,this.resetTextureUnits=W,this.setTexture2D=O,this.setTexture2DArray=P,this.setTexture3D=U,this.setTextureCube=F,this.rebindTextures=kt,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=St,this.useMultisampledRTT=vt}function w_(i,t){function e(n,s=Yn){let r;const o=se.getTransfer(s);if(n===ke)return i.UNSIGNED_BYTE;if(n===Il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===rA)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===iA)return i.BYTE;if(n===sA)return i.SHORT;if(n===Or)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===cs)return i.UNSIGNED_INT;if(n===on)return i.FLOAT;if(n===zn)return i.HALF_FLOAT;if(n===oA)return i.ALPHA;if(n===aA)return i.RGB;if(n===ze)return i.RGBA;if(n===cA)return i.LUMINANCE;if(n===lA)return i.LUMINANCE_ALPHA;if(n===Js)return i.DEPTH_COMPONENT;if(n===nr)return i.DEPTH_STENCIL;if(n===ui)return i.RED;if(n===Sl)return i.RED_INTEGER;if(n===ns)return i.RG;if(n===wl)return i.RG_INTEGER;if(n===bl)return i.RGBA_INTEGER;if(n===Wo||n===Rr||n===qo||n===Dr)if(o===fe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Rr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ko||n===Fc||n===$o||n===Qc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Fc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Qc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zo||n===jo||n===ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Zo||n===jo)return o===fe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Gr||n===Nc||n===kc||n===Oc||n===zr||n===Gc||n===zc||n===Hc||n===Vc||n===Wc||n===qc||n===Yc||n===Xc||n===Jc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Gr)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Nc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===kc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Oc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zr)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Gc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===zc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Hc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Wc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jc)return o===fe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Lr||n===Kc||n===ea)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Lr)return o===fe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ea)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hA||n===$c||n===Zc||n===jc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Lr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$c)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===jc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===er?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}const b_={type:"move"};class cc{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ee,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ee,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ee,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const m of t.hand.values()){const g=e.getJointPose(m,n),p=this._getHandJoint(l,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),A=.02,f=.005;l.inputState.pinching&&u>A+f?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=A-f&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(b_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ee;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const B_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T_=`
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

}`;class R_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Hn({vertexShader:B_,fragmentShader:T_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new zt(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class D_ extends ar{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,A=null,f=null;const m=new R_,g=e.getContextAttributes();let p=null,C=null;const v=[],E=[],S=new nt;let w=null;const B=new mn;B.viewport=new re;const R=new mn;R.viewport=new re;const I=[B,R],_=new jp;let L=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let at=v[X];return at===void 0&&(at=new cc,v[X]=at),at.getTargetRaySpace()},this.getControllerGrip=function(X){let at=v[X];return at===void 0&&(at=new cc,v[X]=at),at.getGripSpace()},this.getHand=function(X){let at=v[X];return at===void 0&&(at=new cc,v[X]=at),at.getHandSpace()};function G(X){const at=E.indexOf(X.inputSource);if(at===-1)return;const St=v[at];St!==void 0&&(St.update(X.inputSource,X.frame,l||o),St.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",O);for(let X=0;X<v.length;X++){const at=E[X];at!==null&&(E[X]=null,v[X].disconnect(at))}L=null,W=null,m.reset(),t.setRenderTarget(p),A=null,u=null,d=null,s=null,C=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(S.width,S.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return u!==null?u:A},this.getBinding=function(){return d},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",O),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(S),s.renderState.layers===void 0){const at={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};A=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:A}),t.setPixelRatio(1),t.setSize(A.framebufferWidth,A.framebufferHeight,!1),C=new hs(A.framebufferWidth,A.framebufferHeight,{format:ze,type:ke,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,St=null,dt=null;g.depth&&(dt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?nr:Js,St=g.stencil?er:cs);const Rt={colorFormat:e.RGBA8,depthFormat:dt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Rt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),C=new hs(u.textureWidth,u.textureHeight,{format:ze,type:ke,depthTexture:new wA(u.textureWidth,u.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Jt.setContext(s),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function O(X){for(let at=0;at<X.removed.length;at++){const St=X.removed[at],dt=E.indexOf(St);dt>=0&&(E[dt]=null,v[dt].disconnect(St))}for(let at=0;at<X.added.length;at++){const St=X.added[at];let dt=E.indexOf(St);if(dt===-1){for(let Ht=0;Ht<v.length;Ht++)if(Ht>=E.length){E.push(St),dt=Ht;break}else if(E[Ht]===null){E[Ht]=St,dt=Ht;break}if(dt===-1)break}const Rt=v[dt];Rt&&Rt.connect(St)}}const P=new T,U=new T;function F(X,at,St){P.setFromMatrixPosition(at.matrixWorld),U.setFromMatrixPosition(St.matrixWorld);const dt=P.distanceTo(U),Rt=at.projectionMatrix.elements,Ht=St.projectionMatrix.elements,kt=Rt[14]/(Rt[10]-1),jt=Rt[14]/(Rt[10]+1),j=(Rt[9]+1)/Rt[5],ot=(Rt[9]-1)/Rt[5],b=(Rt[8]-1)/Rt[0],bt=(Ht[8]+1)/Ht[0],it=kt*b,vt=kt*bt,ht=dt/(-b+bt),Qt=ht*-b;if(at.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Qt),X.translateZ(ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Rt[10]===-1)X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse);else{const Et=kt+ht,M=jt+ht,x=it-Qt,z=vt+(dt-Qt),J=j*jt/M*Et,et=ot*jt/M*Et;X.projectionMatrix.makePerspective(x,z,J,et,Et,M),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function K(X,at){at===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(at.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let at=X.near,St=X.far;m.texture!==null&&(m.depthNear>0&&(at=m.depthNear),m.depthFar>0&&(St=m.depthFar)),_.near=R.near=B.near=at,_.far=R.far=B.far=St,(L!==_.near||W!==_.far)&&(s.updateRenderState({depthNear:_.near,depthFar:_.far}),L=_.near,W=_.far),B.layers.mask=X.layers.mask|2,R.layers.mask=X.layers.mask|4,_.layers.mask=B.layers.mask|R.layers.mask;const dt=X.parent,Rt=_.cameras;K(_,dt);for(let Ht=0;Ht<Rt.length;Ht++)K(Rt[Ht],dt);Rt.length===2?F(_,B,R):_.projectionMatrix.copy(B.projectionMatrix),ct(X,_,dt)};function ct(X,at,St){St===null?X.matrix.copy(at.matrixWorld):(X.matrix.copy(St.matrixWorld),X.matrix.invert(),X.matrix.multiply(at.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(at.projectionMatrix),X.projectionMatrixInverse.copy(at.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=el*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(u===null&&A===null))return c},this.setFoveation=function(X){c=X,u!==null&&(u.fixedFoveation=X),A!==null&&A.fixedFoveation!==void 0&&(A.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(_)};let lt=null;function Tt(X,at){if(h=at.getViewerPose(l||o),f=at,h!==null){const St=h.views;A!==null&&(t.setRenderTargetFramebuffer(C,A.framebuffer),t.setRenderTarget(C));let dt=!1;St.length!==_.cameras.length&&(_.cameras.length=0,dt=!0);for(let Ht=0;Ht<St.length;Ht++){const kt=St[Ht];let jt=null;if(A!==null)jt=A.getViewport(kt);else{const ot=d.getViewSubImage(u,kt);jt=ot.viewport,Ht===0&&(t.setRenderTargetTextures(C,ot.colorTexture,u.ignoreDepthValues?void 0:ot.depthStencilTexture),t.setRenderTarget(C))}let j=I[Ht];j===void 0&&(j=new mn,j.layers.enable(Ht),j.viewport=new re,I[Ht]=j),j.matrix.fromArray(kt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(kt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(jt.x,jt.y,jt.width,jt.height),Ht===0&&(_.matrix.copy(j.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),dt===!0&&_.cameras.push(j)}const Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){const Ht=d.getDepthInformation(St[0]);Ht&&Ht.isValid&&Ht.texture&&m.init(t,Ht,s.renderState)}}for(let St=0;St<v.length;St++){const dt=E[St],Rt=v[St];dt!==null&&Rt!==void 0&&Rt.update(dt,at,l||o)}lt&&lt(X,at),at.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:at}),f=null}const Jt=new kA;Jt.setAnimationLoop(Tt),this.setAnimationLoop=function(X){lt=X},this.dispose=function(){}}}const Ji=new Bn,L_=new oe;function P_(i,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,vA(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,C,v,E){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&A(g,p,E)):p.isMeshMatcapMaterial?(r(g,p),f(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),m(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,C,v):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===$e&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===$e&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const C=t.get(p),v=C.envMap,E=C.envMapRotation;v&&(g.envMap.value=v,Ji.copy(E),Ji.x*=-1,Ji.y*=-1,Ji.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ji.y*=-1,Ji.z*=-1),g.envMapRotation.value.setFromMatrix4(L_.makeRotationFromEuler(Ji)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,C,v){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=v*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function A(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$e&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function f(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){const C=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function U_(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(C,v){const E=v.program;n.uniformBlockBinding(C,E)}function l(C,v){let E=s[C.id];E===void 0&&(f(C),E=h(C),s[C.id]=E,C.addEventListener("dispose",g));const S=v.program;n.updateUBOMapping(C,S);const w=t.render.frame;r[C.id]!==w&&(u(C),r[C.id]=w)}function h(C){const v=d();C.__bindingPointIndex=v;const E=i.createBuffer(),S=C.__size,w=C.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,w),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,E),E}function d(){for(let C=0;C<a;C++)if(o.indexOf(C)===-1)return o.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(C){const v=s[C.id],E=C.uniforms,S=C.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let w=0,B=E.length;w<B;w++){const R=Array.isArray(E[w])?E[w]:[E[w]];for(let I=0,_=R.length;I<_;I++){const L=R[I];if(A(L,w,I,S)===!0){const W=L.__offset,G=Array.isArray(L.value)?L.value:[L.value];let q=0;for(let O=0;O<G.length;O++){const P=G[O],U=m(P);typeof P=="number"||typeof P=="boolean"?(L.__data[0]=P,i.bufferSubData(i.UNIFORM_BUFFER,W+q,L.__data)):P.isMatrix3?(L.__data[0]=P.elements[0],L.__data[1]=P.elements[1],L.__data[2]=P.elements[2],L.__data[3]=0,L.__data[4]=P.elements[3],L.__data[5]=P.elements[4],L.__data[6]=P.elements[5],L.__data[7]=0,L.__data[8]=P.elements[6],L.__data[9]=P.elements[7],L.__data[10]=P.elements[8],L.__data[11]=0):(P.toArray(L.__data,q),q+=U.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function A(C,v,E,S){const w=C.value,B=v+"_"+E;if(S[B]===void 0)return typeof w=="number"||typeof w=="boolean"?S[B]=w:S[B]=w.clone(),!0;{const R=S[B];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return S[B]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function f(C){const v=C.uniforms;let E=0;const S=16;for(let B=0,R=v.length;B<R;B++){const I=Array.isArray(v[B])?v[B]:[v[B]];for(let _=0,L=I.length;_<L;_++){const W=I[_],G=Array.isArray(W.value)?W.value:[W.value];for(let q=0,O=G.length;q<O;q++){const P=G[q],U=m(P),F=E%S,K=F%U.boundary,ct=F+K;E+=K,ct!==0&&S-ct<U.storage&&(E+=S-ct),W.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=E,E+=U.storage}}}const w=E%S;return w>0&&(E+=S-w),C.__size=E,C.__cache={},this}function m(C){const v={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(v.boundary=4,v.storage=4):C.isVector2?(v.boundary=8,v.storage=8):C.isVector3||C.isColor?(v.boundary=16,v.storage=12):C.isVector4?(v.boundary=16,v.storage=16):C.isMatrix3?(v.boundary=48,v.storage=48):C.isMatrix4?(v.boundary=64,v.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),v}function g(C){const v=C.target;v.removeEventListener("dispose",g);const E=o.indexOf(v.__bindingPointIndex);o.splice(E,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(const C in s)i.deleteBuffer(s[C]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class F_{constructor(t={}){const{canvas:e=Uf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let A;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");A=n.getContextAttributes().alpha}else A=o;const f=new Uint32Array(4),m=new Int32Array(4);let g=null,p=null;const C=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Te,this.toneMapping=Ui,this.toneMappingExposure=1;const E=this;let S=!1,w=0,B=0,R=null,I=-1,_=null;const L=new re,W=new re;let G=null;const q=new Ut(0);let O=0,P=e.width,U=e.height,F=1,K=null,ct=null;const lt=new re(0,0,P,U),Tt=new re(0,0,P,U);let Jt=!1;const X=new Dl;let at=!1,St=!1;const dt=new oe,Rt=new oe,Ht=new T,kt=new re,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function ot(){return R===null?F:1}let b=n;function bt(y,N){return e.getContext(y,N)}try{const y={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${yl}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",mt,!1),b===null){const N="webgl2";if(b=bt(N,y),b===null)throw bt(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let it,vt,ht,Qt,Et,M,x,z,J,et,$,wt,ft,xt,$t,rt,Ct,Ft,Ot,It,Zt,Yt,me,Q;function pt(){it=new Wm(b),it.init(),Yt=new w_(b,it),vt=new km(b,it,t,Yt),ht=new M_(b,it),vt.reverseDepthBuffer&&u&&ht.buffers.depth.setReversed(!0),Qt=new Xm(b),Et=new A_,M=new S_(b,it,ht,Et,vt,Yt,Qt),x=new Gm(E),z=new Vm(E),J=new e0(b),me=new Qm(b,J),et=new qm(b,J,Qt,me),$=new Km(b,et,J,Qt),Ot=new Jm(b,vt,M),rt=new Om(Et),wt=new d_(E,x,z,it,vt,me,rt),ft=new P_(E,Et),xt=new f_,$t=new x_(it),Ft=new Fm(E,x,z,ht,$,A,c),Ct=new C_(E,$,vt),Q=new U_(b,Qt,vt,ht),It=new Nm(b,it,Qt),Zt=new Ym(b,it,Qt),Qt.programs=wt.programs,E.capabilities=vt,E.extensions=it,E.properties=Et,E.renderLists=xt,E.shadowMap=Ct,E.state=ht,E.info=Qt}pt();const Y=new D_(E,b);this.xr=Y,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){const y=it.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){const y=it.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(y){y!==void 0&&(F=y,this.setSize(P,U,!1))},this.getSize=function(y){return y.set(P,U)},this.setSize=function(y,N,H=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=y,U=N,e.width=Math.floor(y*F),e.height=Math.floor(N*F),H===!0&&(e.style.width=y+"px",e.style.height=N+"px"),this.setViewport(0,0,y,N)},this.getDrawingBufferSize=function(y){return y.set(P*F,U*F).floor()},this.setDrawingBufferSize=function(y,N,H){P=y,U=N,F=H,e.width=Math.floor(y*H),e.height=Math.floor(N*H),this.setViewport(0,0,y,N)},this.getCurrentViewport=function(y){return y.copy(L)},this.getViewport=function(y){return y.copy(lt)},this.setViewport=function(y,N,H,V){y.isVector4?lt.set(y.x,y.y,y.z,y.w):lt.set(y,N,H,V),ht.viewport(L.copy(lt).multiplyScalar(F).round())},this.getScissor=function(y){return y.copy(Tt)},this.setScissor=function(y,N,H,V){y.isVector4?Tt.set(y.x,y.y,y.z,y.w):Tt.set(y,N,H,V),ht.scissor(W.copy(Tt).multiplyScalar(F).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(y){ht.setScissorTest(Jt=y)},this.setOpaqueSort=function(y){K=y},this.setTransparentSort=function(y){ct=y},this.getClearColor=function(y){return y.copy(Ft.getClearColor())},this.setClearColor=function(){Ft.setClearColor.apply(Ft,arguments)},this.getClearAlpha=function(){return Ft.getClearAlpha()},this.setClearAlpha=function(){Ft.setClearAlpha.apply(Ft,arguments)},this.clear=function(y=!0,N=!0,H=!0){let V=0;if(y){let k=!1;if(R!==null){const st=R.texture.format;k=st===bl||st===wl||st===Sl}if(k){const st=R.texture.type,gt=st===ke||st===cs||st===Or||st===er||st===Il||st===Ml,yt=Ft.getClearColor(),Mt=Ft.getClearAlpha(),Gt=yt.r,Vt=yt.g,Dt=yt.b;gt?(f[0]=Gt,f[1]=Vt,f[2]=Dt,f[3]=Mt,b.clearBufferuiv(b.COLOR,0,f)):(m[0]=Gt,m[1]=Vt,m[2]=Dt,m[3]=Mt,b.clearBufferiv(b.COLOR,0,m))}else V|=b.COLOR_BUFFER_BIT}N&&(V|=b.DEPTH_BUFFER_BIT),H&&(V|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Ft.dispose(),xt.dispose(),$t.dispose(),Et.dispose(),x.dispose(),z.dispose(),$.dispose(),me.dispose(),Q.dispose(),wt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",th),Y.removeEventListener("sessionend",eh),zi.stop()};function Z(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),S=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),S=!1;const y=Qt.autoReset,N=Ct.enabled,H=Ct.autoUpdate,V=Ct.needsUpdate,k=Ct.type;pt(),Qt.autoReset=y,Ct.enabled=N,Ct.autoUpdate=H,Ct.needsUpdate=V,Ct.type=k}function mt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function qt(y){const N=y.target;N.removeEventListener("dispose",qt),Ce(N)}function Ce(y){We(y),Et.remove(y)}function We(y){const N=Et.get(y).programs;N!==void 0&&(N.forEach(function(H){wt.releaseProgram(H)}),y.isShaderMaterial&&wt.releaseShaderCache(y))}this.renderBufferDirect=function(y,N,H,V,k,st){N===null&&(N=jt);const gt=k.isMesh&&k.matrixWorld.determinant()<0,yt=zu(y,N,H,V,k);ht.setMaterial(V,gt);let Mt=H.index,Gt=1;if(V.wireframe===!0){if(Mt=et.getWireframeAttribute(H),Mt===void 0)return;Gt=2}const Vt=H.drawRange,Dt=H.attributes.position;let te=Vt.start*Gt,ce=(Vt.start+Vt.count)*Gt;st!==null&&(te=Math.max(te,st.start*Gt),ce=Math.min(ce,(st.start+st.count)*Gt)),Mt!==null?(te=Math.max(te,0),ce=Math.min(ce,Mt.count)):Dt!=null&&(te=Math.max(te,0),ce=Math.min(ce,Dt.count));const we=ce-te;if(we<0||we===1/0)return;me.setup(k,V,yt,H,Mt);let Ie,ne=It;if(Mt!==null&&(Ie=J.get(Mt),ne=Zt,ne.setIndex(Ie)),k.isMesh)V.wireframe===!0?(ht.setLineWidth(V.wireframeLinewidth*ot()),ne.setMode(b.LINES)):ne.setMode(b.TRIANGLES);else if(k.isLine){let Lt=V.linewidth;Lt===void 0&&(Lt=1),ht.setLineWidth(Lt*ot()),k.isLineSegments?ne.setMode(b.LINES):k.isLineLoop?ne.setMode(b.LINE_LOOP):ne.setMode(b.LINE_STRIP)}else k.isPoints?ne.setMode(b.POINTS):k.isSprite&&ne.setMode(b.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)ne.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))ne.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{const Lt=k._multiDrawStarts,Oe=k._multiDrawCounts,le=k._multiDrawCount,Dn=Mt?J.get(Mt).bytesPerElement:1,ps=Et.get(V).currentProgram.getUniforms();for(let An=0;An<le;An++)ps.setValue(b,"_gl_DrawID",An),ne.render(Lt[An]/Dn,Oe[An])}else if(k.isInstancedMesh)ne.renderInstances(te,we,k.count);else if(H.isInstancedBufferGeometry){const Lt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Oe=Math.min(H.instanceCount,Lt);ne.renderInstances(te,we,Oe)}else ne.render(te,we)};function de(y,N,H){y.transparent===!0&&y.side===Sn&&y.forceSinglePass===!1?(y.side=$e,y.needsUpdate=!0,io(y,N,H),y.side=Ni,y.needsUpdate=!0,io(y,N,H),y.side=Sn):io(y,N,H)}this.compile=function(y,N,H=null){H===null&&(H=y),p=$t.get(H),p.init(N),v.push(p),H.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),y!==H&&y.traverseVisible(function(k){k.isLight&&k.layers.test(N.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();const V=new Set;return y.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;const st=k.material;if(st)if(Array.isArray(st))for(let gt=0;gt<st.length;gt++){const yt=st[gt];de(yt,H,k),V.add(yt)}else de(st,H,k),V.add(st)}),v.pop(),p=null,V},this.compileAsync=function(y,N,H=null){const V=this.compile(y,N,H);return new Promise(k=>{function st(){if(V.forEach(function(gt){Et.get(gt).currentProgram.isReady()&&V.delete(gt)}),V.size===0){k(y);return}setTimeout(st,10)}it.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Rn=null;function ti(y){Rn&&Rn(y)}function th(){zi.stop()}function eh(){zi.start()}const zi=new kA;zi.setAnimationLoop(ti),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(y){Rn=y,Y.setAnimationLoop(y),y===null?zi.stop():zi.start()},Y.addEventListener("sessionstart",th),Y.addEventListener("sessionend",eh),this.render=function(y,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(S===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(N),N=Y.getCamera()),y.isScene===!0&&y.onBeforeRender(E,y,N,R),p=$t.get(y,v.length),p.init(N),v.push(p),Rt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(Rt),St=this.localClippingEnabled,at=rt.init(this.clippingPlanes,St),g=xt.get(y,C.length),g.init(),C.push(g),Y.enabled===!0&&Y.isPresenting===!0){const st=E.xr.getDepthSensingMesh();st!==null&&Ia(st,N,-1/0,E.sortObjects)}Ia(y,N,0,E.sortObjects),g.finish(),E.sortObjects===!0&&g.sort(K,ct),j=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,j&&Ft.addToRenderList(g,y),this.info.render.frame++,at===!0&&rt.beginShadows();const H=p.state.shadowsArray;Ct.render(H,y,N),at===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=g.opaque,k=g.transmissive;if(p.setupLights(),N.isArrayCamera){const st=N.cameras;if(k.length>0)for(let gt=0,yt=st.length;gt<yt;gt++){const Mt=st[gt];ih(V,k,y,Mt)}j&&Ft.render(y);for(let gt=0,yt=st.length;gt<yt;gt++){const Mt=st[gt];nh(g,y,Mt,Mt.viewport)}}else k.length>0&&ih(V,k,y,N),j&&Ft.render(y),nh(g,y,N);R!==null&&(M.updateMultisampleRenderTarget(R),M.updateRenderTargetMipmap(R)),y.isScene===!0&&y.onAfterRender(E,y,N),me.resetDefaultState(),I=-1,_=null,v.pop(),v.length>0?(p=v[v.length-1],at===!0&&rt.setGlobalState(E.clippingPlanes,p.state.camera)):p=null,C.pop(),C.length>0?g=C[C.length-1]:g=null};function Ia(y,N,H,V){if(y.visible===!1)return;if(y.layers.test(N.layers)){if(y.isGroup)H=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(N);else if(y.isLight)p.pushLight(y),y.castShadow&&p.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||X.intersectsSprite(y)){V&&kt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(Rt);const gt=$.update(y),yt=y.material;yt.visible&&g.push(y,gt,yt,H,kt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||X.intersectsObject(y))){const gt=$.update(y),yt=y.material;if(V&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),kt.copy(y.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),kt.copy(gt.boundingSphere.center)),kt.applyMatrix4(y.matrixWorld).applyMatrix4(Rt)),Array.isArray(yt)){const Mt=gt.groups;for(let Gt=0,Vt=Mt.length;Gt<Vt;Gt++){const Dt=Mt[Gt],te=yt[Dt.materialIndex];te&&te.visible&&g.push(y,gt,te,H,kt.z,Dt)}}else yt.visible&&g.push(y,gt,yt,H,kt.z,null)}}const st=y.children;for(let gt=0,yt=st.length;gt<yt;gt++)Ia(st[gt],N,H,V)}function nh(y,N,H,V){const k=y.opaque,st=y.transmissive,gt=y.transparent;p.setupLightsView(H),at===!0&&rt.setGlobalState(E.clippingPlanes,H),V&&ht.viewport(L.copy(V)),k.length>0&&no(k,N,H),st.length>0&&no(st,N,H),gt.length>0&&no(gt,N,H),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function ih(y,N,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[V.id]===void 0&&(p.state.transmissionRenderTarget[V.id]=new hs(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?zn:ke,minFilter:Gn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:se.workingColorSpace}));const st=p.state.transmissionRenderTarget[V.id],gt=V.viewport||L;st.setSize(gt.z,gt.w);const yt=E.getRenderTarget();E.setRenderTarget(st),E.getClearColor(q),O=E.getClearAlpha(),O<1&&E.setClearColor(16777215,.5),E.clear(),j&&Ft.render(H);const Mt=E.toneMapping;E.toneMapping=Ui;const Gt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),p.setupLightsView(V),at===!0&&rt.setGlobalState(E.clippingPlanes,V),no(y,H,V),M.updateMultisampleRenderTarget(st),M.updateRenderTargetMipmap(st),it.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let Dt=0,te=N.length;Dt<te;Dt++){const ce=N[Dt],we=ce.object,Ie=ce.geometry,ne=ce.material,Lt=ce.group;if(ne.side===Sn&&we.layers.test(V.layers)){const Oe=ne.side;ne.side=$e,ne.needsUpdate=!0,sh(we,H,V,Ie,ne,Lt),ne.side=Oe,ne.needsUpdate=!0,Vt=!0}}Vt===!0&&(M.updateMultisampleRenderTarget(st),M.updateRenderTargetMipmap(st))}E.setRenderTarget(yt),E.setClearColor(q,O),Gt!==void 0&&(V.viewport=Gt),E.toneMapping=Mt}function no(y,N,H){const V=N.isScene===!0?N.overrideMaterial:null;for(let k=0,st=y.length;k<st;k++){const gt=y[k],yt=gt.object,Mt=gt.geometry,Gt=V===null?gt.material:V,Vt=gt.group;yt.layers.test(H.layers)&&sh(yt,N,H,Mt,Gt,Vt)}}function sh(y,N,H,V,k,st){y.onBeforeRender(E,N,H,V,k,st),y.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),k.onBeforeRender(E,N,H,V,y,st),k.transparent===!0&&k.side===Sn&&k.forceSinglePass===!1?(k.side=$e,k.needsUpdate=!0,E.renderBufferDirect(H,N,V,k,y,st),k.side=Ni,k.needsUpdate=!0,E.renderBufferDirect(H,N,V,k,y,st),k.side=Sn):E.renderBufferDirect(H,N,V,k,y,st),y.onAfterRender(E,N,H,V,k,st)}function io(y,N,H){N.isScene!==!0&&(N=jt);const V=Et.get(y),k=p.state.lights,st=p.state.shadowsArray,gt=k.state.version,yt=wt.getParameters(y,k.state,st,N,H),Mt=wt.getProgramCacheKey(yt);let Gt=V.programs;V.environment=y.isMeshStandardMaterial?N.environment:null,V.fog=N.fog,V.envMap=(y.isMeshStandardMaterial?z:x).get(y.envMap||V.environment),V.envMapRotation=V.environment!==null&&y.envMap===null?N.environmentRotation:y.envMapRotation,Gt===void 0&&(y.addEventListener("dispose",qt),Gt=new Map,V.programs=Gt);let Vt=Gt.get(Mt);if(Vt!==void 0){if(V.currentProgram===Vt&&V.lightsStateVersion===gt)return oh(y,yt),Vt}else yt.uniforms=wt.getUniforms(y),y.onBeforeCompile(yt,E),Vt=wt.acquireProgram(yt,Mt),Gt.set(Mt,Vt),V.uniforms=yt.uniforms;const Dt=V.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Dt.clippingPlanes=rt.uniform),oh(y,yt),V.needsLights=Vu(y),V.lightsStateVersion=gt,V.needsLights&&(Dt.ambientLightColor.value=k.state.ambient,Dt.lightProbe.value=k.state.probe,Dt.directionalLights.value=k.state.directional,Dt.directionalLightShadows.value=k.state.directionalShadow,Dt.spotLights.value=k.state.spot,Dt.spotLightShadows.value=k.state.spotShadow,Dt.rectAreaLights.value=k.state.rectArea,Dt.ltc_1.value=k.state.rectAreaLTC1,Dt.ltc_2.value=k.state.rectAreaLTC2,Dt.pointLights.value=k.state.point,Dt.pointLightShadows.value=k.state.pointShadow,Dt.hemisphereLights.value=k.state.hemi,Dt.directionalShadowMap.value=k.state.directionalShadowMap,Dt.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Dt.spotShadowMap.value=k.state.spotShadowMap,Dt.spotLightMatrix.value=k.state.spotLightMatrix,Dt.spotLightMap.value=k.state.spotLightMap,Dt.pointShadowMap.value=k.state.pointShadowMap,Dt.pointShadowMatrix.value=k.state.pointShadowMatrix),V.currentProgram=Vt,V.uniformsList=null,Vt}function rh(y){if(y.uniformsList===null){const N=y.currentProgram.getUniforms();y.uniformsList=Yo.seqWithValue(N.seq,y.uniforms)}return y.uniformsList}function oh(y,N){const H=Et.get(y);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function zu(y,N,H,V,k){N.isScene!==!0&&(N=jt),M.resetTextureUnits();const st=N.fog,gt=V.isMeshStandardMaterial?N.environment:null,yt=R===null?E.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ls,Mt=(V.isMeshStandardMaterial?z:x).get(V.envMap||gt),Gt=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Vt=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Dt=!!H.morphAttributes.position,te=!!H.morphAttributes.normal,ce=!!H.morphAttributes.color;let we=Ui;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(we=E.toneMapping);const Ie=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ne=Ie!==void 0?Ie.length:0,Lt=Et.get(V),Oe=p.state.lights;if(at===!0&&(St===!0||y!==_)){const Ze=y===_&&V.id===I;rt.setState(V,y,Ze)}let le=!1;V.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==Oe.state.version||Lt.outputColorSpace!==yt||k.isBatchedMesh&&Lt.batching===!1||!k.isBatchedMesh&&Lt.batching===!0||k.isBatchedMesh&&Lt.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&Lt.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&Lt.instancing===!1||!k.isInstancedMesh&&Lt.instancing===!0||k.isSkinnedMesh&&Lt.skinning===!1||!k.isSkinnedMesh&&Lt.skinning===!0||k.isInstancedMesh&&Lt.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&Lt.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&Lt.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&Lt.instancingMorph===!1&&k.morphTexture!==null||Lt.envMap!==Mt||V.fog===!0&&Lt.fog!==st||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Gt||Lt.vertexTangents!==Vt||Lt.morphTargets!==Dt||Lt.morphNormals!==te||Lt.morphColors!==ce||Lt.toneMapping!==we||Lt.morphTargetsCount!==ne)&&(le=!0):(le=!0,Lt.__version=V.version);let Dn=Lt.currentProgram;le===!0&&(Dn=io(V,N,k));let ps=!1,An=!1,Ar=!1;const xe=Dn.getUniforms(),_n=Lt.uniforms;if(ht.useProgram(Dn.program)&&(ps=!0,An=!0,Ar=!0),V.id!==I&&(I=V.id,An=!0),ps||_!==y){ht.buffers.depth.getReversed()?(dt.copy(y.projectionMatrix),Qf(dt),Nf(dt),xe.setValue(b,"projectionMatrix",dt)):xe.setValue(b,"projectionMatrix",y.projectionMatrix),xe.setValue(b,"viewMatrix",y.matrixWorldInverse);const an=xe.map.cameraPosition;an!==void 0&&an.setValue(b,Ht.setFromMatrixPosition(y.matrixWorld)),vt.logarithmicDepthBuffer&&xe.setValue(b,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&xe.setValue(b,"isOrthographic",y.isOrthographicCamera===!0),_!==y&&(_=y,An=!0,Ar=!0)}if(k.isSkinnedMesh){xe.setOptional(b,k,"bindMatrix"),xe.setOptional(b,k,"bindMatrixInverse");const Ze=k.skeleton;Ze&&(Ze.boneTexture===null&&Ze.computeBoneTexture(),xe.setValue(b,"boneTexture",Ze.boneTexture,M))}k.isBatchedMesh&&(xe.setOptional(b,k,"batchingTexture"),xe.setValue(b,"batchingTexture",k._matricesTexture,M),xe.setOptional(b,k,"batchingIdTexture"),xe.setValue(b,"batchingIdTexture",k._indirectTexture,M),xe.setOptional(b,k,"batchingColorTexture"),k._colorsTexture!==null&&xe.setValue(b,"batchingColorTexture",k._colorsTexture,M));const xn=H.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&Ot.update(k,H,Dn),(An||Lt.receiveShadow!==k.receiveShadow)&&(Lt.receiveShadow=k.receiveShadow,xe.setValue(b,"receiveShadow",k.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(_n.envMap.value=Mt,_n.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&N.environment!==null&&(_n.envMapIntensity.value=N.environmentIntensity),An&&(xe.setValue(b,"toneMappingExposure",E.toneMappingExposure),Lt.needsLights&&Hu(_n,Ar),st&&V.fog===!0&&ft.refreshFogUniforms(_n,st),ft.refreshMaterialUniforms(_n,V,F,U,p.state.transmissionRenderTarget[y.id]),Yo.upload(b,rh(Lt),_n,M)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Yo.upload(b,rh(Lt),_n,M),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&xe.setValue(b,"center",k.center),xe.setValue(b,"modelViewMatrix",k.modelViewMatrix),xe.setValue(b,"normalMatrix",k.normalMatrix),xe.setValue(b,"modelMatrix",k.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Ze=V.uniformsGroups;for(let an=0,Ma=Ze.length;an<Ma;an++){const Hi=Ze[an];Q.update(Hi,Dn),Q.bind(Hi,Dn)}}return Dn}function Hu(y,N){y.ambientLightColor.needsUpdate=N,y.lightProbe.needsUpdate=N,y.directionalLights.needsUpdate=N,y.directionalLightShadows.needsUpdate=N,y.pointLights.needsUpdate=N,y.pointLightShadows.needsUpdate=N,y.spotLights.needsUpdate=N,y.spotLightShadows.needsUpdate=N,y.rectAreaLights.needsUpdate=N,y.hemisphereLights.needsUpdate=N}function Vu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(y,N,H){Et.get(y.texture).__webglTexture=N,Et.get(y.depthTexture).__webglTexture=H;const V=Et.get(y);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(y,N){const H=Et.get(y);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(y,N=0,H=0){R=y,w=N,B=H;let V=!0,k=null,st=!1,gt=!1;if(y){const Mt=Et.get(y);if(Mt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(b.FRAMEBUFFER,null),V=!1;else if(Mt.__webglFramebuffer===void 0)M.setupRenderTarget(y);else if(Mt.__hasExternalTextures)M.rebindTextures(y,Et.get(y.texture).__webglTexture,Et.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){const Dt=y.depthTexture;if(Mt.__boundDepthTexture!==Dt){if(Dt!==null&&Et.has(Dt)&&(y.width!==Dt.image.width||y.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(y)}}const Gt=y.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(gt=!0);const Vt=Et.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Vt[N])?k=Vt[N][H]:k=Vt[N],st=!0):y.samples>0&&M.useMultisampledRTT(y)===!1?k=Et.get(y).__webglMultisampledFramebuffer:Array.isArray(Vt)?k=Vt[H]:k=Vt,L.copy(y.viewport),W.copy(y.scissor),G=y.scissorTest}else L.copy(lt).multiplyScalar(F).floor(),W.copy(Tt).multiplyScalar(F).floor(),G=Jt;if(ht.bindFramebuffer(b.FRAMEBUFFER,k)&&V&&ht.drawBuffers(y,k),ht.viewport(L),ht.scissor(W),ht.setScissorTest(G),st){const Mt=Et.get(y.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+N,Mt.__webglTexture,H)}else if(gt){const Mt=Et.get(y.texture),Gt=N||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Mt.__webglTexture,H||0,Gt)}I=-1},this.readRenderTargetPixels=function(y,N,H,V,k,st,gt){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yt=Et.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){ht.bindFramebuffer(b.FRAMEBUFFER,yt);try{const Mt=y.texture,Gt=Mt.format,Vt=Mt.type;if(!vt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=y.width-V&&H>=0&&H<=y.height-k&&b.readPixels(N,H,V,k,Yt.convert(Gt),Yt.convert(Vt),st)}finally{const Mt=R!==null?Et.get(R).__webglFramebuffer:null;ht.bindFramebuffer(b.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(y,N,H,V,k,st,gt){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let yt=Et.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&gt!==void 0&&(yt=yt[gt]),yt){const Mt=y.texture,Gt=Mt.format,Vt=Mt.type;if(!vt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=y.width-V&&H>=0&&H<=y.height-k){ht.bindFramebuffer(b.FRAMEBUFFER,yt);const Dt=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,Dt),b.bufferData(b.PIXEL_PACK_BUFFER,st.byteLength,b.STREAM_READ),b.readPixels(N,H,V,k,Yt.convert(Gt),Yt.convert(Vt),0);const te=R!==null?Et.get(R).__webglFramebuffer:null;ht.bindFramebuffer(b.FRAMEBUFFER,te);const ce=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Ff(b,ce,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,Dt),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,st),b.deleteBuffer(Dt),b.deleteSync(ce),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(y,N=null,H=0){y.isTexture!==!0&&(Fs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,y=arguments[1]);const V=Math.pow(2,-H),k=Math.floor(y.image.width*V),st=Math.floor(y.image.height*V),gt=N!==null?N.x:0,yt=N!==null?N.y:0;M.setTexture2D(y,0),b.copyTexSubImage2D(b.TEXTURE_2D,H,0,0,gt,yt,k,st),ht.unbindTexture()};const Wu=b.createFramebuffer(),qu=b.createFramebuffer();this.copyTextureToTexture=function(y,N,H=null,V=null,k=0,st=null){y.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,y=arguments[1],N=arguments[2],st=arguments[3]||0,H=null),st===null&&(k!==0?(Fs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=k,k=0):st=0);let gt,yt,Mt,Gt,Vt,Dt,te,ce,we;const Ie=y.isCompressedTexture?y.mipmaps[st]:y.image;if(H!==null)gt=H.max.x-H.min.x,yt=H.max.y-H.min.y,Mt=H.isBox3?H.max.z-H.min.z:1,Gt=H.min.x,Vt=H.min.y,Dt=H.isBox3?H.min.z:0;else{const xn=Math.pow(2,-k);gt=Math.floor(Ie.width*xn),yt=Math.floor(Ie.height*xn),y.isDataArrayTexture?Mt=Ie.depth:y.isData3DTexture?Mt=Math.floor(Ie.depth*xn):Mt=1,Gt=0,Vt=0,Dt=0}V!==null?(te=V.x,ce=V.y,we=V.z):(te=0,ce=0,we=0);const ne=Yt.convert(N.format),Lt=Yt.convert(N.type);let Oe;N.isData3DTexture?(M.setTexture3D(N,0),Oe=b.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(M.setTexture2DArray(N,0),Oe=b.TEXTURE_2D_ARRAY):(M.setTexture2D(N,0),Oe=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,N.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,N.unpackAlignment);const le=b.getParameter(b.UNPACK_ROW_LENGTH),Dn=b.getParameter(b.UNPACK_IMAGE_HEIGHT),ps=b.getParameter(b.UNPACK_SKIP_PIXELS),An=b.getParameter(b.UNPACK_SKIP_ROWS),Ar=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,Ie.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Ie.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Gt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Vt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Dt);const xe=y.isDataArrayTexture||y.isData3DTexture,_n=N.isDataArrayTexture||N.isData3DTexture;if(y.isDepthTexture){const xn=Et.get(y),Ze=Et.get(N),an=Et.get(xn.__renderTarget),Ma=Et.get(Ze.__renderTarget);ht.bindFramebuffer(b.READ_FRAMEBUFFER,an.__webglFramebuffer),ht.bindFramebuffer(b.DRAW_FRAMEBUFFER,Ma.__webglFramebuffer);for(let Hi=0;Hi<Mt;Hi++)xe&&(b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Et.get(y).__webglTexture,k,Dt+Hi),b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Et.get(N).__webglTexture,st,we+Hi)),b.blitFramebuffer(Gt,Vt,gt,yt,te,ce,gt,yt,b.DEPTH_BUFFER_BIT,b.NEAREST);ht.bindFramebuffer(b.READ_FRAMEBUFFER,null),ht.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else if(k!==0||y.isRenderTargetTexture||Et.has(y)){const xn=Et.get(y),Ze=Et.get(N);ht.bindFramebuffer(b.READ_FRAMEBUFFER,Wu),ht.bindFramebuffer(b.DRAW_FRAMEBUFFER,qu);for(let an=0;an<Mt;an++)xe?b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,xn.__webglTexture,k,Dt+an):b.framebufferTexture2D(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,xn.__webglTexture,k),_n?b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,Ze.__webglTexture,st,we+an):b.framebufferTexture2D(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_2D,Ze.__webglTexture,st),k!==0?b.blitFramebuffer(Gt,Vt,gt,yt,te,ce,gt,yt,b.COLOR_BUFFER_BIT,b.NEAREST):_n?b.copyTexSubImage3D(Oe,st,te,ce,we+an,Gt,Vt,gt,yt):b.copyTexSubImage2D(Oe,st,te,ce,Gt,Vt,gt,yt);ht.bindFramebuffer(b.READ_FRAMEBUFFER,null),ht.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else _n?y.isDataTexture||y.isData3DTexture?b.texSubImage3D(Oe,st,te,ce,we,gt,yt,Mt,ne,Lt,Ie.data):N.isCompressedArrayTexture?b.compressedTexSubImage3D(Oe,st,te,ce,we,gt,yt,Mt,ne,Ie.data):b.texSubImage3D(Oe,st,te,ce,we,gt,yt,Mt,ne,Lt,Ie):y.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,st,te,ce,gt,yt,ne,Lt,Ie.data):y.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,st,te,ce,Ie.width,Ie.height,ne,Ie.data):b.texSubImage2D(b.TEXTURE_2D,st,te,ce,gt,yt,ne,Lt,Ie);b.pixelStorei(b.UNPACK_ROW_LENGTH,le),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Dn),b.pixelStorei(b.UNPACK_SKIP_PIXELS,ps),b.pixelStorei(b.UNPACK_SKIP_ROWS,An),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ar),st===0&&N.generateMipmaps&&b.generateMipmap(Oe),ht.unbindTexture()},this.copyTextureToTexture3D=function(y,N,H=null,V=null,k=0){return y.isTexture!==!0&&(Fs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,y=arguments[2],N=arguments[3],k=arguments[4]||0),Fs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(y,N,H,V,k)},this.initRenderTarget=function(y){Et.get(y).__webglFramebuffer===void 0&&M.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?M.setTextureCube(y,0):y.isData3DTexture?M.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?M.setTexture2DArray(y,0):M.setTexture2D(y,0),ht.unbindTexture()},this.resetState=function(){w=0,B=0,R=null,ht.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=se._getDrawingBufferColorSpace(t),e.unpackColorSpace=se._getUnpackColorSpace()}}const rr=60,De=1/rr,Tn=3,$n=2.4,Q_=.15,ol=10,N_=20,k_=180,O_=1.8,G_=.8,VA=.4,md=.35,aa=32,z_=1.45,Ed=.6,H_=.12,Gl=3,WA=.5,V_=.55,W_=1.5,Qr=30,q_=30,Y_=150,wi=15,qA=1,X_=5,J_=.15,K_=.5,YA=3,$_=.7,Z_=2,j_=5,tx=.2,Fi={rat:{strikes:1,from:0,points:10,speed:3,height:.45},thug:{strikes:2,from:300,points:30,speed:1.5,height:1.85},mugger:{strikes:3,from:800,points:60,speed:0,height:1.8}},ex=.5,nx=12,ix=.25,sx=2,XA=1.5,rx=4,ca=.3,rn=4,zl=.36,ox=.4,_d=["spring","skate","magnet","whistle","heart"],ax={cap:1,gold:10},al={spring:10,skate:30,magnet:10,whistle:8},cl=.25,ll=3,cx=3,lx=4,hx=4.5,dx=70,Uo=.8,Xo=2,xd={street:.1,high:.5},Hl=[{id:"standard",name:"Standard",price:0},{id:"harbor-blues",name:"Harbor blues",price:150},{id:"dockworker",name:"Dockworker",price:200},{id:"neon-night",name:"Neon night",price:300},{id:"gold-rush",name:"Gold rush",price:400}],Vl=[{id:"fists",name:"Fists",price:0},{id:"newspaper",name:"Rolled-up newspaper",price:250},{id:"foam-bat",name:"Foam bat",price:300},{id:"rubber-chicken",name:"Rubber chicken",price:400}],Ax=[200,400,800],Wl=(i,t,e)=>i<t?t:i>e?e:i;function ux(i){const t=Wl(i,0,1);return t*t*(3-2*t)}function ql(i){const t=i+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),[((e^e>>>14)>>>0)/4294967296,t]}const vd=.05;function fx(i,t,e){const n=[0];for(const s of i)s.lane===t&&(e>=s.z0&&e<=s.z1&&n.push(s.h),s.plankIn&&e>=s.z0-rn&&e<s.z0&&n.push(s.plankFrom+(s.h-s.plankFrom)*(e-(s.z0-rn))/rn),s.plankDown&&e>s.z1&&e<=s.z1+rn&&n.push(s.h+(s.plankTo-s.h)*(e-s.z1)/rn));return n}function hl(i,t,e,n,s=zl){let r=0;for(const o of fx(i,t,e))o<=n+s&&o>r&&(r=o);return r}function px(i,t,e){let n=0;for(const s of i)s.lane===t&&e>=s.z0&&e<=s.z1&&(n=Math.max(n,s.h));return n}function Fo(i,t,e,n){return n===0?!i.some(s=>s.lane===t&&s.kind!=="scaffold"&&e>=s.z0-.5&&e<=s.z1+.5):i.some(s=>s.lane===t&&e>=s.z0&&e<=s.z1&&s.h===n)}function gx(i,t,e,n,s,r=zl){for(const o of i)if(!(o.lane!==t||e<o.z0||e>o.z1||o.h<=n+r)&&(o.kind!=="scaffold"||o.h-ca<n+s))return!0;return!1}function mx(i,t,e,n){let s=1/0;for(const r of i){if(r.lane!==t||r.kind!=="scaffold"||e<r.z0||e>r.z1)continue;const o=r.h-ca;o>n+zl&&o<s&&(s=o)}return s}const JA=i=>(i-(Tn-1)/2)*$n,Cr=i=>{const[t,e]=ql(i.rng);return i.rng=e,t};function yd(i,t,e){const n=px(i.platforms,t,e),s=i.platforms.filter(r=>r.lane===t&&e>r.z0-rn-8&&e<r.z1+rn+4);return n>0?s.some(r=>r.h===n&&e-r.z0>=6&&r.z1-e>=3)?n:null:s.some(r=>r.kind!=="scaffold"||r.plankIn&&r.plankFrom===0)?null:0}function dl(i,t,e){for(const n of i){if(n.lane!==t)continue;const s=$r[n.kind],r=s.pass==="block"?e-10:e-5,o=(s.pass==="block",e+4);if(n.z+s.depth>r&&n.z<o)return!1}return!0}function Ex(i,t){const e=Object.keys(Fi).filter(o=>Fi[o].from<=t),n={rat:3,thug:2,mugger:1},s=e.reduce((o,a)=>o+n[a],0),r=Math.floor(Cr(i)*(sx+1));for(let o=0;o<r;o++){let a=Cr(i)*s,c=e[0];for(const l of e)if(a-=n[l],a<0){c=l;break}for(let l=0;l<4;l++){const h=Math.floor(Cr(i)*Tn),d=t+4+Math.floor(Cr(i)*(Qr-8)),u=Cr(i);if(!dl(i.obstacles,h,d))continue;const A=yd(i,h,d);if(A===null||c==="rat"&&A!==0||c==="thug"&&A>XA||i.enemies.some(m=>Math.abs(m.z-d)<6))continue;let f=null;if(c==="rat"&&u<.4){const m=h+(u<.2?-1:1);m>=0&&m<Tn&&dl(i.obstacles,m,d)&&yd(i,m,d)===0&&(f=m)}i.enemies.push({id:i.nextId++,kind:c,lane:h,x:JA(h),z:d,base:A,hp:Fi[c].strikes,state:"active",crossTo:f,stepped:!1,struckTick:-1});break}}}function _x(i,t,e){for(const n of i.enemies){if(n.state!=="active")continue;const s=n.z-t;if(s>45)continue;const r=Fi[n.kind],o=n.z-r.speed*De;r.speed>0&&Fo(i.platforms,n.lane,o,n.base)&&(n.z=o),n.kind==="rat"&&n.crossTo!==null&&s<15&&(Fo(i.platforms,n.crossTo,n.z,n.base)&&Fo(i.platforms,n.crossTo,n.z-3,n.base)&&(n.lane=n.crossTo),n.crossTo=null),n.kind==="mugger"&&!n.stepped&&s<nx&&s>3&&n.lane!==e&&(n.stepped=!0,dl(i.obstacles,e,n.z)&&Fo(i.platforms,e,n.z,n.base)&&(n.lane=e));const a=JA(n.lane),c=(n.kind==="rat"?$n/ex:$n/ix)*De,l=a-n.x;n.x=Math.abs(l)<=c?a:n.x+(l>0?c:-c)}}const Ki=i=>{const[t,e]=ql(i.rng);return i.rng=e,t};function Cd(i,t,e,n){for(const s of i.obstacles)if(s.lane===t&&s.z+$r[s.kind].depth>e-1&&s.z<n+1)return!1;for(const s of i.platforms)if(s.lane===t&&s.z1+5>e&&s.z0-5<n)return!1;return!0}function xx(i,t,e,n,s,r){for(let o=0;o<s;o++)i.pickups.push({id:i.nextId++,kind:t,lane:e,z:n+o*Xo,y:r,taken:!1})}function vx(i,t,e,n){const s=Math.floor(Ki(i)*Tn),r=t+3+Math.floor(Ki(i)*8),o=5+Math.floor(Ki(i)*4);Cd(i,s,r,r+o*Xo)&&xx(i,"cap",s,r,o,Uo);for(const d of n){const u=d.z1-d.z0-2,A=Math.max(0,Math.floor(u/Xo)),f=d.kind==="scaffold";for(let m=0;m<A;m++){const g=f&&m%5===2;i.pickups.push({id:i.nextId++,kind:g?"gold":"cap",lane:d.lane,z:d.z0+1+m*Xo,y:d.h+Uo,taken:!1})}}const a=n.find(d=>d.kind==="scaffold"&&d.z1-d.z0>10),c=a?xd.high:xd.street,l=Ki(i),h=_d[Math.floor(Ki(i)*_d.length)];if(l<c)if(a){const d=a.z0+(a.z1-a.z0)/2+.5;i.pickups=i.pickups.filter(u=>!(u.lane===a.lane&&Math.abs(u.z-d)<1.2&&u.y>a.h)),i.pickups.push({id:i.nextId++,kind:h,lane:a.lane,z:d,y:a.h+Uo,taken:!1})}else for(let d=0;d<3;d++){const u=Math.floor(Ki(i)*Tn),A=t+4+Math.floor(Ki(i)*(e-8));if(!(!Cd(i,u,A-2,A+2)||i.pickups.some(f=>f.lane===u&&Math.abs(f.z-A)<2))){i.pickups.push({id:i.nextId++,kind:h,lane:u,z:A,y:Uo,taken:!1});break}}}const $r={crate:{pass:"jump",yMin:0,yMax:.9,depth:1},fence:{pass:"jump",yMin:0,yMax:1,depth:.3},sign:{pass:"slide",yMin:1,yMax:2.6,depth:.4},pipe:{pass:"slide",yMin:.95,yMax:1.45,depth:.5},car:{pass:"block",yMin:0,yMax:1.6,depth:4.4},wall:{pass:"block",yMin:0,yMax:3.2,depth:.8}},yx={c:"crate",f:"fence",s:"sign",p:"pipe",C:"car",W:"wall"},Cx=[{id:"crates",from:0,rows:[[7,".c."],[14,"c.c"],[22,".c."]]},{id:"signs",from:0,rows:[[8,"s.."],[18,".s."],[27,"..s"]]},{id:"parked",from:0,rows:[[4,"C.."],[19,".C."]]},{id:"fence-line",from:0,rows:[[10,"fff"],[22,".p."]]},{id:"pipe-row",from:0,rows:[[8,"ppp"],[22,"c.c"]]},{id:"mixed",from:0,rows:[[7,"c.s"],[17,"W.W"]]},{id:"car-lanes",from:300,rows:[[5,"CC."],[19,"C.C"]]},{id:"zigzag",from:300,rows:[[7,"W.c"],[17,"cW."],[25,".pW"]]},{id:"over-under",from:300,rows:[[6,"sss"],[15,"fff"],[25,"ppp"]]},{id:"gauntlet",from:800,rows:[[3,"C.W"],[17,".WC"],[24,"s.W"]]},{id:"double",from:800,rows:[[7,"ccc"],[17,"sss"],[21,"C.C"]]},{id:"wall-run",from:800,rows:[[3,"W.W"],[12,"WcW"],[21,"WsW"]]},{id:"dumpster-hop",from:0,rows:[[14,"c.c"]],platforms:[[1,6,24,"dumpster",!0]]},{id:"trash-row",from:0,rows:[[15,".s."]],platforms:[[0,6,26,"cans",!1],[2,9,22,"dumpster",!0]]},{id:"scaffold-climb",from:300,length:60,rows:[[8,"C.."],[44,"c.."]],platforms:[[1,6,20,"dumpster",!1],[1,24,40,"scaffold",!1],[1,44,54,"scaffold",!0,!0],[2,24,54,"scaffold",!0]]},{id:"rooftop-run",from:300,length:60,rows:[[10,"..c"],[40,"..s"]],platforms:[[0,5,22,"cans",!1],[0,26,52,"scaffold",!0],[1,26,40,"scaffold",!1]]},{id:"high-road",from:800,length:60,rows:[[12,"..C"],[30,"..W"],[48,"..p"]],platforms:[[0,6,18,"dumpster",!1],[0,22,36,"scaffold",!1],[0,40,54,"scaffold",!0],[1,22,54,"scaffold",!0]]}],Id=i=>i.length??Qr;function Ix(i){return{platforms:[],rng:i>>>0,nextZ:q_,recent:[],obstacles:[],enemies:[],pickups:[],nextId:1,laid:[]}}function Mx(i){const t=Cx.filter(s=>s.from<=i.nextZ&&!i.recent.includes(s.id)),[e,n]=ql(i.rng);return i.rng=n,t[Math.floor(e*t.length)]}function KA(i,t){for(;i.nextZ<t+Y_;){const e=Mx(i);for(const[s,r]of e.rows)for(let o=0;o<Tn;o++){const a=yx[r[o]];a&&i.obstacles.push({id:i.nextId++,kind:a,lane:o,z:i.nextZ+s,hit:!1})}const n=i.platforms.length;wx(i,e,i.nextZ),Ex(i,i.nextZ),vx(i,i.nextZ,Id(e),i.platforms.slice(n)),i.laid.push({id:e.id,z:i.nextZ}),i.laid.length>12&&i.laid.shift(),i.recent=[...i.recent,e.id].slice(-2),i.nextZ+=Id(e)}i.platforms.some(e=>e.z1+rn<t-wi)&&(i.platforms=i.platforms.filter(e=>e.z1+rn>=t-wi)),i.pickups.some(e=>e.z<t-wi)&&(i.pickups=i.pickups.filter(e=>e.z>=t-wi)),i.enemies.length&&i.enemies.some(e=>e.z<t-wi)&&(i.enemies=i.enemies.filter(e=>e.z>=t-wi)),i.obstacles.length&&i.obstacles[0].z+6<t-wi&&(i.obstacles=i.obstacles.filter(e=>e.z+$r[e.kind].depth>t-wi))}const Sx=i=>i==="scaffold"?rx:XA;function Md(i,t,e){let n=0;for(const s of i)s.lane===t&&e>=s.z0&&e<=s.z1&&(n=Math.max(n,s.h));return n}function wx(i,t,e){const s=(t.platforms??[]).map(([r,o,a,c,l,h])=>({id:i.nextId++,kind:c,lane:r,z0:e+o,z1:e+a,h:Sx(c),plankIn:!h,plankFrom:0,plankDown:l,plankTo:0}));for(const r of s)r.plankFrom=Md(s,r.lane,r.z0-rn),r.plankTo=r.plankDown?Md(s,r.lane,r.z1+rn):0;i.platforms.push(...s)}const Me={LEFT:1,RIGHT:2,JUMP:4,SLIDE:8,STRIKE:16},bx={spring:0,skate:0,magnet:0,whistle:0},or=i=>(i-(Tn-1)/2)*$n,Bx=Math.sqrt(2*aa*z_),Tx=Math.sqrt(2*aa*cx),Sd=$n/Q_;function $A(i,t=bx){const e=Ix(i);return KA(e,0),{seed:i>>>0,tick:0,z:0,speed:ol,hearts:Gl,over:!1,runner:{lane:1,x:0,y:0,vy:0,grounded:!0,slideT:0,slideOnLand:!1,jumpBufferT:0,stumbleT:0,invulnerableT:0,strikeCooldownT:0,combo:2,lastStrikeTick:-1e9},track:e,score:0,multiplier:1,defeatStreak:0,caps:0,defeated:{rat:0,thug:0,mugger:0},power:{spring:0,skate:0,magnet:0,whistle:0},upgrades:{...t}}}function Rx(i){return ol+(N_-ol)*ux(i/k_)}const Vs=i=>i.slideT>0?G_:O_;function Dx(i,t){const e=[];if(i.over)return e;const n=i.runner,s=i.track.platforms;for(const[l,h]of[[Me.LEFT,-1],[Me.RIGHT,1]]){if(!(t&l))continue;const d=n.lane+h;if(!(d<0||d>=Tn)){if(gx(s,d,i.z,n.y,Vs(n),n.grounded?void 0:vd)){e.push({type:"bump",lane:d});continue}n.lane=d,e.push({type:"lane",lane:n.lane})}}const r=or(n.lane),o=Wl(r-n.x,-Sd*De,Sd*De);n.x=Math.abs(r-n.x-o)<1e-9?r:n.x+o,t&Me.JUMP&&(n.jumpBufferT=H_),n.jumpBufferT>0&&n.grounded&&(n.vy=i.power.spring>0?Tx:Bx,n.grounded=!1,n.slideT=0,n.slideOnLand=!1,n.jumpBufferT=0,e.push({type:"jump"})),n.jumpBufferT=Math.max(0,n.jumpBufferT-De),t&Me.SLIDE&&(n.grounded?(n.slideT=Ed,e.push({type:"slide"})):(n.vy=Math.min(n.vy,-16),n.slideOnLand=!0));const a=Al(n.x);if(n.grounded){const l=hl(s,a,i.z,n.y);l>n.y?(l-n.y>.05&&e.push({type:"climb",height:l}),n.y=l):l<n.y-1e-9&&(n.y-l<=ox?n.y=l:(n.grounded=!1,n.vy=0,n.slideT=0,e.push({type:"drop"})))}if(!n.grounded){const l=n.y;n.y+=n.vy*De-.5*aa*De*De,n.vy-=aa*De;const h=mx(s,a,i.z,l);n.vy>0&&n.y+Vs(n)>h&&(n.y=h-Vs(n),n.vy=0);const d=hl(s,a,i.z,Math.max(l,n.y),vd);n.vy<=0&&n.y<=d&&(n.y=d,n.vy=0,n.grounded=!0,e.push({type:"land"}),n.slideOnLand&&(n.slideOnLand=!1,n.slideT=Ed,e.push({type:"slide"})))}n.slideT=Math.max(0,n.slideT-De),i.tick++;const c=Rx(i.tick/rr);if(i.speed=n.stumbleT>0?c*V_:c,i.z+=i.speed*De,i.score+=i.speed*De*i.multiplier,n.stumbleT=Math.max(0,n.stumbleT-De),n.invulnerableT=Math.max(0,n.invulnerableT-De),KA(i.track,i.z),n.invulnerableT<=0){const l=Vs(n);for(const h of i.track.obstacles){if(h.hit)continue;const d=$r[h.kind];if(h.z>i.z+md)break;if(!(h.z+d.depth<i.z-md)&&!(Math.abs(or(h.lane)-n.x)>=qA+VA)&&!(n.y>=d.yMax||n.y+l<=d.yMin)){h.hit=!0,ZA(i)?e.push({type:"hit",obstacle:h,hearts:i.hearts}):e.push({type:"absorbed"});break}}}i.over||Ux(i,t,e),i.over||Px(i,e);for(const l of["spring","skate","magnet","whistle"])i.power[l]=Math.max(0,i.power[l]-De);return i.hearts<=0&&!i.over&&(i.over=!0,e.push({type:"over"})),e}function ZA(i){const t=i.runner;return i.power.skate>0?(i.power.skate=0,t.invulnerableT=1,!1):(i.hearts--,t.stumbleT=WA,t.invulnerableT=W_,i.defeatStreak=0,i.multiplier=1,!0)}const Lx=(i,t)=>al[t]*(1+cl*i.upgrades[t]);function Px(i,t){const e=i.runner,n=e.y+Vs(e);for(const s of i.track.pickups){if(s.taken)continue;const r=s.z-i.z;if(r<-.8||r>lx)continue;const o=r<=.7&&Math.abs(or(s.lane)-e.x)<1&&s.y>e.y-.4&&s.y<n+.4,a=!o&&i.power.magnet>0&&(s.kind==="cap"||s.kind==="gold")&&Math.abs(s.y-(e.y+.9))<hx;if(!(!o&&!a))switch(s.taken=!0,t.push({type:"pickup",pickup:s,magnet:a}),s.kind){case"cap":case"gold":{const c=ax[s.kind];i.caps+=c,i.score+=c*i.multiplier;break}case"heart":i.hearts=Math.min(Gl,i.hearts+1);break;default:i.power[s.kind]=Lx(i,s.kind)}}if(i.power.whistle>0)for(const s of i.track.enemies)s.kind==="rat"&&s.state==="active"&&s.z-i.z<dx&&s.z-i.z>-1&&(s.state="scattered",t.push({type:"scatter",enemy:s}))}const Al=i=>Wl(Math.round(i/$n+(Tn-1)/2),0,Tn-1);function Ux(i,t,e){const n=i.runner,s=Al(n.x);if(_x(i.track,i.z,n.lane),n.strikeCooldownT=Math.max(0,n.strikeCooldownT-De),t&Me.STRIKE&&n.strikeCooldownT<=1e-9){n.strikeCooldownT=J_,n.combo=i.tick-n.lastStrikeTick<=K_*rr?(n.combo+1)%3:0,n.lastStrikeTick=i.tick;let r=null;for(const o of i.track.enemies){if(o.state!=="active"||Al(o.x)!==s||Math.abs(o.base-n.y)>1.2)continue;const a=o.z-i.z;a<-.3||a>X_||(!r||o.z<r.z)&&(r=o)}if(e.push({type:"strike",combo:n.combo,target:r}),r)if(r.hp--,r.struckTick=i.tick,r.hp>0)r.kind!=="rat"&&(r.z+=YA),e.push({type:"struck",enemy:r,hpLeft:r.hp});else{r.state="defeated";const o=Fi[r.kind].points;i.score+=o*i.multiplier,e.push({type:"defeat",enemy:r,points:o,multiplier:i.multiplier}),i.defeated[r.kind]++,i.defeatStreak++;const a=Math.min(j_,1+Math.floor(i.defeatStreak/Z_));a!==i.multiplier&&(i.multiplier=a,e.push({type:"multiplier",multiplier:a}))}}for(const r of i.track.enemies){if(r.state!=="active")continue;const o=r.z-i.z;if(o<-1){r.state="passed";continue}if(o>$_||o<-.5||Math.abs(r.x-n.x)>=.5+VA||n.y>=r.base+Fi[r.kind].height||n.y+Vs(n)<=r.base||n.invulnerableT>0)continue;r.state="passed";const a=r.kind==="mugger"?Math.floor(i.caps*tx):0;i.caps-=a,ZA(i)?e.push({type:"reached",enemy:r,hearts:i.hearts,capsLost:a}):(i.caps+=a,e.push({type:"absorbed"}))}}function wd(){return{caps:0,best:{distance:0,score:0},owned:{outfits:["standard"],styles:["fists"]},equipped:{runner:"cargo",outfit:"standard",style:"fists"},upgrades:{spring:0,skate:0,magnet:0,whistle:0},runs:0,totals:{distance:0,rats:0,thugs:0,muggers:0},dailyDays:[]}}function Fx(i){if(!i||typeof i!="object")return!1;const t=i,e=n=>typeof n=="number"&&Number.isFinite(n)&&n>=0;return e(t.caps)&&e(t.best?.distance)&&e(t.best?.score)&&Array.isArray(t.owned?.outfits)&&Array.isArray(t.owned?.styles)&&typeof t.equipped?.outfit=="string"&&["spring","skate","magnet","whistle"].every(n=>e(t.upgrades?.[n]))&&e(t.runs)&&Array.isArray(t.dailyDays)}function Qx(i,t){const e=Xl(i);e.caps+=Math.max(0,Math.floor(t.caps));const n={distance:t.distance>e.best.distance,score:t.score>e.best.score};return e.best.distance=Math.max(e.best.distance,Math.floor(t.distance)),e.best.score=Math.max(e.best.score,Math.floor(t.score)),e.runs++,e.totals.distance+=Math.floor(t.distance),e.totals.rats+=t.defeated.rat,e.totals.thugs+=t.defeated.thug,e.totals.muggers+=t.defeated.mugger,{save:e,newBest:n}}function jA(i,t){if(t.kind==="outfit"){const n=Hl.find(s=>s.id===t.id);return n&&!i.owned.outfits.includes(n.id)?n.price:null}if(t.kind==="style"){const n=Vl.find(s=>s.id===t.id);return n&&!i.owned.styles.includes(n.id)?n.price:null}const e=i.upgrades[t.id];return e===void 0||e>=ll?null:Ax[e]}function Nx(i,t){if(!(t.kind==="outfit"?Hl.some(r=>r.id===t.id):t.kind==="style"?Vl.some(r=>r.id===t.id):t.id in i.upgrades))return{ok:!1,error:"unknown"};const n=jA(i,t);if(n===null)return{ok:!1,error:t.kind==="upgrade"?"maxed":"owned"};if(i.caps<n)return{ok:!1,error:"too_few_caps"};const s=Xl(i);return s.caps-=n,t.kind==="outfit"?(s.owned.outfits.push(t.id),s.equipped.outfit=t.id):t.kind==="style"?(s.owned.styles.push(t.id),s.equipped.style=t.id):s.upgrades[t.id]++,{ok:!0,save:s}}function Yl(i,t,e){const n=Xl(i);return t==="outfit"&&n.owned.outfits.includes(e)&&(n.equipped.outfit=e),t==="style"&&n.owned.styles.includes(e)&&(n.equipped.style=e),t==="runner"&&(e==="cargo"||e==="joggers")&&(n.equipped.runner=e),n}const Xl=i=>JSON.parse(JSON.stringify(i));function tu(i,t=!1){const e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,c=new Qe;let l=0;for(let h=0;h<i.length;++h){const d=i[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const A in d.attributes){if(!n.has(A))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+A+'" attribute exists among all geometries, or in none of them.'),null;r[A]===void 0&&(r[A]=[]),r[A].push(d.attributes[A]),u++}if(u!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const A in d.morphAttributes){if(!s.has(A))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[A]===void 0&&(o[A]=[]),o[A].push(d.morphAttributes[A])}if(t){let A;if(e)A=d.index.count;else if(d.attributes.position!==void 0)A=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,A,h),l+=A}}if(e){let h=0;const d=[];for(let u=0;u<i.length;++u){const A=i[u].index;for(let f=0;f<A.count;++f)d.push(A.getX(f)+h);h+=i[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=bd(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const A=[];for(let m=0;m<o[h].length;++m)A.push(o[h][m][u]);const f=bd(A);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(f)}}return c}function bd(i){let t,e,n,s=-1,r=0;for(let l=0;l<i.length;++l){const h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new Se(o,e,n);let c=0;for(let l=0;l<i.length;++l){const h=i[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,A=h.count;u<A;u++)for(let f=0;f<e;f++){const m=h.getComponent(u,f);a.setComponent(u+d,f,m)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}const Ir=new T;function yn(i,t,e,n,s,r){const o=2*Math.PI*s/4,a=Math.max(r-2*s,0),c=Math.PI/4;Ir.copy(t),Ir[n]=0,Ir.normalize();const l=.5*o/(o+a),h=1-Ir.angleTo(i)/c;return Math.sign(Ir[e])===1?h*l:a/(o+a)+l+l*(1-h)}class kx extends En{constructor(t=1,e=1,n=1,s=2,r=.1){if(s=s*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,s,s,s),s===1)return;const o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;const a=new T,c=new T,l=new T(t,e,n).divideScalar(2).subScalar(r),h=this.attributes.position.array,d=this.attributes.normal.array,u=this.attributes.uv.array,A=h.length/6,f=new T,m=.5/s;for(let g=0,p=0;g<h.length;g+=3,p+=2)switch(a.fromArray(h,g),c.copy(a),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),h[g+0]=l.x*Math.sign(a.x)+c.x*r,h[g+1]=l.y*Math.sign(a.y)+c.y*r,h[g+2]=l.z*Math.sign(a.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/A)){case 0:f.set(1,0,0),u[p+0]=yn(f,c,"z","y",r,n),u[p+1]=1-yn(f,c,"y","z",r,e);break;case 1:f.set(-1,0,0),u[p+0]=1-yn(f,c,"z","y",r,n),u[p+1]=1-yn(f,c,"y","z",r,e);break;case 2:f.set(0,1,0),u[p+0]=1-yn(f,c,"x","z",r,t),u[p+1]=yn(f,c,"z","x",r,n);break;case 3:f.set(0,-1,0),u[p+0]=1-yn(f,c,"x","z",r,t),u[p+1]=1-yn(f,c,"z","x",r,n);break;case 4:f.set(0,0,1),u[p+0]=1-yn(f,c,"x","y",r,t),u[p+1]=1-yn(f,c,"y","x",r,e);break;case 5:f.set(0,0,-1),u[p+0]=yn(f,c,"x","y",r,t),u[p+1]=1-yn(f,c,"y","x",r,e);break}}}const Jl=(()=>{const i=new Rl(new Uint8Array([105,185,255]),3,1,ui);return i.minFilter=i.magFilter=dn,i.generateMipmaps=!1,i.needsUpdate=!0,i})(),_a=new Ql({vertexColors:!0,gradientMap:Jl});function Ox(i,t=16777215){return new Ql({map:i,color:t,gradientMap:Jl})}const Nr=(()=>{const i=new _i({color:460298,side:$e});return i.onBeforeCompile=t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
      }`)},i})();function D(i,t=[0,0,0],e=[0,0,0],n=[1,1,1]){const s=new oe().compose(new T(...t),new us().setFromEuler(new Bn(...e)),new T(...n));i.applyMatrix4(s);const r=i.attributes.lineNormal;return r&&r.applyNormalMatrix(new Wt().getNormalMatrix(s)),i}const Pt=(i,t=14,e=10)=>new pi(i,t,e);function eu(i){i.computeBoundingBox();const t=i.boundingBox.getCenter(new T),e=i.attributes.position,n=new Float32Array(e.count*3),s=new T;for(let r=0;r<e.count;r++)s.fromBufferAttribute(e,r).sub(t).normalize(),n.set([s.x,s.y,s.z],r*3);return i.setAttribute("lineNormal",new Se(n,3)),i}const At=(i,t,e)=>eu(new En(i,t,e)),_e=(i,t,e,n=10)=>eu(new Vn(i,t,e,n)),he=(i,t,e,n=.02)=>new kx(i,t,e,2,Math.min(n,i/2,t/2,e/2)*.999),pn=(i,t,e=14)=>new Gi(i,t,6,e);function Ke(i,t,e,n=10){const s=[];for(let o=0;o<=4;o++){const a=o/4*(Math.PI/2);s.push(new nt(Math.max(1e-4,i*Math.sin(a)),-i+i*Math.cos(a)))}for(let o=0;o<=4;o++){const a=Math.PI/2+o/4*(Math.PI/2);s.push(new nt(Math.max(1e-4,t*Math.sin(a)),-(e-t)+t*Math.cos(a)))}return new Kr(s.reverse(),n)}function Gx(i,t=14){const e=[new nt(1e-4,i[0][1]),...i.map(([n,s])=>new nt(n,s)),new nt(1e-4,i[i.length-1][1])];return new Kr(e,t)}function qr(i,t,e=16,n=6){return new ma(new Jr(i.map(s=>new T(...s))),e,t,n)}function Ee(i,t){const e=new Ut(i);return t<0?e.multiplyScalar(1+t):e.lerp(new Ut(16777215),t),e.getHex()}const zx=new _i({vertexColors:!0,fog:!0});class Zr{constructor(t=!0){this.outlines=t}parts=new Map;extra=[];bucket(t){let e=this.parts.get(t);return e||this.parts.set(t,e={lined:[],plain:[],glow:[],tex:new Map}),e}add(t,e,n,s=!0){const r=this.bucket(t);return(s?r.lined:r.plain).push({geo:e,color:n}),this}glow(t,e,n){return this.bucket(t).glow.push({geo:e,color:n}),this}addTex(t,e,n,s=16777215,r=!1){const o=this.bucket(t);let a=o.tex.get(n);return a||o.tex.set(n,a={lined:[],plain:[]}),(r?a.lined:a.plain).push({geo:e,color:s}),this}addMesh(t,e,n,s=!0){return this.extra.push({joint:t,mesh:new zt(e,n),line:s}),this}fold(t,e){const n=this.parts.get(t);if(!n)return this;t.updateMatrix();const s=t.matrix,r=new Wt().getNormalMatrix(s),o=c=>{c.geo.applyMatrix4(s);const l=c.geo.attributes.lineNormal;l&&l.applyNormalMatrix(r)},a=this.bucket(e);for(const c of["lined","plain","glow"])for(const l of n[c])o(l),a[c].push(l);for(const[c,l]of n.tex)for(const h of["lined","plain"])for(const d of l[h])o(d),this.addTex(e,d.geo,c,d.color,h==="lined");return this.parts.delete(t),this}build(){for(const{mesh:t}of this.extra)t.geometry.attributes.lineNormal||t.geometry.setAttribute("lineNormal",t.geometry.attributes.normal.clone());for(const[t,{lined:e,plain:n,glow:s,tex:r}]of this.parts){const o=[...e,...n];o.length&&t.add(new zt(Qs(o),_a)),e.length&&this.outlines&&t.add(new zt(Qs(e),Nr)),s.length&&t.add(new zt(Qs(s),zx));for(const[a,c]of r){const l=[...c.lined,...c.plain];l.length&&t.add(new zt(Qs(l,!0),a)),c.lined.length&&this.outlines&&t.add(new zt(Qs(c.lined,!0),Nr))}}for(const{joint:t,mesh:e,line:n}of this.extra)t.add(e),n&&this.outlines&&t.add(new zt(e.geometry,Nr));this.parts.clear(),this.extra=[]}}function Hx(i){return Qs(i)}function Qs(i,t=!1){const e=i.map(({geo:s,color:r})=>{const o=s.index?s.toNonIndexed():s.clone();for(const h of Object.keys(o.attributes))h!=="position"&&h!=="normal"&&h!=="lineNormal"&&!(t&&h==="uv")&&o.deleteAttribute(h);o.attributes.lineNormal||o.setAttribute("lineNormal",o.attributes.normal.clone()),t&&!o.attributes.uv&&o.setAttribute("uv",new Se(new Float32Array(o.attributes.position.count*2),2));const a=new Ut(r),c=o.attributes.position.count,l=new Float32Array(c*3);for(let h=0;h<c;h++)l[h*3]=a.r,l[h*3+1]=a.g,l[h*3+2]=a.b;return o.setAttribute("color",new Se(l,3)),o}),n=tu(e,!1);return n.computeBoundingSphere(),n}function xa(i){return new Ql({map:i,vertexColors:!0,gradientMap:Jl})}function ji(i,t,e,n,s=0){const r=i.attributes.uv;for(let o=0;o<r.count;o++)r.setXY(o,r.getX(o)*(t/n)+s,r.getY(o)*(e/n));return i}class Vx{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const n=this.workersResolve[t];if(n&&n(e),this.queue.length){const{resolve:s,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=s,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{const s=this._getIdleWorker();s!==-1?(this._initWorker(s),this.workerStatus|=1<<s,this.workersResolve[s]=n,this.workers[s].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const Wx=0,Bd=2,qx=1,Td=2,Yx=0,Xx=1,Jx=10,Kx=0,nu=9,iu=15,su=16,ru=22,ou=37,au=43,cu=76,lu=83,hu=97,du=100,Au=103,uu=109,fu=165,pu=166,Kl=1000066e3;class $x{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}}class Mr{constructor(t,e,n,s){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=s,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e){e===void 0&&(e=0);const n=this._offset;let s=0;for(;this._dataView.getUint8(this._offset)!==e&&s<t;)s++,this._offset++;return s<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,s)}}const tn=[171,75,84,88,32,50,48,187,13,10,26,10];function Rd(i){return new TextDecoder().decode(i)}function Zx(i){const t=new Uint8Array(i.buffer,i.byteOffset,tn.length);if(t[0]!==tn[0]||t[1]!==tn[1]||t[2]!==tn[2]||t[3]!==tn[3]||t[4]!==tn[4]||t[5]!==tn[5]||t[6]!==tn[6]||t[7]!==tn[7]||t[8]!==tn[8]||t[9]!==tn[9]||t[10]!==tn[10]||t[11]!==tn[11])throw new Error("Missing KTX 2.0 identifier.");const e=new $x,n=17*Uint32Array.BYTES_PER_ELEMENT,s=new Mr(i,tn.length,n,!0);e.vkFormat=s._nextUint32(),e.typeSize=s._nextUint32(),e.pixelWidth=s._nextUint32(),e.pixelHeight=s._nextUint32(),e.pixelDepth=s._nextUint32(),e.layerCount=s._nextUint32(),e.faceCount=s._nextUint32();const r=s._nextUint32();e.supercompressionScheme=s._nextUint32();const o=s._nextUint32(),a=s._nextUint32(),c=s._nextUint32(),l=s._nextUint32(),h=s._nextUint64(),d=s._nextUint64(),u=new Mr(i,tn.length+n,3*r*8,!0);for(let U=0;U<r;U++)e.levels.push({levelData:new Uint8Array(i.buffer,i.byteOffset+u._nextUint64(),u._nextUint64()),uncompressedByteLength:u._nextUint64()});const A=new Mr(i,o,a,!0),f={vendorId:A._skip(4)._nextUint16(),descriptorType:A._nextUint16(),versionNumber:A._nextUint16(),descriptorBlockSize:A._nextUint16(),colorModel:A._nextUint8(),colorPrimaries:A._nextUint8(),transferFunction:A._nextUint8(),flags:A._nextUint8(),texelBlockDimension:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],bytesPlane:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],samples:[]},m=(f.descriptorBlockSize/4-6)/4;for(let U=0;U<m;U++){const F={bitOffset:A._nextUint16(),bitLength:A._nextUint8(),channelType:A._nextUint8(),samplePosition:[A._nextUint8(),A._nextUint8(),A._nextUint8(),A._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&F.channelType?(F.sampleLower=A._nextInt32(),F.sampleUpper=A._nextInt32()):(F.sampleLower=A._nextUint32(),F.sampleUpper=A._nextUint32()),f.samples[U]=F}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(f);const g=new Mr(i,c,l,!0);for(;g._offset<l;){const U=g._nextUint32(),F=g._scan(U),K=Rd(F);if(e.keyValue[K]=g._nextUint8Array(U-F.byteLength-1),K.match(/^ktx/i)){const ct=Rd(e.keyValue[K]);e.keyValue[K]=ct.substring(0,ct.lastIndexOf("\0"))}g._skip(U%4?4-U%4:0)}if(d<=0)return e;const p=new Mr(i,h,d,!0),C=p._nextUint16(),v=p._nextUint16(),E=p._nextUint32(),S=p._nextUint32(),w=p._nextUint32(),B=p._nextUint32(),R=[];for(let U=0;U<r;U++)R.push({imageFlags:p._nextUint32(),rgbSliceByteOffset:p._nextUint32(),rgbSliceByteLength:p._nextUint32(),alphaSliceByteOffset:p._nextUint32(),alphaSliceByteLength:p._nextUint32()});const I=h+p._offset,_=I+E,L=_+S,W=L+w,G=new Uint8Array(i.buffer,i.byteOffset+I,E),q=new Uint8Array(i.buffer,i.byteOffset+_,S),O=new Uint8Array(i.buffer,i.byteOffset+L,w),P=new Uint8Array(i.buffer,i.byteOffset+W,B);return e.globalData={endpointCount:C,selectorCount:v,imageDescs:R,endpointsData:G,selectorsData:q,tablesData:O,extendedData:P},e}let lc,hi,ul;const hc={env:{emscripten_notify_memory_growth:function(i){ul=new Uint8Array(hi.exports.memory.buffer)}}};class jx{init(){return lc||(lc=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Dd).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,hc)).then(this._init):WebAssembly.instantiate(Buffer.from(Dd,"base64"),hc).then(this._init),lc)}_init(t){hi=t.instance,hc.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!hi)throw new Error("ZSTDDecoder: Await .init() before decoding.");const n=t.byteLength,s=hi.exports.malloc(n);ul.set(t,s),e=e||Number(hi.exports.ZSTD_findDecompressedSize(s,n));const r=hi.exports.malloc(e),o=hi.exports.ZSTD_decompress(r,e,s,n),a=ul.slice(r,r+o);return hi.exports.free(s),hi.exports.free(r),a}}const Dd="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",tv="display-p3",ev="display-p3-linear",dc=new WeakMap;let Ac=0,uc;class bn extends Nl{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Vx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const t=new ja(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);const e=t.loadAsync("basis_transcoder.js"),n=new ja(this.manager);n.setPath(this.transcoderPath),n.setResponseType("arraybuffer"),n.setWithCredentials(this.withCredentials);const s=n.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([e,s]).then(([r,o])=>{const a=bn.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(bn.EngineFormat),"let _EngineType = "+JSON.stringify(bn.EngineType),"let _TranscoderFormat = "+JSON.stringify(bn.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(bn.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const l=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),l})}),Ac>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Ac++}return this.transcoderPending}load(t,e,n,s){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const r=new ja(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,s)},n,s)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(dc.has(t))return dc.get(t).promise.then(e).catch(n);this._createTexture(t).then(s=>e?e(s):null).catch(n)}_createTextureFrom(t,e){const{type:n,error:s,data:{faces:r,width:o,height:a,format:c,type:l,dfdFlags:h}}=t;if(n==="error")return Promise.reject(s);let d;if(e.faceCount===6)d=new Ap(r,c,l);else{const u=r[0].mipmaps;d=e.layerCount>1?new dp(u,o,a,e.layerCount,c,l):new pa(u,o,a,c,l)}return d.minFilter=r[0].mipmaps.length===1?ln:Gn,d.magFilter=ln,d.generateMipmaps=!1,d.needsUpdate=!0,d.colorSpace=gu(e),d.premultiplyAlpha=!!(h&qx),d}async _createTexture(t,e={}){const n=Zx(new Uint8Array(t)),s=n.vkFormat===Kl&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===Kx||s&&!this.workerConfig.astcHDRSupported))return iv(n);const o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return dc.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Ac--,this}}bn.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};bn.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};bn.EngineFormat={RGBAFormat:ze,RGBA_ASTC_4x4_Format:Gr,RGB_BPTC_UNSIGNED_Format:ea,RGBA_BPTC_Format:Lr,RGBA_ETC2_EAC_Format:ta,RGBA_PVRTC_4BPPV1_Format:$o,RGBA_S3TC_DXT5_Format:Dr,RGB_ETC1_Format:Zo,RGB_ETC2_Format:jo,RGB_PVRTC_4BPPV1_Format:Ko,RGBA_S3TC_DXT1_Format:Rr};bn.EngineType={UnsignedByteType:ke,HalfFloatType:zn,FloatType:on};bn.BasisWorker=function(){let i,t,e;const n=_EngineFormat,s=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(f){const m=f.data;switch(m.type){case"init":i=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{const{faces:g,buffers:p,width:C,height:v,hasAlpha:E,format:S,type:w,dfdFlags:B}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:g,width:C,height:v,hasAlpha:E,format:S,type:w,dfdFlags:B}},p)}catch(g){console.error(g),self.postMessage({type:"error",id:m.id,error:g.message})}});break}});function a(f){t=new Promise(m=>{e={wasmBinary:f,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(f){const m=new e.KTX2File(new Uint8Array(f));function g(){m.close(),m.delete()}if(!m.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let p;if(m.isUASTC())p=o.UASTC;else if(m.isETC1S())p=o.ETC1S;else if(m.isHDR())p=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const C=m.getWidth(),v=m.getHeight(),E=m.getLayers()||1,S=m.getLevels(),w=m.getFaces(),B=m.getHasAlpha(),R=m.getDFDFlags(),{transcoderFormat:I,engineFormat:_,engineType:L}=d(p,C,v,B);if(!C||!v||!S)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");const W=[],G=[];for(let q=0;q<w;q++){const O=[];for(let P=0;P<S;P++){const U=[];let F,K;for(let lt=0;lt<E;lt++){const Tt=m.getImageLevelInfo(P,lt,q);q===0&&P===0&&lt===0&&(Tt.origWidth%4!==0||Tt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),S>1?(F=Tt.origWidth,K=Tt.origHeight):(F=Tt.width,K=Tt.height);let Jt=new Uint8Array(m.getImageTranscodedSizeInBytes(P,lt,0,I));const X=m.transcodeImage(Jt,P,lt,q,I,0,-1,-1);if(L===s.HalfFloatType&&(Jt=new Uint16Array(Jt.buffer,Jt.byteOffset,Jt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!X)throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");U.push(Jt)}const ct=A(U);O.push({data:ct,width:F,height:K}),G.push(ct.buffer)}W.push({mipmaps:O,width:C,height:v,format:_,type:L})}return g(),{faces:W,buffers:G,width:C,height:v,hasAlpha:B,dfdFlags:R,format:_,type:L}}const l=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[s.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[s.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[s.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[s.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[s.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[s.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[s.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[s.UnsignedByteType,s.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[s.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[o.ETC1S]:l.filter(f=>f.basisFormat.includes(o.ETC1S)).sort((f,m)=>f.priorityUASTC-m.priorityUASTC),[o.UASTC]:l.filter(f=>f.basisFormat.includes(o.UASTC)).sort((f,m)=>f.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:l.filter(f=>f.basisFormat.includes(o.UASTC_HDR)).sort((f,m)=>f.priorityHDR-m.priorityHDR)};function d(f,m,g,p){const C=h[f];for(let v=0;v<C.length;v++){const E=C[v];if(E.if&&!i[E.if]||!E.basisFormat.includes(f)||p&&E.transcoderFormat.length<2||E.needsPowerOfTwo&&!(u(m)&&u(g)))continue;const S=E.transcoderFormat[p?1:0],w=E.engineFormat[p?1:0],B=E.engineType[0];return{transcoderFormat:S,engineFormat:w,engineType:B}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function u(f){return f<=2?!0:(f&f-1)===0&&f!==0}function A(f){if(f.length===1)return f[0];let m=0;for(let C=0;C<f.length;C++){const v=f[C];m+=v.byteLength}const g=new Uint8Array(m);let p=0;for(let C=0;C<f.length;C++){const v=f[C];g.set(v,p),p+=v.byteLength}return g}};const nv=new Set([ze,ns,ui]),fc={[uu]:ze,[hu]:ze,[ou]:ze,[au]:ze,[Au]:ns,[lu]:ns,[su]:ns,[ru]:ns,[du]:ui,[cu]:ui,[iu]:ui,[nu]:ui,[Kl]:Gr,[pu]:zr,[fu]:zr},pc={[uu]:on,[hu]:zn,[ou]:ke,[au]:ke,[Au]:on,[lu]:zn,[su]:ke,[ru]:ke,[du]:on,[cu]:zn,[iu]:ke,[nu]:ke,[Kl]:zn,[pu]:ke,[fu]:ke};async function iv(i){const{vkFormat:t}=i;if(fc[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let e;i.supercompressionScheme===Bd&&(uc||(uc=new Promise(async r=>{const o=new jx;await o.init(),r(o)})),e=await uc);const n=[];for(let r=0;r<i.levels.length;r++){const o=Math.max(1,i.pixelWidth>>r),a=Math.max(1,i.pixelHeight>>r),c=i.pixelDepth?Math.max(1,i.pixelDepth>>r):0,l=i.levels[r];let h;if(i.supercompressionScheme===Wx)h=l.levelData;else if(i.supercompressionScheme===Bd)h=e.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;pc[t]===on?d=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):pc[t]===zn?d=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):d=h,n.push({data:d,width:o,height:a,depth:c})}let s;if(nv.has(fc[t]))s=i.pixelDepth===0?new Rl(n[0].data,i.pixelWidth,i.pixelHeight):new pA(n[0].data,i.pixelWidth,i.pixelHeight,i.pixelDepth);else{if(i.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");s=new pa(n,i.pixelWidth,i.pixelHeight),s.minFilter=n.length===1?ln:Gn,s.magFilter=ln}return s.mipmaps=n,s.type=pc[t],s.format=fc[t],s.colorSpace=gu(i),s.needsUpdate=!0,Promise.resolve(s)}function gu(i){const t=i.dataFormatDescriptor[0];return t.colorPrimaries===Xx?t.transferFunction===Td?Te:ls:t.colorPrimaries===Jx?t.transferFunction===Td?tv:ev:(t.colorPrimaries===Yx||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Yn)}const Di=1024,kn=256;function xi(i,t,e){const n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d")),{image:n}}const $l=["NOODLES","BAIT","OPEN","LAUNDRY","FISH MKT","TATTOO","DUMPLING","24H","KARAOKE","PAWN","RAMEN","ARCADE","SALVAGE","TEA"],la=[16727423,4059903,16765501,10181887,6094734,16747069];function sv(){return xi(256,256,i=>{i.fillStyle="#23252e",i.fillRect(0,0,256,256);for(let t=0;t<2600;t++){const e=26+Math.random()*30;i.fillStyle=`rgba(${e},${e+2},${e+9},${.3+Math.random()*.4})`,i.fillRect(Math.random()*256,Math.random()*256,2,2)}for(let t=0;t<3;t++)i.fillStyle="rgba(10,11,16,.25)",i.fillRect(Math.random()*200,Math.random()*200,30+Math.random()*50,20+Math.random()*40);i.strokeStyle="rgba(8,9,12,.75)",i.lineWidth=1.5;for(let t=0;t<6;t++){i.beginPath();let e=Math.random()*256,n=Math.random()*256;i.moveTo(e,n);for(let s=0;s<6;s++)i.lineTo(e+=(Math.random()-.5)*40,n+=(Math.random()-.5)*40);i.stroke()}})}const rv=()=>xi(128,128,i=>{i.fillStyle="#d8d0ca",i.fillRect(0,0,128,128);for(let t=0;t<128;t+=16)for(let e=t/16%2?-16:0;e<128;e+=32){const n=200+Math.random()*55;i.fillStyle=`rgb(${n},${n*.95},${n*.92})`,i.fillRect(e+1.5,t+1.5,29,13)}i.fillStyle="rgba(0,0,0,.12)";for(let t=0;t<6;t++)i.fillRect(Math.random()*128,Math.random()*128,10,30)}),ov=()=>xi(128,128,i=>{i.fillStyle="#e8e4dc",i.fillRect(0,0,128,128);for(let t=0;t<26;t++)i.fillStyle=`rgba(90,80,70,${.04+Math.random()*.06})`,i.beginPath(),i.ellipse(Math.random()*128,Math.random()*128,6+Math.random()*20,8+Math.random()*30,0,0,Math.PI*2),i.fill();i.strokeStyle="rgba(60,50,45,.35)";for(let t=0;t<3;t++){i.beginPath();let e=Math.random()*128,n=Math.random()*128;i.moveTo(e,n);for(let s=0;s<4;s++)i.lineTo(e+=(Math.random()-.5)*20,n+=Math.random()*15);i.stroke()}}),av=()=>xi(64,64,i=>{i.fillStyle="#cfd2d8",i.fillRect(0,0,64,64);for(let t=0;t<64;t+=8)i.fillStyle="rgba(0,0,0,.28)",i.fillRect(0,t,64,2),i.fillStyle="rgba(255,255,255,.25)",i.fillRect(0,t+3,64,1)}),cv=()=>xi(64,8,i=>{i.fillStyle="#ffffff",i.fillRect(0,0,64,8),i.fillStyle="#b8b8b8";for(let t=0;t<64;t+=16)i.fillRect(t,0,8,8)}),lv=()=>xi(64,64,i=>{i.fillStyle="#8a8c94",i.fillRect(0,0,64,64);for(let t=0;t<300;t++){const e=110+Math.random()*40;i.fillStyle=`rgba(${e},${e},${e+6},.35)`,i.fillRect(Math.random()*64,Math.random()*64,2,2)}i.fillStyle="rgba(30,30,36,.6)",i.fillRect(0,0,64,2),i.fillRect(0,0,2,64)});function hv(i,t){const e=`#${t.toString(16).padStart(6,"0")}`,n=document.createElement("canvas");n.width=256,n.height=96;const s=n.getContext("2d");return s.fillStyle="#0b0c10",s.fillRect(0,0,256,96),s.strokeStyle=e,s.lineWidth=4,s.shadowColor=e,s.shadowBlur=16,s.strokeRect(6,6,244,84),s.font="bold 46px ui-rounded, system-ui, sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillStyle="#fff",s.fillText(i,128,50),s.fillStyle=e,s.globalAlpha=.6,s.fillText(i,128,50),n}const dv=(i,t)=>xi(64,64,e=>{const n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},${t})`),n.addColorStop(1,`rgba(${i},0)`),e.fillStyle=n,e.fillRect(0,0,64,64)}),Av=()=>xi(16,64,i=>{const t=i.createLinearGradient(0,0,0,64);t.addColorStop(0,"#fff"),t.addColorStop(1,"#000"),i.fillStyle=t,i.fillRect(0,0,16,64)}),uv=()=>xi(8,8,i=>{i.fillStyle="#fff",i.fillRect(0,0,8,8)}),fv=new Set(["asphalt","brick","plaster","shutter","stripes","slab"]),ha=[["asphalt",sv],["brick",rv],["plaster",ov],["shutter",av],["stripes",cv],["slab",lv],["white",uv],["soft",()=>dv("255,255,255",1)],["gradient",Av]],Ns=16,Qo=Ns/Di,mu=(i,t,e,n)=>[i/Di+Qo,t/Di+Qo,e/Di-2*Qo,n/Di-2*Qo],da=i=>[i%4*kn,Math.floor(i/4)*kn],No=Object.fromEntries(ha.map(([i],t)=>{const[e,n]=da(t);return[i,mu(e,n,kn,kn)]})),pv=$l.map((i,t)=>{const[e,n]=da(ha.length+Math.floor(t/2));return mu(e,n+16+t%2*128,kn,96)});function gv(){const i=document.createElement("canvas");i.width=i.height=Di;const t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,Di,Di),t.imageSmoothingEnabled=!0;const e=kn-2*Ns;return ha.forEach(([n,s],r)=>{const[o,a]=da(r),c=s().image;if(t.save(),t.beginPath(),t.rect(o,a,kn,kn),t.clip(),fv.has(n))for(const l of[-1,0,1])for(const h of[-1,0,1])t.drawImage(c,o+Ns+l*e,a+Ns+h*e,e,e);else t.drawImage(c,o,a,kn,kn),t.drawImage(c,o+Ns,a+Ns,e,e);t.restore()}),$l.forEach((n,s)=>{const[r,o]=da(ha.length+Math.floor(s/2));t.drawImage(hv(n,la[s%la.length]),r,o+16+s%2*128,kn,96)}),i}const kr=8,os={map:{value:Ev()},moonDir:{value:new T(-.3,.8,.4).normalize()},runner:{value:new re(0,-100,0,0)}};function mv(i,t,e,n){os.runner.value.set(i,t,e,n)}function Ev(){const i=new lr(gv());return i.colorSpace=Te,i.flipY=!1,i.anisotropy=4,i.generateMipmaps=!0,i.minFilter=Gn,i}function _v(i){const t=new bn().setTranscoderPath("./basis/").detectSupport(i);t.load("./atlas.ktx2",e=>{e.colorSpace=Te,e.flipY=!1,e.anisotropy=4,e.minFilter=Gn;const n=os.map.value;os.map.value=e,n.dispose(),t.dispose()},void 0,()=>t.dispose())}const xv=`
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
`,vv=`
  uniform sampler2D map;
  uniform vec3 moonDir;
  uniform vec4 lamps[${kr}];
  uniform vec3 lampColors[${kr}];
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
      for (int i = 0; i < ${kr}; i++) {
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
`,yv=`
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
`,Cv=`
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
`,Eu=yA.clone(ut.fog);function Iv(i,t){const e=[...i],n=[...t];for(;e.length<kr;)e.push(new re(0,-100,0,0)),n.push(new Ut(0,0,0));return new Hn({vertexShader:xv,fragmentShader:vv,vertexColors:!0,fog:!0,uniforms:{...Eu,map:os.map,moonDir:os.moonDir,runner:os.runner,lamps:{value:e},lampColors:{value:n}}})}const Mv=new Hn({vertexShader:yv,fragmentShader:Cv,vertexColors:!0,fog:!0,transparent:!0,depthWrite:!1,blending:Cc,side:Sn,uniforms:{...Eu,map:os.map}});class Sv{solid=[];glows=[];lamps=[];lampColors=[];add(t,e,n,s=!1){return this.solid.push({geo:e,color:new Ut(n),tile:No.white,emit:0,once:!0}),this}glow(t,e,n){return this.solid.push({geo:e,color:new Ut(n),tile:No.white,emit:1,once:!0}),this}addTex(t,e,n,s=16777215,r=!1){return this.solid.push({geo:e,color:new Ut(s),tile:No[n],emit:0,once:!1}),this}sign(t,e){return this.solid.push({geo:t,color:new Ut(16777215),tile:pv[e],emit:1,once:!0}),this}additive(t,e,n,s="soft"){return this.glows.push({geo:t,color:new Ut(e).multiplyScalar(n),tile:No[s],emit:0,once:!0}),this}lamp(t,e,n=16761466){return this.lamps.length<kr&&(this.lamps.push(new re(t.x,t.y,t.z,e)),this.lampColors.push(new Ut(n))),this}build(t){this.solid.length&&t.add(new zt(Ld(this.solid),Iv(this.lamps,this.lampColors))),this.glows.length&&t.add(new zt(Ld(this.glows),Mv)),this.solid=[],this.glows=[],this.lamps=[],this.lampColors=[]}}function Ld(i){const t=i.map(({geo:n,color:s,tile:r,emit:o,once:a})=>{const c=n.index?n.toNonIndexed():n.clone();for(const A of Object.keys(c.attributes))A!=="position"&&A!=="normal"&&A!=="uv"&&c.deleteAttribute(A);const l=c.attributes.position.count;if(c.attributes.uv||c.setAttribute("uv",new Se(new Float32Array(l*2),2)),c.attributes.normal||c.computeVertexNormals(),a){const A=c.attributes.uv;for(let f=0;f<l;f++)A.setXY(f,.002+Math.min(1,Math.max(0,A.getX(f)))*.996,.002+Math.min(1,Math.max(0,A.getY(f)))*.996)}const h=new Float32Array(l*3),d=new Float32Array(l*4),u=new Float32Array(l);for(let A=0;A<l;A++)h.set([s.r,s.g,s.b],A*3),d.set(r,A*4),u[A]=o;return c.setAttribute("color",new Se(h,3)),c.setAttribute("tile",new Se(d,4)),c.setAttribute("emit",new Se(u,1)),c}),e=tu(t,!1);return e.computeBoundingSphere(),e}const Xe=$n*1.5+1.6,Pd=7,Sr=1.15,bi=3,Bt=Math.random,en=i=>i[Math.floor(Bt()*i.length)];function wv(i,t,e,n){const s=document.createElement("canvas");s.width=i,s.height=t,e(s.getContext("2d"));const r=new lr(s);return r.colorSpace=Te,r.anisotropy=4,r.wrapS=r.wrapT=tr,r}const Ud=(i,t)=>wv(64,64,e=>{const n=e.createRadialGradient(32,32,0,32,32,32);n.addColorStop(0,`rgba(${i},${t})`),n.addColorStop(1,`rgba(${i},0)`),e.fillStyle=n,e.fillRect(0,0,64,64)}),bv=[10111546,8011318,6967368,8675402,6048344,9059376],Bv=[7314068,13081178,11565160,8359856,11051120,9075360],Tv=[15260864,3033668,3813952,13682872,5913130],Rv=[13119546,3115610,3103400,14191146,8010394],Dv=[16762996,16757596,16767386,10473727,16751280,16762996],Fd=[16765562,16747114,16773552,9109464,16743120];class Lv{group=new ee;chunks=[];neons;steamTex=Ud("220,225,235",.55);haloTex=Ud("255,255,255",.9);sky=new ee;constructor(t){t.add(this.group),this.neons=$l.map((e,n)=>({row:n,color:la[n%la.length]})),this.buildSky(t);for(let e=0;e<Pd;e++)this.chunks.push(this.buildChunk(e-1))}buildSky(t){const e=new zt(new pi(320,24,12),new Hn({side:$e,depthWrite:!1,fog:!1,uniforms:{},vertexShader:`varying vec3 vDir; void main() { vDir = normalize(position);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vDir; void main() {
          float h = clamp(vDir.y, 0.0, 1.0);
          vec3 horizon = vec3(0.078, 0.078, 0.157);
          vec3 glow = vec3(0.16, 0.09, 0.22);
          vec3 top = vec3(0.016, 0.02, 0.05);
          vec3 c = mix(horizon, glow, smoothstep(0.0, 0.12, h) * (1.0 - smoothstep(0.12, 0.4, h)));
          c = mix(c, top, smoothstep(0.15, 0.85, h));
          gl_FragColor = vec4(c, 1.0); }`}));e.renderOrder=-10,this.sky.add(e);const n=new T(.12,Math.sin(.3),Math.cos(.3)).normalize(),s=new zt(new sr(9,32),new _i({color:16774358,fog:!1}));s.position.copy(n).multiplyScalar(300),s.lookAt(0,0,0),this.sky.add(s);const r=new _i({color:15260856,fog:!1});for(const[l,h,d]of[[-2.5,2,2],[3,-1.5,1.4],[-.5,-4,1.1]]){const u=new zt(new sr(d,16),r);u.position.set(l,h,.1),s.add(u)}const o=new Gs(new is({map:this.haloTex,color:9081040,transparent:!0,opacity:.45,depthWrite:!1,fog:!1}));o.position.copy(n).multiplyScalar(305),o.scale.setScalar(70),this.sky.add(o);const a=[];for(let l=0;l<500;l++){const h=Bt()*Math.PI*2,d=.15+Bt()*1.3;a.push(Math.cos(h)*Math.cos(d)*290,Math.sin(d)*290,Math.sin(h)*Math.cos(d)*290)}const c=new Qe;c.setAttribute("position",new ae(a,3)),this.sky.add(new hp(c,new SA({color:14673663,size:1.6,sizeAttenuation:!1,fog:!1}))),t.add(this.sky)}buildChunk(t){const e=new ee,n=[];this.group.add(e);const s=new Sv,r=Qr;s.addTex(e,ji(D(new Mn(Xe*2,r),[0,0,r/2],[-Math.PI/2,0,0]),Xe*2,r,4),"asphalt",15001842);for(const a of[-1,1]){const c=(A,f,m)=>[a*(Xe-m),f,A],l=-a*(Math.PI/2),h=(A,f,m,g,p)=>D(new Mn(A,f),c(m,g,p),[0,l,0]);s.addTex(e,ji(D(At(Sr,.16,r),c(r/2,.08,Sr/2)),1,r,1.2),"slab",16777215,!1),s.add(e,D(At(.14,.17,r),c(r/2,.085,Sr-.02)),10132646);const d=a===1&&t%5===3,u=d?[0,2]:[0,1,2];for(const A of u){const f=r/3,m=A*f;this.building(s,e,a,c,h,m+.15,f-.3,n)}d&&this.harbor(s,e,a,c)}if(Bt()<.6){const a=4+Bt()*(r-8),c=8.4+Bt()*.8,l=[];for(let h=0;h<=12;h++){const d=h/12;l.push([-Xe+d*Xe*2,c-Math.sin(d*Math.PI)*.9,a+(d-.5)*3])}s.add(e,qr(l,.012,24,3),1381914,!1);for(let h=1;h<12;h++){const d=l[h];s.glow(e,D(Pt(.07,8,6),[d[0],d[1]-.1,d[2]]),Fd[h%Fd.length])}}for(let a=0;a<2;a++){const c=Bt()*r,l=10+Bt()*3,h=.6+Bt()*.8,d=[];for(let u=0;u<=8;u++){const A=u/8;d.push([-Xe-.5+A*(Xe*2+1),l-Math.sin(A*Math.PI)*h,c+(Bt()-.5)*.4])}s.add(e,qr(d,.018,16,3),1052948,!1)}if(Bt()<.7){const a=Bt()*r,c=7.6+Bt()*.8;s.add(e,D(_e(.012,.012,Xe*2,3),[0,c,a],[0,0,Math.PI/2]),3816776,!1);for(let l=0;l<6;l++){const h=-Xe+1+l*(Xe*2-2)/5,d=en([13130330,5929672,15262416,8038490,14202970,12090056]),u=Bt()<.5;s.add(e,D(At(u?.55:.4,u?.55:.8,.03),[h,c-(u?.3:.42),a]),d),u&&s.add(e,D(At(.85,.18,.03),[h,c-.1,a]),d)}}for(let a=0;a<2;a++){const c=a%2?1:-1,l=a*15+6+Bt()*3,h=c*(Xe-.45);s.add(e,D(At(.5,.06,.08),[c*(Xe-.25),4.45,l]),1842466),s.add(e,D(_e(.08,.26,.2,10),[h,4.35,l]),2310190),s.glow(e,D(Pt(.12,10,6),[h,4.22,l]),16773312),s.additive(D(new Jn(1.25,4.2,18,1,!0),[h,2.1,l]),16761466,.1,"gradient"),s.lamp(new T(h,4.2,l),1.25)}if(Bt()<.7){const a=Bt()<.5?-1:1,c=3+Bt()*(r-6),l=a*(Xe-Sr-.6);s.add(e,D(At(.9,.05,.9),[l,.025,c]),6975096);for(let h=0;h<4;h++)s.add(e,D(At(.8,.06,.06),[l,.03,c-.3+h*.2]),1447708,!1);for(let h=0;h<3;h++){const d=new Gs(new is({map:this.steamTex,transparent:!0,depthWrite:!1}));d.position.set(l,.4,c),d.userData={base:new T(l,0,c),t:h/3},e.add(d),n.push(d)}}for(let a=0;a<2;a++){const c=(Math.floor(Bt()*3)-1)*$n,l=Bt()*r;s.add(e,D(new Vn(.55,.55,.03,18),[c,.012,l]),3027e3,!1);for(const h of[.2,.38])s.add(e,D(new Gi(h,.025,4,18),[c,.03,l],[Math.PI/2,0,0]),1710881,!1)}for(let a=0;a<3;a++)s.additive(D(new Mn(2.6+Bt()*2,2.6+Bt()*2),[(Bt()-.5)*(Xe-Sr)*1.8,.02,Bt()*r],[-Math.PI/2,0,Bt()*3],[1,.6+Bt()*.6,1]),3824282,.55);s.build(e);const o={group:e,index:t,steam:n};return e.position.z=t*r,o}building(t,e,n,s,r,o,a,c){const l=3+Math.floor(Bt()*5),h=l*bi+1,d=o+a/2,u=Bt()<.6,A=en(u?bv:Bv),f=en(Tv),m=Ee(A,-.45);t.add(e,D(At(5,h,a),s(d,h/2,-2.5)),Ee(A,-.55)),t.addTex(e,ji(r(a,h,d,h/2,.005),a,h,u?1.6:4,Bt()),u?"brick":"plaster",A),t.add(e,D(At(.5,.35,a+.2),s(d,h-.2,.2)),f),t.add(e,D(At(.3,.12,a+.1),s(d,h-.48,.12)),Ee(f,-.3));for(let S=1;S<l;S++)t.add(e,D(At(.16,.14,a),s(d,S*bi+.05,.08)),Ee(A,-.3));t.add(e,D(At(.1,.5,a),s(d,.25+.16,.05)),m);const g=Math.max(2,Math.round(a/2.6)),p=1.05,C=1.55;for(let S=1;S<l;S++)for(let w=0;w<g;w++){const B=o+(w+.5)*a/g,R=S*bi+1.55;this.window(t,e,s,r,B,R,p,C,f);const I=Bt();if(I<.13){t.add(e,D(At(.55,.42,.7),s(B,R-C/2-.35,.3)),12106948);for(let _=0;_<4;_++)t.add(e,D(At(.02,.3,.6),s(B-.22+_*.15,R-C/2-.35,.58)),5922408,!1)}else if(I<.22){t.add(e,D(At(.3,.2,p+.1),s(B,R-C/2-.2,.2)),8014378);for(let _=0;_<4;_++)t.add(e,D(Pt(.13,8,6),s(B-.4+_*.27,R-C/2-.05,.22)),en([4164154,3041850,14174826,15255610]))}}const v=Bt();if(v<.45){const S=Math.min(a-2,4.2);t.add(e,D(At(.16,2.1,S+.3),s(d,1.35,.06)),f),t.glow(e,r(S,1.8,d,1.35,.15),en([16765066,16770736,12576511])),t.lamp(new T(...s(d,1.4,1)),.6,16767136);for(let R=1;R<3;R++)t.add(e,D(At(.06,1.8,.07),s(d-S/2+R*S/3,1.35,.17)),f,!1);for(let R=0;R<2;R++)t.add(e,D(At(.02,.06,S-.2),s(d,.85+R*.5,.16)),6965802,!1);const w=S+.6,B=en(Rv);t.addTex(e,ji(D(At(1.1,.05,w),s(d,2.85,.55),[0,0,n*.38]),w,1,1),"stripes",B,!0),t.addTex(e,ji(D(At(.04,.28,w),s(d,2.52,1.08)),w,1,1),"stripes",B,!0),Bt()<.8&&this.neon(e,t,s,d,4+Bt()*.6)}else if(v<.75){const S=o+1.2+Bt()*(a-2.4);t.add(e,D(At(.14,2.35,1.3),s(S,1.17+.16,.03)),f),t.add(e,D(At(.1,2.15,1.05),s(S,1.08+.16,.09)),en([3037770,5910062,3029594,3815998])),t.add(e,D(Pt(.045,8,6),s(S+.35,1.2,.17)),13676640,!1),t.add(e,D(At(.5,.16,1.5),s(S,.24,.25)),6974580),t.add(e,D(At(.22,.14,.22),s(S,2.75,.12)),1842466),t.glow(e,D(Pt(.08,8,6),s(S,2.62,.16)),16773312),t.lamp(new T(...s(S,2.62,.4)),.7),Bt()<.5&&this.neon(e,t,s,S+(Bt()<.5?-2:2),3.6+Bt())}else{const S=Math.min(a-2,3.2),w=o+1+Bt()*(a-2-S)+S/2;t.add(e,D(At(.18,2.7,S+.3),s(w,1.5,.06)),3816516),t.addTex(e,ji(r(S,2.4,w,1.36,.16),S,2.4,1.2),"shutter",en([11580604,10134708,12101776])),t.add(e,D(At(.3,.3,S+.3),s(w,2.75,.16)),4869204)}const E=o+(Bt()<.5?.3:a-.3);t.add(e,D(_e(.07,.07,h-.3,8),s(E,(h-.3)/2,.15)),en([3820100,4868690,5913136]));for(let S=1;S<l;S++)t.add(e,D(At(.12,.06,.2),s(E,S*bi+.5,.1)),2237482,!1);l>=4&&Bt()<.55&&this.fireEscape(t,e,s,o+a/2+(Bt()-.5)*2,l),Bt()<.35?this.waterTower(t,e,s,d+(Bt()-.5)*3,h):Bt()<.6&&(t.add(e,D(At(1.2,.8,1.4),s(d-1,h+.4,-1.5)),4869204),t.add(e,D(_e(.03,.03,3,4),s(d+1.5,h+1.5,-1)),2237482,!1),t.add(e,D(At(.03,.03,1.2),s(d+1.5,h+2.6,-1)),2237482,!1));for(let S=0;S<2;S++){const w=o+.6+Bt()*(a-1.2),B=Bt();if(B<.45)for(let R=0;R<3;R++)t.add(e,D(Pt(.32,10,8),s(w+(R-1)*.45,.42,.45+R%2*.25),[0,Bt()*3,0],[1,.8,1]),en([1316121,1911325,1842216]));else if(B<.75){const R=en([3041866,3033722,5921892]);t.add(e,D(_e(.36,.32,.95,12),s(w,.64,.5)),R),t.add(e,D(_e(.39,.39,.06,12),s(w,1.13,.5)),Ee(R,-.25))}else for(let R=0;R<2;R++)t.add(e,D(At(.55,.45,.6),s(w+R*.2,.39+R*.45,.45),[0,Bt()*.5,0]),11042890)}}window(t,e,n,s,r,o,a,c,l){if(t.add(e,D(At(.1,c+.2,a+.2),n(r,o,.03)),l),Bt()<.55){const d=en(Dv);t.glow(e,s(a,c,r,o,.085),d);const u=Bt();if(u<.3)for(const A of[-1,1])t.glow(e,s(a*.28,c,r+A*a*.36,o,.09),Ee(d,-.45));else u<.5&&t.glow(e,s(a,c*.4,r,o+c*.3,.09),Ee(d,-.35))}else t.add(e,s(a,c,r,o,.085),en([1053727,1448746,856088]),!1);t.add(e,D(At(.04,c,.05),n(r,o,.1)),l,!1),t.add(e,D(At(.04,.05,a),n(r,o+.1,.1)),l,!1),t.add(e,D(At(.24,.09,a+.4),n(r,o-c/2-.13,.12)),Ee(l,-.15)),t.add(e,D(At(.14,.16,a+.34),n(r,o+c/2+.16,.07)),Ee(l,-.15))}neon(t,e,n,s,r){const o=this.neons[Math.floor(Bt()*this.neons.length)],[a,,c]=n(s,r,1),l=Math.sign(a);e.add(t,D(At(.9,.08,.08),n(s,r+.55,.5)),1842466),e.add(t,D(At(1.6,.75,.12),n(s,r,1.05)),1052950),e.sign(D(new Mn(1.5,.66),[a,r,c-.065],[0,Math.PI,0]),o.row),e.additive(D(new Mn(3.4,2.2),[a,r,c-.1],[0,Math.PI,0]),o.color,.35),e.additive(D(new Mn(3.6,3.6),[l*(Xe-1.6),.03,c],[-Math.PI/2,0,0]),o.color,.22)}fireEscape(t,e,n,s,r){for(let c=1;c<r;c++){const l=c*bi+.05;t.add(e,D(At(1.2,.07,3.4),n(s,l,.62)),2502700),t.add(e,D(At(.05,.05,3.4),n(s,l+.95,1.2)),2502700),t.add(e,D(At(.04,.04,3.4),n(s,l+.5,1.2)),2502700,!1);for(const h of[-1,1])t.add(e,D(At(1.2,.05,.05),n(s+h*3.4/2,l+.95,.62)),2502700,!1);for(let h=0;h<=8;h++)t.add(e,D(At(.025,.95,.025),n(s-3.4/2+h*3.4/8,l+.48,1.2)),2502700,!1);if(c<r-1){const h=c%2?1:-1,d=bi,u=3.4-.8,A=Math.atan2(d,u);t.add(e,D(At(.6,.06,Math.hypot(d,u)),n(s,l+d/2,.34),[h*A,0,0]),Ee(2502700,.1))}}for(const c of[-.22,.22])t.add(e,D(At(.04,2.2,.04),n(s+3.4/2-.4+c,bi-1.05,1.05)),2502700,!1);for(let c=0;c<6;c++)t.add(e,D(At(.03,.03,.44),n(s+3.4/2-.4,bi-.2-c*.35,1.05)),2502700,!1)}waterTower(t,e,n,s,r){for(const[c,l]of[[-.7,-.7],[.7,-.7],[-.7,.7],[.7,.7]])t.add(e,D(_e(.06,.06,1.6,5),n(s+c,r+.8,-2.2+l)),2237482);t.add(e,D(At(1.8,.1,1.8),n(s,r+1.6,-2.2)),2763826),t.add(e,D(_e(1,1,2,14),n(s,r+2.65,-2.2)),6965810);for(const c of[.4,1,1.6])t.add(e,D(_e(1.03,1.03,.06,14),n(s,r+1.65+c,-2.2)),2763826,!1);t.add(e,D(new Jn(1.15,.9,14),n(s,r+4.1,-2.2)),Ee(6965810,-.25))}harbor(t,e,n,s){const r=Qr,o=r/2,a=r/3,c=n*Xe,l=new zt(new Mn(60,a+10),new Ai({color:727598,roughness:.15,metalness:.6,emissive:397340}));l.rotation.x=-Math.PI/2,l.position.set(c+n*33,-.8,o),e.add(l),t.add(e,D(At(6,.4,a),[c+n*3,-.2,o]),5921892),t.add(e,D(At(.06,.06,a),[c+n*5.8,1,o]),13148208);for(let u=0;u<=6;u++)t.add(e,D(At(.05,1,.05),[c+n*5.8,.5,o-a/2+u*a/6]),13148208,!1);for(const u of[-1,1])t.add(e,D(_e(.18,.22,.5,10),[c+n*5.2,.25,o+u*3]),2763826);for(let u=0;u<24;u++)t.glow(e,D(Pt(.18,6,4),[c+n*(35+Bt()*25),.5+Bt()*6,o+(Bt()-.5)*30]),en([16765562,16743034,10475775]));const h=c+n*38,d=1712176;t.add(e,D(At(.7,16,.7),[h,8,o-2]),d),t.add(e,D(At(.7,16,.7),[h,8,o+2]),d),t.add(e,D(At(.6,.6,18),[h,15.5,o-4]),d),t.add(e,D(At(2,1.6,2),[h,14.5,o]),13148208),t.glow(e,D(Pt(.25,6,4),[h,16.3,o-12]),16726586)}update(t,e){const n=Qr,s=Math.floor(t/n)-1;for(const r of this.chunks){r.index<s&&(r.index+=Pd,r.group.position.z=r.index*n);for(const o of r.steam){const a=(e*.35+o.userData.t)%1,c=o.userData.base;o.position.set(c.x+Math.sin(a*6+c.z)*.3,.3+a*3.2,c.z),o.scale.setScalar(.8+a*2.2),o.material.opacity=.7*(1-a)*Math.min(1,a*5)}}this.sky.position.set(0,0,t)}}const Pv=26,Uv=12,Fv=260;class Qv{pending=0;onAny=()=>{};constructor(t){const e={KeyA:Me.LEFT,ArrowLeft:Me.LEFT,KeyD:Me.RIGHT,ArrowRight:Me.RIGHT,KeyW:Me.JUMP,ArrowUp:Me.JUMP,Space:Me.JUMP,KeyS:Me.SLIDE,ArrowDown:Me.SLIDE,KeyJ:Me.STRIKE};window.addEventListener("keydown",s=>{const r=e[s.code];r===void 0||s.repeat||(s.preventDefault(),this.press(r))}),t.addEventListener("mousedown",s=>{s.button===0&&this.press(Me.STRIKE)});const n=new Map;t.addEventListener("touchstart",s=>{s.preventDefault();for(const r of Array.from(s.changedTouches))n.set(r.identifier,{x:r.clientX,y:r.clientY,t:performance.now(),done:!1})},{passive:!1}),t.addEventListener("touchmove",s=>{s.preventDefault();for(const r of Array.from(s.changedTouches)){const o=n.get(r.identifier);if(!o||o.done)continue;const a=r.clientX-o.x,c=r.clientY-o.y;Math.max(Math.abs(a),Math.abs(c))<Pv||(o.done=!0,Math.abs(a)>Math.abs(c)?this.press(a<0?Me.LEFT:Me.RIGHT):this.press(c<0?Me.JUMP:Me.SLIDE))}},{passive:!1}),t.addEventListener("touchend",s=>{for(const r of Array.from(s.changedTouches)){const o=n.get(r.identifier);if(n.delete(r.identifier),!o||o.done)continue;Math.hypot(r.clientX-o.x,r.clientY-o.y)<Uv&&performance.now()-o.t<Fv&&this.press(Me.STRIKE)}})}press(t){this.pending|=t,this.onAny()}take(){const t=this.pending;return this.pending=0,t}}const tt={rootY:0,bodyPitch:1,bodyYaw:2,bodyRoll:3,hipY:4,hipYaw:5,hipRoll:6,chestPitch:7,chestYaw:8,chestRoll:9,headPitch:10,headYaw:11,headRoll:12,leg:13,arm:21},wr=27,Ae={hipX:.11,thigh:.46,shin:.46,ankleZ:.04,sole:.069,ball:.17,heel:.13,stand:.98},ks=Math.hypot(Ae.shin,Ae.ankleZ),Nv=Math.atan2(Ae.ankleZ,Ae.shin),kv=(Ae.thigh+ks)*.997,Qd=9.8,gc=9.6,fl=.28,_u=.12,In=(i,t,e)=>Math.min(e,Math.max(t,i)),ge=(i,t,e)=>i+(t-i)*e,ss=i=>{const t=In(i,0,1);return t*t*(3-2*t)},Fn=(i,t,e,n)=>2*(n-.5)*(n-1)*i-4*n*(n-1)*t+2*n*(n-.5)*e;function Ov(i){const t=Math.max(.4,i),e=ss((t-2)/4),n=2*t/(2+.15*t),s=Math.min(ge(.77,.86,e),n*.62);return{stride:n,contact:s,duty:s/n,run:e}}function Gv(i,t,e){if(i.duty>=.5)return .018*Math.cos(4*Math.PI*(e-i.duty/2));const n=Math.max(.4,t),s=e*2%1,r=i.duty*2,o=i.stride/n/2,a=o*(1-r),c=Qd*a/2;if(s<r)return-c*o*r/Math.PI*Math.sin(Math.PI*s/r);const l=(s-r)*o;return c*l-Qd*l*l/2}function mc(i,t,e,n,s){const r=i.length-1;let o=0;for(;o<r-1&&s>i[o+1];)o++;const a=u=>u===0?e:u===r?n:(t[u+1]-t[u-1])/(i[u+1]-i[u-1]),c=i[o+1]-i[o],l=(s-i[o])/c,h=l*l,d=h*l;return(2*d-3*h+1)*t[o]+(d-2*h+l)*c*a(o)+(3*h-2*d)*t[o+1]+(d-h)*c*a(o+1)}function di(i,t){const e=Math.sin(t),n=Math.cos(t);return t>=0?{z:i+Ae.sole*e-Ae.ball*n,y:Ae.sole*n+Ae.ball*e,pitch:t}:{z:i-Ae.ball-Ae.heel+Ae.sole*e+Ae.heel*n,y:Ae.sole*n-Ae.heel*e,pitch:t}}const Ec=[0,.28,.58,.84,1];function zv(i,t){const e=i.contact*.5,n=ge(-.28,.06,i.run),s=ge(.6,.85,i.run);if(t<i.duty){const A=t/i.duty,f=n*(1-ss(A/.3))+s*ss((A-.5)/.5);return di(e-t*i.stride,f)}const r=(t-i.duty)/(1-i.duty),o=di(e-i.contact,s),a=di(e,n),c=i.run,l=-(i.stride-i.contact),h=[o.z,ge(-.24,-.42,c),ge(.1,.12,c),ge(.3,.5,c),a.z],d=[o.y,ge(.2,.56,c),ge(.13,.46,c),ge(.13,.27,c),a.y],u=[s,ge(.7,1.35,c),ge(.1,.8,c),ge(-.25,.05,c),n];return{z:mc(Ec,h,l,l,r),y:mc(Ec,d,.6,-.5,r),pitch:mc(Ec,u,1,0,r)}}function Hv(i,t){const e=In(Math.hypot(i,t),.2,kv),n=Ae.thigh,s=Math.PI-Math.acos(In((n*n+ks*ks-e*e)/(2*n*ks),-1,1)),r=Math.acos(In((n*n+e*e-ks*ks)/(2*n*e),-1,1));return{thigh:-(Math.atan2(i,t)+r),knee:s+Nv}}function Nd(i,t){const e=tt.leg+t*4,n=i[e],s=n+i[e+2],r=s+i[e+3],o=-.46*Math.cos(n)-Ae.shin*Math.cos(s)-Ae.ankleZ*Math.sin(s),a=-.069*Math.cos(r)-Math.max(Ae.ball*Math.sin(r),-.13*Math.sin(r));return i[tt.hipY]+(o+a)*Math.cos(i[e+1])}class ko{constructor(t,e){this.w=t,this.damping=e}x=0;v=0;step(t,e){for(let n=e;n>1e-9;n-=1/240){const s=Math.min(n,.004166666666666667);this.v+=(this.w*this.w*(t-this.x)-2*this.damping*this.w*this.v)*s,this.x+=this.v*s}return this.x}}class Vv{pose=new Float64Array(wr);footfall=!1;get sink(){return this.crouch.x}target=new Float64Array(wr);offset=new Float64Array(wr);offsetT=0;offsetW=14;started=!1;mode="idle";time=0;phase=0;lead=0;airS=0;lastVy=0;pace=0;slope=0;lastStumble=0;crouch=new ko(17,.62);jolt=new ko(13,.5);bank=new ko(24,.55);turn=new ko(26,.8);update(t){const{dt:e,mode:n,speed:s}=t,r=t.side??0,o=t.stumble??0,a=t.vy??0;this.time+=e,this.footfall=!1;const c=this.target;c.fill(0);const l=In(s-this.pace,0,10);this.pace+=(s-this.pace)*(1-Math.exp(-e*7)),this.slope+=(In(t.slope??0,-.7,.7)-this.slope)*(1-Math.exp(-e*25));const h=this.started&&n!==this.mode,d=this.mode;this.mode=n,h&&n==="air"&&(this.lead=this.phase>.5?0:1,this.airS=0),(a<0||n==="air")&&(this.lastVy=n==="air"?a:this.lastVy);const u=this.lastVy<0&&n!=="air";if(u){const E=Math.min(18,-this.lastVy);this.crouch.v+=E*.5,this.jolt.v+=E*.22,this.phase=this.lead===0?0:.5,this.footfall=!0}n!=="air"&&(this.lastVy=0),o>this.lastStumble+.3&&(this.jolt.v+=6),this.lastStumble=o;const A=In(this.crouch.step(0,e),-.03,.36),f=this.jolt.step(0,e),m=this.bank.step(In(r,-16,16)*.024,e),g=this.turn.step(Math.atan2(r,Math.max(4,s))*.5,e);switch(n){case"idle":this.idle(c);break;case"guard":this.guard(c);break;case"move":this.stride(c,t,A,u);break;case"air":this.airS+=e,this.air(c,a);break;case"slide":this.slide(c);break;case"ride":this.ride(c,t,A,a);break}if(c[tt.bodyRoll]-=m,c[tt.headRoll]+=m*.7,n!=="ride"&&(c[tt.bodyYaw]+=g,c[tt.headYaw]-=g*.8),c[tt.leg+1]-=Math.max(0,m)*.5,c[tt.leg+5]-=Math.min(0,m)*.5,n!=="slide"){const E=A*.9+f+(n==="move"?l*.045:0);c[tt.chestPitch]+=E,c[tt.headPitch]-=E*.75}for(const E of[tt.arm,tt.arm+3])c[E+1]+=A*1.6+Math.abs(m)*.8;if(o>0){const E=this.time*13;c[tt.chestPitch]+=.4*o,c[tt.headPitch]-=.25*o,c[tt.bodyRoll]+=Math.sin(E)*.1*o;for(const[S,w]of[[tt.arm,1],[tt.arm+3,-1]])c[S]=ge(c[S],-.9+w*.6*Math.sin(E),o*.8),c[S+1]+=.8*o,c[S+2]=ge(c[S+2],-.5,o*.7)}if(t.flinch){const E=t.flinch;c[tt.bodyPitch]-=.22*E,c[tt.chestPitch]-=.4*E,c[tt.headPitch]-=.35*E*E;for(const S of[tt.arm,tt.arm+3])c[S]=ge(c[S],-1,E*.8),c[S+1]+=.5*E}const p=this.pose;if(h){this.offsetT=0,this.offsetW=n==="air"?30:d==="air"?34:n==="slide"?24:16;for(let E=0;E<wr;E++)this.offset[E]=p[E]-c[E]}this.offsetT+=e;const C=this.offsetW*this.offsetT,v=this.started?(1+C)*Math.exp(-C):0;for(let E=0;E<wr;E++)p[E]=c[E]+this.offset[E]*v;this.started=!0,n!=="air"&&v>.001&&(p[tt.rootY]+=Math.max(0,-Math.min(Nd(p,0),Nd(p,1))-.01)),t.strike&&t.strike.age<fl&&Wv(p,t.strike.combo,t.strike.age)}reach(t,e,n,s=0){const r=tt.leg+e*4,o=t[tt.hipY]-n.y,{thigh:a,knee:c}=Hv(n.z,Math.hypot(o,s));t[r]=a,t[r+1]=Math.atan2(s,o),t[r+2]=c,t[r+3]=n.pitch-a-c}arms(t,e,n){for(let s=0;s<3;s++)t[tt.arm+s]=e[s],t[tt.arm+3+s]=n[s]}stride(t,e,n,s){const r=e.dist??e.speed*e.dt,o=Ov(e.speed),a=this.phase;if(!s){const C=a+Math.max(0,r)/o.stride;this.footfall=Math.floor(C*2)>Math.floor(a*2),this.phase=C%1}const c=this.phase,l=In((e.speed-8)/12,0,1),h=this.slope;t[tt.hipY]=ge(.945,.92,o.run)+Gv(o,e.speed,c)-n-.1*Math.abs(h);for(const C of[0,1]){const v=zv(o,(c+C*.5)%1);v.y+=h*v.z,v.pitch-=Math.atan(h),this.reach(t,C,v)}const d=Math.cos(2*Math.PI*(c-(o.duty+.92*(1-o.duty)))),u=Math.cos(2*Math.PI*(c-o.duty/2));t[tt.hipYaw]=.09*d,t[tt.hipRoll]=.035*u,t[tt.chestPitch]=ge(.05,.17+.09*l,o.run)+.35*Math.max(0,h),t[tt.chestYaw]=-ge(.1,.2,o.run)*d,t[tt.chestRoll]=-.04*u,t[tt.headPitch]=-.8*t[tt.chestPitch],t[tt.headYaw]=-.85*t[tt.chestYaw],t[tt.headRoll]=.03*u;const A=ge(.34,.8+.15*l,o.run),f=ge(-.35,-1.55,o.run),m=ge(.12,.35,o.run),g=ge(.14,.17,o.run),p=ge(0,.12,o.run);this.arms(t,[p+A*d,g,f+m*d],[p-A*d,g,f-m*d])}air(t,e){const n=In((1-e/gc)/2,0,1);t[tt.hipY]=.96;const s=tt.leg+this.lead*4,r=tt.leg+(1-this.lead)*4;t[s]=Fn(-.85,-1.35,-.62,n),t[s+2]=Fn(1.35,1.45,.5,n),t[s+3]=Fn(.35,.25,.1,n),t[r]=Fn(.62,.1,-.05,n),t[r+2]=Fn(.35,1.5,.85,n),t[r+3]=Fn(.8,.5,.2,n),t[tt.chestPitch]=Fn(.12,.34,.16,n),t[tt.headPitch]=-.7*t[tt.chestPitch];const o=this.lead===0?1:-1;t[tt.chestYaw]=-.2*o*(1-n);const a=In((-e-gc)/4,0,1),c=this.airS*14,l=[Fn(.75,.35,-.25,n),.2+.65*n,Fn(-1.2,-1.1,-.7,n)],h=[Fn(-1.5,-1.3,-.65,n),.15+.7*n,Fn(-1.3,-1.1,-.7,n)];l[0]+=a*.6*Math.sin(c),h[0]+=a*.6*Math.cos(c),this.lead===0?this.arms(t,l,h):this.arms(t,h,l)}slide(t){const e=Math.sin(this.time*47)*.012;t[tt.hipY]=.25+e*.4,this.reach(t,0,di(.98,-.3)),this.reach(t,1,di(.6,0),.06),t[tt.chestPitch]=-1.02+e,t[tt.chestYaw]=-.25,t[tt.headPitch]=.78,t[tt.headYaw]=.2,this.arms(t,[-.35,.35,-.8],[1-e,.55,-.35])}ride(t,e,n,s){const r=e.crouch?1:0,o=s?In(1-Math.abs(s)/gc,0,1):0,a=Math.sin(this.time*2.6);t[tt.rootY]=_u,t[tt.bodyYaw]=1.2,t[tt.hipY]=ge(.8,.42,r)-.12*o-n*.8+.01*a;const c=this.slope*.29;for(const l of[0,1])this.reach(t,l,{z:.02,y:Ae.sole-(l?c:-c),pitch:0},(l?1:-1)*.2);t[tt.chestPitch]=ge(.3,.85,r),t[tt.chestYaw]=-.55,t[tt.headPitch]=-.6*t[tt.chestPitch],t[tt.headYaw]=-.6,this.arms(t,[-.25,.85+.12*a+.3*o,-.5],[-.25,.85-.12*a+.3*o,-.5])}idle(t){const e=Math.sin(this.time*2.2),n=Math.sin(this.time*.9);t[tt.hipY]=Ae.stand-.012+e*.003,t[tt.hipRoll]=n*.02,this.reach(t,0,di(Ae.ball+.02,0),-.05),this.reach(t,1,di(Ae.ball-.02,0),.05),t[tt.chestPitch]=.03+e*.015,t[tt.chestRoll]=-n*.02,t[tt.headPitch]=-.03,t[tt.headYaw]=Math.sin(this.time*.7)*.15,this.arms(t,[.05,.14+e*.02,-.25],[.05,.14+e*.02,-.25])}guard(t){const e=Math.sin(this.time*6);t[tt.hipY]=.87+e*.012,this.reach(t,0,di(Ae.ball+.22,0),-.08),this.reach(t,1,di(Ae.ball-.2,.25),.08),t[tt.chestPitch]=.16,t[tt.chestYaw]=.3+e*.04,t[tt.headPitch]=-.1,t[tt.headYaw]=-.3,this.arms(t,[-1.05+e*.05,.12,-1.6],[-.75-e*.05,.15,-1.9])}}function Wv(i,t,e){const n=ss(e/.07)*(1-ss((e-.12)/(fl-.12))),s=(a,c,l=n)=>{i[a]=ge(i[a],c,l)},r=tt.leg+4,o=tt.arm+3;if(t===0)s(o,-1.6-i[tt.chestPitch]),s(o+1,.02),s(o+2,-.08),s(tt.arm,.6),s(tt.arm+2,-1.9),s(tt.chestYaw,-.6),s(tt.headYaw,.55),i[tt.hipYaw]-=.2*n;else if(t===1){const a=ss((e-.03)/.07);s(r,-1.55),s(r+2,ge(1.6,.12,a)),s(r+3,-.15),s(tt.chestPitch,-.22),s(tt.headPitch,.2),s(tt.arm,-.9),s(o,.7)}else{i[tt.bodyYaw]+=ss(e/fl)*Math.PI*2,s(r,-1.05),s(r+1,.75),s(r+2,.12),s(tt.chestPitch,.05),s(tt.chestRoll,.3);for(const a of[tt.arm,o])s(a+1,.95),s(a,-.2)}}const jr=[{id:"cargo",name:"Cap & cargos"},{id:"joggers",name:"Chain & joggers"}],br={mugger:{skin:13144415,pants:3026486,shoe:2500140,shoeTrim:2500140,sole:15263976,build:1.05},cargo:{skin:13671016,pants:2241898,shoe:16119280,shoeTrim:16119280,sole:2369068,build:1},joggers:{skin:8014380,pants:4540238,shoe:16119280,shoeTrim:1579293,sole:12068398,build:1.14}},ai=1512207,kd=2895158,qv=16052972,Yv=13225684,Xv=15777082,Wn=3421246,Jv=16513264,Kv=2759184;function $v(){const i=document.createElement("canvas");i.width=64,i.height=8;const t=i.getContext("2d");t.fillStyle="#ffffff",t.fillRect(0,0,64,8),t.fillStyle="#d6d2c8";for(let n=0;n<64;n+=4)t.fillRect(n,0,1.3,8);const e=new lr(i);return e.colorSpace=Te,e.wrapS=e.wrapT=tr,e.repeat.set(5,1),e}const xu={standard:{},"harbor-blues":{top:10470360,pants:2507870,shoe:15265522},dockworker:{top:16747050,pants:4865839,shoe:3812900,sole:1709330},"neon-night":{top:16727450,pants:1710638,shoe:4059903},"gold-rush":{top:16765501,pants:2829099,shoe:16765501,sole:2829099}};function Zv(i,t,e){if(e==="newspaper"){i.add(t,D(Ke(.05,.05,.56,10),[0,-0,0]),15460056);for(let n=0;n<4;n++)i.add(t,D(pn(.051,.006,12),[0,-.12-n*.1,0],[Math.PI/2,0,0]),9078392,!1)}else if(e==="foam-bat")i.add(t,D(Ke(.045,.045,.16),[0,.06,0]),2779903),i.add(t,D(Ke(.05,.095,.62),[0,-.08,0]),16742954);else if(e==="rubber-chicken"){i.add(t,D(Ke(.03,.04,.3),[0,.04,0]),16769354),i.add(t,D(Pt(.1),[0,-.34,0],[0,0,0],[.85,1.4,.8]),16769354),i.add(t,D(Pt(.035),[0,.06,.03],[0,0,0],[.5,1,1.2]),14692394),i.add(t,D(new Jn(.025,.06,8),[0,.03,.05],[Math.PI/2,0,0]),16751146);for(const s of[-1,1])i.add(t,D(Ke(.012,.01,.14),[s*.04,-.5,0]),16751146,!1)}else return!1;return!0}function vu(i="cargo",t={}){const e=i==="thug"?"joggers":i,n=xu[t.outfit??"standard"]??{},s={...br[e],skin:t.skin??br[e].skin,pants:n.pants??br[e].pants,shoe:n.shoe??br[e].shoe,sole:n.sole??br[e].sole},r=e==="cargo",o=e==="mugger",a=e==="joggers",c=s.build,l=s.skin,h=Ee(l,-.14),d=s.pants,u=Ee(d,-.22),A=o?Wn:l,f=new Zr,m=new ee,g=new ee;m.add(g);const p=new ee;if(p.position.y=Ae.stand,g.add(p),f.add(p,D(Pt(.2),[0,0,0],[0,0,0],[1.05,.62,.74]),d),a){f.add(p,D(pn(.2,.028,18),[0,.08,0],[Math.PI/2,0,0],[1.02,.74,1]),Ee(d,-.1));for(const O of[-1,1])f.add(p,qr([[O*.01,.07,.15],[O*.035,0,.158],[O*.04,-.09,.155]],.007,8,4),1118484,!1),f.add(p,D(Pt(.012,6,4),[O*.04,-.1,.155]),13684944,!1)}else f.add(p,D(pn(.2,.018,18),[0,.08,0],[Math.PI/2,0,0],[1.02,.74,1]),u,!1),f.add(p,D(he(.012,.14,.01,.004),[.02,-.02,.15]),u,!1);if(r){const O=[[.1,.07,.15],[.16,-.07,.14],[.22,-.14,.07],[.23,-.04,-.02]],P=new Jr(O.map(U=>new T(...U)));for(let U=0;U<=12;U++){const F=P.getPoint(U/12);f.add(p,D(pn(.014,.0045,8),[F.x,F.y,F.z],[U%2?Math.PI/2:0,0,U*.4]),Yv,!1)}}const C=[],v=[],E=[];for(const O of[-1,1]){const P=new ee;P.position.set(O*Ae.hipX,0,0),P.rotation.order="ZXY",p.add(P);const U=r?Ke(.135,.14,.52):Ke(a?.13:.122,.112,.5);f.add(P,U,d),(r||o&&O>0)&&(f.add(P,D(he(.05,.17,.16,.02),[O*.125,-.3,0]),Ee(d,-.06)),f.add(P,D(he(.056,.045,.165,.015),[O*.13,-.215,0]),Ee(d,-.1),!1)),f.add(P,D(he(.01,.16,.006,.003),[O*.03,-.2,.13],[0,0,O*.3]),u,!1);const F=new ee;if(F.position.y=-.46,P.add(F),r){f.add(F,Ke(.14,.17,.48),d);for(const lt of[-.2,-.36])f.add(F,D(pn(.152+-lt*.04,.012,14),[0,lt,0],[Math.PI/2+.15,0,0]),u,!1)}else if(a){f.add(F,Ke(.112,.088,.42),d);for(const lt of[-.26,-.33])f.add(F,D(pn(.1,.018,14),[0,lt,0],[Math.PI/2+(lt+.3)*2,0,0]),Ee(d,-.08));f.add(F,D(pn(.085,.026,14),[0,-.4,0],[Math.PI/2,0,0]),Ee(d,-.12))}else f.add(F,Ke(.114,.108,.47),d);const K=new ee;K.position.set(0,-.46,Ae.ankleZ),F.add(K);const ct=s.shoe;f.add(K,D(he(.175,.06,.34,.028),[0,-.033,.04]),r||a?15921902:s.sole),f.add(K,D(he(.178,.022,.345,.01),[0,-.058,.04]),s.sole,!1),f.add(K,D(he(.158,.12,.27,.055),[0,.035,0]),ct),f.add(K,D(Pt(.078),[0,0,.13],[0,0,0],[1,.7,1.05]),a?s.shoeTrim:ct);for(let lt=0;lt<3;lt++)f.add(K,D(he(.085,.012,.018,.005),[0,.098-lt*.012,.03+lt*.04],[-.35,0,0]),Ee(ct,-.12),!1);a&&(f.add(K,D(he(.165,.14,.17,.06),[0,.12,-.05]),12068398),f.add(K,D(he(.164,.1,.09,.04),[0,.04,-.1]),s.shoeTrim),f.add(K,D(he(.162,.05,.14,.02),[0,.04,.03],[0,0,0]),s.shoeTrim,!1)),C.push(P),v.push(F),E.push(K)}const S=new ee;S.position.y=1,g.add(S);const w=o?[[.215,-.06],[.226,.05],[.232,.2],[.236,.38],[.228,.48],[.19,.56],[.1,.62]]:a?[[.152,-.02],[.158,.1],[.19,.26],[.225,.4],[.232,.48],[.19,.55],[.09,.6]]:[[.165,-.02],[.168,.08],[.178,.22],[.192,.36],[.198,.46],[.17,.54],[.09,.6]],B=o?.78:.68;if(f.add(S,D(Gx(w,16),[0,0,0],[0,0,0],[1.1*c,1,B]),o?Wn:l),r){const O=n.top??qv,P=new Kr([[.172,-.035],[.176,.08],[.186,.22],[.2,.36],[.206,.44],[.2,.475]].map(([U,F])=>new nt(U,F)),16);D(P,[0,0,0],[0,0,0],[1.1*c,1,B]),f.addMesh(S,P,Ox($v(),O));for(const U of[-1,1])for(const F of[-1,1])f.add(S,D(he(.06,.12,.028,.012),[U*.115,.52,F*.095],[F*-.55,0,U*.12]),O);for(const U of[-1,1])f.add(S,D(he(.08,.008,.01,.004),[U*.05,.5,.118],[0,0,U*.25]),h,!1)}else if(a){for(const P of[-1,1])f.add(S,D(Pt(.095),[P*.08,.41,.075],[0,0,0],[1.1,.62,.62]),l);for(let P=0;P<3;P++)for(const U of[-1,1])f.add(S,D(Pt(.038,10,8),[U*.038,.11+P*.075,.088+P*.008],[0,0,0],[1,.8,.45]),h,!1);const O=(P,U)=>{let F=w[0][0];for(let ct=1;ct<w.length;ct++){const[lt,Tt]=w[ct-1],[Jt,X]=w[ct];U>=Tt&&U<=X&&(F=lt+(Jt-lt)*(U-Tt)/(X-Tt))}const K=F*1.1*c;return B*F*Math.sqrt(Math.max(0,1-(P/K)**2))+.014};for(let P=0;P<17;P++){const U=P/16*Math.PI,F=Math.cos(U)*.12,K=.56-Math.sin(U)*.15;f.add(S,D(pn(.026,.011,8),[F,K,O(F,K)],[0,P%2?Math.PI/2:0,U+Math.PI/2]),Xv,!1)}}else{f.add(S,D(pn(.218,.035,18),[0,-.05,0],[Math.PI/2,0,0],[1.1*c,B,1]),Ee(Wn,-.2)),f.add(S,D(he(.28,.14,.04,.02),[0,.12,.165]),Ee(Wn,.05));for(const O of[-1,1])f.add(S,qr([[O*.04,.53,.16],[O*.044,.45,.18],[O*.046,.37,.182]],.007,8,4),789518,!1),f.add(S,D(Pt(.011,6,4),[O*.046,.36,.182]),6974064,!1);f.add(S,D(pn(.115,.055,16),[0,.6,-.01],[Math.PI/2-.25,0,0],[1.2,1,1]),Wn),f.add(S,D(Pt(.13),[0,.64,-.14],[0,0,0],[1.15,.85,.6]),Wn)}f.add(S,D(Ke(a?.074:.066,a?.08:.07,.16),[0,.7,0]),o?Wn:l),a&&f.add(S,D(he(.02,.035,.01,.004),[.055,.63,.05],[0,.7,.3]),1708556,!1);const R=[],I=[];for(const O of[-1,1]){const P=new ee;P.position.set(O*.25*c,.5,0),S.add(P),f.add(P,D(Pt(o?.09:.072*c),[0,-.02,0]),A),f.add(P,o?Ke(.082,.076,.31):Ke((a?.07:.062)*c,(a?.056:.052)*c,.31),A),a&&f.add(P,D(Pt(.054*c),[0,-.14,.018],[0,0,0],[1,1.45,1]),A);const U=new ee;U.position.y=-.29,P.add(U),f.add(U,o?Ke(.076,.066,.26):Ke((a?.062:.055)*c,.046*c,.27),A),o&&f.add(U,D(pn(.06,.02,12),[0,-.24,0],[Math.PI/2,0,0]),Ee(Wn,-.2));const F=o?1118484:l;if(f.add(U,D(Pt(.06),[0,-.31,.005],[0,0,0],[.88,1.05,1]),F),f.add(U,D(Pt(.024),[-O*.03,-.3,.05],[0,0,0],[.9,1.3,.9]),F,!1),R.push(P),I.push(U),O>0&&t.style){const K=new ee;K.position.y=-.3,K.rotation.x=-1.2,Zv(f,K,t.style)&&U.add(K)}}const _=new ee;_.position.y=.79,S.add(_);const L=o?Wn:l;if(f.add(_,D(Pt(.16,18,14),[0,.01,0],[0,0,0],[1,1.06,1.02]),L),f.add(_,D(Pt(a?.13:.124,16,12),[0,-.065,.025],[0,0,0],[a?1.04:1,.9,1]),L),o)f.add(_,D(Pt(.052,16,10),[0,.014,.128],[0,0,0],[2.4,1.05,.62]),l,!1),f.add(_,D(Pt(.036,12,8),[0,-.085,.13],[0,0,0],[1.35,.7,.55]),l,!1),f.add(_,D(he(.04,.008,.01,.004),[.005,-.087,.15],[0,0,-.18]),3807762,!1);else{f.add(_,D(Pt(.026,10,8),[0,-.025,.163],[0,0,0],[.85,1,1.15]),Ee(l,-.04),!1);for(const O of[-1,1])f.add(_,D(Pt(.042),[O*.158,-.01,-.005],[0,0,0],[.5,1,.75]),l),f.add(_,D(Pt(.02,8,6),[O*.17,-.01,0],[0,0,0],[.4,.8,.6]),h,!1)}const W=r?.008:o?.01:0,G=o?1.22:1;for(const O of[-1,1]){const P=O*.058,U=.012;if(f.add(_,D(Pt(.033*G,12,10),[P,U,.14],[0,0,0],[1,1.18,.6]),Jv,!1),f.add(_,D(Pt(.02*G,10,8),[P+W,U-.002,.156],[0,0,0],[1,1.15,.5]),Kv,!1),f.add(_,D(Pt(.007,6,4),[P+W+.006,U+.009,.164]),16777215,!1),a&&(f.add(_,D(new pi(.036,12,6,0,Math.PI*2,0,Math.PI/2),[P,U+.002,.142],[.55,0,0],[1.05,1.15,.66]),l,!1),f.add(_,D(he(.07,.009,.012,.004),[P,U+.004,.162],[0,0,O*.05]),1314056,!1)),o)f.add(_,D(he(.1,.034,.034,.014),[O*.06,U+.046,.152],[0,0,O*.42]),Wn);else{const F=r?-O*.1:O*.14;f.add(_,D(he(.07,.019,.022,.008),[O*.06,r?.07:.058,.146],[0,0,F]),ai,!1)}}if(r?f.add(_,D(new Gi(.045,.007,6,12,Math.PI*.75),[.006,-.06,.142],[.15,0,Math.PI+Math.PI*.125]),3807762,!1):a&&(f.add(_,D(he(.05,.009,.012,.004),[0,-.095,.146],[0,0,.04]),2757644,!1),f.add(_,D(he(.07,.014,.02,.006),[0,-.068,.152]),ai,!1),f.add(_,D(Pt(.04,12,8),[0,-.142,.105],[.3,0,0],[1,1.15,.7]),ai)),r){for(let P=0;P<11;P++){const U=-1.15+P/10*2.3,F=.075+P%3*.018,K=new Jn(.03,F,6).translate(0,F/2,0);K.rotateX(2.35+P%2*.2).rotateY(U),K.translate(Math.sin(U)*.145,.095,Math.cos(U)*.135),f.add(_,K,ai)}for(const P of[-1,1]){const U=new Jn(.03,.08,6).translate(0,.04,0);U.rotateX(Math.PI).rotateZ(P*.3).translate(P*.15,.04,.02),f.add(_,U,ai)}f.add(_,D(Pt(.13),[0,-0,-.075],[0,0,0],[1.12,1,.82]),ai);const O=[-.28,0,0];f.add(_,D(new pi(.172,18,10,0,Math.PI*2,0,Math.PI/2),[0,.07,-.015],O,[1.02,.95,1.06]),kd),f.add(_,D(pn(.172,.014,22),[0,.07,-.015],[Math.PI/2-.28,0,0],[1.03,1.08,1]),2895156,!1),f.add(_,D(Pt(.012,8,6),[0,.245,-.06]),2895156,!1),f.add(_,D(he(.21,.026,.15,.012),[0,.04,-.235],[.42,0,0]),kd),f.add(_,D(he(.1,.04,.03,.012),[0,.105,-.175],[.3,0,0]),ai,!1),f.add(_,D(he(.11,.016,.014,.006),[0,.085,-.182],[.3,0,0]),1052692,!1);for(let P=0;P<5;P++)f.add(_,D(Pt(.006,6,4),[-.032+P*.016,.087,-.19]),9079956,!1)}else if(a){f.add(_,D(new pi(.168,18,8,0,Math.PI*2,0,1.12),[0,.02,0],[-.42,0,0],[1,1.06,1.03]),ai),f.add(_,D(new pi(.163,18,6,0,Math.PI*2,1.12,.4),[0,.012,0],[-.42,0,0],[1,1.06,1.03]),Ee(l,-.45),!1);for(let O=0;O<22;O++){const P=O*2.4,U=.03+O%4*.025;f.add(_,D(Pt(.02,6,4),[Math.cos(P)*U,.18-U*.25,Math.sin(P)*U]),Ee(ai,.05),!1)}}f.build();const q=new Vv;return{root:m,motion:q,pose(O){q.update(O);const P=q.pose;g.position.y=P[tt.rootY],g.rotation.set(P[tt.bodyPitch],P[tt.bodyYaw],P[tt.bodyRoll],"ZXY"),p.position.y=P[tt.hipY],p.rotation.set(0,P[tt.hipYaw],P[tt.hipRoll]),S.position.y=P[tt.hipY]+.02,S.rotation.set(P[tt.chestPitch],P[tt.chestYaw],P[tt.chestRoll]),_.rotation.set(P[tt.headPitch],P[tt.headYaw],P[tt.headRoll]);for(const U of[0,1]){const F=tt.leg+U*4;C[U].rotation.set(P[F],0,P[F+1],"ZXY"),v[U].rotation.x=P[F+2],E[U].rotation.set(P[F+3],0,-P[F+1],"ZXY");const K=tt.arm+U*3;R[U].rotation.set(P[K],0,(U?1:-1)*P[K+1],"ZXY"),I[U].rotation.x=P[K+2]}}}}const Od=[15845542,14724230,13144415,11038783,9066036,7226409,5189404],Gd=1.25,Oo=.1;function jv(){const i=new Zr,t=new ee,e=new ee;t.add(e);const n=5063483,s=3353639,r=7825757,o=14127242;i.add(e,D(Pt(.3,18,14),[0,.32,-.05],[0,0,0],[.95,.82,1.35]),n),i.add(e,D(Pt(.24),[0,.24,.06],[0,0,0],[.8,.62,1.15]),r,!1);for(const f of[-1,1])i.add(e,D(Pt(.16),[f*.2,.24,-.24],[0,0,0],[.8,1,1.1]),n);for(let f=0;f<11;f++){const m=f/10,g=new Jn(.055,.17,6).translate(0,.085,0);g.rotateX(-.9+m*.5).rotateZ((f%2?1:-1)*.35),g.translate(f%2?.05:-.05,.5-Math.abs(m-.4)*.25,.25-m*.68),i.add(e,g,s)}for(const f of[-1,1])for(let m=0;m<3;m++){const g=new Jn(.04,.11,6).translate(0,.055,0);g.rotateZ(f*-1.9).rotateX(-.4),g.translate(f*.27,.3+m*.05,.05-m*.14),i.add(e,g,n)}const a=new ee;a.position.set(0,.38,.4),e.add(a),i.add(a,D(Pt(.17,16,12),[0,0,0],[0,0,0],[1,.9,1.05]),n),i.add(a,D(Pt(.1,14,10),[0,-.04,.17],[.15,0,0],[.95,.8,1.9]),n),i.add(a,D(Pt(.04,10,8),[0,-.02,.35]),789259),i.add(a,D(Pt(.009,6,4),[.012,-.005,.385]),16777215,!1);for(const f of[-1,1]){i.add(a,D(Pt(.1,14,10),[f*.13,.15,-.03],[0,f*.4,f*.35],[1,1,.3]),n),i.add(a,D(Pt(.075,12,8),[f*.135,.15,-0],[0,f*.4,f*.35],[1,1,.25]),o,!1),i.add(a,D(Pt(.036,10,8),[f*.075,.045,.125],[0,0,0],[1,1.1,.7]),15913802,!1),i.add(a,D(Pt(.02,8,6),[f*.077,.045,.148],[0,0,0],[.45,1.25,.6]),789259,!1),i.add(a,D(he(.07,.02,.025,.008),[f*.072,.088,.13],[0,0,f*.38]),s);for(let m=0;m<3;m++)i.add(a,D(new Vn(.0035,.002,.26,4),[f*.15,-.035+m*.014,.28],[0,f*.25,Math.PI/2+f*.12*(m-1)]),15131354,!1)}i.add(a,D(new Gi(.06,.008,6,12,Math.PI*.8),[.01,-.085,.24],[.3,0,Math.PI+.25]),1708560,!1);for(const f of[-1,1])i.add(a,D(he(.018,.03,.01,.004),[f*.011,-.075,.3]),16050896,!1);const c=[[-.17,.24],[.17,.24],[-.21,-.27],[.21,-.27]],l=[new ee,new ee];for(const f of l)e.add(f);c.forEach(([f,m],g)=>{const p=l[g%3===0?0:1];i.add(p,D(Pt(.055,10,8),[f,.03,m],[0,0,0],[1,.5,1.45]),o);for(let C=-1;C<=1;C++)i.add(p,D(new Jn(.01,.035,5),[f+C*.025,.025,m+.085],[Math.PI/2,0,0]),16050896,!1)});const h=new ee;h.position.set(0,.2,-.42),e.add(h);const d=[[0,0,0],[.1,-.1,-.28],[.35,-.15,-.53],[.55,-.16,-.63],[.62,-.1,-.48]];i.add(h,qr(d,.038,24,7),o);const u=new Jr(d.map(f=>new T(...f)));for(let f=1;f<10;f++){const m=u.getPoint(f/10),g=u.getTangent(f/10),p=pn(.039,.005,10);p.lookAt(g),p.translate(m.x,m.y,m.z),i.add(h,p,Ee(o,-.25),!1)}i.fold(a,e).fold(h,e),i.build(),t.scale.setScalar(Gd);let A=0;return{root:t,run(f){A=(A+f/(4*Oo*Gd))%1,l.forEach((g,p)=>{const C=(A+p*.5)%1,v=C*2-1;g.position.z=C<.5?Oo*(1-C*4):Oo*(3*v*v-2*v**3)*2,C>=.5&&(g.position.z-=Oo),g.position.y=C<.5?0:.07*Math.sin(Math.PI*v)});const m=A*Math.PI*2;e.position.y=.025*(1-Math.cos(2*m)),e.rotation.set(.07*Math.sin(2*m),.06*Math.sin(m),.05*Math.cos(m));for(const g of l)g.position.y-=e.position.y}}}const zd=.24,Go=1,ty=1.15,pl=1.35;function ey(i,t){const e=new ee;if(i==="rat"){const s=jv();return e.add(s.root),{kind:i,group:e,track:null,rat:s}}const n=vu(i,i==="thug"?{skin:Od[t*7%Od.length]}:{});if(e.add(n.root),i==="mugger"){const s=Pt(.22);s.setAttribute("color",new Se(new Float32Array(s.attributes.position.count*3).map((o,a)=>new Ut(10125141).toArray()[a%3]),3)),s.setAttribute("lineNormal",s.attributes.normal.clone());const r=new zt(s,_a);return r.add(new zt(s,Nr)),r.scale.set(1,1.2,.9),r.position.set(-.32,pl,-.2),e.add(r),{kind:i,group:e,track:null,person:n,sack:r}}return{kind:i,group:e,track:null,person:n}}class ny{constructor(t,e){this.parent=t,this.fx=e}live=new Map;lastTime=0;scatterStart=new Map;fired=new Map;once(t,e){let n=this.fired.get(t);return n||this.fired.set(t,n=new Set),n.has(e)?!1:(n.add(e),!0)}defeatFx(t,e,n,s,r){const o=t.group,a=r(e.x);if(t.kind==="rat"){if(n>1.4)return!0;const d=(e.x>0?-1:1)*4.6;if(this.once(e.id,"drain")&&(this.fx?.drain(new T(d,e.base+.02,e.z+6)),this.fx?.dizzy(()=>o.visible?o.position.clone().add(new T(0,.75,0)):null,1.4)),n<.35){const u=n/.35;o.position.set(a,e.base+3.6*u*(1-u),e.z),o.rotation.set(0,Math.PI,u*Math.PI*2)}else{const u=Math.min(1,(n-.35)/.9),A=u*(.4+.6*u);o.rotation.set(0,Math.PI+(d>a?-1:1)*Math.PI/2,Math.sin(n*30)*.15),o.position.set(a+(d-a)*A,e.base-(A>.85?(A-.85)*4:0),e.z+6*A),t.rat.run(s*(3+9*u))}return!1}if(t.kind==="thug"){if(n>2.2)return!0;const d=Math.min(1,n/.55),A=(e.x>0?-1:1)*3.9,f=e.z+9;this.once(e.id,"can")&&this.fx?.trashCan(new T(A,e.base,f));const m=Math.min(n,.55),g=(ty-Go+16*.55*.55)/.55,p=n>.55?.16*Math.exp(-(n-.55)*5):0,C=Math.PI*d+p*Math.sin((n-.55)*22);return o.rotation.set(C,Math.PI,0),o.position.set(a+(A-a)*d,e.base+Go+g*m-16*m*m-Math.cos(C)*Go,e.z+(f-e.z)*d-Math.sin(C)*Go),t.person.pose({dt:s,mode:"air",speed:0,vy:Math.cos(n*9)*6}),!1}if(n>1.6)return!0;const c=Math.min(1,n/.9),l=1-(1-c)**2,h=(e.x>0?-1:1)*3.6;if(o.rotation.set(0,Math.PI+l*Math.PI*4,0),o.position.set(a+(h-a)*l*.7,e.base,e.z+6*l),t.kind==="mugger"&&t.sack){const d=Math.min(1,n/.45);t.sack.position.set(-.32,pl-d*1.15,-.2),t.sack.visible=n<.5,n>=.45&&this.once(e.id,"caps")&&this.fx?.caps(new T(a+(h-a)*.45,e.base+.4,e.z+4.5))}return t.person.pose({dt:s,mode:"guard",speed:0,stumble:1-c*.6,flinch:1-c}),!1}reset(){for(const t of this.live.values())this.parent.remove(t.group);this.live.clear(),this.fired.clear(),this.scatterStart.clear()}follow(t,e,n,s){const r=t.track??={x:n,z:e.z,vx:0,yaw:Math.PI,stillS:9,knock:0,knockS:9},o=r.z-e.z;r.knockS+=s,o<-.5&&(r.knock=-o+this.knockLeft(r),r.knockS=0),o>0?r.stillS=0:r.stillS+=s;const a=n-r.x;return s>0&&(r.vx+=(a/s-r.vx)*(1-Math.exp(-s*30))),r.x=n,r.z=e.z,Object.assign(r,{dist:Math.hypot(a,Math.max(0,o))})}knockLeft(t){return t.knock*Math.max(0,1-t.knockS/zd)**3}sync(t,e,n,s){const r=Math.max(0,n-this.lastTime);this.lastTime=n;const o=new Set;for(const a of t){o.add(a.id);let c=this.live.get(a.id);(!c||c.kind!==a.kind)&&(c&&this.parent.remove(c.group),c=ey(a.kind,a.id),this.parent.add(c.group),this.live.set(a.id,c));const l=a.struckTick>=0?(e-a.struckTick)/rr:99,h=c.group;if(h.position.set(s(a.x),a.base,a.z),h.rotation.set(0,Math.PI,0),h.visible=!0,a.state==="scattered"){const p=this.scatterStart.get(a.id)??n;this.scatterStart.set(a.id,p);const C=Math.min(1,(n-p)/.8),v=(a.x>0?-1:1)*4.8;h.position.set(s(a.x)+(v-s(a.x))*C,a.base,a.z+3*C),h.rotation.set(0,Math.PI+(v>s(a.x)?-1:1)*Math.PI/2,0),c.kind==="rat"&&c.rat.run(r*7),C>=1&&(h.visible=!1);continue}if(a.state==="defeated"){if(this.defeatFx(c,a,l,r,s)){h.visible=!1;continue}continue}const d=this.follow(c,a,s(a.x),r),u=Math.abs(d.vx)>1,A=u?Math.PI-Math.atan2(d.vx,c.kind==="rat"?Fi.rat.speed:3):Math.PI;if(d.yaw+=(A-d.yaw)*(1-Math.exp(-r*20)),h.rotation.y=d.yaw,c.kind==="rat"){c.rat.run(d.dist);continue}const f=this.knockLeft(d);h.position.z-=f;const g=!(d.knockS<zd)&&(u||d.stillS<.1);c.person.pose({dt:r,mode:g?"move":a.kind==="mugger"||l<1?"guard":"idle",speed:g?Math.max(Fi[a.kind].speed,Math.abs(d.vx)):0,dist:d.dist,flinch:l<.35?1-l/.35:0}),c.kind==="mugger"&&c.sack&&(c.sack.position.y=pl+c.person.motion.pose[tt.hipY]-Ae.stand)}for(const[a,c]of this.live)o.has(a)||(this.parent.remove(c.group),this.live.delete(a),this.fired.delete(a))}}const Ge=$n-.3,Hd=[3111498,2775706,10111530],zo=9081502;function iy(){const i=document.createElement("canvas");i.width=64,i.height=256;const t=i.getContext("2d");t.fillStyle="#c89a62",t.fillRect(0,0,64,256);for(let n=0;n<40;n++)t.fillStyle=`rgba(90,55,25,${.1+Math.random()*.25})`,t.fillRect(Math.random()*64,Math.random()*256,1+Math.random()*2,30+Math.random()*80);t.fillStyle="rgba(40,25,10,.6)";for(const n of[20,236])t.fillRect(8,n,48,6);const e=new lr(i);return e.colorSpace=Te,e}const sy=xa(iy());function Vd(i,t,e,n){const s=Math.hypot(e-i,n-t),r=new ee;r.position.set(0,(t+n)/2-.04,(i+e)/2),r.rotation.x=-Math.atan2(n-t,e-i);const o=new Zr;o.addTex(r,At(Ge*.8,.08,s),sy,16777215,!0);for(const a of[-.3,0,.3])o.add(r,D(At(Ge*.8,.04,.08),[0,.06,a*s]),8016944,!1);return o.build(),r}function ry(i){const t=new ee,e=new Zr,n=i.z1-i.z0;if(i.kind==="dumpster"){const s=Math.max(1,Math.round(n/3)),r=n/s;for(let o=0;o<s;o++){const a=Hd[(i.id+o)%Hd.length],c=i.z0+r*o+r/2;e.add(t,D(At(Ge,i.h-.25,r-.14),[0,(i.h-.25)/2+.17,c]),a),e.add(t,D(At(Ge+.12,.1,r-.06),[0,i.h-.05,c]),1911330),e.add(t,D(At(Ge+.14,.12,r-.1),[0,i.h-.3,c]),5922920);for(const l of[-1,1]){e.add(t,D(At(.06,.08,r*.5),[l*(Ge/2+.06),i.h-.55,c]),3816772);for(const h of[-1,1])e.add(t,D(_e(.09,.09,.08,10),[l*(Ge/2-.2),.09,c+h*(r/2-.3)],[0,0,Math.PI/2]),1579036)}e.add(t,D(At(Ge*.6,.12,.02),[0,i.h*.55,i.z0+r*o+.06]),15262928,!1)}}else if(i.kind==="cans"){const s=Math.max(1,Math.round(n/.9)),r=n/s;for(let o=0;o<s;o++)for(const a of[-Ge/4,Ge/4]){const c=i.z0+r*o+r/2;e.add(t,D(_e(.42,.37,i.h-.08,14),[a,(i.h-.08)/2,c],[0,o+a,0]),zo);for(const l of[.3,.75])e.add(t,D(_e(.43,.43,.04,14),[a,l*(i.h-.08),c]),6976128,!1);e.add(t,D(_e(.46,.46,.08,14),[a,i.h-.04,c]),7107194),e.add(t,D(At(.2,.06,.05),[a,i.h+.03,c]),4869718,!1)}}else{e.add(t,D(At(Ge+.2,ca,n),[0,i.h-ca/2,i.z0+n/2]),8018488);for(let r=i.z0;r<=i.z1+.01;r+=1.2)e.add(t,D(At(Ge+.2,.03,1.05),[0,i.h+.01,Math.min(r+.6,i.z1-.5)]),11569752,!1);const s=Math.max(2,Math.round(n/3)+1);for(let r=0;r<s;r++){const o=i.z0+n*r/(s-1);for(const a of[-Ge/2-.1,Ge/2+.1])e.add(t,D(_e(.055,.055,i.h+1,8),[a,(i.h+1)/2,o]),zo);if(r<s-1){const a=(r%2?-1:1)*(Ge/2+.1);e.add(t,D(_e(.03,.03,Math.hypot(n/(s-1),i.h-.4),5),[a,i.h/2,o+n/(s-1)/2],[Math.atan2(n/(s-1),i.h-.4)*(r%2?1:-1),0,0]),zo,!1)}}e.add(t,D(At(.06,.06,n),[-Ge/2-.1,i.h+1,i.z0+n/2]),zo),e.add(t,D(At(.04,.18,n),[-Ge/2-.1,i.h+.1,i.z0+n/2]),14711338)}if(e.build(),i.plankIn){const s=Vd(i.z0-rn,i.plankFrom,i.z0,i.h);s.userData.plank="in",t.add(s)}if(i.plankDown){const s=Vd(i.z1,i.h,i.z1+rn,i.plankTo);s.userData.plank="down",t.add(s)}return t}class oy{constructor(t){this.parent=t}live=new Map;platforms=[];bending=[];bend(t,e){for(const n of this.platforms){if(n.lane!==t)continue;const s=n.plankIn&&e>=n.z0-rn-.5&&e<=n.z0+.5,r=n.plankDown&&e>=n.z1-.5&&e<=n.z1+rn+.5;if(!s&&!r)continue;const a=this.live.get(n.id)?.children.find(c=>c.userData.plank===(s?"in":"down"));a&&!this.bending.some(c=>c.mesh===a)&&this.bending.push({mesh:a,y:a.position.y,t:.35})}}update(t){for(const e of[...this.bending]){e.t-=t;const n=Math.max(0,e.t/.35);e.mesh.position.y=e.y-Math.sin(n*Math.PI)*.08,e.t<=0&&(e.mesh.position.y=e.y,this.bending.splice(this.bending.indexOf(e),1))}}reset(){for(const t of this.live.values())this.parent.remove(t);this.live.clear(),this.bending=[]}sync(t,e){this.platforms=t;const n=new Set;for(const s of t){n.add(s.id);let r=this.live.get(s.id);r||(r=ry(s),r.position.x=e(or(s.lane)),this.parent.add(r),this.live.set(s.id,r))}for(const[s,r]of this.live)n.has(s)||(this.parent.remove(r),this.live.delete(s))}}function va(i,t){const e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"));const n=new lr(e);return n.colorSpace=Te,n}const ay=va(128,i=>{i.beginPath();for(let e=0;e<=12*2;e++){const n=e/24*Math.PI*2,s=e%2?30:60-e%4*4;i.lineTo(64+Math.cos(n)*s,64+Math.sin(n)*s)}i.closePath(),i.fillStyle="#ffd23d",i.fill(),i.lineWidth=5,i.strokeStyle="#2a1606",i.stroke(),i.beginPath(),i.arc(64,64,18,0,Math.PI*2),i.fillStyle="#fff8d8",i.fill()}),cy=va(64,i=>{i.beginPath();for(let t=0;t<=10;t++){const e=-Math.PI/2+t/10*Math.PI*2,n=t%2?12:28;i.lineTo(32+Math.cos(e)*n,32+Math.sin(e)*n)}i.closePath(),i.fillStyle="#ffe066",i.fill(),i.lineWidth=3,i.strokeStyle="#5a3a06",i.stroke()}),ly=va(64,i=>{i.beginPath();for(let t=0;t<=42;t++){const e=t/42*Math.PI*2,n=t%2?26:30;i.lineTo(32+Math.cos(e)*n,32+Math.sin(e)*n)}i.closePath(),i.fillStyle="#e2b33c",i.fill(),i.beginPath(),i.arc(32,32,18,0,Math.PI*2),i.fillStyle="#f6d571",i.fill(),i.lineWidth=2,i.strokeStyle="#8a6512",i.stroke()}),hy=va(64,i=>{const t=i.createRadialGradient(32,32,2,32,32,30);t.addColorStop(0,"rgba(190,186,200,0.9)"),t.addColorStop(.6,"rgba(170,168,186,0.45)"),t.addColorStop(1,"rgba(160,160,180,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)});class dy{constructor(t){this.scene=t}live=[];add(t,e,n){this.scene.add(t),this.live.push({obj:t,t:0,life:e,tick:n})}burst(t,e){const n=new Gs(new is({map:ay,transparent:!0,depthTest:!1}));n.position.copy(t),n.renderOrder=10,this.add(n,e?.3:.28,(s,r)=>{const o=s.material;e?(s.scale.setScalar(.9),o.opacity=1-r):(s.scale.setScalar(.4+1.1*Math.min(1,r*3)),o.rotation=r*.6,o.opacity=r<.6?1:1-(r-.6)/.4)})}puff(t,e,n,s=0){for(let r=0;r<e;r++){const o=new is({map:hy,transparent:!0,depthWrite:!1,opacity:.4}),a=new Gs(o);a.position.copy(t);const c=(r+Math.random())/e*Math.PI*2,l=new T(Math.cos(c)*n,.4+Math.random()*.4,Math.sin(c)*n+s),h=.25+Math.random()*.15;this.add(a,.4,(d,u,A)=>{l.multiplyScalar(Math.exp(-A*5)),d.position.addScaledVector(l,A),d.scale.setScalar(h*(1+u*1.8)),o.opacity=.4*(1-u),u>=1&&o.dispose()})}}dizzy(t,e){const n=new ee;for(let s=0;s<3;s++){const r=new Gs(new is({map:cy,transparent:!0}));r.scale.setScalar(.22),n.add(r)}this.add(n,e,(s,r)=>{const o=t();o&&(s.position.copy(o),s.children.forEach((a,c)=>{const l=r*18+c/3*Math.PI*2;a.position.set(Math.cos(l)*.3,.1+Math.sin(l*2)*.03,Math.sin(l)*.3)}))})}caps(t,e=14){for(let n=0;n<e;n++){const s=new Gs(new is({map:ly,transparent:!0}));s.scale.setScalar(.22),s.position.copy(t);const r=new T((Math.random()-.5)*4,3+Math.random()*3,(Math.random()-.5)*4);this.add(s,1,(o,a,c)=>{r.y-=12*c,o.position.addScaledVector(r,c),o.position.y<t.y-1.3&&(o.position.y=t.y-1.3,r.multiplyScalar(.4),r.y=Math.abs(r.y)),o.material.rotation+=c*8,o.material.opacity=a<.8?1:1-(a-.8)/.2})}}trashCan(t){const e=new ee,n=new zt(new Vn(.5,.42,1,10,1,!0),new Ai({color:9080984,metalness:.6,roughness:.5,side:Sn,flatShading:!0}));n.position.y=.5,e.add(n);const s=new zt(new sr(.42,10),new Ai({color:2763824}));s.rotation.x=-Math.PI/2,s.position.y=.02,e.add(s);const r=new zt(new Vn(.55,.55,.06,10),new Ai({color:7107194,metalness:.6}));r.position.set(.7,.04,.2),r.rotation.z=.2,e.add(r),e.position.copy(t),this.add(e,2.5,(o,a)=>{o.scale.setScalar(a<.08?a/.08:1)})}drain(t){const e=new zt(new En(.8,.04,.6),new Ai({color:2105894,metalness:.7,roughness:.4}));e.position.copy(t),this.add(e,2,()=>{})}bags(t){const e=new ee,n=new Ai({color:1316120,roughness:.25,metalness:.1,flatShading:!0});for(let s=0;s<7;s++){const r=new zt(new pi(.45,7,6),n);r.scale.set(1,.7+Math.random()*.2,.9),r.position.set((Math.random()-.5)*1.6,.3+(s>4?.4:0),(Math.random()-.5)*1.2),e.add(r)}e.position.copy(t),this.add(e,30,()=>{})}update(t){for(const e of[...this.live]){e.t+=t;const n=Math.min(1,e.t/e.life);e.tick(e.obj,n,t),n>=1&&(this.scene.remove(e.obj),this.live.splice(this.live.indexOf(e),1))}}clear(){for(const t of this.live)this.scene.remove(t.obj);this.live=[]}}const yu="alleyrunner.settings";function Ay(){const i={sound:!0,haptics:!0,reducedMotion:matchMedia("(prefers-reduced-motion: reduce)").matches};try{return{...i,...JSON.parse(localStorage.getItem(yu)??"{}")}}catch{return i}}const ki=Ay();function uy(i,t){ki[i]=t;try{localStorage.setItem(yu,JSON.stringify(ki))}catch{}}function fy(i){for(const t of["sound","haptics","reducedMotion"])typeof i[t]=="boolean"&&(ki[t]=i[t])}function Us(i){if(!(!ki.haptics||!("vibrate"in navigator)))try{navigator.vibrate(i)}catch{}}let gn=null,$s=null,Aa=null;function Cu(){if(gn){gn.state==="suspended"&&gn.resume();return}const i=window.AudioContext??window.webkitAudioContext;if(!i)return;gn=new i;const t=gn.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,$s=gn.createGain(),$s.gain.value=.6,$s.connect(t).connect(gn.destination),Aa=gn.createBuffer(1,gn.sampleRate*.6,gn.sampleRate);const e=Aa.getChannelData(0);for(let n=0;n<e.length;n++)e[n]=Math.random()*2-1}function Iu(){return!ki.sound||!gn||!$s||gn.state!=="running"?null:gn}function ve(i){const t=Iu();if(!t)return;const e=t.currentTime+(i.at??0),n=t.createOscillator(),s=t.createGain();n.type=i.type??"sine",n.frequency.setValueAtTime(i.freq,e),i.to&&n.frequency.exponentialRampToValueAtTime(i.to,e+i.dur),s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(i.vol,e+(i.attack??.004)),s.gain.exponentialRampToValueAtTime(1e-4,e+i.dur),n.connect(s).connect($s),n.start(e),n.stop(e+i.dur+.02)}function Qn(i){const t=Iu();if(!t||!Aa)return;const e=t.currentTime+(i.at??0),n=t.createBufferSource();n.buffer=Aa;const s=t.createBiquadFilter();s.type=i.type??"bandpass",s.frequency.value=i.freq,s.Q.value=i.q??1;const r=t.createGain();r.gain.setValueAtTime(i.vol,e),r.gain.exponentialRampToValueAtTime(1e-4,e+i.dur),n.connect(s).connect(r).connect($s),n.start(e,Math.random()*.2),n.stop(e+i.dur+.02)}const Be={bonk(i){const t=220*Math.pow(1.26,i);ve({type:"sine",freq:t*2.2,to:t,dur:.16,vol:.45}),ve({type:"triangle",freq:t*4,to:t*1.5,dur:.06,vol:.12}),Qn({dur:.05,vol:.25,freq:1800,q:1.2})},whoosh(){Qn({dur:.14,vol:.12,freq:900,q:.8,type:"bandpass"})},squeak(){ve({type:"square",freq:1400,to:2400,dur:.09,vol:.06}),ve({type:"square",freq:2200,to:1500,at:.1,dur:.12,vol:.05})},clatter(){for(let i=0;i<6;i++)Qn({at:i*.05+Math.random()*.03,dur:.12,vol:.18,freq:2500+Math.random()*2500,q:6}),ve({type:"triangle",freq:600+Math.random()*500,at:i*.05,dur:.1,vol:.05})},coins(){for(let i=0;i<9;i++)ve({type:"square",freq:1800+Math.random()*1400,at:i*.045,dur:.06,vol:.035})},creak(){ve({type:"sawtooth",freq:140,to:95,dur:.22,vol:.05,attack:.03}),Qn({dur:.18,vol:.06,freq:500,q:4})},thud(){ve({type:"sine",freq:120,to:45,dur:.25,vol:.6}),Qn({dur:.12,vol:.25,freq:300,q:.7,type:"lowpass"})},riff(i){const t=392*Math.pow(1.12,i);[0,4,7,12].forEach((e,n)=>ve({type:"triangle",freq:t*Math.pow(2,e/12),at:n*.055,dur:.12,vol:.12}))},trombone(){[233,220,207,174].forEach((i,t)=>{ve({type:"sawtooth",freq:i,to:t===3?i*.9:i,at:t*.32,dur:t===3?.8:.3,vol:.09,attack:.04}),ve({type:"sine",freq:i/2,at:t*.32,dur:t===3?.8:.3,vol:.08,attack:.04})})},strike(i,t){i==="newspaper"?(Qn({dur:.09,vol:.4,freq:2600,q:.7}),ve({type:"triangle",freq:300+t*60,to:180,dur:.08,vol:.15})):i==="foam-bat"?(ve({type:"sine",freq:160+t*40,to:90,dur:.2,vol:.45}),Qn({dur:.08,vol:.12,freq:600,q:.5,type:"lowpass"})):i==="rubber-chicken"?(ve({type:"sawtooth",freq:700+t*120,to:1300,dur:.18,vol:.08,attack:.02}),ve({type:"square",freq:900+t*120,to:600,at:.12,dur:.12,vol:.05})):this.bonk(t)},cap(){ve({type:"square",freq:1900+Math.random()*200,dur:.05,vol:.04})},gold(){[0,4,7].forEach((i,t)=>ve({type:"triangle",freq:1047*Math.pow(2,i/12),at:t*.04,dur:.18,vol:.09}))},powerUp(){for(let i=0;i<6;i++)ve({type:"triangle",freq:600*Math.pow(1.19,i),at:i*.035,dur:.12,vol:.08})},whistle(){ve({type:"sine",freq:2600,dur:.45,vol:.12,attack:.02}),ve({type:"sine",freq:2680,dur:.45,vol:.08,attack:.02})},heart(){ve({type:"sine",freq:523,to:784,dur:.18,vol:.18})},crack(){Qn({dur:.12,vol:.4,freq:1500,q:2}),ve({type:"triangle",freq:400,to:150,dur:.15,vol:.15})},jump(){ve({type:"sine",freq:260,to:520,dur:.12,vol:.12})},step(){Qn({dur:.045,vol:.035+Math.random()*.015,freq:260+Math.random()*120,q:.9,type:"lowpass"})},land(){Qn({dur:.06,vol:.12,freq:400,q:.8,type:"lowpass"})},slide(){Qn({dur:.3,vol:.08,freq:1200,q:.6,type:"highpass"})},bump(){ve({type:"sine",freq:180,to:140,dur:.08,vol:.2})}},py=`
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
.ar-port { display: block; padding: 8px 0 10px; color: inherit; font-size: 14px; }
`,gy=[["sound","Sound"],["haptics","Haptics"],["reducedMotion","Reduced motion"]],my=location.pathname.startsWith("/play/")?'<a class="ar-port" href="/">← Back to the port</a>':"";function Ey(i=null,t=()=>{}){const e=document.createElement("style");e.textContent=py,document.head.appendChild(e);const n=document.createElement("button");n.className="ar-gear",n.setAttribute("aria-label","Settings"),n.textContent="⚙";const s=document.createElement("div");s.className="ar-panel";const r=()=>s.innerHTML=my+(i?.html()??"")+gy.map(([a,c])=>`<label>${c}<input type="checkbox" data-k="${a}" ${ki[a]?"checked":""}></label>`).join("");r();const o=()=>document.body.classList.toggle("rm",ki.reducedMotion);o(),n.addEventListener("click",a=>{a.stopPropagation(),s.classList.toggle("open")});for(const a of["touchstart","mousedown"])n.addEventListener(a,c=>c.stopPropagation()),s.addEventListener(a,c=>c.stopPropagation());return s.addEventListener("change",a=>{const c=a.target;if(!c.dataset.k)return i?.change?.(c);uy(c.dataset.k,c.checked),o(),t(c.dataset.k,c.checked)}),s.addEventListener("click",a=>{const c=a.target.closest("button");c&&i?.click(c)}),s.addEventListener("keydown",a=>a.stopPropagation()),document.body.append(n,s),{refresh(){r(),o()}}}class _y{ws=null;waiting=[];onResult=()=>{};onSaved=()=>{};onLost=()=>{};run=null;connect(){return this.ws&&this.ws.readyState===WebSocket.OPEN?Promise.resolve(this.ws):new Promise((t,e)=>{const n=new WebSocket(new URL("./ws",location.href).href.replace(/^http/,"ws")),s=setTimeout(()=>{n.close(),e(new Error("timeout"))},6e3);n.onopen=()=>{clearTimeout(s),this.ws=n,t(n)},n.onerror=()=>{clearTimeout(s),e(new Error("unreachable"))},n.onclose=()=>{this.ws===n&&(this.ws=null);for(const r of this.waiting.splice(0))r({type:"error",error:"closed"});this.run&&(this.run=null,this.onLost())},n.onmessage=r=>this.receive(JSON.parse(String(r.data)))})}receive(t){if(t.type==="saved")return this.onSaved(t.receipt,t.me);if(t.type==="result")return this.run=null,this.onResult(t.result);(t.type==="started"||t.type==="error")&&this.waiting.shift()?.(t)}async start(t){const e=await this.connect(),n=await new Promise(s=>{this.waiting.push(s),e.send(JSON.stringify({type:"start",mode:t}))});if(n.type!=="started")throw new Error(String(n.error??"refused"));return this.run=n,this.run}input(t,e){!this.run||!this.ws||this.ws.send(JSON.stringify({type:"input",runId:this.run.runId,tick:t,input:e}))}end(t){!this.run||!this.ws||this.ws.send(JSON.stringify({type:"end",runId:this.run.runId,tick:t}))}}async function xy(){try{const i=await fetch("./api/me",{cache:"no-store"});return i.ok?await i.json():{loggedIn:!1}}catch{return{loggedIn:!1}}}async function Kn(i,t={}){try{const e=await fetch(i,{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(t)});return e.ok||e.status===400||e.status===403?await e.json():null}catch{return null}}async function vy(){try{const i=await fetch("./auth/providers");return i.ok?(await i.json()).providers:[]}catch{return[]}}const gi=i=>i.replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),yy=`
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
.ar-acct a { color: inherit; }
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
`;let Wd=!1;function ya(){if(Wd)return;Wd=!0;const i=document.createElement("style");i.textContent=yy,document.head.appendChild(i)}function As(i){ya();const t=document.createElement("div");t.className="ar-toast",t.textContent=i,document.body.appendChild(t),setTimeout(()=>t.remove(),3300)}function Mu(i,t,e){return ya(),new Promise(n=>{const s=document.createElement("div");s.className="ar-modal",s.innerHTML=`<div class="box" role="dialog" aria-modal="true"><h2>${gi(i)}</h2><p>${gi(t)}</p>${e.map(r=>`<button class="ar-btn${r.alt?" alt":""}" data-v="${gi(r.value)}">${gi(r.label)}</button>`).join("")}</div>`;for(const r of["touchstart","touchend","mousedown"])s.addEventListener(r,o=>o.stopPropagation());s.addEventListener("click",r=>{r.stopPropagation();const o=r.target.closest("[data-v]")?.dataset.v;o!==void 0&&(s.remove(),n(o))}),document.body.appendChild(s)})}async function Cy(){return await Mu("How old are you?","Your answer is saved in your own pod, not on our servers. Everyone can play; players under 13 can't publish to the public leaderboard.",[{label:"Under 13",value:"under-13",alt:!0},{label:"13 to 17",value:"13+",alt:!0},{label:"18 or over",value:"18+"}])}const Ho=location.pathname.startsWith("/play/")?` <a href="/solid/">What's a pod?</a>`:"";function Iy(i){if(!window.isSecureContext)return`<div class="st">Pods need a secure address, and this page was opened over plain http. Your progress stays in this browser.${Ho}</div>`;const t=i[0]?`<div class="st"><b>No pod yet?</b> ${i[1]?"Choose where yours will live":`Press ${gi(i[0].name)}`}, then Sign up there.${Ho}</div>`:Ho&&`<div class="st">${Ho}</div>`;return`<div class="row">${i.map(e=>`<button data-login="${gi(e.issuer)}">Log in: ${gi(e.name)}</button>`).join("")}</div>
    ${t}
    <div class="row"><input id="ar-webid" type="url" placeholder="Or your WebID" autocomplete="url"><button class="alt" data-login-webid>Go</button></div>`}function My(i,t){if(ya(),!i.loggedIn)return`<div class="ar-acct"><div class="who">Playing as a guest</div>
      <div class="st">Log in with your Solid pod to keep your caps, outfits and Daily Alley results. What you earn as a guest stays in this browser and doesn't move over.</div>
      ${Iy(t)}</div>`;const e=i.status?.kind,n=e==="loaded"||e==="new"?'<div class="st">✓ Saved to your pod</div>':e==="pending"?`<div class="st warn">Not backed up yet: your pod can't be reached. Retrying.</div>`:e==="revoked"?`<div class="st bad">Alley Runner can't write to your pod any more. Log in again to keep saving.</div>`:`<div class="st bad">Your save couldn't be verified, so it wasn't loaded.</div>`;return`<div class="ar-acct"><div class="who">${gi(i.name??"Player")}</div>${n}
    <label class="fr">Friends on the boards<input type="checkbox" data-friends ${i.settings?.importFriends?"checked":""}></label>
    <div class="row"><button class="alt" data-logout>Log out</button></div></div>`}const Sy=`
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
`;let qd=!1;const _c=()=>new Date().toISOString().slice(0,10);function wy(i){if(!qd){const A=document.createElement("style");A.textContent=Sy,document.head.appendChild(A),qd=!0}let t="boards",e="distance",n="all",s=_c(),r=[_c()],o=null,a=null,c="";const l=document.createElement("div");l.className="boards";for(const A of["touchstart","touchend","mousedown"])l.addEventListener(A,f=>f.stopPropagation());document.body.appendChild(l);const h=async()=>{o=null,c="",u();try{const A=n==="friends"?(i.friends??[]).map(g=>g.webId):void 0,f={period:s,board:e},m=A?await fetch("./lb/boards",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({...f,friends:A})}):await fetch(`./lb/boards?${new URLSearchParams(f)}`);o=m.ok?(await m.json()).rows:[],m.ok||(c="The leaderboard can't be reached right now.")}catch{o=[],c="The leaderboard can't be reached right now."}u()},d=async()=>{a=null,u();try{const A=await fetch("./api/results",{cache:"no-store"});a=A.ok?(await A.json()).results:[]}catch{a=[]}u()},u=()=>{let A="";if(t==="boards"){const f=e==="distance"?" m":"";A=`<div class="tabs">
          <button data-board="distance" class="${e==="distance"?"on":""}">Farthest</button>
          <button data-board="score" class="${e==="score"?"on":""}">Top score</button>
          ${i.loggedIn?`<button data-who="${n==="all"?"friends":"all"}">${n==="all"?"Everyone":"Friends"}</button>`:""}
          <select data-period aria-label="Day">${r.map(m=>`<option ${m===s?"selected":""}>${m}</option>`).join("")}</select></div>`,o===null?A+='<div class="empty">Loading…</div>':o.length?A+=`<table>${o.map(m=>`<tr class="${m.subject===i.webId?"me":""}"><td class="n">${m.rank}</td><td>${gi(m.displayName)}</td><td class="v">${Math.floor(m.value).toLocaleString("en-US")}${f}</td></tr>`).join("")}</table>`:A+=`<div class="empty">${c||(n==="friends"?i.friends?"None of your friends have published a run for this day.":'Turn on "Friends on the boards" in ⚙ to see your friends from your pod.':"Nobody has published a run for this day yet. Be the first!")}</div>`,A+='<div class="note">Only runs players chose to publish. Play the Daily Alley and publish your best from "My results".</div>'}else a===null?A='<div class="empty">Loading…</div>':a.length?A=a.map(f=>`<div class="res"><div>${f.period}<small>${Math.floor(f.distance).toLocaleString("en-US")} m · ${Math.floor(f.score).toLocaleString("en-US")} pts${f.published?" · on the leaderboard":""}</small></div>${f.published?`<button class="act alt" data-unpub="${f.period}">Unpublish</button>`:i.canPublish?`<button class="act" data-pub="${f.period}">Publish</button>`:""}</div>`).join("")+(i.canPublish?"":`<div class="note">Players under 13 can't publish to the public leaderboard.</div>`):A='<div class="empty">No Daily Alley results yet. Your best run each day is signed and kept in your pod.</div>';l.innerHTML=`<div class="w"><div class="top"><h2>Daily Alley</h2><button class="x" aria-label="Close">✕</button></div>
      ${i.loggedIn?`<div class="tabs"><button data-tab="boards" class="${t==="boards"?"on":""}">Leaderboard</button><button data-tab="mine" class="${t==="mine"?"on":""}">My results</button></div>`:""}
      ${A}</div>`};l.addEventListener("change",A=>{const f=A.target;f.dataset.period!==void 0&&(s=f.value,h())}),l.addEventListener("click",async A=>{const f=A.target.closest("button");if(f){if(f.classList.contains("x"))return l.remove();if(f.dataset.tab)return t=f.dataset.tab,t==="mine"?void d():void h();if(f.dataset.board)return e=f.dataset.board,void h();if(f.dataset.who)return n=f.dataset.who,void h();if(f.dataset.pub||f.dataset.unpub){f.disabled=!0;const m=!!f.dataset.pub,g=await Kn(m?"./api/publish":"./api/unpublish",{period:f.dataset.pub??f.dataset.unpub});return g?.ok?As(m?"Published to the leaderboard":"Taken off the leaderboard"):As(g?.error==="under_13"?"Players under 13 can't publish.":"That didn't work. Try again."),void d()}}}),u(),(async()=>{try{const A=await fetch("./lb/periods");if(A.ok){const f=(await A.json()).periods;r=[...new Set([_c(),...f])].sort().reverse()}}catch{}await h()})()}const ci=(i,t={})=>new Ai({color:i,roughness:.4,flatShading:!0,...t});function Yd(i,t){const e=i?.32:.2,n=[{geo:D(_e(e,e,.07,16),[0,0,0],[Math.PI/2,0,0]),color:i?16763176:14212324}];if(!t)for(const s of[-1,1])n.push({geo:D(_e(e*.72,e*.72,.01,16),[0,0,s*.036],[Math.PI/2,0,0]),color:i?16773280:14169130}),n.push({geo:D(_e(e*.3,e*.3,.012,12),[0,0,s*.038],[Math.PI/2,0,0]),color:i?16763176:16052454});return Hx(n)}class Xd{mesh;line;m=new oe;q=new us;e=new Bn;n=0;constructor(t,e){this.mesh=new Ph(Yd(e,!1),e?Su:_a,256),this.line=new Ph(Yd(e,!0),Nr,256);for(const n of[this.mesh,this.line])n.frustumCulled=!1,n.count=0,t.add(n)}begin(){this.n=0}put(t,e,n){this.n>=256||(this.m.compose(t,this.q.setFromEuler(this.e.set(0,e,0)),new T(n,n,n)),this.mesh.setMatrixAt(this.n,this.m),this.line.setMatrixAt(this.n,this.m),this.n++)}end(){for(const t of[this.mesh,this.line])t.count=this.n,t.instanceMatrix.needsUpdate=!0}}const Su=_a.clone();Su.emissive=new Ut(5913088);function by(i){const t=new ee;switch(i){case"spring":{const n=new zt(new En(.3,.16,.5),ci(15987695));n.position.y=.2,t.add(n);const s=new zt(new ma(new Jr(Array.from({length:24},(r,o)=>new T(Math.cos(o*.9)*.1,-.1+o*.012,Math.sin(o*.9)*.1))),60,.015,4),ci(10134448,{metalness:.8}));t.add(s);break}case"skate":{const n=new zt(new En(.3,.05,.85),ci(14692394));t.add(n);for(const s of[-.28,.28])for(const r of[-.12,.12]){const o=new zt(new Vn(.05,.05,.05,8),ci(15985096));o.rotation.z=Math.PI/2,o.position.set(r,-.06,s),t.add(o)}t.rotation.x=-.5;break}case"magnet":{const n=new zt(new Gi(.2,.07,6,12,Math.PI),ci(14166058));n.rotation.z=Math.PI,t.add(n);for(const s of[-.2,.2]){const r=new zt(new En(.14,.12,.14),ci(15263976,{metalness:.7}));r.position.set(s,.04,0),t.add(r)}break}case"whistle":{const n=new zt(new Vn(.12,.12,.2,10),ci(14212580,{metalness:.9,roughness:.2}));n.rotation.x=Math.PI/2,t.add(n);const s=new zt(new En(.08,.06,.22),ci(14212580,{metalness:.9}));s.position.set(0,.06,.18),t.add(s);break}case"heart":{const n=new LA;n.moveTo(0,-.18),n.bezierCurveTo(-.32,.02,-.18,.26,0,.1),n.bezierCurveTo(.18,.26,.32,.02,0,-.18);const s=new zt(new Ul(n,{depth:.08,bevelEnabled:!0,bevelSize:.02,bevelThickness:.02}),ci(16726602,{emissive:4194312}));s.position.z=-.04,s.scale.setScalar(1.3),t.add(s);break}}const e=new zt(new Fl(.42,.5,20),new _i({color:10289136,transparent:!0,opacity:.55,side:Sn}));return e.name="halo",t.add(e),t}class By{constructor(t){this.parent=t,this.caps=new Xd(t,!1),this.golds=new Xd(t,!0)}live=new Map;caps;golds;reset(){for(const t of this.live.values())t.g&&this.parent.remove(t.g);this.live.clear(),this.caps.begin(),this.caps.end(),this.golds.begin(),this.golds.end()}sync(t,e,n,s,r){const o=new Set;this.caps.begin(),this.golds.begin();const a=new T(n.x,n.y+1.1,n.z+.3);for(const c of t){o.add(c.id);let l=this.live.get(c.id);if(!l){const m=c.kind==="cap"||c.kind==="gold"?null:by(c.kind),g=new T(s(or(c.lane)),c.y,c.z);m&&(m.position.copy(g),this.parent.add(m)),l={g:m,pos:g,taken:0,gold:c.kind==="gold"},this.live.set(c.id,l)}let h=1;if(c.taken){l.taken+=r;const f=Math.min(1,l.taken/.18);if(l.pos.lerp(a,Math.min(1,f*.6+.2)),h=Math.max(.01,1-f),f>=1){l.g&&(l.g.visible=!1);continue}}else l.pos.y=c.y+Math.sin(e*3+c.id)*.08;const d=e*3+c.id;if(!l.g){(l.gold?this.golds:this.caps).put(l.pos,d,h);continue}const u=l.g;u.position.copy(l.pos),u.scale.setScalar(h),u.rotation.y=d;const A=u.getObjectByName("halo");A&&(A.rotation.y=-u.rotation.y,A.scale.setScalar(1+Math.sin(e*5)*.08))}this.caps.end(),this.golds.end();for(const[c,l]of this.live)o.has(c)||(l.g&&this.parent.remove(l.g),this.live.delete(c))}}const wu="alleyrunner.save";function bu(){try{const i=JSON.parse(localStorage.getItem(wu)??"null");if(Fx(i))return{...wd(),...i}}catch{}return wd()}function Ty(i){try{localStorage.setItem(wu,JSON.stringify(i))}catch{}}const Ry=Array.from({length:24},(i,t)=>{const e=t/24*Math.PI*2,n=t%2?9:10.5;return`${(12+Math.cos(e)*n).toFixed(1)},${(12+Math.sin(e)*n).toFixed(1)}`}).join(" "),Ws=`<svg class="capicon" viewBox="0 0 24 24" width="1em" height="1em" aria-hidden="true" style="vertical-align:-0.15em"><polygon points="${Ry}" fill="#e2b33c" stroke="#8a6512" stroke-width="1"/><circle cx="12" cy="12" r="6" fill="#f6d571" stroke="#8a6512" stroke-width="1"/></svg>`,Dy=`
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
`,xc=(i,t)=>i===void 0?t:`#${i.toString(16).padStart(6,"0")}`,Jd={fists:"👊",newspaper:"📰","foam-bat":"🏏","rubber-chicken":"🐔",spring:"👟",skate:"🛹",magnet:"🧲",whistle:"📯"},Ly={spring:"Spring sneakers",skate:"Skateboard",magnet:"Cap magnet",whistle:"Whistle"};let Kd=!1;const Bu={buy:async(i,t)=>Nx(i,t),equip:async(i,t,e)=>Yl(i,t,e)};function Py(i,t,e=Bu){if(!Kd){const d=document.createElement("style");d.textContent=Dy,document.head.appendChild(d),Kd=!0}let n=i,s="outfits",r="";const o=document.createElement("div");o.className="shop";for(const d of["touchstart","touchend","mousedown"])o.addEventListener(d,u=>u.stopPropagation());document.body.appendChild(o);const a=(d,u,A,f)=>`<div class="item">${d}<div>${u}<small>${A}</small></div>${f}</div>`,c=(d,u="Buy")=>{const A=jA(n,d);return A===null?"":`<button class="act" data-buy='${JSON.stringify(d)}' ${n.caps<A?"disabled":""}>${u} · ${A} ${Ws}</button>`},l=()=>{let d="";s==="outfits"&&(d=Hl.map(u=>{const A=xu[u.id]??{},f=`<div class="sw"><i style="background:${xc(A.top,"#f1efe8")}"></i><i style="background:${xc(A.pants,"#1f2f5c")}"></i><i style="background:${xc(A.shoe,"#f3f3ef")}"></i></div>`,m=n.owned.outfits.includes(u.id),g=m?n.equipped.outfit===u.id?'<button class="act alt" disabled>Wearing</button>':`<button class="act alt" data-equip="outfit:${u.id}">Wear</button>`:c({kind:"outfit",id:u.id});return a(f,u.name,m?"Owned":"Colours for your runner",g)}).join("")),s==="styles"&&(d=Vl.map(u=>{const f=n.owned.styles.includes(u.id)?n.equipped.style===u.id?'<button class="act alt" disabled>Using</button>':`<button class="act alt" data-equip="style:${u.id}">Use</button>`:c({kind:"style",id:u.id});return a(`<div class="ico">${Jd[u.id]}</div>`,u.name,"Look and sound only: same strikes",f)}).join("")),s==="upgrades"&&(d=["spring","skate","magnet","whistle"].map(u=>{const A=n.upgrades[u],f=(al[u]*(1+cl*A)).toFixed(1).replace(/\.0$/,""),m="●".repeat(A)+"○".repeat(ll-A);return a(`<div class="ico">${Jd[u]}</div>`,`${Ly[u]} <span class="pips">${m}</span>`,`Lasts ${f} s${A<ll?` → ${(al[u]*(1+cl*(A+1))).toFixed(1).replace(/\.0$/,"")} s`:" (max)"}`,c({kind:"upgrade",id:u},"Upgrade"))}).join("")),s==="runner"&&(d=jr.map(u=>a('<div class="ico">🏃</div>',u.name,"Both runners wear your outfit",n.equipped.runner===u.id?'<button class="act alt" disabled>Running</button>':`<button class="act alt" data-equip="runner:${u.id}">Pick</button>`)).join("")),o.innerHTML=`<div class="w"><div class="top"><h2>Shop</h2><span class="caps">${Ws} ${n.caps.toLocaleString("en-US")}</span><button class="x" aria-label="Close">✕</button></div>
      <div class="tabs">${[["outfits","Outfits"],["styles","Strike styles"],["upgrades","Power-ups"],["runner","Runner"]].map(([u,A])=>`<button data-tab="${u}" class="${s===u?"on":""}">${A}</button>`).join("")}</div><div class="msg">${r}</div>${d}</div>`};let h=!1;o.addEventListener("click",async d=>{const u=d.target.closest("button");if(!(!u||h)){if(r="",u.classList.contains("x"))return o.remove();u.dataset.tab&&(s=u.dataset.tab),h=!0;try{if(u.dataset.buy){u.disabled=!0;const A=await e.buy(n,JSON.parse(u.dataset.buy));A.ok?(n=A.save,t(n)):r=A.error==="too_few_caps"?"Not enough caps yet: run, fight and climb for more.":A.error==="offline"?"Can't reach the game server to save that. Try again.":"Can't buy that."}if(u.dataset.equip){const[A,f]=u.dataset.equip.split(":");n=await e.equip(n,A,f),t(n)}}finally{h=!1}l()}}),l()}const Uy=`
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
`;class Fy{hearts;dist;flashEl;card=null;constructor(){const t=document.createElement("style");t.textContent=Uy,document.head.appendChild(t);const e=document.createElement("div");e.className="hud",e.innerHTML='<div class="flash"></div><div class="top"><div class="hearts"></div><div class="right"><div class="dist"></div><div class="score"></div></div></div><div class="mult"></div><div class="capsrun"></div><div class="powers"></div><div class="pop"></div>',document.body.appendChild(e),this.hearts=e.querySelector(".hearts"),this.dist=e.querySelector(".dist"),this.flashEl=e.querySelector(".flash"),this.scoreEl=e.querySelector(".score"),this.multEl=e.querySelector(".mult"),this.popEl=e.querySelector(".pop"),this.capsEl=e.querySelector(".capsrun"),this.powersEl=e.querySelector(".powers")}capsEl;powersEl;rewards(t,e,n){this.capsEl.innerHTML=t?`${Ws} ${t}`:"";const s={spring:"👟",skate:"🛹",magnet:"🧲",whistle:"📯"};this.powersEl.innerHTML=Object.entries(e).filter(([,r])=>r>0).map(([r,o])=>`<div>${s[r]}<b><i style="width:${Math.round(o/(n[r]||1)*100)}%"></i></b></div>`).join("")}scoreEl;multEl;popEl;lastMult=1;points(t){this.popEl.textContent=`+${t}`,this.popEl.classList.add("on"),requestAnimationFrame(()=>requestAnimationFrame(()=>this.popEl.classList.remove("on")))}update(t,e,n,s){if(this.scoreEl.textContent=`${Math.floor(n).toLocaleString("en-US")} pts`,this.multEl.textContent=s>1?`×${s}`:"",this.multEl.style.color=["#ffd23d","#ffd23d","#7dffa8","#3df2ff","#ff6adf","#ffb43d"][s]??"#ffd23d",s>this.lastMult&&!document.body.classList.contains("rm")&&(this.multEl.style.transform="scale(1.6)",setTimeout(()=>this.multEl.style.transform="",160)),this.lastMult=s,t!==this.lastHearts){const r=document.body.classList.contains("rm"),o=this.lastHearts>t?t:-1;this.hearts.innerHTML=Array.from({length:Gl},(a,c)=>c===o?`<span class="${r?"fade":"crack"}">${r?"❤️":"💔"}</span>`:`<span class="${c<t?"":"lost"}">❤️</span>`).join(""),this.lastHearts=t}this.dist.innerHTML=`${Math.floor(e)}<small>m</small>`}lastHearts=-1;hit(t=!1){const e=t?"soft":"on";this.flashEl.classList.add(e),setTimeout(()=>this.flashEl.classList.remove(e),t?350:30)}title(t,e,n,s,r,o,a,c){this.show(`<h1>ALLEY RUNNER</h1><p>Run the back alleys of the harbor district. Jump the crates, slide under the signs, and take on the rats, thugs and muggers, or dodge them.</p>
       <div class="pick">${s.map(l=>`<button data-runner="${l.id}" class="${l.id===r?"on":""}">${l.name}</button>`).join("")}</div>
       <div class="row"><button data-go>Run</button><button data-daily>Daily Alley</button></div>
       <div class="row"><button class="alt" data-shop>Shop · ${Ws} ${e.toLocaleString("en-US")}</button><button class="alt" data-boards>Boards</button></div>
       <p class="who">${c.who?`Playing as ${c.who}`:"Playing as a guest · log in from ⚙"}</p>
       <div class="keys">${t?"Swipe ← → change lane · ↑ jump · ↓ slide · tap to strike":"A / D or ← → change lane · W, ↑ or Space jump · S or ↓ slide · J or click strike"}</div>`,a),this.on("[data-shop]",n),this.on("[data-boards]",c.onBoards),this.on("[data-daily]",()=>{this.close(),c.onDaily()}),this.card.querySelectorAll("[data-runner]").forEach(l=>l.addEventListener("click",h=>{h.stopPropagation(),this.card.querySelectorAll("[data-runner]").forEach(d=>d.classList.toggle("on",d===l)),o(l.dataset.runner)}))}on(t,e){const n=this.card?.querySelector(t);if(!n)return;const s=r=>{r.preventDefault(),r.stopPropagation(),e()};n.addEventListener("click",s);for(const r of["touchstart","mousedown"])n.addEventListener(r,o=>o.stopPropagation())}close(){this.card?.remove(),this.card=null}resultStatus(t,e){const n=this.card?.querySelector(".status");n&&(n.innerHTML=t+(e?` <button class="mini" data-act>${e.label}</button>`:""),e&&this.on("[data-act]",e.fn))}resultCaps(t,e){const n=this.card?.querySelector(".capsline");n&&(n.innerHTML=`${Ws} +${t} caps · ${e.toLocaleString("en-US")} to spend`)}results(t,e,n,s,r,o,a,c,l=!1,h=()=>{}){const d=[r.rat?`${r.rat} rat${r.rat>1?"s":""}`:"",r.thug?`${r.thug} thug${r.thug>1?"s":""}`:"",r.mugger?`${r.mugger} mugger${r.mugger>1?"s":""}`:""].filter(Boolean);this.show(`<h2>${l?"Daily Alley · out of hearts!":"Out of hearts!"}</h2><div class="big">${Math.floor(n).toLocaleString("en-US")}</div>
       <p>${n>s?"New best score!":`Best ${Math.floor(s).toLocaleString("en-US")}`}</p>
       <p>${Math.floor(t)} m${Math.floor(t)>Math.floor(e)?" (best distance)":""}${d.length?` · beat ${d.join(", ")}`:""}</p>
       <p class="capsline">${Ws} +${o.run} caps · ${o.total.toLocaleString("en-US")} to spend</p>
       <p class="status"></p>
       <div class="row"><button data-go>${l?"Try again":"Run again"}</button><button class="alt" data-shop>Shop</button><button class="alt" data-menu>Menu</button></div>`,a),this.card.classList.add("results"),this.on("[data-shop]",c),this.on("[data-menu]",()=>{this.close(),h()})}show(t,e){this.card?.remove();const n=document.createElement("div");n.className="card",n.innerHTML=`<div class="in">${t}</div>`;const s=r=>{r.preventDefault(),r.stopPropagation(),n.remove(),this.card=null,e()};n.querySelector("[data-go]").addEventListener("click",s),n.querySelector("[data-go]").addEventListener("touchend",s),document.body.appendChild(n),this.card=n}get showingResults(){return!!this.card?.classList.contains("results")}get showing(){return!!this.card}}const ue=qA*2;function Ca(i,t,e){const n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"));const s=new lr(n);return s.colorSpace=Te,s}const Qy=Ca(128,128,i=>{i.fillStyle="#8a6238",i.fillRect(0,0,128,128);for(let t=0;t<128;t+=32){i.fillStyle="rgba(0,0,0,.35)",i.fillRect(0,t,128,3);for(let e=0;e<30;e++)i.fillStyle=`rgba(60,35,15,${.15+Math.random()*.2})`,i.fillRect(Math.random()*128,t+4+Math.random()*26,20+Math.random()*40,1)}i.strokeStyle="#5a3d20",i.lineWidth=8,i.strokeRect(4,4,120,120),i.beginPath(),i.moveTo(8,8),i.lineTo(120,120),i.stroke()}),Ny=Ca(128,128,i=>{i.fillStyle="#6e3b2e",i.fillRect(0,0,128,128),i.fillStyle="#3b2520";for(let t=0;t<128;t+=12){i.fillRect(0,t,128,2);for(let e=t/12%2?0:12;e<128;e+=24)i.fillRect(e,t,2,12)}i.globalAlpha=.8,i.fillStyle="#3df2ff",i.beginPath(),i.arc(40,70,18,0,Math.PI*2),i.fill(),i.fillStyle="#ff3d7f",i.fillRect(64,50,40,14),i.strokeStyle="#ffd23d",i.lineWidth=5,i.beginPath(),i.moveTo(70,95),i.quadraticCurveTo(82,82,94,95),i.quadraticCurveTo(106,82,118,95),i.stroke()}),ky=["NOODLES","BAIT SHOP","LOW BRIDGE","WATCH YOUR HEAD","DUCK!","HARBOR TEA"],Oy=i=>Ca(256,128,t=>{t.fillStyle="#1c2230",t.fillRect(0,0,256,128),t.strokeStyle="#ffd23d",t.lineWidth=8,t.strokeRect(6,6,244,116),t.fillStyle="#ffe9a8",t.font="bold 40px ui-rounded, system-ui, sans-serif",t.textAlign="center",t.textBaseline="middle",t.fillText(i,128,66,230)}),Gy=ky.map(Oy),$d=[12073530,3828408,14200890,3840618,9079446,14711338],zy=xa(Qy),Hy=xa(Ny),gl=Ca(64,16,i=>{i.fillStyle="#ffd23d",i.fillRect(0,0,64,16),i.fillStyle="#1a1a1a";for(let t=-16;t<64;t+=16)i.beginPath(),i.moveTo(t,16),i.lineTo(t+8,16),i.lineTo(t+16,0),i.lineTo(t+8,0),i.fill()});gl.wrapS=gl.wrapT=tr;const Vy=xa(gl),Zd=Gy.map(i=>new _i({map:i}));function Wy(i,t){const e=new ee,n=new Zr,s=$r[i],r=s.depth;switch(i){case"crate":{for(const o of[-1,1])n.addTex(e,D(At(ue/2-.06,s.yMax,r),[o*ue/4,s.yMax/2,r/2],[0,o*.05,0]),zy,16777215,!0);break}case"fence":{for(const o of[-ue/2+.08,ue/2-.08])n.add(e,D(At(.12,s.yMax,.12),[o,s.yMax/2,r/2]),9071162),n.add(e,D(At(.16,.08,r+.3),[o,.04,r/2]),6965802);n.add(e,D(At(ue,.14,.07),[0,.38,r/2]),10123850),n.addTex(e,ji(D(At(ue,.24,.08),[0,s.yMax-.14,r/2]),ue,1,.5),Vy,16777215,!0);break}case"sign":{const o=s.yMax-s.yMin;n.add(e,D(At(ue,o,r*.5),[0,(s.yMin+s.yMax)/2,r/2]),1843760),n.add(e,D(At(ue+.08,.08,r*.55),[0,s.yMax,r/2]),9080728);const a=new zt(new Mn(ue-.12,o-.12),Zd[t%Zd.length]);a.position.set(0,(s.yMin+s.yMax)/2,r/2-r*.25-.006),a.rotation.y=Math.PI,e.add(a);for(const c of[-ue/2+.2,ue/2-.2])n.add(e,D(_e(.025,.025,4.5-s.yMax,5),[c,s.yMax+(4.5-s.yMax)/2,r/2]),9080728,!1);n.add(e,D(At(ue+.6,.12,.12),[0,4.5,r/2]),3816772);break}case"pipe":{const o=(s.yMax-s.yMin)/2,a=(s.yMin+s.yMax)/2;n.add(e,D(_e(o,o,ue+.4,14),[0,a,r/2],[0,0,Math.PI/2]),10119754);for(const c of[-ue/4,ue/4])n.add(e,D(_e(o+.04,o+.04,.1,14),[c,a,r/2],[0,0,Math.PI/2]),6965812);for(const c of[-ue/2-.1,ue/2+.1])n.add(e,D(At(.14,s.yMax,.14),[c,s.yMax/2,r/2]),3816772);n.add(e,D(_e(.04,.04,.16,6),[.4,s.yMax+.05,r/2]),3816772),n.add(e,D(new Gi(.16,.035,6,14),[.4,s.yMax+.13,r/2],[Math.PI/2,0,0]),14169130);break}case"car":{const o=$d[t%$d.length];n.add(e,D(he(ue-.1,.72,r,.16),[0,.6,r/2]),o),n.add(e,D(he(ue-.4,.62,r*.52,.14),[0,1.22,r*.53]),o),n.add(e,D(At(ue-.5,.5,.02),[0,1.22,r*.27-.01],[-.35,0,0]),2241098,!1),n.add(e,D(At(.08,.42,.03),[-.3,1.25,r*.27-.03],[-.35,0,.3]),9416920,!1);for(const a of[-1,1])n.add(e,D(At(.02,.42,r*.4),[a*((ue-.4)/2+.01),1.22,r*.53]),2241098,!1),n.add(e,D(he(.1,.08,.14,.03),[a*(ue/2),1,r*.3]),o);for(const a of[-.02,r+.02])n.add(e,D(he(ue,.16,.12,.05),[0,.3,a]),12633292);for(const a of[-ue/2+.12,ue/2-.12])for(const c of[.85,r-.85])n.add(e,D(_e(.34,.34,.24,14),[a,.34,c],[0,0,Math.PI/2]),1579036),n.add(e,D(_e(.15,.15,.25,10),[a,.34,c],[0,0,Math.PI/2]),10133160,!1);for(const a of[-.62,.62])n.glow(e,D(Pt(.13,10,8),[a,.68,0],[0,0,0],[1.1,.8,.5]),16773312),n.glow(e,D(Pt(.1,8,6),[a,.68,r],[0,0,0],[1.3,.7,.5]),14168112);n.add(e,D(At(.5,.16,.02),[0,.42,-.06]),15262928,!1);break}case"wall":{n.addTex(e,D(At(ue,s.yMax,r),[0,s.yMax/2,r/2]),Hy,16777215,!0),n.add(e,D(At(ue+.14,.14,r+.14),[0,s.yMax+.07,r/2]),6974837);break}}return n.build(),e}class qy{constructor(t){this.parent=t}live=new Map;pool=new Map;sync(t,e){const n=new Set;for(const s of t){n.add(s.id);let r=this.live.get(s.id);r&&r.userData.kind!==s.kind&&(this.release(s.id,r),r=void 0),r||(r=this.pool.get(s.kind)?.pop()??Wy(s.kind,s.id),r.userData.kind=s.kind,r.visible=!0,this.parent.add(r),this.live.set(s.id,r)),r.position.set(e(or(s.lane)),0,s.z),r.rotation.z=s.hit?.12:0}for(const[s,r]of this.live)n.has(s)||this.release(s,r)}reset(){for(const[t,e]of this.live)this.release(t,e)}release(t,e){this.live.delete(t),e.visible=!1;const n=e.userData.kind;this.pool.has(n)||this.pool.set(n,[]),this.pool.get(n).push(e)}}let Re=bu(),ie={loggedIn:!1};const Qi=()=>ie.loggedIn&&!!ie.save;function Zl(i){Re=i,Qi()||Ty(i)}const Tu=new URLSearchParams(location.search).has("low"),Zn=new F_({antialias:!Tu,powerPreference:"high-performance"});Zn.setPixelRatio(Math.min(devicePixelRatio,Tu?1:2));Zn.setSize(innerWidth,innerHeight);Zn.toneMapping=eA;Zn.toneMappingExposure=1.15;document.body.appendChild(Zn.domElement);const Ve=new rp,Yy=724248;Ve.background=new Ut(Yy);Ve.fog=new Tl(1315880,25,150);Ve.add(new Xp(7372992,2761776,1.4));const Ru=new Zp(10465535,.5);Ru.position.set(-20,40,-10);Ve.add(Ru);const cn=new mn(62,innerWidth/innerHeight,.1,400),Xy=new Lv(Ve);_v(Zn);const Du=new qy(Ve),Li=new dy(Ve),Lu=new ny(Ve,Li),ua=new oy(Ve),Pu=new By(Ve);let to=jr.some(i=>i.id===Re.equipped.runner)?Re.equipped.runner:"cargo";const Uu=()=>vu(to,{outfit:Re.equipped.outfit,style:Re.equipped.style});let Je=Uu();Ve.add(Je.root);function jl(){Ve.remove(Je.root),Je=Uu(),Ve.add(Je.root)}function Jy(i){jr.some(t=>t.id===i)&&(to=i,Zl(Yl(Re,"runner",i)),Qi()&&Kn("./api/equip",{what:"runner",id:i}),jl())}const Ky={async buy(i,t){const e=await Kn("./api/buy",{item:t});return e?(e.me&&(ie=e.me),e.ok&&e.me?.save?{ok:!0,save:e.me.save}:{ok:!1,error:e.error??"failed"}):{ok:!1,error:"offline"}},async equip(i,t,e){const n=await Kn("./api/equip",{what:t,id:e});return n?.save?(ie=n,n.save):Yl(i,t,e)}};function Fu(){Py(Re,i=>{Zl(i),to=Re.equipped.runner,jl(),hn.showing&&!Le&&eo()},Qi()?Ky:Bu)}const rs=new ee;{const i=new zt(new En(.45,.06,1.1),new Ai({color:14692394,roughness:.5}));i.position.y=_u-.03,rs.add(i);for(const t of[-.36,.36])for(const e of[-.16,.16]){const n=new zt(new Vn(.06,.06,.06,8),new Ai({color:15985096}));n.rotation.z=Math.PI/2,n.position.set(e,.05,t),rs.add(n)}rs.visible=!1,Ve.add(rs)}const Yr=new zt(new sr(.45,16),new _i({color:0,transparent:!0,opacity:.45,depthWrite:!1}));Yr.rotation.x=-Math.PI/2;Yr.position.y=.015;Ve.add(Yr);const Qu=new Kp(16767408,9,9,1.4);Ve.add(Qu);const sn=i=>-i,ml=new Qv(Zn.domElement),hn=new Fy,$y=matchMedia("(pointer: coarse)").matches;let Nt=$A(Math.random()*2**32>>>0),Nu=[],Le=!1,El="endless",Xr=!1,Vo=!1;const dr=new _y;let qs=0,Br=0,Nn={x:0,y:0,z:0};const Cn={x:0,v:0,z:0},vc=48;let yc=0,Bi=0;async function _l(i=El){if(Vo||Le)return;Vo=!0,El=i;let t=Math.random()*2**32>>>0,e=Re.upgrades;if(Xr=!1,i==="daily"||Qi())try{const n=await dr.start(i);t=n.seed,e=n.upgrades,Xr=!0}catch{if(i==="daily"){Vo=!1,As("The Daily Alley needs a connection to the game server."),eo();return}As("Can't reach the game server: this run won't be saved to your pod.")}Vo=!1,On=null,Zy(t,e)}function Zy(i,t){Du.reset(),Lu.reset(),ua.reset(),Pu.reset(),Li.clear(),Ys=0,Nt=$A(i,t),Nu=[],qs=0,Nn={x:0,y:0,z:0},Object.assign(Cn,{x:0,v:0,z:0}),Le=!0,ml.take()}let xl=0,Jo=0,Ys=0;const Os=()=>ki.reducedMotion;function jy(i){const t=Nt.runner;for(const e of i)switch(e.type){case"strike":e.target||Be.whoosh();break;case"struck":case"defeat":{const n=e.enemy,s=n.kind==="rat"?.5:1.3,r=e.type==="struck"&&n.kind!=="rat"?YA:0;Li.burst(new T(sn(n.x),n.base+s,n.z-r-.3),Os()),Be.strike(Re.equipped.style,t.combo),Os()||(xl=.05),Us(15),e.type==="defeat"&&(hn.points(e.points*e.multiplier),n.kind==="rat"&&Be.squeak(),n.kind==="thug"&&setTimeout(()=>Be.clatter(),350),n.kind==="mugger"&&setTimeout(()=>Be.coins(),450));break}case"pickup":{const n=e.pickup.kind;n==="cap"?Be.cap():n==="gold"?Be.gold():n==="heart"?Be.heart():n==="whistle"?Be.whistle():Be.powerUp(),n!=="cap"&&Us(20);break}case"absorbed":Be.crack(),Li.burst(new T(sn(t.x),t.y+.3,Nt.z+.5),Os()),Us(40);break;case"multiplier":Be.riff(e.multiplier);break;case"jump":Be.jump();break;case"land":Be.land(),Li.puff(new T(sn(t.x),t.y+.08,Nt.z),5,1.6,Nt.speed*.5);break;case"slide":Be.slide();break;case"bump":Be.bump(),Cn.v+=Math.sign(e.lane-t.lane)*9,Us(10);break;case"climb":Be.creak(),ua.bend(t.lane,Nt.z);break;case"hit":case"reached":Be.thud(),hn.hit(Os()),Us(60),Os()||(Jo=.3);break;case"over":{Le=!1,Ys=1e-4,Li.bags(new T(sn(t.x),t.y,Nt.z+1.6)),Be.trombone(),Us([40,60,120]);const n=Nt.z,s=Nt.score,r={...Nt.defeated},o=Nt.caps,a=Re,c=Qx(Re,{caps:o,score:s,distance:n,defeated:r}).save;Xr?(dr.end(Nt.tick),On??={html:"Checking your run…"}):Qi()&&(On={html:`<span class="no">Not saved: the game server couldn't be reached.</span>`}),Qi()||Zl(c);const l=El==="daily";setTimeout(()=>{hn.results(n,a.best.distance,s,a.best.score,r,{run:o,total:Qi()?a.caps+o:Re.caps},()=>void _l(),Fu,l,eo),On&&hn.resultStatus(On.html,On.action)},1100);break}}}let On=null;function Ti(i,t){On={html:i,action:t},hn.resultStatus(i,t)}const tC={bad_inputs:"the inputs didn't make sense",clock_ahead:"it ran faster than real time",clock_behind:"the game was paused or lagged too long",too_fast:"the inputs came faster than a person can swipe"};let ku=null;dr.onResult=i=>{ku=i;const t=i.mode==="daily"?"counts for today's Daily Alley":"checked";i.reason?Ti(`<span class="no">${i.mode==="daily"?"Not ranked":"Not counted"}: ${tC[i.reason??"bad_inputs"]}.</span>`):ie.loggedIn?Ti(`<span class="ok">✓ Checked: ${t}</span> · saving…`):Ti(`<span class="ok">✓ Checked</span>${i.mode==="daily"?" · log in from ⚙ to keep it and publish it":""}`)};dr.onSaved=(i,t)=>{ie=t,ie.save&&(Re=ie.save),hn.resultCaps(i.caps,Re.caps);for(const o of i.achievements)As(`🏆 ${o.name}`);const e=ku,n=i.saved==="saved"?"saved to your pod":i.saved==="pending"?"your pod can't be reached; it'll be saved when it can":"couldn't be saved";if(!e||e.reason)return Ti(e?.reason==="clock_ahead"||e?.reason==="clock_behind"?`${On?.html??""} Caps and bests ${n.replace("saved to your pod","saved to your pod anyway")}.`:`${On?.html??""} Nothing was saved.`);const s=`<span class="ok">✓ Checked${e.mode==="daily"?": today's Daily Alley":""}</span> · ${n}`;if(e.mode!=="daily"||!i.signedResult)return Ti(s);if(!ie.canPublish)return Ti(`${s} · your best today is kept in your pod`);const r=async()=>{hn.resultStatus(`${s} · publishing…`);const o=await Kn("./api/publish",{period:e.period});Ti(o?.ok?`${s} · <span class="ok">on the leaderboard</span>`:`${s} · publishing failed`,o?.ok?void 0:{label:"Try again",fn:r})};Ti(`${s} · your best today is signed`,{label:"Publish",fn:r})};dr.onLost=()=>{Le&&(Xr=!1),On={html:`<span class="no">Lost the connection: this run couldn't be checked.</span>`},hn.resultStatus(On.html)};let vl=performance.now();Zn.setAnimationLoop(()=>{const i=performance.now();let t=Math.min(1,(i-vl)/1e3);if(vl=i,Le&&(qs+=t),xl>0&&(xl-=t,t=0),Br+=t,Le&&t>0)for(;qs>=De&&Le;){qs-=De,Nn={x:Nt.runner.x,y:Nt.runner.y,z:Nt.z};const g=ml.take();g&&(Nu.push({tick:Nt.tick,input:g}),Xr&&dr.input(Nt.tick,g)),jy(Dx(Nt,g))}else Le||ml.take();const e=Le?qs/De:1,n=Nt.runner,s=Nn.x+(n.x-Nn.x)*e,r=Nn.y+(n.y-Nn.y)*e,o=Nn.z+(Nt.z-Nn.z)*e;{const g=Cn.x-s,p=Cn.v+vc*g,C=Math.exp(-vc*t);Cn.x=s+(g+p*t)*C,Cn.v=(Cn.v-vc*p*t)*C}const a=Cn.x,c=Math.max(0,o-Cn.z);Cn.z=o;const l=Math.max(0,Math.min(Tn-1,Math.round(a/$n+(Tn-1)/2))),h=n.grounded?r:hl(Nt.track.platforms,l,o,r),d=Le&&n.grounded&&Nt.z>Nn.z?(n.y-Nn.y)/Math.max(.05,Nt.z-Nn.z):0,u=n.slideT>0,A=Le&&Nt.power.skate>0,f=Ys>0;if(Je.root.position.set(sn(a),r,o),Je.pose({dt:t,mode:f?"air":Le?A?"ride":n.grounded?u?"slide":"move":"air":"idle",speed:Le?Nt.speed:0,dist:c,side:-Cn.v,vy:f?-5:n.grounded?0:n.vy,slope:d,crouch:u,stumble:Le?n.stumbleT/WA:0,strike:Nt.tick-n.lastStrikeTick<rr*.3?{combo:n.combo,age:(Nt.tick-n.lastStrikeTick+e)/rr}:null}),Le&&Je.motion.footfall&&!A&&Be.step(),Le&&u&&n.grounded&&!A&&(yc-=t,yc<=0&&(yc=.05,Li.puff(new T(sn(a),r+.08,o+.6),1,.7,Nt.speed*.35))),Je.root.visible=!(n.invulnerableT>0&&Math.floor(Br*12)%2===0)||Nt.over,f){Ys+=t;const g=Math.min(1,Ys/.5),p=Math.max(0,Ys-.5);Je.root.rotation.x=g*g*1.5,Je.root.position.z+=.9*(1-(1-g)**2),Je.root.position.y=h+(r-h)*(1-g*g)+1.2*g*(1-g)+.6*g*g,p<.22&&(Je.root.position.y+=4*p*(.22-p)*2)}else Je.root.rotation.x=0;Yr.position.set(sn(a),h+.015,o),Qu.position.set(sn(a),r+2.4,o-2.2),mv(sn(a),r+2.4,o-1.2,1.3),Yr.scale.setScalar(Math.max(.4,1-(r-h)*.3));const m=sn(a)*.7;if(cn.position.x+=(m-cn.position.x)*Math.min(1,t*8),Bi+=((n.grounded?r:Math.min(Bi,r)+Math.max(0,r-Bi)*.3)-Bi)*Math.min(1,t*5),cn.position.y=3.1+Bi+(r-Bi)*.35+(n.slideT>0?-.3:0),Os()||(cn.position.y-=Je.motion.sink*.5),cn.position.z=o-6.3,Jo>0){Jo-=t;const g=Jo*.6;cn.position.x+=(Math.random()-.5)*g,cn.position.y+=(Math.random()-.5)*g}cn.fov=60+(Nt.speed-10)*.7,cn.updateProjectionMatrix(),cn.lookAt(cn.position.x*.6,1.2+Bi+(r-Bi)*.25,o+9),Xy.update(o,Br),Li.update(t),ua.update(t),Du.sync(Nt.track.obstacles,sn),Lu.sync(Nt.track.enemies,Nt.tick,Br,sn),ua.sync(Nt.track.platforms,sn),Pu.sync(Nt.track.pickups,Br,Je.root.position,sn,t),hn.rewards(Nt.caps,Nt.power,{spring:10*(1+.25*Nt.upgrades.spring),skate:30*(1+.25*Nt.upgrades.skate),magnet:10*(1+.25*Nt.upgrades.magnet),whistle:8*(1+.25*Nt.upgrades.whistle)}),rs.visible=Nt.power.skate>0&&!Nt.over,rs.position.set(sn(a),r,o),rs.rotation.set(n.grounded?-Math.atan(d):-Math.max(-.12,Math.min(.12,n.vy*.02)),Math.atan2(-Cn.v,Nt.speed)*.5,Je.motion.pose[tt.bodyRoll]*.6),hn.update(Nt.hearts,Nt.z,Nt.score,Nt.multiplier),Zn.render(Ve,cn)});addEventListener("resize",()=>{Zn.setSize(innerWidth,innerHeight),cn.aspect=innerWidth/innerHeight,cn.updateProjectionMatrix()});document.addEventListener("visibilitychange",()=>{document.hidden&&(qs=0),vl=performance.now()});function eo(){Le||hn.title($y,Re.caps,Fu,jr,to,Jy,()=>void _l("endless"),{onDaily:()=>void _l("daily"),onBoards:()=>wy(ie),who:ie.loggedIn?ie.name??"Player":null})}eo();let Ou=[];const eC=Ey({html:()=>My(ie,Ou),click(i){if(i.dataset.login)location.href=`./auth/login?issuer=${encodeURIComponent(i.dataset.login)}`;else if(i.dataset.loginWebid!==void 0){const t=document.getElementById("ar-webid")?.value.trim();t&&(location.href=`./auth/login?webId=${encodeURIComponent(t)}`)}else i.dataset.logout!==void 0&&Kn("./auth/logout").then(()=>{ie={loggedIn:!1},Re=bu(),Gu()})},change(i){i.dataset.friends!==void 0&&Kn("./api/settings",{importFriends:i.checked}).then(t=>{t&&(ie=t)})}},(i,t)=>{ie.loggedIn&&Kn("./api/settings",{[i]:t})});function Gu(){Qi()&&ie.save&&(Re=ie.save),ie.settings&&fy(ie.settings),to=jr.some(i=>i.id===Re.equipped.runner)?Re.equipped.runner:"cargo",jl(),eC.refresh(),hn.showing&&!Le&&!hn.showingResults&&eo()}const nC={not_json:"it couldn't be read",bad_signature:"its signature doesn't match: it was changed, or signed with another key",wrong_issuer:"it wasn't made by Alley Runner",wrong_type:"it isn't a game save",wrong_subject:"it belongs to someone else",stale_seq:"it's older than the last save the game wrote",unknown_schema:"it's from a newer version of the game",bad_payload:"its contents are damaged"};async function iC(){ya();const i=new URLSearchParams(location.search),t=i.get("login_error");if(t&&(As(t==="issuer_not_allowed"?"That pod provider isn't supported.":"Logging in didn't work. Try again."),i.delete("login_error"),history.replaceState(null,"",`${location.pathname}${i.size?`?${i}`:""}`)),[ie,Ou]=await Promise.all([xy(),vy()]),ie.loggedIn&&ie.needsAge){const e=await Cy();ie=await Kn("./api/age",{bracket:e})??ie}ie.loggedIn&&ie.status?.kind==="rejected"&&await Mu("Your save couldn't be loaded",`The save in your pod didn't pass its check (${nC[ie.status.reason??""]??"it couldn't be read"}), so it wasn't used. You can start fresh (the old one is kept aside in your pod) or play without saving for now.`,[{label:"Start fresh",value:"fresh"},{label:"Play without saving",value:"skip",alt:!0}])==="fresh"&&(ie=await Kn("./api/fresh-start")??ie),ie.notice&&As(ie.notice),Gu()}iC();addEventListener("pointerdown",Cu);addEventListener("keydown",Cu);"serviceWorker"in navigator&&navigator.serviceWorker.register("./sw.js").catch(()=>{});
