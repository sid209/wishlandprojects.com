(()=>{var Gt=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var yA=(i,e)=>()=>{try{return e||i((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}};function _A(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function PA(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ir(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function If(){let i=ir("canvas");return i.style.display="block",i}function qr(...i){let e="THREE."+i.shift();sr?sr("log",e,...i):console.log(e,...i)}function Df(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){i=Df(i);let e="THREE."+i.shift();if(sr)sr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){i=Df(i);let e="THREE."+i.shift();if(sr)sr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function On(...i){let e=i.join(" ");e in ad||(ad[e]=!0,Oe(...i))}function Rf(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function di(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]+"-"+rn[e&255]+rn[e>>8&255]+"-"+rn[e>>16&15|64]+rn[e>>24&255]+"-"+rn[t&63|128]+rn[t>>8&255]+"-"+rn[t>>16&255]+rn[t>>24&255]+rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Ch(i,e){return(i%e+e)%e}function SA(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function bA(i,e,t){return i!==e?(t-i)/(e-i):0}function Yr(i,e,t){return(1-t)*i+t*e}function TA(i,e,t,n){return Yr(i,e,1-Math.exp(-t*n))}function EA(i,e=1){return e-Math.abs(Ch(i,e*2)-e)}function CA(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function IA(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function DA(i,e){return i+Math.floor(Math.random()*(e-i+1))}function RA(i,e){return i+Math.random()*(e-i)}function LA(i){return i*(.5-Math.random())}function NA(i){i!==void 0&&(ld=i);let e=ld+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function OA(i){return i*Zr}function zA(i){return i*vs}function BA(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function UA(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function zo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function FA(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*d,a*c);break;case"YZY":i.set(l*d,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*d,a*h,a*c);break;case"XZX":i.set(a*h,l*g,l*f,a*c);break;case"YXY":i.set(l*f,a*h,l*g,a*c);break;case"ZYZ":i.set(l*g,l*f,a*h,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function kl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ih(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dh(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=kl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}function GA(){let i={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===dt&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===dt&&(s.r=$s(s.r),s.g=$s(s.g),s.b=$s(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?Qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[fn]:{primaries:e,whitePoint:n,transfer:Qr,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:n,transfer:dt,toXYZ:hd,fromXYZ:ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),i}function Si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function $s(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}function Tc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Fa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}function Rc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}function Gc(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){fs.fromArray(i,r);let a=s.x*Math.abs(fs.x)+s.y*Math.abs(fs.y)+s.z*Math.abs(fs.z),l=e.dot(fs),c=t.dot(fs),h=n.dot(fs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}function Md(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}function im(i,e,t,n,s,r,o,a){let l;if(e.side===Kt?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===li,a),l===null)return null;va.copy(a),va.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(va);return c<t.near||c>t.far?null:{distance:c,point:va.clone(),object:i}}function xa(i,e,t,n,s,r,o,a,l,c){i.getVertexAttribute("position",a,ua),i.getVertexAttribute("position",l,da),i.getVertexAttribute("position",c,fa);let h=im(i,e,t,n,ua,da,fa,bd);if(h){let u=new F;to.getBarycoord(bd,ua,da,fa,u),s&&(i.getVertexAttribute("uv",a,pa),i.getVertexAttribute("uv",l,Aa),i.getVertexAttribute("uv",c,ma),h.uv=new Ee().addScaledVector(pa,u.x).addScaledVector(Aa,u.y).addScaledVector(ma,u.z)),r&&(i.getVertexAttribute("uv1",a,pa),i.getVertexAttribute("uv1",l,Aa),i.getVertexAttribute("uv1",c,ma),h.uv1=new Ee().addScaledVector(pa,u.x).addScaledVector(Aa,u.y).addScaledVector(ma,u.z)),o&&(i.getVertexAttribute("normal",a,wd),i.getVertexAttribute("normal",l,Pd),i.getVertexAttribute("normal",c,Sd),h.normal=new F().addScaledVector(wd,u.x).addScaledVector(Pd,u.y).addScaledVector(Sd,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new F,materialIndex:0};to.getNormal(ua,da,fa,d.normal),h.face=d,h.barycoord=u}return h}function Pa(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Ha.fromBufferAttribute(a,s),Wa.fromBufferAttribute(a,r),t.distanceSqToSegment(Ha,Wa,Yc,zd)>n)return;Yc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Yc);if(!(c<e.near||c>e.far))return{distance:c,point:zd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}function Gd(i,e,t,n,s,r,o){let a=nh.distanceSqToPoint(i);if(a<t){let l=new F;nh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}function Ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(kd(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(kd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function ln(i){let e={};for(let t=0;t<i.length;t++){let n=Ds(i[t]);for(let s in n)e[s]=n[s]}return e}function kd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function am(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Rh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:qe.workingColorSpace}function Qi(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Xr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function hm(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Vd(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)s[o++]=i[a+l]}return s}function um(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push(...o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}function Of(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function dm(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function fm(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Of(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=dm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}function Hd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Wd(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}function pm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ri;case"vector":case"vector2":case"vector3":case"vector4":return $i;case"color":return uo;case"quaternion":return Li;case"bool":case"boolean":return Di;case"string":return Ni}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Am(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=pm(i.type);if(i.times===void 0){let n=[],s=[];um(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),Xr(i.settings)&&(t.settings={inTangents:Qi(i.settings.inTangents,Float32Array),outTangents:Qi(i.settings.outTangents,Float32Array)}),t}function jd(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}function mm(){this._document.hidden===!1&&this.reset()}function Oh(i,e,t,n){let s=Sm(n);switch(t){case Mh:return i*e;case ol:return i*e/s.components*s.byteLength;case al:return i*e/s.components*s.byteLength;case ts:return i*e*2/s.components*s.byteLength;case ll:return i*e*2/s.components*s.byteLength;case yh:return i*e*3/s.components*s.byteLength;case Bn:return i*e*4/s.components*s.byteLength;case cl:return i*e*4/s.components*s.byteLength;case Co:case Io:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:case Ro:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:case fl:return Math.max(i,16)*Math.max(e,8)/4;case hl:case dl:return Math.max(i,8)*Math.max(e,8)/2;case pl:case Al:case gl:case vl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ml:case Lo:case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case wl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Pl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Il:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Ll:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Nl:case Ol:case zl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Bl:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case No:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sm(i){switch(i){case Pn:case mh:return{byteLength:1,components:1};case _r:case gh:case Yt:return{byteLength:2,components:1};case sl:case rl:return{byteLength:2,components:4};case Qn:case il:case an:return{byteLength:4,components:1};case vh:case xh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}var qd,ch,Jd,bs,Kd,xr,li,Kt,Ut,Ui,Mr,Ts,hh,uh,$d,Es,ef,tf,nf,sf,rf,of,af,lf,dh,fh,cf,hf,uf,df,ff,pf,Af,mf,gf,Ra,La,Na,er,Oa,za,Ba,Ua,ph,vf,xf,ci,Mo,yo,_o,Cs,wo,Po,So,Jc,Mf,Ah,Fi,es,bo,To,qi,Ln,tr,Pt,yr,Eo,Xt,nl,hi,Pn,mh,gh,_r,il,Qn,an,Yt,sl,rl,Is,vh,xh,Mh,yh,Bn,ni,ui,ol,al,ts,ll,cl,Co,Io,Do,Ro,hl,ul,dl,fl,pl,Al,ml,gl,vl,Lo,xl,Ml,yl,_l,wl,Pl,Sl,bl,Tl,El,Cl,Il,Dl,Rl,Ll,Nl,Ol,zl,Bl,Ul,No,Fl,ms,gs,Ia,Kc,$c,eh,th,yf,_h,Oo,wr,_f,Gl,wf,Gi,Ct,fn,Qr,dt,Da,Pf,Sf,bf,Tf,wh,Ef,Cf,Ph,Sh,bh,Th,Eh,Nn,nr,wA,ad,sr,Lf,ii,rn,ld,Zr,vs,Vl,Ee,pn,F,Sc,cd,He,bc,hd,ud,qe,Fs,Fa,kA,rr,VA,Ec,Zt,ct,Ga,Bt,Jr,ka,je,Gs,Hn,HA,WA,ji,ea,Tn,dd,fd,Yn,Kr,jA,pd,ks,xi,ta,Br,XA,ZA,Ad,md,gd,vd,YA,Vs,Cc,Ic,Dc,Nt,jt,QA,or,Nf,Wn,us,Ce,on,$r,eo,jn,Mi,Lc,yi,Hs,Ws,xd,Nc,Oc,zc,Bc,Uc,Fc,to,An,_i,Xn,na,js,Xs,Zs,Xi,Zi,ds,Ur,ia,sa,fs,qA,kt,ra,JA,zt,ar,lr,Ye,KA,Fr,kc,Mn,$A,Rn,Vc,Ys,En,Gr,$n,oa,aa,pt,cr,dn,hr,Hc,em,tm,Zn,nm,yn,wi,Wc,la,ca,xs,St,yd,ps,ha,_d,ua,da,fa,wd,Pd,Sd,pa,Aa,ma,jc,ga,bd,va,Je,kr,Td,Ed,Cd,Vr,Ma,Xc,Id,Zc,no,ur,dr,Dd,sm,io,bi,Qs,Rd,ya,Ld,rm,Hr,Wr,so,As,om,_a,Ji,Nd,Va,fr,Ha,Wa,Od,jr,wa,Yc,zd,Ms,Bd,Ud,ro,oo,pr,Fd,nh,Sa,ba,ys,ao,_s,Ti,lo,co,zn,ho,Ki,Cn,Ei,ja,Ci,ws,si,ri,Ii,ki,lm,cm,It,Ar,_n,mn,Xa,Za,oi,Ya,Qa,qa,Ja,wn,Di,uo,Ri,Ka,Li,Ni,$i,fo,ti,$a,zf,ai,Pi,ih,mr,qs,el,po,Ps,Ao,Qc,Xd,Zd,gr,Ta,Ea,ei,mo,Yi,Yd,Qd,Wt,sh,go,rh,Oi,zi,oh,Ss,Bi,qc,vo,Js,Ks,vr,tl,xo,Lh,gm,Nh,vm,xm,Mm,ym,_m,wm,Pm,Ca,ah,xt,sy,lh,zh=Gt(()=>{qd=0,ch=1,Jd=2,bs=1,Kd=2,xr=3,li=0,Kt=1,Ut=2,Ui=0,Mr=1,Ts=2,hh=3,uh=4,$d=5,Es=100,ef=101,tf=102,nf=103,sf=104,rf=200,of=201,af=202,lf=203,dh=204,fh=205,cf=206,hf=207,uf=208,df=209,ff=210,pf=211,Af=212,mf=213,gf=214,Ra=0,La=1,Na=2,er=3,Oa=4,za=5,Ba=6,Ua=7,ph=0,vf=1,xf=2,ci=0,Mo=1,yo=2,_o=3,Cs=4,wo=5,Po=6,So=7,Jc="attached",Mf="detached",Ah=300,Fi=301,es=302,bo=303,To=304,qi=1e3,Ln=1001,tr=1002,Pt=1003,yr=1004,Eo=1005,Xt=1006,nl=1007,hi=1008,Pn=1009,mh=1010,gh=1011,_r=1012,il=1013,Qn=1014,an=1015,Yt=1016,sl=1017,rl=1018,Is=1020,vh=35902,xh=35899,Mh=1021,yh=1022,Bn=1023,ni=1026,ui=1027,ol=1028,al=1029,ts=1030,ll=1031,cl=1033,Co=33776,Io=33777,Do=33778,Ro=33779,hl=35840,ul=35841,dl=35842,fl=35843,pl=36196,Al=37492,ml=37496,gl=37488,vl=37489,Lo=37490,xl=37491,Ml=37808,yl=37809,_l=37810,wl=37811,Pl=37812,Sl=37813,bl=37814,Tl=37815,El=37816,Cl=37817,Il=37818,Dl=37819,Rl=37820,Ll=37821,Nl=36492,Ol=36494,zl=36495,Bl=36283,Ul=36284,No=36285,Fl=36286,ms=2300,gs=2301,Ia=2302,Kc=2303,$c=2400,eh=2401,th=2402,yf=2500,_h=0,Oo=1,wr=2,_f=3200,Gl=0,wf=1,Gi="",Ct="srgb",fn="srgb-linear",Qr="linear",dt="srgb",Da=7680,Pf=519,Sf=512,bf=513,Tf=514,wh=515,Ef=516,Cf=517,Ph=518,Sh=519,bh=35044,Th=35048,Eh="300 es",Nn=2e3,nr=2001;wA={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(wA.Float16Array=Float16Array);ad={},sr=null;Lf={[Ra]:Ra,[Na]:Ba,[Oa]:Oa,[er]:za,[La]:La,[Ba]:Na,[Ua]:Ua,[za]:er},ii=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=1234567,Zr=Math.PI/180,vs=180/Math.PI;Vl={DEG2RAD:Zr,RAD2DEG:vs,generateUUID:di,clamp:et,euclideanModulo:Ch,mapLinear:SA,inverseLerp:bA,lerp:Yr,damp:TA,pingpong:EA,smoothstep:CA,smootherstep:IA,randInt:DA,randFloat:RA,randFloatSpread:LA,seededRandom:NA,degToRad:OA,radToDeg:zA,isPowerOfTwo:BA,ceilPowerOfTwo:UA,floorPowerOfTwo:zo,setQuaternionFromProperEuler:FA,normalize:Dh,denormalize:Ih},Ee=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},pn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],f=r[o+1],g=r[o+2],M=r[o+3];if(u!==M||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*M;p<0&&(d=-d,f=-f,g=-g,M=-M,p=-p);let A=1-a;if(p<.9995){let x=Math.acos(p),T=Math.sin(x);A=Math.sin(A*x)/T,a=Math.sin(a*x)/T,l=l*A+d*a,c=c*A+f*a,h=h*A+g*a,u=u*A+M*a}else{l=l*A+d*a,c=c*A+f*a,h=h*A+g*a,u=u*A+M*a;let x=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=x,c*=x,h*=x,u*=x}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+h*u+l*f-c*d,e[t+1]=l*g+h*d+c*u-a*f,e[t+2]=c*g+h*f+a*d-l*u,e[t+3]=h*g-a*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-s)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sc.copy(this).projectOnVector(e),this.sub(Sc)}reflect(e){return this.sub(Sc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sc=new F,cd=new pn,He=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],M=s[0],p=s[3],A=s[6],x=s[1],T=s[4],P=s[7],C=s[2],w=s[5],m=s[8];return r[0]=o*M+a*x+l*C,r[3]=o*p+a*T+l*w,r[6]=o*A+a*P+l*m,r[1]=c*M+h*x+u*C,r[4]=c*p+h*T+u*w,r[7]=c*A+h*P+u*m,r[2]=d*M+f*x+g*C,r[5]=d*p+f*T+g*w,r[8]=d*A+f*P+g*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,d=a*l-h*r,f=c*r-o*l,g=t*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let M=1/g;return e[0]=u*M,e[1]=(s*c-h*n)*M,e[2]=(a*n-s*o)*M,e[3]=d*M,e[4]=(h*t-s*l)*M,e[5]=(s*r-a*t)*M,e[6]=f*M,e[7]=(n*l-c*t)*M,e[8]=(o*t-n*r)*M,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return On("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(bc.makeScale(e,t)),this}rotate(e){return On("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(bc.makeRotation(-e)),this}translate(e,t){return On("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(bc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},bc=new He,hd=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ud=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);qe=GA();Fa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=ir("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ir("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Si(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},kA=0,rr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:kA++}),this.uuid=di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Tc(s[o].image)):r.push(Tc(s[o]))}else r=Tc(s);n.url=r}return t||(e.images[this.uuid]=n),n}};VA=0,Ec=new F,Zt=class i extends ii{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ln,s=Ln,r=Xt,o=hi,a=Bn,l=Pn,c=i.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:VA++}),this.uuid=di(),this.name="",this.source=new rr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ec).x}get height(){return this.source.getSize(Ec).y}get depth(){return this.source.getSize(Ec).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ah)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qi:e.x=e.x-Math.floor(e.x);break;case Ln:e.x=e.x<0?0:1;break;case tr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qi:e.y=e.y-Math.floor(e.y);break;case Ln:e.y=e.y<0?0:1;break;case tr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null;Zt.DEFAULT_MAPPING=Ah;Zt.DEFAULT_ANISOTROPY=1;ct=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=et(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],M=l[2],p=l[6],A=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-M)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+M)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+A-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,P=(f+1)/2,C=(A+1)/2,w=(h+d)/4,m=(u+M)/4,v=(g+p)/4;return T>P&&T>C?T<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(T),s=w/n,r=m/n):P>C?P<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),n=w/s,r=v/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=m/r,s=v/r),this.set(n,s,r,t),this}let x=Math.sqrt((p-g)*(p-g)+(u-M)*(u-M)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(u-M)/x,this.z=(d-h)/x,this.w=Math.acos((c+f+A-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ga=class extends ii{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Zt({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new rr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bt=class extends Ga{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jr=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ka=class extends Zt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Ln,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},je=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,c,h,u,d,f,g,M,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,M,p)}set(e,t,n,s,r,o,a,l,c,h,u,d,f,g,M,p){let A=this.elements;return A[0]=e,A[4]=t,A[8]=n,A[12]=s,A[1]=r,A[5]=o,A[9]=a,A[13]=l,A[2]=c,A[6]=h,A[10]=u,A[14]=d,A[3]=f,A[7]=g,A[11]=M,A[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Gs.setFromMatrixColumn(e,0).length(),r=1/Gs.setFromMatrixColumn(e,1).length(),o=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,M=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+g*c,t[5]=d-M*c,t[9]=-a*l,t[2]=M-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,g=c*h,M=c*u;t[0]=d+M*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=M+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,g=c*h,M=c*u;t[0]=d-M*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=M-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,M=a*u;t[0]=l*h,t[4]=g*c-f,t[8]=d*c+M,t[1]=l*u,t[5]=M*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=M-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+g,t[10]=d-M*u}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,M=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+M,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=M*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(HA,e,WA)}lookAt(e,t,n){let s=this.elements;return Tn.subVectors(e,t),Tn.lengthSq()===0&&(Tn.z=1),Tn.normalize(),ji.crossVectors(n,Tn),ji.lengthSq()===0&&(Math.abs(n.z)===1?Tn.x+=1e-4:Tn.z+=1e-4,Tn.normalize(),ji.crossVectors(n,Tn)),ji.normalize(),ea.crossVectors(Tn,ji),s[0]=ji.x,s[4]=ea.x,s[8]=Tn.x,s[1]=ji.y,s[5]=ea.y,s[9]=Tn.y,s[2]=ji.z,s[6]=ea.z,s[10]=Tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],M=n[6],p=n[10],A=n[14],x=n[3],T=n[7],P=n[11],C=n[15],w=s[0],m=s[4],v=s[8],R=s[12],D=s[1],k=s[5],V=s[9],U=s[13],H=s[2],X=s[6],$=s[10],S=s[14],N=s[3],O=s[7],b=s[11],E=s[15];return r[0]=o*w+a*D+l*H+c*N,r[4]=o*m+a*k+l*X+c*O,r[8]=o*v+a*V+l*$+c*b,r[12]=o*R+a*U+l*S+c*E,r[1]=h*w+u*D+d*H+f*N,r[5]=h*m+u*k+d*X+f*O,r[9]=h*v+u*V+d*$+f*b,r[13]=h*R+u*U+d*S+f*E,r[2]=g*w+M*D+p*H+A*N,r[6]=g*m+M*k+p*X+A*O,r[10]=g*v+M*V+p*$+A*b,r[14]=g*R+M*U+p*S+A*E,r[3]=x*w+T*D+P*H+C*N,r[7]=x*m+T*k+P*X+C*O,r[11]=x*v+T*V+P*$+C*b,r[15]=x*R+T*U+P*S+C*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],M=e[7],p=e[11],A=e[15],x=l*f-c*d,T=a*f-c*u,P=a*d-l*u,C=o*f-c*h,w=o*d-l*h,m=o*u-a*h;return t*(M*x-p*T+A*P)-n*(g*x-p*C+A*w)+s*(g*T-M*C+A*m)-r*(g*P-M*w+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],M=e[13],p=e[14],A=e[15],x=t*a-n*o,T=t*l-s*o,P=t*c-r*o,C=n*l-s*a,w=n*c-r*a,m=s*c-r*l,v=h*M-u*g,R=h*p-d*g,D=h*A-f*g,k=u*p-d*M,V=u*A-f*M,U=d*A-f*p,H=x*U-T*V+P*k+C*D-w*R+m*v;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/H;return e[0]=(a*U-l*V+c*k)*X,e[1]=(s*V-n*U-r*k)*X,e[2]=(M*m-p*w+A*C)*X,e[3]=(d*w-u*m-f*C)*X,e[4]=(l*D-o*U-c*R)*X,e[5]=(t*U-s*D+r*R)*X,e[6]=(p*P-g*m-A*T)*X,e[7]=(h*m-d*P+f*T)*X,e[8]=(o*V-a*D+c*v)*X,e[9]=(n*D-t*V-r*v)*X,e[10]=(g*w-M*P+A*x)*X,e[11]=(u*P-h*w-f*x)*X,e[12]=(a*R-o*k-l*v)*X,e[13]=(t*k-n*R+s*v)*X,e[14]=(M*T-g*C-p*x)*X,e[15]=(h*C-u*T+d*x)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,d=r*c,f=r*h,g=r*u,M=o*h,p=o*u,A=a*u,x=l*c,T=l*h,P=l*u,C=n.x,w=n.y,m=n.z;return s[0]=(1-(M+A))*C,s[1]=(f+P)*C,s[2]=(g-T)*C,s[3]=0,s[4]=(f-P)*w,s[5]=(1-(d+A))*w,s[6]=(p+x)*w,s[7]=0,s[8]=(g+T)*m,s[9]=(p-x)*m,s[10]=(1-(d+M))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),l=Gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Hn.copy(this);let c=1/o,h=1/a,u=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=u,Hn.elements[9]*=u,Hn.elements[10]*=u,t.setFromRotationMatrix(Hn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),g,M;if(l)g=r/(o-r),M=o*r/(o-r);else if(a===Nn)g=-(o+r)/(o-r),M=-2*o*r/(o-r);else if(a===nr)g=-o/(o-r),M=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=Nn,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),g,M;if(l)g=1/(o-r),M=o/(o-r);else if(a===Nn)g=-2/(o-r),M=-(o+r)/(o-r);else if(a===nr)g=-1/(o-r),M=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=M,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Gs=new F,Hn=new je,HA=new F(0,0,0),WA=new F(1,1,1),ji=new F,ea=new F,Tn=new F,dd=new je,fd=new pn,Yn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return dd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(dd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return fd.setFromEuler(this),this.setFromQuaternion(fd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";Kr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},jA=0,pd=new F,ks=new pn,xi=new je,ta=new F,Br=new F,XA=new F,ZA=new pn,Ad=new F(1,0,0),md=new F(0,1,0),gd=new F(0,0,1),vd={type:"added"},YA={type:"removed"},Vs={type:"childadded",child:null},Cc={type:"childremoved",child:null},Ic=!0,Dc=!0,Nt=class i extends ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jA++}),this.uuid=di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new F,t=new Yn,n=new pn,s=new F(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new je},normalMatrix:{value:new He}}),this.matrix=new je,this.matrixWorld=new je,this.matrixAutoUpdate=Ic,this.matrixWorldAutoUpdate=Dc,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(md,e)}rotateZ(e){return this.rotateOnAxis(gd,e)}translateOnAxis(e,t){return pd.copy(e).applyQuaternion(this.quaternion),this.position.add(pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(md,e)}translateZ(e){return this.translateOnAxis(gd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ta.copy(e):ta.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(Br,ta,this.up):xi.lookAt(ta,Br,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(xi),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(vd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(YA),Cc.child=e,this.dispatchEvent(Cc),Cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(vd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,e,XA),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,ZA,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic}static set DEFAULT_MATRIX_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ic=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){On('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Dc=e}};Nt.DEFAULT_UP=new F(0,1,0);jt=class extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}},QA={type:"move"},or=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let M of e.hand.values()){let p=t.getJointPose(M,n),A=this._getHandJoint(c,M);p!==null&&(A.matrix.fromArray(p.transform.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale),A.matrixWorldNeedsUpdate=!0,A.jointRadius=p.radius),A.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(QA)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new jt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Nf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},us={h:0,s:0,l:0};Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,qe.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=qe.workingColorSpace){if(e=Ch(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rc(o,r,e+1/3),this.g=Rc(o,r,e),this.b=Rc(o,r,e-1/3)}return qe.colorSpaceToWorking(this,s),this}setStyle(e,t=Ct){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let n=Nf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=$s(e.r),this.g=$s(e.g),this.b=$s(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return qe.workingToColorSpace(on.copy(this),e),Math.round(et(on.r*255,0,255))*65536+Math.round(et(on.g*255,0,255))*256+Math.round(et(on.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=qe.workingColorSpace){qe.workingToColorSpace(on.copy(this),t);let n=on.r,s=on.g,r=on.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=qe.workingColorSpace){return qe.workingToColorSpace(on.copy(this),t),e.r=on.r,e.g=on.g,e.b=on.b,e}getStyle(e=Ct){qe.workingToColorSpace(on.copy(this),e);let t=on.r,n=on.g,s=on.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(us),Wn.s===0&&(Wn.h=us.h),us.s===0&&(us.h=Wn.h);let n=Yr(Wn.h,us.h,t),s=Yr(Wn.s,us.s,t),r=Yr(Wn.l,us.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},on=new Ce;Ce.NAMES=Nf;$r=class i{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Ce(e),this.near=t,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},eo=class extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new F,Mi=new F,Lc=new F,yi=new F,Hs=new F,Ws=new F,xd=new F,Nc=new F,Oc=new F,zc=new F,Bc=new ct,Uc=new ct,Fc=new ct,to=class i{constructor(e=new F,t=new F,n=new F){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),jn.subVectors(e,t),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){jn.subVectors(s,t),Mi.subVectors(n,t),Lc.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(Mi),l=jn.dot(Lc),c=Mi.dot(Mi),h=Mi.dot(Lc),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-a*h)*d,g=(o*h-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,yi)===null?!1:yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(o,yi.y),l.addScaledVector(a,yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Bc.setScalar(0),Uc.setScalar(0),Fc.setScalar(0),Bc.fromBufferAttribute(e,t),Uc.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Bc,r.x),o.addScaledVector(Uc,r.y),o.addScaledVector(Fc,r.z),o}static isFrontFacing(e,t,n,s){return jn.subVectors(n,t),Mi.subVectors(e,t),jn.cross(Mi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Mi.subVectors(this.a,this.b),jn.cross(Mi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Hs.subVectors(s,n),Ws.subVectors(r,n),Nc.subVectors(e,n);let l=Hs.dot(Nc),c=Ws.dot(Nc);if(l<=0&&c<=0)return t.copy(n);Oc.subVectors(e,s);let h=Hs.dot(Oc),u=Ws.dot(Oc);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Hs,o);zc.subVectors(e,r);let f=Hs.dot(zc),g=Ws.dot(zc);if(g>=0&&f<=g)return t.copy(r);let M=f*c-l*g;if(M<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ws,a);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return xd.subVectors(r,s),a=(u-h)/(u-h+(f-g)),t.copy(s).addScaledVector(xd,a);let A=1/(p+M+d);return o=M*A,a=d*A,t.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},An=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Xn):Xn.fromBufferAttribute(r,o),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),na.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),na.copy(n.boundingBox)),na.applyMatrix4(e.matrixWorld),this.union(na)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ur),ia.subVectors(this.max,Ur),js.subVectors(e.a,Ur),Xs.subVectors(e.b,Ur),Zs.subVectors(e.c,Ur),!Gc(qA,js,Xs,Zs,ia)))return!1;Xi.subVectors(Xs,js),Zi.subVectors(Zs,Xs),ds.subVectors(js,Zs);let t=[0,-Xi.z,Xi.y,0,-Zi.z,Zi.y,0,-ds.z,ds.y,Xi.z,0,-Xi.x,Zi.z,0,-Zi.x,ds.z,0,-ds.x,-Xi.y,Xi.x,0,-Zi.y,Zi.x,0,-ds.y,ds.x,0];return Gc(t,js,Xs,Zs,ia)?(sa.crossVectors(Xi,Zi),t=[sa.x,sa.y,sa.z],Gc(t,js,Xs,Zs,ia)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new F,new F,new F,new F,new F,new F,new F,new F],Xn=new F,na=new An,js=new F,Xs=new F,Zs=new F,Xi=new F,Zi=new F,ds=new F,Ur=new F,ia=new F,sa=new F,fs=new F,qA=[1,0,0,0,1,0,0,0,1];kt=new F,ra=new Ee,JA=0,zt=class extends ii{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:JA++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bh,this.updateRanges=[],this.gpuType=an,this.version=0,this._normalizationScale=e!==void 0?kl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ra.fromBufferAttribute(this,t),ra.applyMatrix3(e),this.setXY(t,ra.x,ra.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ih(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dh(e,this.array)}},ar=class extends zt{constructor(e,t,n){super(new Uint16Array(e),t,n)}},lr=class extends zt{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ye=class extends zt{constructor(e,t,n){super(new Float32Array(e),t,n)}},KA=new An,Fr=new F,kc=new F,Mn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):KA.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Fr.subVectors(e,this.center);let t=Fr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Fr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Fr.copy(e.center).add(kc)),this.expandByPoint(Fr.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$A=0,Rn=new je,Vc=new Nt,Ys=new F,En=new An,Gr=new An,$n=new F,oa=new F,aa=new F,pt=class i extends ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$A++}),this.uuid=di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_A(e)?lr:ar)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Rn.makeRotationFromQuaternion(e),this.applyMatrix4(Rn),this}rotateX(e){return Rn.makeRotationX(e),this.applyMatrix4(Rn),this}rotateY(e){return Rn.makeRotationY(e),this.applyMatrix4(Rn),this}rotateZ(e){return Rn.makeRotationZ(e),this.applyMatrix4(Rn),this}translate(e,t,n){return Rn.makeTranslation(e,t,n),this.applyMatrix4(Rn),this}scale(e,t,n){return Rn.makeScale(e,t,n),this.applyMatrix4(Rn),this}lookAt(e){return Vc.lookAt(e),Vc.updateMatrix(),this.applyMatrix4(Vc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ys).negate(),this.translate(Ys.x,Ys.y,Ys.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(oa.addVectors(this.boundingBox.min,En.min),aa.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(oa),this.boundingBox.expandByPoint(aa)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Mn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(oa.addVectors(En.min,Gr.min),aa.addVectors(En.max,Gr.max),En.expandByPoint(oa),En.expandByPoint(aa)):(En.expandByPoint(Gr.min),En.expandByPoint(Gr.max))}En.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$n.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($n));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$n.fromBufferAttribute(a,c),l&&(Ys.fromBufferAttribute(e,c),$n.add(Ys)),s=Math.max(s,n.distanceToSquared($n))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new zt(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new F,l[R]=new F;let h=new F,u=new F,d=new F,f=new Ee,g=new Ee,M=new Ee,p=new F,A=new F;function x(R,D,k){c[R]=c[D]=c[k]=1,h.fromBufferAttribute(n,R),u.fromBufferAttribute(n,D),d.fromBufferAttribute(n,k),f.fromBufferAttribute(r,R),g.fromBufferAttribute(r,D),M.fromBufferAttribute(r,k),u.sub(h),d.sub(h),g.sub(f),M.sub(f);let V=1/(g.x*M.y-M.x*g.y);isFinite(V)&&(p.copy(u).multiplyScalar(M.y).addScaledVector(d,-g.y).multiplyScalar(V),A.copy(d).multiplyScalar(g.x).addScaledVector(u,-M.x).multiplyScalar(V),a[R].add(p),a[D].add(p),a[k].add(p),l[R].add(A),l[D].add(A),l[k].add(A))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let R=0,D=T.length;R<D;++R){let k=T[R],V=k.start,U=k.count;for(let H=V,X=Math.min(e.count,V+U);H<X;H+=3)x(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let P=new F,C=new F,w=new F,m=new F;function v(R){w.fromBufferAttribute(s,R),m.copy(w);let D=a[R];P.copy(D),P.sub(w.multiplyScalar(w.dot(D))).normalize(),P.lengthSq()===0&&(Math.abs(m.x)<.9?P.set(1,0,0):P.set(0,1,0),P.crossVectors(m,P).normalize()),C.crossVectors(m,D);let V=C.dot(l[R])<0?-1:1;o.setXYZW(R,P.x,P.y,P.z,V)}for(let R=0,D=n.count;R<D;++R)c[R]&&v(R);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new zt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,h=new F,u=new F;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),M=e.getX(d+1),p=e.getX(d+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,M),o.fromBufferAttribute(t,p),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,M),c.fromBufferAttribute(n,p),a.add(h),l.add(h),c.add(h),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(M,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$n.fromBufferAttribute(e,t),$n.normalize(),e.setXYZ(t,$n.x,$n.y,$n.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let M=0,p=l.length;M<p;M++){a.isInterleavedBufferAttribute?f=l[M]*a.data.stride+a.offset:f=l[M]*h;for(let A=0;A<h;A++)d[g++]=c[f++]}return new zt(d,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},cr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bh,this.updateRanges=[],this.version=0,this.uuid=di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Md(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};dn=new F,hr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?kl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){qr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new zt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ih(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dh(e,this.data.array)}},Hc=new F,em=new F,tm=new He,Zn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Hc.subVectors(n,t).cross(em.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Hc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||tm.getNormalMatrix(e),s=this.coplanarPoint(Hc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},nm=0,yn=class extends ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=di(),this.name="",this.type="Material",this.blending=Mr,this.side=li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=dh,this.blendDst=fh,this.blendEquation=Es,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Da,this.stencilZFail=Da,this.stencilZPass=Da,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Oe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Zn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ee().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ee().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},wi=new F,Wc=new F,la=new F,ca=new F,xs=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Wc.copy(e).add(t).multiplyScalar(.5),la.copy(t).sub(e).normalize(),ca.copy(this.origin).sub(Wc);let r=e.distanceTo(t)*.5,o=-this.direction.dot(la),a=ca.dot(this.direction),l=-ca.dot(la),c=ca.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*l-a,d=o*a-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let M=1/h;u*=M,d*=M,f=u*(u+o*d+2*a)+d*(o*u+d+2*l)+c}else d=r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-o*r+a)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(o*r+a)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Wc).addScaledVector(la,d),f}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,d=e.y-o.y,f=e.z-o.z,g=t.x-o.x,M=t.y-o.y,p=t.z-o.z,A=n.x-o.x,x=n.y-o.y,T=n.z-o.z,P=Math.abs(l),C=Math.abs(c),w=Math.abs(h),m,v,R,D,k,V,U,H,X,$,S,N;if(P>=C&&P>=w?(R=l,V=u,X=g,N=A,l>=0?(m=c,v=h,D=d,k=f,U=M,H=p,$=x,S=T):(m=h,v=c,D=f,k=d,U=p,H=M,$=T,S=x)):C>=w?(R=c,V=d,X=M,N=x,c>=0?(m=h,v=l,D=f,k=u,U=p,H=g,$=T,S=A):(m=l,v=h,D=u,k=f,U=g,H=p,$=A,S=T)):(R=h,V=f,X=p,N=T,h>=0?(m=l,v=c,D=u,k=d,U=g,H=M,$=A,S=x):(m=c,v=l,D=d,k=u,U=M,H=g,$=x,S=A)),R===0)return null;let O=m/R,b=v/R,E=1/R,Y=D-O*V,K=k-b*V,B=U-O*X,Q=H-b*X,ne=$-O*N,re=S-b*N,se=ne*Q-re*B,be=Y*re-K*ne,Xe=B*K-Q*Y;if(s){if(se<0||be<0||Xe<0)return null}else if((se<0||be<0||Xe<0)&&(se>0||be>0||Xe>0))return null;let we=se+be+Xe;if(we===0)return null;let Be=E*(se*V+be*X+Xe*N);return(we>0?Be<0:Be>0)?null:this.at(Be/we,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},St=class extends yn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},yd=new je,ps=new xs,ha=new Mn,_d=new F,ua=new F,da=new F,fa=new F,wd=new F,Pd=new F,Sd=new F,pa=new Ee,Aa=new Ee,ma=new Ee,jc=new ct,ga=new ct,bd=new F,va=new F,Je=class extends Nt{constructor(e=new pt,t=new St){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ga.setScalar(0);for(let c=0,h=o.length;c<h;c++){let u=l[c];u!==0&&(jc.fromBufferAttribute(o[c],t),a?ga.addScaledVector(jc,u):ga.addScaledVector(jc.sub(n),u))}n.add(ga)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ps.copy(e.ray).recast(e.near),!(ha.containsPoint(ps.origin)===!1&&(ps.intersectSphere(ha,_d)===null||ps.origin.distanceToSquared(_d)>(e.far-e.near)**2))&&(yd.copy(r).invert(),ps.copy(e.ray).applyMatrix4(yd),!(n.boundingBox!==null&&ps.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ps)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){let p=d[g],A=o[p.materialIndex],x=Math.max(p.start,f.start),T=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let P=x,C=T;P<C;P+=3){let w=a.getX(P),m=a.getX(P+1),v=a.getX(P+2);s=xa(this,A,e,n,c,h,u,w,m,v),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(a.count,f.start+f.count);for(let p=g,A=M;p<A;p+=3){let x=a.getX(p),T=a.getX(p+1),P=a.getX(p+2);s=xa(this,o,e,n,c,h,u,x,T,P),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,M=d.length;g<M;g++){let p=d[g],A=o[p.materialIndex],x=Math.max(p.start,f.start),T=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let P=x,C=T;P<C;P+=3){let w=P,m=P+1,v=P+2;s=xa(this,A,e,n,c,h,u,w,m,v),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,f.start),M=Math.min(l.count,f.start+f.count);for(let p=g,A=M;p<A;p+=3){let x=p,T=p+1,P=p+2;s=xa(this,o,e,n,c,h,u,x,T,P),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};kr=new ct,Td=new ct,Ed=new ct,Cd=new ct,Vr=new ct,Ma=new F,Xc=new Mn,Id=new je,Zc=new xs,no=class extends Je{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Jc,this.bindMatrix=new je,this.bindMatrixInverse=new je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingBox.expandByPoint(Ma)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Mn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Ma),this.boundingSphere.expandByPoint(Ma)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Xc.copy(this.boundingSphere),Xc.applyMatrix4(s),e.ray.intersectsSphere(Xc)!==!1&&(Id.copy(s).invert(),Zc.copy(e.ray).applyMatrix4(Id),!(this.boundingBox!==null&&Zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Zc)))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e==="position"?this.applyBoneTransform(t,n):(e==="normal"||e==="tangent")&&(Vr.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,Vr),n.x=Vr.x,n.y=Vr.y,n.z=Vr.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ct,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Jc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Mf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Oe("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Td.fromBufferAttribute(s.attributes.skinIndex,e),Ed.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(kr.copy(t),t.set(0,0,0,0)):(kr.set(t.x,t.y,t.z,1),t.set(0,0,0)),kr.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){let o=Ed.getComponent(r);if(o!==0){let a=Td.getComponent(r);Cd.copy(kr).applyMatrix4(n.boneInverses[a]).applyMatrix4(n.bones[a].matrixWorld),t.addScaledVector(Cd,o)}}return t.isVector4&&(t.w=kr.w),t.applyMatrix4(this.bindMatrixInverse)}},ur=class extends Nt{constructor(){super(),this.isBone=!0,this.type="Bone"}},dr=class extends Zt{constructor(e=null,t=1,n=1,s,r,o,a,l,c=Pt,h=Pt,u,d){super(null,o,a,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Dd=new je,sm=new je,io=class i{constructor(e=[],t=[]){this.uuid=di(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Oe("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:sm;Dd.multiplyMatrices(a,t[r]),Dd.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new dr(t,e,e,Bn,an);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(Oe("Skeleton: No bone found with UUID:",r),o=new ur),this.bones.push(o),this.boneInverses.push(new je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},bi=class extends zt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new je,Rd=new je,ya=[],Ld=new An,rm=new je,Hr=new Je,Wr=new Mn,so=class extends Je{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new bi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Ld.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Ld)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Mn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Wr.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Hr.geometry=this.geometry,Hr.material=this.material,Hr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(n),e.ray.intersectsSphere(Wr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Qs),Rd.multiplyMatrices(n,Qs),Hr.matrixWorld=Rd,Hr.raycast(e,ya);for(let o=0,a=ya.length;o<a;o++){let l=ya[o];l.instanceId=r,l.object=this,t.push(l)}ya.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new bi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new dr(new Float32Array(s*this.count),s,this.count,ol,an));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},As=new Mn,om=new Ee(.5,.5),_a=new F,Ji=class{constructor(e=new Zn,t=new Zn,n=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Nn,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],M=r[9],p=r[10],A=r[11],x=r[12],T=r[13],P=r[14],C=r[15];if(s[0].setComponents(c-o,f-h,A-g,C-x).normalize(),s[1].setComponents(c+o,f+h,A+g,C+x).normalize(),s[2].setComponents(c+a,f+u,A+M,C+T).normalize(),s[3].setComponents(c-a,f-u,A-M,C-T).normalize(),n)s[4].setComponents(l,d,p,P).normalize(),s[5].setComponents(c-l,f-d,A-p,C-P).normalize();else if(s[4].setComponents(c-l,f-d,A-p,C-P).normalize(),t===Nn)s[5].setComponents(c+l,f+d,A+p,C+P).normalize();else if(t===nr)s[5].setComponents(l,d,p,P).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),As.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(e){As.center.set(0,0,0);let t=om.distanceTo(e.center);return As.radius=.7071067811865476+t,As.applyMatrix4(e.matrixWorld),this.intersectsSphere(As)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(_a.x=s.normal.x>0?e.max.x:e.min.x,_a.y=s.normal.y>0?e.max.y:e.min.y,_a.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_a)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Nd=new je,Va=class i{constructor(){this.coordinateSystem=Nn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Nd.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ji),n[s].setFromProjectionMatrix(Nd,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ji),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}},fr=class extends yn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ha=new F,Wa=new F,Od=new je,jr=new xs,wa=new Mn,Yc=new F,zd=new F,Ms=class extends Nt{constructor(e=new pt,t=new fr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Ha.fromBufferAttribute(t,s-1),Wa.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Ha.distanceTo(Wa);e.setAttribute("lineDistance",new Ye(n,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wa.copy(n.boundingSphere),wa.applyMatrix4(s),wa.radius+=r,e.ray.intersectsSphere(wa)===!1)return;Od.copy(s).invert(),jr.copy(e.ray).applyMatrix4(Od);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let f=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let M=f,p=g-1;M<p;M+=c){let A=h.getX(M),x=h.getX(M+1),T=Pa(this,e,jr,l,A,x,M);T&&t.push(T)}if(this.isLineLoop){let M=h.getX(g-1),p=h.getX(f),A=Pa(this,e,jr,l,M,p,g-1);A&&t.push(A)}}else{let f=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let M=f,p=g-1;M<p;M+=c){let A=Pa(this,e,jr,l,M,M+1,M);A&&t.push(A)}if(this.isLineLoop){let M=Pa(this,e,jr,l,g-1,f,g-1);M&&t.push(M)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};Bd=new F,Ud=new F,ro=class extends Ms{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Bd.fromBufferAttribute(t,s),Ud.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Bd.distanceTo(Ud);e.setAttribute("lineDistance",new Ye(n,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},oo=class extends Ms{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},pr=class extends yn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fd=new je,nh=new xs,Sa=new Mn,ba=new F,ys=class extends Nt{constructor(e=new pt,t=new pr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sa.copy(n.boundingSphere),Sa.applyMatrix4(s),Sa.radius+=r,e.ray.intersectsSphere(Sa)===!1)return;Fd.copy(s).invert(),nh.copy(e.ray).applyMatrix4(Fd);let a=r/s.getMaxScaleOnAxis(),l=a*a,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,M=f;g<M;g++){let p=c.getX(g);ba.fromBufferAttribute(u,p),Gd(ba,p,l,s,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(u.count,o.start+o.count);for(let g=d,M=f;g<M;g++)ba.fromBufferAttribute(u,g),Gd(ba,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};ao=class extends Zt{constructor(e=[],t=Fi,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_s=class extends Zt{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ti=class extends Zt{constructor(e,t,n=Qn,s,r,o,a=Pt,l=Pt,c,h=ni,u=1){if(h!==ni&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new rr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},lo=class extends Ti{constructor(e,t=Qn,n=Fi,s,r,o=Pt,a=Pt,l,c=ni){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},co=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},zn=class i extends pt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2));function g(M,p,A,x,T,P,C,w,m,v,R){let D=P/m,k=C/v,V=P/2,U=C/2,H=w/2,X=m+1,$=v+1,S=0,N=0,O=new F;for(let b=0;b<$;b++){let E=b*k-U;for(let Y=0;Y<X;Y++){let K=Y*D-V;O[M]=K*x,O[p]=E*T,O[A]=H,c.push(O.x,O.y,O.z),O[M]=0,O[p]=0,O[A]=w>0?1:-1,h.push(O.x,O.y,O.z),u.push(Y/m),u.push(1-b/v),S+=1}}for(let b=0;b<v;b++)for(let E=0;E<m;E++){let Y=d+E+X*b,K=d+E+X*(b+1),B=d+(E+1)+X*(b+1),Q=d+(E+1)+X*b;l.push(Y,K,Q),l.push(K,B,Q),N+=6}a.addGroup(f,N,R),f+=N,d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},ho=class i extends pt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=n*2+r,M=s+1,p=new F,A=new F;for(let x=0;x<=g;x++){let T=0,P=0,C=0,w=0;if(x<=n){let R=x/n,D=R*Math.PI/2;P=-h-e*Math.cos(D),C=e*Math.sin(D),w=-e*Math.cos(D),T=R*u}else if(x<=n+r){let R=(x-n)/r;P=-h+R*t,C=e,w=0,T=u+R*d}else{let R=(x-n-r)/n,D=R*Math.PI/2;P=h+e*Math.sin(D),C=e*Math.cos(D),w=e*Math.sin(D),T=u+d+R*u}let m=Math.max(0,Math.min(1,T/f)),v=0;x===0?v=-.5/s:x===g&&(v=.5/s);for(let R=0;R<=s;R++){let D=R/s,k=D*Math.PI*2,V=Math.sin(k),U=Math.cos(k);A.x=-C*U,A.y=P,A.z=C*V,a.push(A.x,A.y,A.z),p.set(-C*U,w,C*V),p.normalize(),l.push(p.x,p.y,p.z),c.push(D+v,m)}if(x>0){let R=(x-1)*M;for(let D=0;D<s;D++){let k=R+D,V=R+D+1,U=x*M+D,H=x*M+D+1;o.push(k,V,U),o.push(V,H,U)}}}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Ki=class i extends pt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new F,h=new Ee;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("normal",new Ye(a,3)),this.setAttribute("uv",new Ye(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cn=class i extends pt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,M=[],p=n/2,A=0;x(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(h),this.setAttribute("position",new Ye(u,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(f,2));function x(){let P=new F,C=new F,w=0,m=(t-e)/n;for(let v=0;v<=r;v++){let R=[],D=v/r,k=D*(t-e)+e;for(let V=0;V<=s;V++){let U=V/s,H=U*l+a,X=Math.sin(H),$=Math.cos(H);C.x=k*X,C.y=-D*n+p,C.z=k*$,u.push(C.x,C.y,C.z),P.set(X,m,$).normalize(),d.push(P.x,P.y,P.z),f.push(U,1-D),R.push(g++)}M.push(R)}for(let v=0;v<s;v++)for(let R=0;R<r;R++){let D=M[R][v],k=M[R+1][v],V=M[R+1][v+1],U=M[R][v+1];(e>0||R!==0)&&(h.push(D,k,U),w+=3),(t>0||R!==r-1)&&(h.push(k,V,U),w+=3)}c.addGroup(A,w,0),A+=w}function T(P){let C=g,w=new Ee,m=new F,v=0,R=P===!0?e:t,D=P===!0?1:-1;for(let V=1;V<=s;V++)u.push(0,p*D,0),d.push(0,D,0),f.push(.5,.5),g++;let k=g;for(let V=0;V<=s;V++){let H=V/s*l+a,X=Math.cos(H),$=Math.sin(H);m.x=R*$,m.y=p*D,m.z=R*X,u.push(m.x,m.y,m.z),d.push(0,D,0),w.x=X*.5+.5,w.y=$*.5*D+.5,f.push(w.x,w.y),g++}for(let V=0;V<s;V++){let U=C+V,H=k+V;P===!0?h.push(H,H+1,U):h.push(H+1,H,U),v+=3}c.addGroup(A,v,P===!0?1:2),A+=v}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ei=class i extends Cn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ja=class i extends pt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];a(s),c(n),h(),this.setAttribute("position",new Ye(r,3)),this.setAttribute("normal",new Ye(r.slice(),3)),this.setAttribute("uv",new Ye(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let T=new F,P=new F,C=new F;for(let w=0;w<t.length;w+=3)f(t[w+0],T),f(t[w+1],P),f(t[w+2],C),l(T,P,C,x)}function l(x,T,P,C){let w=C+1,m=[];for(let v=0;v<=w;v++){m[v]=[];let R=x.clone().lerp(P,v/w),D=T.clone().lerp(P,v/w),k=w-v;for(let V=0;V<=k;V++)V===0&&v===w?m[v][V]=R:m[v][V]=R.clone().lerp(D,V/k)}for(let v=0;v<w;v++)for(let R=0;R<2*(w-v)-1;R++){let D=Math.floor(R/2);R%2===0?(d(m[v][D+1]),d(m[v+1][D]),d(m[v][D])):(d(m[v][D+1]),d(m[v+1][D+1]),d(m[v+1][D]))}}function c(x){let T=new F;for(let P=0;P<r.length;P+=3)T.x=r[P+0],T.y=r[P+1],T.z=r[P+2],T.normalize().multiplyScalar(x),r[P+0]=T.x,r[P+1]=T.y,r[P+2]=T.z}function h(){let x=new F;for(let T=0;T<r.length;T+=3){x.x=r[T+0],x.y=r[T+1],x.z=r[T+2];let P=p(x)/2/Math.PI+.5,C=A(x)/Math.PI+.5;o.push(P,1-C)}g(),u()}function u(){for(let x=0;x<o.length;x+=6){let T=o[x+0],P=o[x+2],C=o[x+4],w=Math.max(T,P,C),m=Math.min(T,P,C);w>.9&&m<.1&&(T<.2&&(o[x+0]+=1),P<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,T){let P=x*3;T.x=e[P+0],T.y=e[P+1],T.z=e[P+2]}function g(){let x=new F,T=new F,P=new F,C=new F,w=new Ee,m=new Ee,v=new Ee;for(let R=0,D=0;R<r.length;R+=9,D+=6){x.set(r[R+0],r[R+1],r[R+2]),T.set(r[R+3],r[R+4],r[R+5]),P.set(r[R+6],r[R+7],r[R+8]),w.set(o[D+0],o[D+1]),m.set(o[D+2],o[D+3]),v.set(o[D+4],o[D+5]),C.copy(x).add(T).add(P).divideScalar(3);let k=p(C);M(w,D+0,x,k),M(m,D+2,T,k),M(v,D+4,P,k)}}function M(x,T,P,C){C<0&&x.x===1&&(o[T]=x.x-1),P.x===0&&P.z===0&&(o[T]=C/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function A(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Ci=class i extends ja{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ws=class i extends pt{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new F,d=new Ee,f=new F,g=new F,M=new F,p=0,A=0;for(let x=0;x<=e.length-1;x++)switch(x){case 0:p=e[x+1].x-e[x].x,A=e[x+1].y-e[x].y,f.x=A*1,f.y=-p,f.z=A*0,M.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:M.normalize(),l.push(M.x,M.y,M.z);break;default:p=e[x+1].x-e[x].x,A=e[x+1].y-e[x].y,f.x=A*1,f.y=-p,f.z=A*0,g.copy(f),f.x+=M.x,f.y+=M.y,f.z+=M.z,f.normalize(),l.push(f.x,f.y,f.z),M.copy(g)}for(let x=0;x<=t;x++){let T=n+x*h*s,P=Math.sin(T),C=Math.cos(T);for(let w=0;w<=e.length-1;w++){u.x=e[w].x*P,u.y=e[w].y,u.z=e[w].x*C,o.push(u.x,u.y,u.z),d.x=x/t,d.y=w/(e.length-1),a.push(d.x,d.y);let m=l[3*w+0]*P,v=l[3*w+1],R=l[3*w+0]*C;c.push(m,v,R)}}for(let x=0;x<t;x++)for(let T=0;T<e.length-1;T++){let P=T+x*e.length,C=P,w=P+e.length,m=P+e.length+1,v=P+1;r.push(C,w,v),r.push(m,v,w)}this.setIndex(r),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},si=class i extends pt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,d=t/l,f=[],g=[],M=[],p=[];for(let A=0;A<h;A++){let x=A*d-o;for(let T=0;T<c;T++){let P=T*u-r;g.push(P,-x,0),M.push(0,0,1),p.push(T/a),p.push(1-A/l)}}for(let A=0;A<l;A++)for(let x=0;x<a;x++){let T=x+c*A,P=x+c*(A+1),C=x+1+c*(A+1),w=x+1+c*A;f.push(T,P,w),f.push(P,C,w)}this.setIndex(f),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(M,3)),this.setAttribute("uv",new Ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},ri=class i extends pt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new F,d=new F,f=[],g=[],M=[],p=[];for(let A=0;A<=n;A++){let x=[],T=A/n,P=o+T*a,C=e*Math.cos(P),w=Math.sqrt(e*e-C*C),m=0;A===0&&o===0?m=.5/t:A===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let R=v/t,D=s+R*r;u.x=-w*Math.cos(D),u.y=C,u.z=w*Math.sin(D),g.push(u.x,u.y,u.z),d.copy(u).normalize(),M.push(d.x,d.y,d.z),p.push(R+m,1-T),x.push(c++)}h.push(x)}for(let A=0;A<n;A++)for(let x=0;x<t;x++){let T=h[A][x+1],P=h[A][x],C=h[A+1][x],w=h[A+1][x+1];(A!==0||o>0)&&f.push(T,P,w),(A!==n-1||l<Math.PI)&&f.push(P,C,w)}this.setIndex(f),this.setAttribute("position",new Ye(g,3)),this.setAttribute("normal",new Ye(M,3)),this.setAttribute("uv",new Ye(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Ii=class i extends pt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new F,f=new F,g=new F;for(let M=0;M<=n;M++){let p=o+M/n*a;for(let A=0;A<=s;A++){let x=A/s*r;f.x=(e+t*Math.cos(p))*Math.cos(x),f.y=(e+t*Math.cos(p))*Math.sin(x),f.z=t*Math.sin(p),c.push(f.x,f.y,f.z),d.x=e*Math.cos(x),d.y=e*Math.sin(x),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(A/s),u.push(M/n)}}for(let M=1;M<=n;M++)for(let p=1;p<=s;p++){let A=(s+1)*M+p-1,x=(s+1)*(M-1)+p-1,T=(s+1)*(M-1)+p,P=(s+1)*M+p;l.push(A,x,P),l.push(x,T,P)}this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(h,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};ki={clone:Ds,merge:ln},lm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,It=class extends yn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=lm,this.fragmentShader=cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ds(e.uniforms),this.uniformsGroups=am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ee().fromArray(s.value);break;case"v3":this.uniforms[n].value=new F().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new je().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ar=class extends It{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},_n=class extends yn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},mn=class extends _n{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ee(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return et(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){On('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},Xa=class extends yn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Za=class extends yn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};oi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ya=class extends oi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:$c,endingEnd:$c}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case eh:r=e,a=2*t-n;break;case th:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case eh:o=e,l=2*n-t;break;case th:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(s-t),M=g*g,p=M*g,A=-d*p+2*d*M-d*g,x=(1+d)*p+(-1.5-2*d)*M+(-.5+d)*g+1,T=(-1-f)*p+(1.5+f)*M+.5*g,P=f*p-f*M;for(let C=0;C!==a;++C)r[C]=A*o[h+C]+x*o[c+C]+T*o[l+C]+P*o[u+C];return r}},Qa=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==a;++d)r[d]=o[c+d]*u+o[l+d]*h;return r}},qa=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Ja=class extends oi{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-t)/(s-t),M=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*M+o[l+p]*g;return r}let d=a*2,f=e-1;for(let g=0;g!==a;++g){let M=o[c+g],p=o[l+g],A=f*d+g*2,x=u[A],T=u[A+1],P=e*d+g*2,C=h[P],w=h[P+1],m=fm(n,t,x,C,s);r[g]=Of(m,M,T,w,p)}return r}};wn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Qi(t,this.TimeBufferType),this.values=Qi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Qi(e.times,Array),values:Qi(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Xr(e.settings)&&(n.settings={inTangents:Qi(e.settings.inTangents,Array),outTangents:Qi(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Qa(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ja(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ms:t=this.InterpolantFactoryMethodDiscrete;break;case gs:t=this.InterpolantFactoryMethodLinear;break;case Ia:t=this.InterpolantFactoryMethodSmooth;break;case Kc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ms;case this.InterpolantFactoryMethodLinear:return gs;case this.InterpolantFactoryMethodSmooth:return Ia;case this.InterpolantFactoryMethodBezier:return Kc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Xr(this.settings)&&(Hd(this.settings.inTangents,e),Hd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Xr(this.settings)&&(Wd(this.settings.inTangents,e),Wd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&PA(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Ia,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],h=e[a+1];if(c!==h&&(a!==1||c!==e[0]))if(s)l=!0;else{let u=a*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let M=t[u+g];if(M!==t[d+g]||M!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let u=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Xr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};wn.prototype.ValueTypeName="";wn.prototype.TimeBufferType=Float32Array;wn.prototype.ValueBufferType=Float32Array;wn.prototype.DefaultInterpolation=gs;Di=class extends wn{constructor(e,t,n){super(e,t,n)}};Di.prototype.ValueTypeName="bool";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=ms;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;uo=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="color";Ri=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};Ri.prototype.ValueTypeName="number";Ka=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)pn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Li=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Ka(this.times,this.values,this.getValueSize(),e)}};Li.prototype.ValueTypeName="quaternion";Li.prototype.InterpolantFactoryMethodSmooth=void 0;Ni=class extends wn{constructor(e,t,n){super(e,t,n)}};Ni.prototype.ValueTypeName="string";Ni.prototype.ValueBufferType=Array;Ni.prototype.DefaultInterpolation=ms;Ni.prototype.InterpolantFactoryMethodLinear=void 0;Ni.prototype.InterpolantFactoryMethodSmooth=void 0;$i=class extends wn{constructor(e,t,n,s){super(e,t,n,s)}};$i.prototype.ValueTypeName="vector";fo=class{constructor(e="",t=-1,n=[],s=yf){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=di(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Am(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,o=n.length;r!==o;++r)t.push(wn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let h=hm(l);l=Vd(l,1,h),c=Vd(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ri(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],h=c.name.match(r);if(h&&h.length>1){let u=h[1],d=s[u];d||(s[u]=d=[]),d.push(c)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};ti={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(jd(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!jd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};$a=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},zf=new $a,ai=class{constructor(e){this.manager=e!==void 0?e:zf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ai.DEFAULT_MATERIAL_NAME="__DEFAULT";Pi={},ih=class extends Error{constructor(e,t){super(e),this.response=t}},mr=class extends ai{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ti.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(Pi[e]!==void 0){Pi[e].push({onLoad:t,onProgress:n,onError:s});return}Pi[e]=[],Pi[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let h=Pi[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0,M=0,p=new ReadableStream({start(A){x();function x(){u.read().then(({done:T,value:P})=>{if(T)A.close();else{M+=P.byteLength;let C=new ProgressEvent("progress",{lengthComputable:g,loaded:M,total:f});for(let w=0,m=h.length;w<m;w++){let v=h[w];v.onProgress&&v.onProgress(C)}A.enqueue(P),x()}},T=>{A.error(T)})}}});return new Response(p)}else throw new ih(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return c.json();default:if(a==="")return c.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ti.add(`file:${e}`,c);let h=Pi[e];delete Pi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{let h=Pi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Pi[e];for(let u=0,d=h.length;u<d;u++){let f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},qs=new WeakMap,el=class extends ai{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ti.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=qs.get(o);u===void 0&&(u=[],qs.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=ir("img");function l(){h(),t&&t(this);let u=qs.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}qs.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),ti.remove(`image:${e}`);let d=qs.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}qs.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ti.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}},po=class extends ai{constructor(e){super(e)}load(e,t,n,s){let r=new Zt,o=new el(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Ps=class extends Nt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Ao=class extends Ps{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Qc=new je,Xd=new F,Zd=new F,gr=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Pn,this.map=null,this.mapPass=null,this.matrix=new je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ji,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Xd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Qc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Qc,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===nr||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),t.multiply(Qc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Ta=new F,Ea=new pn,ei=new F,mo=class extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new je,this.projectionMatrix=new je,this.projectionMatrixInverse=new je,this.coordinateSystem=Nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ta,Ea,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ta,Ea,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ta,Ea,ei.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Yi=new F,Yd=new Ee,Qd=new Ee,Wt=class extends mo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=vs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(Zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z),Yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yi.x,Yi.y).multiplyScalar(-e/Yi.z)}getViewSize(e,t){return this.getViewBounds(e,Yd,Qd),t.subVectors(Qd,Yd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Zr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},sh=class extends gr{constructor(){super(new Wt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=vs*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},go=class extends Ps{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new sh}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},rh=class extends gr{constructor(){super(new Wt(90,1,.5,500)),this.isPointLightShadow=!0}},Oi=class extends Ps{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new rh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},zi=class extends mo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},oh=class extends gr{constructor(){super(new zi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ss=class extends Ps{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nt.DEFAULT_UP),this.updateMatrix(),this.target=new Nt,this.shadow=new oh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},Bi=class{static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},qc=new WeakMap,vo=class extends ai{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Oe("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Oe("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ti.get(`image-bitmap:${e}`);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{qc.has(o)===!0?(s&&s(qc.get(o)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);return}let a={};a.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",a.headers=this.requestHeader,a.priority=this.priority,a.cache=this.cache,a.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ti.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),qc.set(l,c),ti.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});ti.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},Js=-90,Ks=1,vr=class extends Nt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Wt(Js,Ks,e,t);s.layers=this.layers,this.add(s);let r=new Wt(Js,Ks,e,t);r.layers=this.layers,this.add(r);let o=new Wt(Js,Ks,e,t);o.layers=this.layers,this.add(o);let a=new Wt(Js,Ks,e,t);a.layers=this.layers,this.add(a);let l=new Wt(Js,Ks,e,t);l.layers=this.layers,this.add(l);let c=new Wt(Js,Ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===nr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let M=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=M,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},tl=class extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},xo=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=mm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};Lh="\\[\\]\\.:\\/",gm=new RegExp("["+Lh+"]","g"),Nh="[^"+Lh+"]",vm="[^"+Lh.replace("\\.","")+"]",xm=/((?:WC+[\/:])*)/.source.replace("WC",Nh),Mm=/(WCOD+)?/.source.replace("WCOD",vm),ym=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nh),_m=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nh),wm=new RegExp("^"+xm+Mm+ym+_m+"$"),Pm=["material","materials","bones","map"],Ca=["__proto__","constructor","prototype"],ah=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gm,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ca.includes(n)||Ca.includes(t.objectIndex)||Ca.includes(s)||Ca.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[s];if(o===void 0){let c=t.nodeName;ke("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=ah;xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray];xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];sy=new Float32Array(1),lh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188")});function sp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Tm(i){let e=new WeakMap;function t(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function n(l,c,h){let u=c.array,d=c.updateRanges;if(i.bindBuffer(h,l),d.length===0)i.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let M=d[f],p=d[g];p.start<=M.start+M.count+1?M.count=Math.max(M.count,p.start+p.count-M.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,M=d.length;g<M;g++){let p=d[g];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:o,update:a}}function Xl(i,e,t){return new Fo(i,{minFilter:hi,generateMipmaps:e,type:Yt,colorSpace:fn,depthBuffer:t})}function Sr(i,e,t){return new It({name:i,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:t,side:Kt,blending:Ui,depthTest:!1,depthWrite:!1})}function Bf(i){return Sr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Uf(i){return Sr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}function c0(){return Sr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}function u0(i,e,t,n,s,r){let o=new Ce(0),a=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function M(C){let w=C.isScene===!0?C.background:null;if(w&&w.isTexture){let m=w.mapping;(m===Fi||m===es||m===bo||m===To)&&C.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(C):w=e.get(w)}return w}function p(C){let w=C.background,m=f.get(C);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},f.set(C,m));let v=C.backgroundBlurriness;if(m.texture!==w||m.version!==w.pmremVersion||m.blurriness!==v){let R=w.image;if(!(R&&(w.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;g===null&&(g=new Fh(i)),m.renderTarget=g.fromTexture(w,v,m.renderTarget),m.texture!==w&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),w.addEventListener("dispose",m.onTextureDispose),m.texture=w),m.version=w.pmremVersion,m.blurriness=v}return m.renderTarget.texture}function A(C){let w=!1,m=M(C);m===null?T(o,a):m&&m.isColor&&(T(m,1),w=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?t.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(C,w){let m=M(w);m&&m.isCubeTexture?(c===void 0&&(c=new Je(new zn(1,1,1),new It({name:"BackgroundCubeMaterial",uniforms:Ds(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(w.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rp),c.material.toneMapped=qe.getTransfer(m.colorSpace)!==dt,(h!==m||u!==m.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),c.layers.enableAll(),C.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Je(new si(2,2),new It({name:"BackgroundMaterial",uniforms:Ds(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=qe.getTransfer(m.colorSpace)!==dt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||u!==m.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,u=m.version,d=i.toneMapping),l.layers.enableAll(),C.unshift(l,l.geometry,l.material,0,0,null))}function T(C,w){C.getRGB(Hl,Rh(i)),t.buffers.color.setClear(Hl.r,Hl.g,Hl.b,w,r)}function P(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(C,w=1){o.set(C),a=w,T(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(C){a=C,T(o,a)},render:A,addToRenderList:x,dispose:P}}function d0(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function a(k,V,U,H,X){let $=!1,S=u(k,H,U,V);r!==S&&(r=S,c(r.object)),$=f(k,H,U,X),$&&g(k,H,U,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,P(k,V,U,H),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(k){return i.bindVertexArray(k)}function h(k){return i.deleteVertexArray(k)}function u(k,V,U,H){let X=H.wireframe===!0,$=n[V.id];$===void 0&&($={},n[V.id]=$);let S=k.isInstancedMesh===!0?k.id:0,N=$[S];N===void 0&&(N={},$[S]=N);let O=N[U.id];O===void 0&&(O={},N[U.id]=O);let b=O[X];return b===void 0&&(b=d(l()),O[X]=b),b}function d(k){let V=[],U=[],H=[];for(let X=0;X<t;X++)V[X]=0,U[X]=0,H[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:U,attributeDivisors:H,object:k,attributes:{},index:null}}function f(k,V,U,H){let X=r.attributes,$=V.attributes,S=0,N=U.getAttributes();for(let O in N)if(N[O].location>=0){let E=X[O],Y=$[O];if(Y===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(Y=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(Y=k.instanceColor)),E===void 0||E.attribute!==Y||Y&&E.data!==Y.data)return!0;S++}return r.attributesNum!==S||r.index!==H}function g(k,V,U,H){let X={},$=V.attributes,S=0,N=U.getAttributes();for(let O in N)if(N[O].location>=0){let E=$[O];E===void 0&&(O==="instanceMatrix"&&k.instanceMatrix&&(E=k.instanceMatrix),O==="instanceColor"&&k.instanceColor&&(E=k.instanceColor));let Y={};Y.attribute=E,E&&E.data&&(Y.data=E.data),X[O]=Y,S++}r.attributes=X,r.attributesNum=S,r.index=H}function M(){let k=r.newAttributes;for(let V=0,U=k.length;V<U;V++)k[V]=0}function p(k){A(k,0)}function A(k,V){let U=r.newAttributes,H=r.enabledAttributes,X=r.attributeDivisors;U[k]=1,H[k]===0&&(i.enableVertexAttribArray(k),H[k]=1),X[k]!==V&&(i.vertexAttribDivisor(k,V),X[k]=V)}function x(){let k=r.newAttributes,V=r.enabledAttributes;for(let U=0,H=V.length;U<H;U++)V[U]!==k[U]&&(i.disableVertexAttribArray(U),V[U]=0)}function T(k,V,U,H,X,$,S){S===!0?i.vertexAttribIPointer(k,V,U,X,$):i.vertexAttribPointer(k,V,U,H,X,$)}function P(k,V,U,H){M();let X=H.attributes,$=U.getAttributes(),S=V.defaultAttributeValues;for(let N in $){let O=$[N];if(O.location>=0){let b=X[N];if(b===void 0&&(N==="instanceMatrix"&&k.instanceMatrix&&(b=k.instanceMatrix),N==="instanceColor"&&k.instanceColor&&(b=k.instanceColor)),b!==void 0){let E=b.normalized,Y=b.itemSize,K=e.get(b);if(K===void 0)continue;let B=K.buffer,Q=K.type,ne=K.bytesPerElement,re=Q===i.INT||Q===i.UNSIGNED_INT||b.gpuType===il;if(b.isInterleavedBufferAttribute){let se=b.data,be=se.isInterleavedBuffer===!0?se.stride:se.itemSize,Xe=b.offset;if(se.isInstancedInterleavedBuffer||se.isInstancedBufferAttribute){for(let we=0;we<O.locationSize;we++)A(O.location+we,se.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let we=0;we<O.locationSize;we++)p(O.location+we);i.bindBuffer(i.ARRAY_BUFFER,B);for(let we=0;we<O.locationSize;we++)T(O.location+we,Y/O.locationSize,Q,E,be*ne,(Xe+Y/O.locationSize*we)*ne,re)}else{if(b.isInstancedBufferAttribute){for(let se=0;se<O.locationSize;se++)A(O.location+se,b.meshPerAttribute);k.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=b.meshPerAttribute*b.count)}else for(let se=0;se<O.locationSize;se++)p(O.location+se);i.bindBuffer(i.ARRAY_BUFFER,B);for(let se=0;se<O.locationSize;se++)T(O.location+se,Y/O.locationSize,Q,E,Y*ne,Y/O.locationSize*se*ne,re)}}else if(S!==void 0){let E=S[N];if(E!==void 0)switch(E.length){case 2:i.vertexAttrib2fv(O.location,E);break;case 3:i.vertexAttrib3fv(O.location,E);break;case 4:i.vertexAttrib4fv(O.location,E);break;default:i.vertexAttrib1fv(O.location,E)}}}}x()}function C(){R();for(let k in n){let V=n[k];for(let U in V){let H=V[U];for(let X in H){let $=H[X];for(let S in $)h($[S].object),delete $[S];delete H[X]}}delete n[k]}}function w(k){if(n[k.id]===void 0)return;let V=n[k.id];for(let U in V){let H=V[U];for(let X in H){let $=H[X];for(let S in $)h($[S].object),delete $[S];delete H[X]}}delete n[k.id]}function m(k){for(let V in n){let U=n[V];for(let H in U){let X=U[H];if(X[k.id]===void 0)continue;let $=X[k.id];for(let S in $)h($[S].object),delete $[S];delete X[k.id]}}}function v(k){for(let V in n){let U=n[V],H=k.isInstancedMesh===!0?k.id:0,X=U[H];if(X!==void 0){for(let $ in X){let S=X[$];for(let N in S)h(S[N].object),delete S[N];delete X[$]}delete U[H],Object.keys(U).length===0&&delete n[V]}}}function R(){D(),o=!0,r!==s&&(r=s,c(r.object))}function D(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:D,dispose:C,releaseStatesOfGeometry:w,releaseStatesOfObject:v,releaseStatesOfProgram:m,initAttributes:M,enableAttribute:p,disableUnusedAttributes:x}}function f0(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function o(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function a(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function p0(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(m){return!(m!==Bn&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(m){let v=m===Yt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==Pn&&m!==an&&!v&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),A=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),P=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:M,maxCubemapSize:p,maxAttributes:A,maxVertexUniforms:x,maxVaryings:T,maxFragmentUniforms:P,maxSamples:C,samples:w}}function A0(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Zn,a=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,M=u.clipIntersection,p=u.clipShadows,A=i.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:n,T=x*4,P=A.clippingState||null;l.value=P,P=h(g,d,T,f);for(let C=0;C!==T;++C)P[C]=t[C];A.clippingState=P,this.numIntersection=M?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,g){let M=u!==null?u.length:0,p=null;if(M!==0){if(p=l.value,g!==!0||p===null){let A=f+M*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<A)&&(p=new Float32Array(A));for(let T=0,P=f;T!==M;++T,P+=4)o.copy(u[T]).applyMatrix4(x,a),o.normal.toArray(p,P),p[P+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=M,e.numIntersection=0,p}}function y0(){return Sr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${op}u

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
	`)}function _0(){return Sr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ap}},`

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
	`)}function w0(){return Sr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${g0}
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
	`)}function P0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?o(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===bo||f===To)if(e.has(d)){let g=e.get(d).texture;return a(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let M=new Fo(g.height);return M.fromEquirectangularTexture(i,d),e.set(d,M),d.addEventListener("dispose",c),a(M.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===bo||f===To,M=f===Fi||f===es;if(g||M){let p=t.get(d),A=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==A)return n===null&&(n=new Zl(i)),p=g?n.fromEquirectangular(d,p):n.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),p.texture;if(p!==void 0)return p.texture;{let x=d.image;return g&&x&&x.height>0||M&&x&&l(x)?(n===null&&(n=new Zl(i)),p=g?n.fromEquirectangular(d):n.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,t.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function a(d,f){return f===bo?d.mapping=Fi:f===To&&(d.mapping=es),d}function l(d){let f=0,g=6;for(let M=0;M<g;M++)d[M]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function S0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&On("WebGLRenderer: "+n+" extension not supported."),s}}}function b0(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let M=r.get(g);M&&(e.remove(M),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function c(g,M){return s[M.id]!==void 0||(M.addEventListener("dispose",a),s[M.id]=new WeakRef(M),o.register(M,M.id,M),t.memory.geometries++),M}function h(g){let M=g.attributes;for(let p in M)e.update(M[p],i.ARRAY_BUFFER)}function u(g){let M=g.index,p=g.attributes.position,A=0;if(p===void 0)return;let x=M!==null?M.count:p.count-1,T=p.count>=65535?lr:ar,P=new T(Math.ceil(x/3)*6,1),C=P.array;if(M!==null){let m=M.array;A=M.version;for(let v=0,R=0;v<x;v+=3){let D=m[v+0],k=m[v+1],V=m[v+2];C[R++]=D,C[R++]=k,C[R++]=k,C[R++]=V,C[R++]=V,C[R++]=D}}else{A=p.version;for(let m=0,v=0;m<x;m+=3){let R=m+0,D=m+1,k=m+2;C[v++]=R,C[v++]=D,C[v++]=D,C[v++]=k,C[v++]=k,C[v++]=R}}P.version=A;let w=r.get(g);w&&e.remove(w),r.set(g,P)}function d(g){let M=r.get(g);if(M){let p=g.index;p!==null&&M.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let M=s[g].deref();M!==void 0&&l(M)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function T0(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*o),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*o,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let M=0;for(let p=0;p<f;p++)M+=d[p];t.update(M,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function E0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function C0(i,e,t){let n=new WeakMap,s=new ct;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(a);if(d===void 0||d.count!==u){let R=function(){m.dispose(),n.delete(a),a.removeEventListener("dispose",R)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,M=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],A=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],T=0;f===!0&&(T=1),g===!0&&(T=2),M===!0&&(T=3);let P=a.attributes.position.count*T,C=1;P>e.maxTextureSize&&(C=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);let w=new Float32Array(P*C*4*u),m=new Jr(w,P,C,u);m.type=an,m.needsUpdate=!0;let v=T*4;for(let D=0;D<u;D++){let k=p[D],V=A[D],U=x[D],H=P*C*4*D;for(let X=0;X<k.count;X++){let $=X*v;f===!0&&(s.fromBufferAttribute(k,X),w[H+$+0]=s.x,w[H+$+1]=s.y,w[H+$+2]=s.z,w[H+$+3]=0),g===!0&&(s.fromBufferAttribute(V,X),w[H+$+4]=s.x,w[H+$+5]=s.y,w[H+$+6]=s.z,w[H+$+7]=0),M===!0&&(s.fromBufferAttribute(U,X),w[H+$+8]=s.x,w[H+$+9]=s.y,w[H+$+10]=s.z,w[H+$+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:m,size:new Ee(P,C)},n.set(a,d),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let f=0;for(let M=0;M<c.length;M++)f+=c[M];let g=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function I0(i,e,t,n,s){let r=new WeakMap;function o(c){let h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:o,dispose:a}}function R0(i,e,t,n,s,r){let o=new Bt(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new pt;h.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ye([0,2,0,0,2,0],2));let u=new Ar({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Je(h,u),f=new zi(-1,1,1,-1,0,1),g=null,M=null,p=!1,A,x=null,T=[],P=!1,C=performance.now();this.setSize=function(w,m){o.setSize(w,m),a!==null&&a.setSize(w,m),l!==null&&l.setSize(w,m);for(let v=0;v<T.length;v++){let R=T[v];R.setSize&&R.setSize(w,m)}},this.setEffects=function(w){T=w,P=T.length>0&&T[0].isRenderPass===!0;let m=o.width,v=o.height;T.length>0&&a===null&&(a=new Bt(m,v,{type:Yt,depthBuffer:!1,stencilBuffer:!1}),l=new Bt(m,v,{type:Yt,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&T.some(D=>D.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ti(m,v),r===!0&&(c.format=ui,c.type=Is)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let D=0;D<T.length;D++){let k=T[D];k.setSize&&k.setSize(m,v),R&&k.needsDepthTexture===!0&&k.setDepthTexture&&k.setDepthTexture(c)}},this.begin=function(w,m){if(p||w.toneMapping===ci&&T.length===0)return!1;if(x=m,m!==null){let v=m.width,R=m.height;(o.width!==v||o.height!==R)&&this.setSize(v,R)}return P===!1&&w.setRenderTarget(o),A=w.toneMapping,w.toneMapping=ci,!0},this.hasRenderPass=function(){return P},this.end=function(w){w.toneMapping=A,p=!0;let m=performance.now(),v=(m-C)/1e3;C=m;let R=o,D=a;for(let k=0;k<T.length;k++){let V=T[k];V.enabled!==!1&&(V.render(w,D,R,v),V.needsSwap!==!1&&(R=D,D=D===a?l:a))}if(g!==w.outputColorSpace||M!==w.toneMapping){g=w.outputColorSpace,M=w.toneMapping,u.defines={},qe.getTransfer(g)===dt&&(u.defines.SRGB_TRANSFER="");let k=D0[M];k&&(u.defines[k]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=R.texture,w.setRenderTarget(x),w.render(d,f),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}function br(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Qt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ql(i,e){let t=Vf[e];t===void 0&&(t=new Int32Array(e),Vf[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function N0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function O0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function B0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Qt(t,n))return;jf.set(n),i.uniformMatrix2fv(this.addr,!1,jf),qt(t,n)}}function U0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Qt(t,n))return;Wf.set(n),i.uniformMatrix3fv(this.addr,!1,Wf),qt(t,n)}}function F0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Qt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Qt(t,n))return;Hf.set(n),i.uniformMatrix4fv(this.addr,!1,Hf),qt(t,n)}}function G0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function k0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function V0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function H0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function W0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function j0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function X0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function Z0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function ql(i){return i.version===0&&(i.compareFunction=Sh,i.needsUpdate=!0),i}function Y0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ql(cp):r=lp,t.setTexture2D(e||r,s)}function Q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||dp,s)}function q0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ql(hp):r=fp,t.setTextureCube(e||r,s)}function J0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||up,s)}function K0(i){switch(i){case 5126:return L0;case 35664:return N0;case 35665:return O0;case 35666:return z0;case 35674:return B0;case 35675:return U0;case 35676:return F0;case 5124:case 35670:return G0;case 35667:case 35671:return k0;case 35668:case 35672:return V0;case 35669:case 35673:return H0;case 5125:return W0;case 36294:return j0;case 36295:return X0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return Y0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return J0}}function $0(i,e){i.uniform1fv(this.addr,e)}function ex(i,e){let t=br(e,this.size,2);i.uniform2fv(this.addr,t)}function tx(i,e){let t=br(e,this.size,3);i.uniform3fv(this.addr,t)}function nx(i,e){let t=br(e,this.size,4);i.uniform4fv(this.addr,t)}function ix(i,e){let t=br(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function sx(i,e){let t=br(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rx(i,e){let t=br(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ox(i,e){i.uniform1iv(this.addr,e)}function ax(i,e){i.uniform2iv(this.addr,e)}function lx(i,e){i.uniform3iv(this.addr,e)}function cx(i,e){i.uniform4iv(this.addr,e)}function hx(i,e){i.uniform1uiv(this.addr,e)}function ux(i,e){i.uniform2uiv(this.addr,e)}function dx(i,e){i.uniform3uiv(this.addr,e)}function fx(i,e){i.uniform4uiv(this.addr,e)}function px(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=ql(cp):o=lp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function Ax(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||dp,r[o])}function mx(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=ql(hp):o=fp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function gx(i,e,t){let n=this.cache,s=e.length,r=Ql(t,s);Qt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||up,r[o])}function vx(i){switch(i){case 5126:return $0;case 35664:return ex;case 35665:return tx;case 35666:return nx;case 35674:return ix;case 35675:return sx;case 35676:return rx;case 5124:case 35670:return ox;case 35667:case 35671:return ax;case 35668:case 35672:return lx;case 35669:case 35673:return cx;case 5125:return hx;case 36294:return ux;case 36295:return dx;case 36296:return fx;case 35678:case 36198:case 36298:case 36306:case 35682:return px;case 35679:case 36299:case 36307:return Ax;case 35680:case 36300:case 36308:case 36293:return mx;case 36289:case 36303:case 36311:case 36292:return gx}}function Xf(i,e){i.seq.push(e),i.map[e.id]=e}function xx(i,e,t){let n=i.name,s=n.length;for(Bh.lastIndex=0;;){let r=Bh.exec(n),o=Bh.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Xf(t,c===void 0?new Gh(a,i,e):new kh(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new Vh(a),Xf(t,u)),t=u}}}function Zf(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}function _x(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function wx(i){qe._getMatrix(Yf,qe.workingColorSpace,i);let e=`mat3( ${Yf.elements.map(t=>t.toFixed(4))} )`;switch(qe.getTransfer(i)){case Qr:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Qf(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+_x(i.getShaderSource(e),a)}else return r}function Px(i,e){let t=wx(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}function bx(i,e){let t=Sx[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Tx(){qe.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Uo).join(`
`)}function Cx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Ix(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Uo(i){return i!==""}function qf(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Jf(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}function Hh(i){return i.replace(Dx,Rx)}function Rx(i,e){let t=$e[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hh(t)}function Kf(i){return i.replace(Lx,Nx)}function Nx(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $f(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function zx(i){return Ox[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}function Ux(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Bx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}function Gx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Fx[i.combine]||"ENVMAP_BLENDING_NONE"}function kx(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=zx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ux(t),u=Gx(t),d=Ex(t),f=Cx(r),g=s.createProgram(),M,p,A=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),M.length>0&&(M+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Uo).join(`
`),p.length>0&&(p+=`
`)):(M=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Uo).join(`
`),p=[$f(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?$e.tonemapping_pars_fragment:"",t.toneMapping!==ci?bx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Px("linearToOutputTexel",t.outputColorSpace),Tx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Uo).join(`
`)),o=Hh(o),o=qf(o,t),o=Jf(o,t),a=Hh(a),a=qf(a,t),a=Jf(a,t),o=Kf(o),a=Kf(a),t.isRawShaderMaterial!==!0&&(A=`#version 300 es
`,M=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,p=["#define varying in",t.glslVersion===Eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=A+M+o,T=A+p+a,P=Zf(s,s.VERTEX_SHADER,x),C=Zf(s,s.FRAGMENT_SHADER,T);s.attachShader(g,P),s.attachShader(g,C),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(D){if(i.debug.checkShaderErrors){let k=s.getProgramInfoLog(g)||"",V=s.getShaderInfoLog(P)||"",U=s.getShaderInfoLog(C)||"",H=k.trim(),X=V.trim(),$=U.trim(),S=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(S=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,P,C);else{let O=Qf(s,P,"vertex"),b=Qf(s,C,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+H+`
`+O+`
`+b)}else H!==""?Oe("WebGLProgram: Program Info Log:",H):(X===""||$==="")&&(N=!1);N&&(D.diagnostics={runnable:S,programLog:H,vertexShader:{log:X,prefix:M},fragmentShader:{log:$,prefix:p}})}s.deleteShader(P),s.deleteShader(C),m=new Pr(s,g),v=Ix(s,g)}let m;this.getUniforms=function(){return m===void 0&&w(this),m};let v;this.getAttributes=function(){return v===void 0&&w(this),v};let R=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(g,Mx)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=yx++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=C,this}function Hx(i){return i===ts||i===Lo||i===No}function Wx(i,e,t,n,s,r){let o=new Kr,a=new Wh,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(m){return l.add(m),m===0?"uv":`uv${m}`}function g(m,v,R,D,k,V){let U=D.fog,H=k.geometry,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?D.environment:null,$=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,S=e.get(m.envMap||X,$),N=d[m.type],O=n.precision;m.precision!==null&&(O=n.getMaxPrecision(m.precision),O!==m.precision&&Oe("WebGLProgram.getParameters:",m.precision,"not supported, using",O,"instead."));let b=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,E=b!==void 0?b.length:0,Y=0;H.morphAttributes.position!==void 0&&(Y=1),H.morphAttributes.normal!==void 0&&(Y=2),H.morphAttributes.color!==void 0&&(Y=3);let K,B,Q,ne;if(N){let ye=pi[N];K=ye.vertexShader,B=ye.fragmentShader}else{K=m.vertexShader,B=m.fragmentShader;let ye=a.getVertexShaderStage(m),Ke=a.getFragmentShaderStage(m);a.update(m,ye,Ke),Q=ye.id,ne=Ke.id}let re=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),be=k.isInstancedMesh===!0,Xe=k.isBatchedMesh===!0,we=!!m.map,Be=!!m.matcap,Ze=!!S,Te=Ze&&S.isPMREMTexture===!0,ut=!!m.aoMap,rt=!!m.lightMap,Tt=!!m.bumpMap&&m.wireframe===!1,ot=!!m.normalMap,Vt=!!m.displacementMap,At=!!m.emissiveMap,hn=!!m.metalnessMap,gn=!!m.roughnessMap,vn=m.anisotropy>0,G=m.clearcoat>0,xn=m.diffuseRoughness>0,gt=m.dispersion>0,_t=m.retroreflectivity>0,de=m.iridescence>0,Rt=m.sheen>0,Ue=m.transmission>0,Fe=vn&&!!m.anisotropyMap,I=G&&!!m.clearcoatMap,y=G&&!!m.clearcoatNormalMap,W=G&&!!m.clearcoatRoughnessMap,oe=xn&&!!m.diffuseRoughnessMap,ie=de&&!!m.iridescenceMap,ue=de&&!!m.iridescenceThicknessMap,me=Rt&&!!m.sheenColorMap,ee=Rt&&!!m.sheenRoughnessMap,te=!!m.specularMap,fe=!!m.specularColorMap,Ie=!!m.specularIntensityMap,L=Ue&&!!m.transmissionMap,J=Ue&&!!m.thicknessMap,ae=!!m.gradientMap,ce=!!m.alphaMap,xe=m.alphaTest>0,Me=!!m.alphaHash,Ge=!!m.extensions,le=ci;m.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(le=i.toneMapping);let Qe=Te?S.isCompressedCubeTexture?S.image[0].mipmaps:S.mipmaps:null,Ne={shaderID:N,shaderType:m.type,shaderName:m.name,vertexShader:K,fragmentShader:B,defines:m.defines,customVertexShaderID:Q,customFragmentShaderID:ne,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:O,batching:Xe,batchingColor:Xe&&k._colorsTexture!==null,instancing:be,instancingColor:be&&k.instanceColor!==null,instancingMorph:be&&k.morphTexture!==null,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:qe.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:we,matcap:Be,envMap:Ze,envMapMode:Ze&&S.mapping,envMapPMREM:Te,envMapMaxLod:Te?Qe.length-1:null,envMapSize:Te?Qe[0].width:null,aoMap:ut,lightMap:rt,bumpMap:Tt,normalMap:ot,displacementMap:Vt,emissiveMap:At,normalMapObjectSpace:ot&&m.normalMapType===wf,normalMapTangentSpace:ot&&m.normalMapType===Gl,packedNormalMap:ot&&m.normalMapType===Gl&&Hx(m.normalMap.format),metalnessMap:hn,roughnessMap:gn,anisotropy:vn,anisotropyMap:Fe,clearcoat:G,clearcoatMap:I,clearcoatNormalMap:y,clearcoatRoughnessMap:W,diffuseRoughness:xn,diffuseRoughnessMap:oe,dispersion:gt,retroreflection:_t,iridescence:de,iridescenceMap:ie,iridescenceThicknessMap:ue,sheen:Rt,sheenColorMap:me,sheenRoughnessMap:ee,specularMap:te,specularColorMap:fe,specularIntensityMap:Ie,transmission:Ue,transmissionMap:L,thicknessMap:J,gradientMap:ae,opaque:m.transparent===!1&&m.blending===Mr&&m.alphaToCoverage===!1,alphaMap:ce,alphaTest:xe,alphaHash:Me,combine:m.combine,mapUv:we&&f(m.map.channel),aoMapUv:ut&&f(m.aoMap.channel),lightMapUv:rt&&f(m.lightMap.channel),bumpMapUv:Tt&&f(m.bumpMap.channel),normalMapUv:ot&&f(m.normalMap.channel),displacementMapUv:Vt&&f(m.displacementMap.channel),emissiveMapUv:At&&f(m.emissiveMap.channel),metalnessMapUv:hn&&f(m.metalnessMap.channel),roughnessMapUv:gn&&f(m.roughnessMap.channel),anisotropyMapUv:Fe&&f(m.anisotropyMap.channel),clearcoatMapUv:I&&f(m.clearcoatMap.channel),clearcoatNormalMapUv:y&&f(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:W&&f(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:oe&&f(m.diffuseRoughnessMap.channel),iridescenceMapUv:ie&&f(m.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(m.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(m.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(m.sheenRoughnessMap.channel),specularMapUv:te&&f(m.specularMap.channel),specularColorMapUv:fe&&f(m.specularColorMap.channel),specularIntensityMapUv:Ie&&f(m.specularIntensityMap.channel),transmissionMapUv:L&&f(m.transmissionMap.channel),thicknessMapUv:J&&f(m.thicknessMap.channel),alphaMapUv:ce&&f(m.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(ot||vn),vertexNormals:!!H.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!H.attributes.uv&&(we||ce),fog:!!U,useFog:m.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||H.attributes.normal===void 0&&ot===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:se,skinning:k.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:Y,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(ye=>ye.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:we&&m.map.isVideoTexture===!0&&qe.getTransfer(m.map.colorSpace)===dt,decodeVideoTextureEmissive:At&&m.emissiveMap.isVideoTexture===!0&&qe.getTransfer(m.emissiveMap.colorSpace)===dt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Ut,flipSided:m.side===Kt,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ge&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ge&&m.extensions.multiDraw===!0||Xe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ne.vertexUv1s=l.has(1),Ne.vertexUv2s=l.has(2),Ne.vertexUv3s=l.has(3),l.clear(),Ne}function M(m){let v=[];if(m.shaderID?v.push(m.shaderID):(v.push(m.customVertexShaderID),v.push(m.customFragmentShaderID)),m.defines!==void 0)for(let R in m.defines)v.push(R),v.push(m.defines[R]);return m.isRawShaderMaterial===!1&&(p(v,m),A(v,m)),v.push(m.customProgramCacheKey),v.join()}function p(m,v){m.push(v.precision),m.push(v.outputColorSpace),m.push(v.envMapMode),m.push(v.envMapPMREM),m.push(v.envMapMaxLod),m.push(v.envMapSize),m.push(v.mapUv),m.push(v.alphaMapUv),m.push(v.lightMapUv),m.push(v.aoMapUv),m.push(v.bumpMapUv),m.push(v.normalMapUv),m.push(v.displacementMapUv),m.push(v.emissiveMapUv),m.push(v.metalnessMapUv),m.push(v.roughnessMapUv),m.push(v.anisotropyMapUv),m.push(v.clearcoatMapUv),m.push(v.clearcoatNormalMapUv),m.push(v.clearcoatRoughnessMapUv),m.push(v.diffuseRoughnessMapUv),m.push(v.iridescenceMapUv),m.push(v.iridescenceThicknessMapUv),m.push(v.sheenColorMapUv),m.push(v.sheenRoughnessMapUv),m.push(v.specularMapUv),m.push(v.specularColorMapUv),m.push(v.specularIntensityMapUv),m.push(v.transmissionMapUv),m.push(v.thicknessMapUv),m.push(v.combine),m.push(v.fogExp2),m.push(v.sizeAttenuation),m.push(v.morphTargetsCount),m.push(v.numSunLights),m.push(v.numDirLights),m.push(v.numPointLights),m.push(v.numSpotLights),m.push(v.numSpotLightMaps),m.push(v.numHemiLights),m.push(v.numRectAreaLights),m.push(v.numSunLightShadows),m.push(v.numDirLightShadows),m.push(v.numPointLightShadows),m.push(v.numSpotLightShadows),m.push(v.numSpotLightShadowsWithMaps),m.push(v.numLightProbeGrids),m.push(v.shadowMapType),m.push(v.toneMapping),m.push(v.numClippingPlanes),m.push(v.numClipIntersection),m.push(v.depthPacking)}function A(m,v){o.disableAll(),v.instancing&&o.enable(0),v.instancingColor&&o.enable(1),v.instancingMorph&&o.enable(2),v.matcap&&o.enable(3),v.envMap&&o.enable(4),v.normalMapObjectSpace&&o.enable(5),v.normalMapTangentSpace&&o.enable(6),v.clearcoat&&o.enable(7),v.iridescence&&o.enable(8),v.alphaTest&&o.enable(9),v.vertexColors&&o.enable(10),v.vertexAlphas&&o.enable(11),v.vertexUv1s&&o.enable(12),v.vertexUv2s&&o.enable(13),v.vertexUv3s&&o.enable(14),v.vertexTangents&&o.enable(15),v.anisotropy&&o.enable(16),v.alphaHash&&o.enable(17),v.batching&&o.enable(18),v.dispersion&&o.enable(19),v.retroreflection&&o.enable(24),v.diffuseRoughness&&o.enable(25),v.batchingColor&&o.enable(20),v.gradientMap&&o.enable(21),v.packedNormalMap&&o.enable(22),v.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reversedDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),v.numLightProbeGrids>0&&o.enable(22),v.hasPositionAttribute&&o.enable(23),m.push(o.mask)}function x(m){let v=d[m.type],R;if(v){let D=pi[v];R=ki.clone(D.uniforms)}else R=m.uniforms;return R}function T(m,v){let R=h.get(v);return R!==void 0?++R.usedTimes:(R=new kx(i,v,m,s),c.push(R),h.set(v,R)),R}function P(m){if(--m.usedTimes===0){let v=c.indexOf(m);c[v]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function C(m){a.remove(m)}function w(){a.dispose()}return{getParameters:g,getProgramCacheKey:M,getUniforms:x,acquireProgram:T,releaseProgram:P,releaseShaderCache:C,programs:c,dispose:w}}function jx(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Xx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ep(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tp(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function a(d,f,g,M,p,A){let x=i[e];return x===void 0?(x={id:d.id,object:d,geometry:f,material:g,materialVariant:o(d),groupOrder:M,renderOrder:d.renderOrder,z:p,group:A},i[e]=x):(x.id=d.id,x.object=d,x.geometry=f,x.material=g,x.materialVariant=o(d),x.groupOrder=M,x.renderOrder=d.renderOrder,x.z=p,x.group=A),e++,x}function l(d,f,g,M,p,A,x){x.reversedDepth===!0&&(p=-p);let T=a(d,f,g,M,p,A);g.transmission>0?n.push(T):g.transparent===!0?s.push(T):t.push(T)}function c(d,f,g,M,p,A){let x=a(d,f,g,M,p,A);g.transmission>0?n.unshift(x):g.transparent===!0?s.unshift(x):t.unshift(x)}function h(d,f){t.length>1&&t.sort(d||Xx),n.length>1&&n.sort(f||ep),s.length>1&&s.sort(f||ep)}function u(){for(let d=e,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function Zx(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new tp,i.set(n,[o])):s>=r.length?(o=new tp,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Yx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new F,color:new Ce};break;case"SpotLight":t={position:new F,direction:new F,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new F,halfWidth:new F,halfHeight:new F};break}return i[e.id]=t,t}}}function Qx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}function Jx(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kx(i){let e=new Yx,t=Qx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new F,r=new je,o=new je;function a(c){let h=0,u=0,d=0,f=0,g=0,M=0,p=0,A=0,x=0,T=0,P=0,C=0,w=0,m=0,v=0,R=0;c.sort(Jx);for(let k=0,V=c.length;k<V;k++){let U=c[k],H=U.color,X=U.intensity,$=U.distance,S=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===ts?S=U.shadow.map.texture:S=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=H.r*X,u+=H.g*X,d+=H.b*X;else if(U.isSunLight){let N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,b=t.get(U);b.shadowIntensity=O.intensity,b.shadowBias=O.bias,b.shadowNormalBias=O.normalBias,b.shadowRadius=O.radius,b.shadowMapSize.copy(O.mapSize).multiply(O.getFrameExtents()),n.sunShadow[g]=b,n.sunShadowMap[g]=S;let E=O.getViewportCount();for(let Y=0;Y<E;Y++)n.sunShadowMatrix[M+Y]=O.getMatrix(Y),n.sunShadowCascade[M+Y]=O._cascadeData[Y];M+=E,g++}n.sun[f]=N,f++}else if(U.isDirectionalLight){let N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let O=U.shadow,b=t.get(U);b.shadowIntensity=O.intensity,b.shadowBias=O.bias,b.shadowNormalBias=O.normalBias,b.shadowRadius=O.radius,b.shadowMapSize=O.mapSize,n.directionalShadow[p]=b,n.directionalShadowMap[p]=S,n.directionalShadowMatrix[p]=U.shadow.matrix,C++}n.directional[p]=N,p++}else if(U.isSpotLight){let N=e.get(U);N.position.setFromMatrixPosition(U.matrixWorld),N.color.copy(H).multiplyScalar(X),N.distance=$,N.coneCos=Math.cos(U.angle),N.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),N.decay=U.decay,n.spot[x]=N;let O=U.shadow;if(U.map&&(n.spotLightMap[v]=U.map,v++,O.updateMatrices(U),U.castShadow&&R++),n.spotLightMatrix[x]=O.matrix,U.castShadow){let b=t.get(U);b.shadowIntensity=O.intensity,b.shadowBias=O.bias,b.shadowNormalBias=O.normalBias,b.shadowRadius=O.radius,b.shadowMapSize=O.mapSize,n.spotShadow[x]=b,n.spotShadowMap[x]=S,m++}x++}else if(U.isRectAreaLight){let N=e.get(U);N.color.copy(H).multiplyScalar(X),N.halfWidth.set(U.width*.5,0,0),N.halfHeight.set(0,U.height*.5,0),n.rectArea[T]=N,T++}else if(U.isPointLight){let N=e.get(U);if(N.color.copy(U.color).multiplyScalar(U.intensity),N.distance=U.distance,N.decay=U.decay,U.castShadow){let O=U.shadow,b=t.get(U);b.shadowIntensity=O.intensity,b.shadowBias=O.bias,b.shadowNormalBias=O.normalBias,b.shadowRadius=O.radius,b.shadowMapSize=O.mapSize,b.shadowCameraNear=O.camera.near,b.shadowCameraFar=O.camera.far,n.pointShadow[A]=b,n.pointShadowMap[A]=S,n.pointShadowMatrix[A]=U.shadow.matrix,w++}n.point[A]=N,A++}else if(U.isHemisphereLight){let N=e.get(U);N.skyColor.copy(U.color).multiplyScalar(X),N.groundColor.copy(U.groundColor).multiplyScalar(X),n.hemi[P]=N,P++}}T>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Pe.LTC_FLOAT_1,n.rectAreaLTC2=Pe.LTC_FLOAT_2):(n.rectAreaLTC1=Pe.LTC_HALF_1,n.rectAreaLTC2=Pe.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let D=n.hash;(D.sunLength!==f||D.directionalLength!==p||D.pointLength!==A||D.spotLength!==x||D.rectAreaLength!==T||D.hemiLength!==P||D.numSunShadows!==g||D.numDirectionalShadows!==C||D.numPointShadows!==w||D.numSpotShadows!==m||D.numSpotMaps!==v)&&(n.sun.length=f,n.directional.length=p,n.spot.length=x,n.rectArea.length=T,n.point.length=A,n.hemi.length=P,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=M,n.sunShadowCascade.length=M,n.directionalShadow.length=C,n.directionalShadowMap.length=C,n.directionalShadowMatrix.length=C,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+v-R,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=R,D.sunLength=f,D.directionalLength=p,D.pointLength=A,D.spotLength=x,D.rectAreaLength=T,D.hemiLength=P,D.numSunShadows=g,D.numDirectionalShadows=C,D.numPointShadows=w,D.numSpotShadows=m,D.numSpotMaps=v,n.version=qx++)}function l(c,h){let u=0,d=0,f=0,g=0,M=0,p=0,A=h.matrixWorldInverse;for(let x=0,T=c.length;x<T;x++){let P=c[x];if(P.isSunLight){let C=n.sun[u];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(A),u++}else if(P.isDirectionalLight){let C=n.directional[d];C.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(A),d++}else if(P.isSpotLight){let C=n.spot[g];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(A),C.direction.setFromMatrixPosition(P.matrixWorld),s.setFromMatrixPosition(P.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(A),g++}else if(P.isRectAreaLight){let C=n.rectArea[M];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(A),o.identity(),r.copy(P.matrixWorld),r.premultiply(A),o.extractRotation(r),C.halfWidth.set(P.width*.5,0,0),C.halfHeight.set(0,P.height*.5,0),C.halfWidth.applyMatrix4(o),C.halfHeight.applyMatrix4(o),M++}else if(P.isPointLight){let C=n.point[f];C.position.setFromMatrixPosition(P.matrixWorld),C.position.applyMatrix4(A),f++}else if(P.isHemisphereLight){let C=n.hemi[p];C.direction.setFromMatrixPosition(P.matrixWorld),C.direction.transformDirection(A),p++}}}return{setup:a,setupView:l,state:n}}function np(i){let e=new Kx(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function o(u){u.isLightProbeGrid?s.push(u):t.push(u)}function a(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function $x(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new np(i),e.set(s,[a])):r>=o.length?(a=new np(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}function sM(i,e,t){let n=new Ji,s=new Ee,r=new Ee,o=new ct,a=new Xa,l=new Za,c={},h=t.maxTextureSize,u={[li]:Kt,[Kt]:li,[Ut]:Ut},d=new It({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:eM,fragmentShader:tM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new pt;g.setAttribute("position",new zt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let M=new Je(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bs;let A=this.type;this.render=function(w,m,v){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===Kd&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bs);let R=i.getRenderTarget(),D=i.getActiveCubeFace(),k=i.getActiveMipmapLevel(),V=i.state;V.setBlending(Ui),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let U=A!==this.type;U&&m.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(X=>X.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,X=w.length;H<X;H++){let $=w[H],S=$.shadow;if(S===void 0){Oe("WebGLShadowMap:",$,"has no shadow.");continue}if(S.autoUpdate===!1&&S.needsUpdate===!1)continue;s.copy(S.mapSize);let N=S.getFrameExtents();s.multiply(N),r.copy(S.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/N.x),s.x=r.x*N.x,S.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/N.y),s.y=r.y*N.y,S.mapSize.y=r.y));let O=i.state.buffers.depth.getReversed();if(S.camera._reversedDepth=O,S.map===null||U===!0){if(S.map!==null&&(S.map.depthTexture!==null&&(S.map.depthTexture.dispose(),S.map.depthTexture=null),S.map.dispose()),this.type===xr){if($.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}S.map=new Bt(s.x,s.y,{format:ts,type:Yt,minFilter:Xt,magFilter:Xt,generateMipmaps:!1}),S.map.texture.name=$.name+".shadowMap",S.map.depthTexture=new Ti(s.x,s.y,an),S.map.depthTexture.name=$.name+".shadowMapDepth",S.map.depthTexture.format=ni,S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Pt,S.map.depthTexture.magFilter=Pt}else $.isPointLight?(S.map=new Fo(s.x),S.map.depthTexture=new lo(s.x,Qn)):(S.map=new Bt(s.x,s.y),S.map.depthTexture=new Ti(s.x,s.y,Qn)),S.map.depthTexture.name=$.name+".shadowMap",S.map.depthTexture.format=ni,this.type===bs?(S.map.depthTexture.compareFunction=O?Ph:wh,S.map.depthTexture.minFilter=Xt,S.map.depthTexture.magFilter=Xt):(S.map.depthTexture.compareFunction=null,S.map.depthTexture.minFilter=Pt,S.map.depthTexture.magFilter=Pt);S.camera.updateProjectionMatrix()}S.map.isWebGLCubeRenderTarget!==!0&&(S.map.width!==s.x||S.map.height!==s.y)&&S.map.setSize(s.x,s.y);let b=S.map.isWebGLCubeRenderTarget?6:S.getViewportCount();$.isPointLight!==!0&&S.updateMatrices($,v);let E=(S.camera.layers.mask&4294967294)!==0?S.camera.layers:v.layers;for(let Y=0;Y<b;Y++){let K=S.getCamera(Y);if($.isPointLight){let B=S.camera,Q=S.matrix,ne=$.distance||B.far;ne!==B.far&&(B.far=ne,B.updateProjectionMatrix()),Bo.setFromMatrixPosition($.matrixWorld),B.position.copy(Bo),Uh.copy(B.position),Uh.add(nM[Y]),B.up.copy(iM[Y]),B.lookAt(Uh),B.updateMatrixWorld(),Q.makeTranslation(-Bo.x,-Bo.y,-Bo.z),ip.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),S._frustum.setFromProjectionMatrix(ip,B.coordinateSystem,B.reversedDepth)}if(S.map.isWebGLCubeRenderTarget)i.setRenderTarget(S.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(S.map),i.clear());let B=S.getViewport(Y);o.set(r.x*B.x,r.y*B.y,r.x*B.z,r.y*B.w),V.viewport(o)}n=S.getFrustum(Y),P(m,v,K,$,E,this.type)}S.isPointLightShadow!==!0&&this.type===xr&&x(S,v),S.needsUpdate=!1}A=this.type,p.needsUpdate=!1,i.setRenderTarget(R,D,k)};function x(w,m){let v=e.update(M);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Bt(s.x,s.y,{format:ts,type:Yt}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(m,null,v,d,M,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(m,null,v,f,M,null)}function T(w,m,v,R){let D=null,k=v.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(k!==void 0)D=k;else if(D=v.isPointLight===!0?l:a,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let V=D.uuid,U=m.uuid,H=c[V];H===void 0&&(H={},c[V]=H);let X=H[U];X===void 0&&(X=D.clone(),H[U]=X,m.addEventListener("dispose",C)),D=X}if(D.visible=m.visible,D.wireframe=m.wireframe,R===xr?D.side=m.shadowSide!==null?m.shadowSide:m.side:D.side=m.shadowSide!==null?m.shadowSide:u[m.side],D.alphaMap=m.alphaMap,D.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,D.map=m.map,D.clipShadows=m.clipShadows,D.clippingPlanes=m.clippingPlanes,D.clipIntersection=m.clipIntersection,D.displacementMap=m.displacementMap,D.displacementScale=m.displacementScale,D.displacementBias=m.displacementBias,D.wireframeLinewidth=m.wireframeLinewidth,D.linewidth=m.linewidth,v.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let V=i.properties.get(D);V.light=v}return D}function P(w,m,v,R,D,k){if(w.visible===!1)return;if(w.layers.test(D)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&k===xr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,w.matrixWorld);let H=e.update(w),X=w.material;if(Array.isArray(X)){let $=H.groups;for(let S=0,N=$.length;S<N;S++){let O=$[S],b=X[O.materialIndex];if(b&&b.visible){let E=T(w,b,R,k);w.onBeforeShadow(i,w,m,v,H,E,O),i.renderBufferDirect(v,null,H,E,w,O),w.onAfterShadow(i,w,m,v,H,E,O)}}}else if(X.visible){let $=T(w,X,R,k);w.onBeforeShadow(i,w,m,v,H,$,null),i.renderBufferDirect(v,null,H,$,w,null),w.onAfterShadow(i,w,m,v,H,$,null)}}let U=w.children;for(let H=0,X=U.length;H<X;H++)P(U[H],m,v,R,D,k)}function C(w){w.target.removeEventListener("dispose",C);for(let v in c){let R=c[v],D=w.target.uuid;D in R&&(R[D].dispose(),delete R[D])}}}function rM(i,e){function t(){let L=!1,J=new ct,ae=null,ce=new ct(0,0,0,0);return{setMask:function(xe){ae!==xe&&!L&&(i.colorMask(xe,xe,xe,xe),ae=xe)},setLocked:function(xe){L=xe},setClear:function(xe,Me,Ge,le,Qe){Qe===!0&&(xe*=le,Me*=le,Ge*=le),J.set(xe,Me,Ge,le),ce.equals(J)===!1&&(i.clearColor(xe,Me,Ge,le),ce.copy(J))},reset:function(){L=!1,ae=null,ce.set(-1,0,0,0)}}}function n(){let L=!1,J=!1,ae=null,ce=null,xe=null;return{setReversed:function(Me){if(J!==Me){let Ge=e.get("EXT_clip_control");Me?Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.ZERO_TO_ONE_EXT):Ge.clipControlEXT(Ge.LOWER_LEFT_EXT,Ge.NEGATIVE_ONE_TO_ONE_EXT),J=Me;let le=xe;xe=null,this.setClear(le)}},getReversed:function(){return J},setTest:function(Me){Me?se(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(Me){ae!==Me&&!L&&(i.depthMask(Me),ae=Me)},setFunc:function(Me){if(J&&(Me=Lf[Me]),ce!==Me){switch(Me){case Ra:i.depthFunc(i.NEVER);break;case La:i.depthFunc(i.ALWAYS);break;case Na:i.depthFunc(i.LESS);break;case er:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case za:i.depthFunc(i.GEQUAL);break;case Ba:i.depthFunc(i.GREATER);break;case Ua:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=Me}},setLocked:function(Me){L=Me},setClear:function(Me){xe!==Me&&(xe=Me,J&&(Me=1-Me),i.clearDepth(Me))},reset:function(){L=!1,ae=null,ce=null,xe=null,J=!1}}}function s(){let L=!1,J=null,ae=null,ce=null,xe=null,Me=null,Ge=null,le=null,Qe=null;return{setTest:function(Ne){L||(Ne?se(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(Ne){J!==Ne&&!L&&(i.stencilMask(Ne),J=Ne)},setFunc:function(Ne,ye,Ke){(ae!==Ne||ce!==ye||xe!==Ke)&&(i.stencilFunc(Ne,ye,Ke),ae=Ne,ce=ye,xe=Ke)},setOp:function(Ne,ye,Ke){(Me!==Ne||Ge!==ye||le!==Ke)&&(i.stencilOp(Ne,ye,Ke),Me=Ne,Ge=ye,le=Ke)},setLocked:function(Ne){L=Ne},setClear:function(Ne){Qe!==Ne&&(i.clearStencil(Ne),Qe=Ne)},reset:function(){L=!1,J=null,ae=null,ce=null,xe=null,Me=null,Ge=null,le=null,Qe=null}}}let r=new t,o=new n,a=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],M=null,p=!1,A=null,x=null,T=null,P=null,C=null,w=null,m=null,v=new Ce(0,0,0),R=0,D=!1,k=null,V=null,U=null,H=null,X=null,$=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),S=!1,N=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(O)[1]),S=N>=1):O.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),S=N>=2);let b=null,E={},Y=i.getParameter(i.SCISSOR_BOX),K=i.getParameter(i.VIEWPORT),B=new ct().fromArray(Y),Q=new ct().fromArray(K);function ne(L,J,ae,ce){let xe=new Uint8Array(4),Me=i.createTexture();i.bindTexture(L,Me),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ge=0;Ge<ae;Ge++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(J,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,xe):i.texImage2D(J+Ge,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xe);return Me}let re={};re[i.TEXTURE_2D]=ne(i.TEXTURE_2D,i.TEXTURE_2D,1),re[i.TEXTURE_CUBE_MAP]=ne(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[i.TEXTURE_2D_ARRAY]=ne(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),re[i.TEXTURE_3D]=ne(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(er),ot(!1),Vt(ch),se(i.CULL_FACE),rt(Ui);function se(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function be(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Xe(L,J){return L===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===J&&d[i.READ_FRAMEBUFFER]===J?!1:(i.bindFramebuffer(i.FRAMEBUFFER,J),d[i.DRAW_FRAMEBUFFER]=J,d[i.READ_FRAMEBUFFER]=J,!0):d[L]===J?!1:(i.bindFramebuffer(L,J),d[L]=J,!0)}function we(L){return L===i.FRAMEBUFFER&&(L=i.DRAW_FRAMEBUFFER),d[L]||null}function Be(L,J){let ae=g,ce=!1;if(L){ae=f.get(J),ae===void 0&&(ae=[],f.set(J,ae));let xe=L.textures;if(ae.length!==xe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let Me=0,Ge=xe.length;Me<Ge;Me++)ae[Me]=i.COLOR_ATTACHMENT0+Me;ae.length=xe.length,ce=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ae)}function Ze(L){return M!==L?(i.useProgram(L),M=L,!0):!1}let Te={[Es]:i.FUNC_ADD,[ef]:i.FUNC_SUBTRACT,[tf]:i.FUNC_REVERSE_SUBTRACT};Te[nf]=i.MIN,Te[sf]=i.MAX;let ut={[rf]:i.ZERO,[of]:i.ONE,[af]:i.SRC_COLOR,[dh]:i.SRC_ALPHA,[ff]:i.SRC_ALPHA_SATURATE,[uf]:i.DST_COLOR,[cf]:i.DST_ALPHA,[lf]:i.ONE_MINUS_SRC_COLOR,[fh]:i.ONE_MINUS_SRC_ALPHA,[df]:i.ONE_MINUS_DST_COLOR,[hf]:i.ONE_MINUS_DST_ALPHA,[pf]:i.CONSTANT_COLOR,[Af]:i.ONE_MINUS_CONSTANT_COLOR,[mf]:i.CONSTANT_ALPHA,[gf]:i.ONE_MINUS_CONSTANT_ALPHA};function rt(L,J,ae,ce,xe,Me,Ge,le,Qe,Ne){if(L===Ui){p===!0&&(be(i.BLEND),p=!1);return}if(p===!1&&(se(i.BLEND),p=!0),L!==$d){if(L!==A||Ne!==D){if((x!==Es||C!==Es)&&(i.blendEquation(i.FUNC_ADD),x=Es,C=Es),Ne)switch(L){case Mr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFunc(i.ONE,i.ONE);break;case hh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case uh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",L);break}else switch(L){case Mr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ts:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case hh:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case uh:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",L);break}T=null,P=null,w=null,m=null,v.set(0,0,0),R=0,A=L,D=Ne}return}xe=xe||J,Me=Me||ae,Ge=Ge||ce,(J!==x||xe!==C)&&(i.blendEquationSeparate(Te[J],Te[xe]),x=J,C=xe),(ae!==T||ce!==P||Me!==w||Ge!==m)&&(i.blendFuncSeparate(ut[ae],ut[ce],ut[Me],ut[Ge]),T=ae,P=ce,w=Me,m=Ge),(le.equals(v)===!1||Qe!==R)&&(i.blendColor(le.r,le.g,le.b,Qe),v.copy(le),R=Qe),A=L,D=!1}function Tt(L,J){L.side===Ut?be(i.CULL_FACE):se(i.CULL_FACE);let ae=L.side===Kt;J&&(ae=!ae),ot(ae),L.blending===Mr&&L.transparent===!1?rt(Ui):rt(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let ce=L.stencilWrite;a.setTest(ce),ce&&(a.setMask(L.stencilWriteMask),a.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),a.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),hn(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function ot(L){k!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),k=L)}function Vt(L){L!==qd?(se(i.CULL_FACE),L!==V&&(L===ch?i.cullFace(i.BACK):L===Jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),V=L}function At(L){L!==U&&(S&&i.lineWidth(L),U=L)}function hn(L,J,ae){L?(se(i.POLYGON_OFFSET_FILL),(H!==J||X!==ae)&&(H=J,X=ae,o.getReversed()&&(J=-J,ae=-ae),i.polygonOffset(J,ae))):be(i.POLYGON_OFFSET_FILL)}function gn(L){L?se(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function vn(L){L===void 0&&(L=i.TEXTURE0+$-1),b!==L&&(i.activeTexture(L),b=L)}function G(L,J,ae){ae===void 0&&(b===null?ae=i.TEXTURE0+$-1:ae=b);let ce=E[ae];ce===void 0&&(ce={type:void 0,texture:void 0},E[ae]=ce),(ce.type!==L||ce.texture!==J)&&(b!==ae&&(i.activeTexture(ae),b=ae),i.bindTexture(L,J||re[L]),ce.type=L,ce.texture=J)}function xn(){let L=E[b];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function _t(){try{i.compressedTexImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function de(){try{i.texSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function Rt(){try{i.texSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function Fe(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function I(){try{i.texStorage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function y(){try{i.texStorage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function W(){try{i.texImage2D(...arguments)}catch(L){ke("WebGLState:",L)}}function oe(){try{i.texImage3D(...arguments)}catch(L){ke("WebGLState:",L)}}function ie(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ue(L,J){u[L]!==J&&(i.pixelStorei(L,J),u[L]=J)}function me(L){B.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),B.copy(L))}function ee(L){Q.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Q.copy(L))}function te(L,J){let ae=c.get(J);ae===void 0&&(ae=new WeakMap,c.set(J,ae));let ce=ae.get(L);ce===void 0&&(ce=i.getUniformBlockIndex(J,L.name),i.uniformBlockBinding(J,ce,ce),ae.set(L,ce))}function fe(L,J,ae){let xe=c.get(J).get(L);l[xe]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,xe,ae),l[xe]=ae)}function Ie(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},b=null,E={},d={},l={},f=new WeakMap,g=[],M=null,p=!1,A=null,x=null,T=null,P=null,C=null,w=null,m=null,v=new Ce(0,0,0),R=0,D=!1,k=null,V=null,U=null,H=null,X=null,B.set(0,0,i.canvas.width,i.canvas.height),Q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:be,bindFramebuffer:Xe,getBoundFramebuffer:we,drawBuffers:Be,useProgram:Ze,setBlending:rt,setMaterial:Tt,setFlipSided:ot,setCullFace:Vt,setLineWidth:At,setPolygonOffset:hn,setScissorTest:gn,activeTexture:vn,bindTexture:G,unbindTexture:xn,compressedTexImage2D:gt,compressedTexImage3D:_t,texImage2D:W,texImage3D:oe,pixelStorei:ue,getParameter:ie,updateUBOMapping:te,uniformBlockBinding:fe,texStorage2D:I,texStorage3D:y,texSubImage2D:de,texSubImage3D:Rt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Fe,scissor:me,viewport:ee,reset:Ie}}function oM(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ee,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,M=new FinalizationRegistry(I=>g.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(I,y){return p?new OffscreenCanvas(I,y):ir("canvas")}function x(I,y,W){let oe=1,ie=Fe(I);if((ie.width>W||ie.height>W)&&(oe=W/Math.max(ie.width,ie.height)),oe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let ue=Math.floor(oe*ie.width),me=Math.floor(oe*ie.height);d===void 0&&(d=A(ue,me));let ee=y?A(ue,me):d;return ee.width=ue,ee.height=me,ee.getContext("2d").drawImage(I,0,0,ue,me),Oe("WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+ue+"x"+me+")."),ee}else return"data"in I&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),I;return I}function T(I){return I.type===an&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function P(I){i.generateMipmap(I)}function C(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(I,y,W,oe,ie,ue=!1){if(I!==null){if(i[I]!==void 0)return i[I];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let me;oe&&(me=e.get("EXT_texture_norm16"),me||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=y;if(y===i.RED&&(W===i.FLOAT&&(ee=i.R32F),W===i.HALF_FLOAT&&(ee=i.R16F),W===i.UNSIGNED_BYTE&&(ee=i.R8),W===i.UNSIGNED_SHORT&&me&&(ee=me.R16_EXT),W===i.SHORT&&me&&(ee=me.R16_SNORM_EXT)),y===i.RED_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.R8UI),W===i.UNSIGNED_SHORT&&(ee=i.R16UI),W===i.UNSIGNED_INT&&(ee=i.R32UI),W===i.BYTE&&(ee=i.R8I),W===i.SHORT&&(ee=i.R16I),W===i.INT&&(ee=i.R32I)),y===i.RG&&(W===i.FLOAT&&(ee=i.RG32F),W===i.HALF_FLOAT&&(ee=i.RG16F),W===i.UNSIGNED_BYTE&&(ee=i.RG8),W===i.UNSIGNED_SHORT&&me&&(ee=me.RG16_EXT),W===i.SHORT&&me&&(ee=me.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RG8UI),W===i.UNSIGNED_SHORT&&(ee=i.RG16UI),W===i.UNSIGNED_INT&&(ee=i.RG32UI),W===i.BYTE&&(ee=i.RG8I),W===i.SHORT&&(ee=i.RG16I),W===i.INT&&(ee=i.RG32I)),y===i.RGB_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGB8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGB16UI),W===i.UNSIGNED_INT&&(ee=i.RGB32UI),W===i.BYTE&&(ee=i.RGB8I),W===i.SHORT&&(ee=i.RGB16I),W===i.INT&&(ee=i.RGB32I)),y===i.RGBA_INTEGER&&(W===i.UNSIGNED_BYTE&&(ee=i.RGBA8UI),W===i.UNSIGNED_SHORT&&(ee=i.RGBA16UI),W===i.UNSIGNED_INT&&(ee=i.RGBA32UI),W===i.BYTE&&(ee=i.RGBA8I),W===i.SHORT&&(ee=i.RGBA16I),W===i.INT&&(ee=i.RGBA32I)),y===i.RGB&&(W===i.UNSIGNED_SHORT&&me&&(ee=me.RGB16_EXT),W===i.SHORT&&me&&(ee=me.RGB16_SNORM_EXT),W===i.UNSIGNED_INT_5_9_9_9_REV&&(ee=i.RGB9_E5),W===i.UNSIGNED_INT_10F_11F_11F_REV&&(ee=i.R11F_G11F_B10F)),y===i.RGBA){let te=ue?Qr:qe.getTransfer(ie);W===i.FLOAT&&(ee=i.RGBA32F),W===i.HALF_FLOAT&&(ee=i.RGBA16F),W===i.UNSIGNED_BYTE&&(ee=te===dt?i.SRGB8_ALPHA8:i.RGBA8),W===i.UNSIGNED_SHORT&&me&&(ee=me.RGBA16_EXT),W===i.SHORT&&me&&(ee=me.RGBA16_SNORM_EXT),W===i.UNSIGNED_SHORT_4_4_4_4&&(ee=i.RGBA4),W===i.UNSIGNED_SHORT_5_5_5_1&&(ee=i.RGB5_A1)}return(ee===i.R16F||ee===i.R32F||ee===i.RG16F||ee===i.RG32F||ee===i.RGBA16F||ee===i.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function m(I,y){let W;return I?y===null||y===Qn||y===Is?W=i.DEPTH24_STENCIL8:y===an?W=i.DEPTH32F_STENCIL8:y===_r&&(W=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Qn||y===Is?W=i.DEPTH_COMPONENT24:y===an?W=i.DEPTH_COMPONENT32F:y===_r&&(W=i.DEPTH_COMPONENT16),W}function v(I,y){return T(I)===!0||I.isFramebufferTexture&&I.minFilter!==Pt&&I.minFilter!==Xt?Math.log2(Math.max(y.width,y.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?y.mipmaps.length:1}function R(I){let y=new WeakRef(I);n.get(I).__ref=y,g.add(y),M.register(I,y,y)}function D(I){let y=n.get(I).__ref;y!==void 0&&(g.delete(y),M.unregister(y))}function k(I){U(I.target)}function V(I){H(I.target)}function U(I){I.removeEventListener("dispose",k),D(I),$(I),I.isVideoTexture&&h.delete(I),I.isHTMLTexture&&u.delete(I)}function H(I){I.removeEventListener("dispose",V),D(I),N(I)}function X(){for(let I of g){let y=I.deref();y!==void 0&&(y.isRenderTarget===!0?H(y):U(y))}g.clear(),u.clear()}function $(I){let y=n.get(I);if(y.__webglInit===void 0)return;let W=I.source,oe=f.get(W);if(oe){let ie=oe[y.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&S(I),Object.keys(oe).length===0&&f.delete(W)}n.remove(I)}function S(I){let y=n.get(I);i.deleteTexture(y.__webglTexture);let W=I.source,oe=f.get(W);delete oe[y.__cacheKey],o.memory.textures--}function N(I){let y=n.get(I);y.__depthDisposeCallback&&y.__depthDisposeCallback();let W=I.depthTexture;if(W&&W.renderTarget===I&&U(W),I.isWebGLCubeRenderTarget)for(let ie=0;ie<6;ie++){if(Array.isArray(y.__webglFramebuffer[ie]))for(let ue=0;ue<y.__webglFramebuffer[ie].length;ue++)i.deleteFramebuffer(y.__webglFramebuffer[ie][ue]);else i.deleteFramebuffer(y.__webglFramebuffer[ie]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[ie])}else{if(Array.isArray(y.__webglFramebuffer))for(let ie=0;ie<y.__webglFramebuffer.length;ie++)i.deleteFramebuffer(y.__webglFramebuffer[ie]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ie=0;ie<y.__webglColorRenderbuffer.length;ie++)y.__webglColorRenderbuffer[ie]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[ie]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let oe=I.textures;for(let ie=0,ue=oe.length;ie<ue;ie++){let me=n.get(oe[ie]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(oe[ie])}n.remove(I)}let O=0;function b(){O=0}function E(){return O}function Y(I){O=I}function K(){let I=O;return I>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,I}function B(I){let y=[];return y.push(I.wrapS),y.push(I.wrapT),y.push(I.wrapR||0),y.push(I.magFilter),y.push(I.minFilter),y.push(I.anisotropy),y.push(I.internalFormat),y.push(I.format),y.push(I.type),y.push(I.generateMipmaps),y.push(I.mipmapsAutoUpdate),y.push(I.premultiplyAlpha),y.push(I.flipY),y.push(I.unpackAlignment),y.push(I.colorSpace),y.join()}function Q(I,y){let W=n.get(I);if(I.isVideoTexture&&Rt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&W.__version!==I.version){let oe=I.image;if(oe===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(oe.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{rt(W,I,y);return}}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,W.__webglTexture,i.TEXTURE0+y)}function ne(I,y){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){rt(W,I,y);return}else I.isExternalTexture&&(W.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,W.__webglTexture,i.TEXTURE0+y)}function re(I,y){let W=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&W.__version!==I.version){rt(W,I,y);return}t.bindTexture(i.TEXTURE_3D,W.__webglTexture,i.TEXTURE0+y)}function se(I,y){let W=n.get(I);if(I.version>0&&W.__version!==I.version){Tt(W,I,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture,i.TEXTURE0+y)}let be={[qi]:i.REPEAT,[Ln]:i.CLAMP_TO_EDGE,[tr]:i.MIRRORED_REPEAT},Xe={[Pt]:i.NEAREST,[yr]:i.NEAREST_MIPMAP_NEAREST,[Eo]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[nl]:i.LINEAR_MIPMAP_NEAREST,[hi]:i.LINEAR_MIPMAP_LINEAR},we={[Sf]:i.NEVER,[Sh]:i.ALWAYS,[bf]:i.LESS,[wh]:i.LEQUAL,[Tf]:i.EQUAL,[Ph]:i.GEQUAL,[Ef]:i.GREATER,[Cf]:i.NOTEQUAL};function Be(I,y){let W=y.magFilter,oe=y.minFilter;if(y.type===an&&y.format!==ni&&y.format!==ui&&e.has("OES_texture_float_linear")===!1&&((W!==Pt||oe!==Pt&&oe!==yr)&&On("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),W=Pt,oe=oe!==Pt&&oe!==Xt&&y.mipmaps.length>0?yr:Pt),i.texParameteri(I,i.TEXTURE_WRAP_S,be[y.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,be[y.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,be[y.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Xe[W]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Xe[oe]),y.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,we[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Pt||y.minFilter!==Eo&&y.minFilter!==hi||y.type===an&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ze(I,y){let W=!1;I.__webglInit===void 0&&(I.__webglInit=!0,y.addEventListener("dispose",k),R(y));let oe=y.source,ie=f.get(oe);ie===void 0&&(ie={},f.set(oe,ie));let ue=B(y);if(ue!==I.__cacheKey){ie[ue]===void 0&&(ie[ue]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ie[ue].usedTimes++;let me=ie[I.__cacheKey];me!==void 0&&(ie[I.__cacheKey].usedTimes--,me.usedTimes===0&&S(y)),I.__cacheKey=ue,I.__webglTexture=ie[ue].texture}return W}function Te(I,y,W){return Math.floor(Math.floor(I/W)/y)}function ut(I,y,W,oe){let ue=I.updateRanges;if(ue.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,W,oe,y.data);else{ue.sort((Ie,L)=>Ie.start-L.start);let me=0;for(let Ie=1;Ie<ue.length;Ie++){let L=ue[me],J=ue[Ie],ae=L.start+L.count,ce=Te(J.start,y.width,4),xe=Te(L.start,y.width,4);J.start<=ae+1&&ce===xe&&Te(J.start+J.count-1,y.width,4)===ce?L.count=Math.max(L.count,J.start+J.count-L.start):(++me,ue[me]=J)}ue.length=me+1;let ee=t.getParameter(i.UNPACK_ROW_LENGTH),te=t.getParameter(i.UNPACK_SKIP_PIXELS),fe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Ie=0,L=ue.length;Ie<L;Ie++){let J=ue[Ie],ae=Math.floor(J.start/4),ce=Math.ceil(J.count/4),xe=ae%y.width,Me=Math.floor(ae/y.width),Ge=ce,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,xe),t.pixelStorei(i.UNPACK_SKIP_ROWS,Me),t.texSubImage2D(i.TEXTURE_2D,0,xe,Me,Ge,le,W,oe,y.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,ee),t.pixelStorei(i.UNPACK_SKIP_PIXELS,te),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe)}}function rt(I,y,W){let oe=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(oe=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(oe=i.TEXTURE_3D);let ie=Ze(I,y),ue=y.source;t.bindTexture(oe,I.__webglTexture,i.TEXTURE0+W);let me=n.get(ue);if(ue.version!==me.__version||ie===!0){if(t.activeTexture(i.TEXTURE0+W),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let le=qe.getPrimaries(qe.workingColorSpace),Qe=y.colorSpace===Gi?null:qe.getPrimaries(y.colorSpace),Ne=y.colorSpace===Gi||le===Qe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ne)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let te=x(y.image,!1,s.maxTextureSize);te=Ue(y,te);let fe=r.convert(y.format,y.colorSpace),Ie=r.convert(y.type),L=w(y.internalFormat,fe,Ie,y.normalized,y.colorSpace,y.isVideoTexture);Be(oe,y);let J,ae=y.mipmaps,ce=y.isVideoTexture!==!0,xe=me.__version===void 0||ie===!0,Me=ue.dataReady,Ge=v(y,te);if(y.isDepthTexture)L=m(y.format===ui,y.type),xe&&(ce?t.texStorage2D(i.TEXTURE_2D,1,L,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,fe,Ie,null));else if(y.isDataTexture)if(ae.length>0){ce&&xe&&t.texStorage2D(i.TEXTURE_2D,Ge,L,ae[0].width,ae[0].height);for(let le=0,Qe=ae.length;le<Qe;le++)J=ae[le],ce?Me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,J.width,J.height,fe,Ie,J.data):t.texImage2D(i.TEXTURE_2D,le,L,J.width,J.height,0,fe,Ie,J.data);y.generateMipmaps=!1}else ce?(xe&&t.texStorage2D(i.TEXTURE_2D,Ge,L,te.width,te.height),Me&&ut(y,te,fe,Ie)):t.texImage2D(i.TEXTURE_2D,0,L,te.width,te.height,0,fe,Ie,te.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,L,ae[0].width,ae[0].height,te.depth);for(let le=0,Qe=ae.length;le<Qe;le++)if(J=ae[le],y.format!==Bn)if(fe!==null)if(ce){if(Me)if(y.layerUpdates.size>0){let Ne=Oh(J.width,J.height,y.format,y.type);for(let ye of y.layerUpdates){let Ke=J.data.subarray(ye*Ne/J.data.BYTES_PER_ELEMENT,(ye+1)*Ne/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,ye,J.width,J.height,1,fe,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,te.depth,fe,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,L,J.width,J.height,te.depth,0,J.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,te.depth,fe,Ie,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,L,J.width,J.height,te.depth,0,fe,Ie,J.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&xe&&t.texStorage2D(i.TEXTURE_2D,Ge,L,ae[0].width,ae[0].height);for(let le=0,Qe=ae.length;le<Qe;le++)J=ae[le],y.format!==Bn?fe!==null?ce?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,J.width,J.height,fe,J.data):t.compressedTexImage2D(i.TEXTURE_2D,le,L,J.width,J.height,0,J.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,J.width,J.height,fe,Ie,J.data):t.texImage2D(i.TEXTURE_2D,le,L,J.width,J.height,0,fe,Ie,J.data)}else if(y.isDataArrayTexture)if(ce){if(xe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ge,L,te.width,te.height,te.depth),Me)if(y.layerUpdates.size>0){let le=Oh(te.width,te.height,y.format,y.type);for(let Qe of y.layerUpdates){let Ne=te.data.subarray(Qe*le/te.data.BYTES_PER_ELEMENT,(Qe+1)*le/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Qe,te.width,te.height,1,fe,Ie,Ne)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,fe,Ie,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,L,te.width,te.height,te.depth,0,fe,Ie,te.data);else if(y.isData3DTexture)ce?(xe&&t.texStorage3D(i.TEXTURE_3D,Ge,L,te.width,te.height,te.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,fe,Ie,te.data)):t.texImage3D(i.TEXTURE_3D,0,L,te.width,te.height,te.depth,0,fe,Ie,te.data);else if(y.isFramebufferTexture){if(xe)if(ce)t.texStorage2D(i.TEXTURE_2D,Ge,L,te.width,te.height);else{let le=te.width,Qe=te.height;for(let Ne=0;Ne<Ge;Ne++)t.texImage2D(i.TEXTURE_2D,Ne,L,le,Qe,0,fe,Ie,null),le>>=1,Qe>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let le=i.canvas;if(le.getAttribute("content")!=="drawable"&&le.setAttribute("content","drawable"),te.hasAttribute("drawable")||te.setAttribute("drawable",""),te.parentNode!==le){le.appendChild(te),u.add(y),le.onpaint=Ke=>{let Ft=Ke.changedElements;for(let kn of u)Ft.includes(kn.image)&&(kn.needsUpdate=!0)},le.requestPaint();return}let Qe;try{Qe=le.getElementImageDefaultSize(te)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;le.requestPaint();return}let Ne=Math.ceil(Qe.width),ye=Math.ceil(Qe.height);if(Ne===0||ye===0)return;(xe||I.__width!==Ne||I.__height!==ye)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ne,ye,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=Ne,I.__height=ye),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,te,{width:Ne,height:ye}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ce&&xe){let le=Fe(ae[0]);t.texStorage2D(i.TEXTURE_2D,Ge,L,le.width,le.height)}for(let le=0,Qe=ae.length;le<Qe;le++)J=ae[le],ce?Me&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,fe,Ie,J):t.texImage2D(i.TEXTURE_2D,le,L,fe,Ie,J);y.generateMipmaps=!1}else if(ce){if(xe){let le=Fe(te);t.texStorage2D(i.TEXTURE_2D,Ge,L,le.width,le.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,Ie,te)}else t.texImage2D(i.TEXTURE_2D,0,L,fe,Ie,te);T(y)&&y.mipmapsAutoUpdate===!0&&P(oe),me.__version=ue.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function Tt(I,y,W){if(y.image.length!==6)return;let oe=Ze(I,y),ie=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+W);let ue=n.get(ie);if(ie.version!==ue.__version||oe===!0){t.activeTexture(i.TEXTURE0+W);let me=qe.getPrimaries(qe.workingColorSpace),ee=y.colorSpace===Gi?null:qe.getPrimaries(y.colorSpace),te=y.colorSpace===Gi||me===ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let fe=y.isCompressedTexture||y.image[0].isCompressedTexture,Ie=y.image[0]&&y.image[0].isDataTexture,L=[];for(let ye=0;ye<6;ye++)!fe&&!Ie?L[ye]=x(y.image[ye],!0,s.maxCubemapSize):L[ye]=Ie?y.image[ye].image:y.image[ye],L[ye]=Ue(y,L[ye]);let J=L[0],ae=r.convert(y.format,y.colorSpace),ce=r.convert(y.type),xe=w(y.internalFormat,ae,ce,y.normalized,y.colorSpace),Me=y.isVideoTexture!==!0,Ge=ue.__version===void 0||oe===!0,le=ie.dataReady,Qe=v(y,J);Be(i.TEXTURE_CUBE_MAP,y);let Ne;if(y.isDepthTexture){if(xe=m(y.format===ui,y.type),Ge)if(Me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,xe,J.width,J.height);else for(let ye=0;ye<6;ye++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,J.width,J.height,0,ae,ce,null)}else if(fe){Me&&Ge&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,xe,J.width,J.height);for(let ye=0;ye<6;ye++){Ne=L[ye].mipmaps;for(let Ke=0;Ke<Ne.length;Ke++){let Ft=Ne[Ke];y.format!==Bn?ae!==null?Me?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,Ft.width,Ft.height,ae,Ft.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,xe,Ft.width,Ft.height,0,Ft.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,0,0,Ft.width,Ft.height,ae,ce,Ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke,xe,Ft.width,Ft.height,0,ae,ce,Ft.data)}}}else{if(Ne=y.mipmaps,Me&&Ge){Ne.length>0&&Qe++;let ye=Fe(L[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Qe,xe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ie){Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,L[ye].width,L[ye].height,ae,ce,L[ye].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,L[ye].width,L[ye].height,0,ae,ce,L[ye].data);for(let Ke=0;Ke<Ne.length;Ke++){let kn=Ne[Ke].image[ye].image;Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,kn.width,kn.height,ae,ce,kn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,xe,kn.width,kn.height,0,ae,ce,kn.data)}}else{Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,ae,ce,L[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,xe,ae,ce,L[ye]);for(let Ke=0;Ke<Ne.length;Ke++){let Ft=Ne[Ke];Me?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,0,0,ae,ce,Ft.image[ye]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Ke+1,xe,ae,ce,Ft.image[ye])}}}T(y)&&y.mipmapsAutoUpdate===!0&&P(i.TEXTURE_CUBE_MAP),ue.__version=ie.version,y.onUpdate&&y.onUpdate(y)}I.__version=y.version}function ot(I,y,W,oe,ie,ue){let me=r.convert(W.format,W.colorSpace),ee=r.convert(W.type),te=w(W.internalFormat,me,ee,W.normalized,W.colorSpace),fe=n.get(y),Ie=n.get(W);if(Ie.__renderTarget=y,!fe.__hasExternalTextures){let L=Math.max(1,y.width>>ue),J=Math.max(1,y.height>>ue);ie===i.TEXTURE_3D||ie===i.TEXTURE_2D_ARRAY?t.texImage3D(ie,ue,te,L,J,y.depth,0,me,ee,null):t.texImage2D(ie,ue,te,L,J,0,me,ee,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,ie,Ie.__webglTexture,0,_t(y)):(ie===i.TEXTURE_2D||ie>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,oe,ie,Ie.__webglTexture,ue),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(I,y,W){if(i.bindRenderbuffer(i.RENDERBUFFER,I),y.depthBuffer){let oe=y.depthTexture,ie=oe&&oe.isDepthTexture?oe.type:null,ue=m(y.stencilBuffer,ie),me=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(y),ue,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(y),ue,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ue,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,I)}else{let oe=y.textures;for(let ie=0;ie<oe.length;ie++){let ue=oe[ie],me=r.convert(ue.format,ue.colorSpace),ee=r.convert(ue.type),te=w(ue.internalFormat,me,ee,ue.normalized,ue.colorSpace);de(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,_t(y),te,y.width,y.height):W?i.renderbufferStorageMultisample(i.RENDERBUFFER,_t(y),te,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,te,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(I,y,W){let oe=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let ie=n.get(y.depthTexture);ie.__renderTarget=y;let ue=oe?y.depthTexture.image[0]:y.depthTexture.image;(!ie.__webglTexture||ue.width!==y.width||ue.height!==y.height)&&(ue.width=y.width,ue.height=y.height,y.depthTexture.needsUpdate=!0),oe?se(y.depthTexture,0):Q(y.depthTexture,0);let me=ie.__webglTexture,ee=_t(y),te=oe?i.TEXTURE_CUBE_MAP_POSITIVE_X+W:i.TEXTURE_2D,fe=y.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===ni)de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,te,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,te,me,0);else if(y.depthTexture.format===ui)de(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,fe,te,me,0,ee):i.framebufferTexture2D(i.FRAMEBUFFER,fe,te,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function hn(I){let y=n.get(I),W=I.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==I.depthTexture){let oe=I.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),oe){let ie=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,oe.removeEventListener("dispose",ie)};oe.addEventListener("dispose",ie),y.__depthDisposeCallback=ie}y.__boundDepthTexture=oe}if(I.depthTexture&&!y.__autoAllocateDepthBuffer)if(W)for(let oe=0;oe<6;oe++)At(y.__webglFramebuffer[oe],I,oe);else I.texture.mipmaps.length>0?At(y.__webglFramebuffer[0],I,0):At(y.__webglFramebuffer,I,0);else if(W){y.__webglDepthbuffer=[];for(let oe=0;oe<6;oe++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[oe]),y.__webglDepthbuffer[oe]===void 0)y.__webglDepthbuffer[oe]=i.createRenderbuffer(),Vt(y.__webglDepthbuffer[oe],I,!1);else{let ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer[oe];i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ue)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Vt(y.__webglDepthbuffer,I,!1);else{let ie=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ue=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ue),i.framebufferRenderbuffer(i.FRAMEBUFFER,ie,i.RENDERBUFFER,ue)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function gn(I,y,W){let oe=n.get(I);y!==void 0&&ot(oe.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),W!==void 0&&hn(I)}function vn(I){let y=I.texture,W=n.get(I),oe=n.get(y);I.addEventListener("dispose",V),R(I);let ie=I.textures,ue=I.isWebGLCubeRenderTarget===!0,me=ie.length>1;if(me||(oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture()),oe.__version=y.version,o.memory.textures++),ue){W.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0){W.__webglFramebuffer[ee]=[];for(let te=0;te<y.mipmaps.length;te++)W.__webglFramebuffer[ee][te]=i.createFramebuffer()}else W.__webglFramebuffer[ee]=i.createFramebuffer()}else{if(y.mipmaps.length>0){W.__webglFramebuffer=[];for(let ee=0;ee<y.mipmaps.length;ee++)W.__webglFramebuffer[ee]=i.createFramebuffer()}else W.__webglFramebuffer=i.createFramebuffer();if(me)for(let ee=0,te=ie.length;ee<te;ee++){let fe=n.get(ie[ee]);fe.__webglTexture===void 0&&(fe.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&de(I)===!1){W.__webglMultisampledFramebuffer=i.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let ee=0;ee<ie.length;ee++){let te=ie[ee];W.__webglColorRenderbuffer[ee]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,W.__webglColorRenderbuffer[ee]);let fe=r.convert(te.format,te.colorSpace),Ie=r.convert(te.type),L=w(te.internalFormat,fe,Ie,te.normalized,te.colorSpace,I.isXRRenderTarget===!0),J=_t(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,L,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,W.__webglColorRenderbuffer[ee])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(W.__webglDepthRenderbuffer=i.createRenderbuffer(),Vt(W.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ue){t.bindTexture(i.TEXTURE_CUBE_MAP,oe.__webglTexture),Be(i.TEXTURE_CUBE_MAP,y);for(let ee=0;ee<6;ee++)if(y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)ot(W.__webglFramebuffer[ee][te],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,te);else ot(W.__webglFramebuffer[ee],I,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);T(y)?P(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(me){for(let ee=0,te=ie.length;ee<te;ee++){let fe=ie[ee],Ie=n.get(fe),L=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(L=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(L,Ie.__webglTexture),Be(L,fe),ot(W.__webglFramebuffer,I,fe,i.COLOR_ATTACHMENT0+ee,L,0),T(fe)&&P(L)}t.unbindTexture()}else{let ee=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ee=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ee,oe.__webglTexture),Be(ee,y),y.mipmaps.length>0)for(let te=0;te<y.mipmaps.length;te++)ot(W.__webglFramebuffer[te],I,y,i.COLOR_ATTACHMENT0,ee,te);else ot(W.__webglFramebuffer,I,y,i.COLOR_ATTACHMENT0,ee,0);T(y)?P(ee):y.mipmaps.length>0&&i.texParameteri(ee,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&hn(I)}function G(I){let y=I.textures;for(let W=0,oe=y.length;W<oe;W++){let ie=y[W];if(T(ie)&&ie.mipmapsAutoUpdate===!0){let ue=C(I),me=n.get(ie).__webglTexture;t.bindTexture(ue,me),P(ue),t.unbindTexture()}}}let xn=[];function gt(I){if(I.samples>0){if(de(I)===!1){let y=I.textures,W=I.width,oe=I.height,ie=i.COLOR_BUFFER_BIT,ue=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(I),ee=y.length>1;if(ee)for(let fe=0;fe<y.length;fe++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let fe=0;fe<y.length;fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ie|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ie|=i.STENCIL_BUFFER_BIT)),ee){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ie=n.get(y[fe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ie,0)}i.blitFramebuffer(0,0,W,oe,0,0,W,oe,ie,i.NEAREST),l===!0&&(xn.length=0,xn.push(i.COLOR_ATTACHMENT0+fe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&xn.push(ue),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xn))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ee)for(let fe=0;fe<y.length;fe++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.RENDERBUFFER,me.__webglColorRenderbuffer[fe]);let Ie=n.get(y[fe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+fe,i.TEXTURE_2D,Ie,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let y=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function _t(I){return Math.min(s.maxSamples,I.samples)}function de(I){let y=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Rt(I){let y=o.render.frame;h.get(I)!==y&&(h.set(I,y),I.update())}function Ue(I,y){let W=I.colorSpace,oe=I.format,ie=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||W!==fn&&W!==Gi&&(qe.getTransfer(W)===dt?(oe!==Bn||ie!==Pn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",W)),y}function Fe(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=b,this.getTextureUnits=E,this.setTextureUnits=Y,this.setTexture2D=Q,this.setTexture2DArray=ne,this.setTexture3D=re,this.setTextureCube=se,this.rebindTextures=gn,this.setupRenderTarget=vn,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=hn,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=de,this.dispose=X}function aM(i,e){function t(n,s=Gi){let r,o=qe.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===sl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===rl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===vh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mh)return i.BYTE;if(n===gh)return i.SHORT;if(n===_r)return i.UNSIGNED_SHORT;if(n===il)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===an)return i.FLOAT;if(n===Yt)return i.HALF_FLOAT;if(n===Mh)return i.ALPHA;if(n===yh)return i.RGB;if(n===Bn)return i.RGBA;if(n===ni)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===al)return i.RED_INTEGER;if(n===ts)return i.RG;if(n===ll)return i.RG_INTEGER;if(n===cl)return i.RGBA_INTEGER;if(n===Co||n===Io||n===Do||n===Ro)if(o===dt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Co)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Co)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Io)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Do)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ro)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===hl||n===ul||n===dl||n===fl)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===hl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===fl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===pl||n===Al||n===ml||n===gl||n===vl||n===Lo||n===xl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===pl||n===Al)return o===dt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ml)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===gl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Lo)return r.COMPRESSED_RG11_EAC;if(n===xl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Ml||n===yl||n===_l||n===wl||n===Pl||n===Sl||n===bl||n===Tl||n===El||n===Cl||n===Il||n===Dl||n===Rl||n===Ll)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ml)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_l)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===wl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Tl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===El)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Il)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Dl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ll)return o===dt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Nl||n===Ol||n===zl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Nl)return o===dt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bl||n===Ul||n===No||n===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===No)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Is?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}function uM(i,e){function t(p,A){p.matrixAutoUpdate===!0&&p.updateMatrix(),A.value.copy(p.matrix)}function n(p,A){A.color.getRGB(p.fogColor.value,Rh(i)),A.isFog?(p.fogNear.value=A.near,p.fogFar.value=A.far):A.isFogExp2&&(p.fogDensity.value=A.density)}function s(p,A,x,T,P){A.isNodeMaterial?A.uniformsNeedUpdate=!1:A.isMeshBasicMaterial?r(p,A):A.isMeshLambertMaterial?(r(p,A),A.envMap&&(p.envMapIntensity.value=A.envMapIntensity)):A.isMeshToonMaterial?(r(p,A),u(p,A)):A.isMeshPhongMaterial?(r(p,A),h(p,A),A.envMap&&(p.envMapIntensity.value=A.envMapIntensity)):A.isMeshStandardMaterial?(r(p,A),d(p,A),A.isMeshPhysicalMaterial&&f(p,A,P)):A.isMeshMatcapMaterial?(r(p,A),g(p,A)):A.isMeshDepthMaterial?r(p,A):A.isMeshDistanceMaterial?(r(p,A),M(p,A)):A.isMeshNormalMaterial?r(p,A):A.isLineBasicMaterial?(o(p,A),A.isLineDashedMaterial&&a(p,A)):A.isPointsMaterial?l(p,A,x,T):A.isSpriteMaterial?c(p,A):A.isShadowMaterial?(p.color.value.copy(A.color),p.opacity.value=A.opacity):A.isShaderMaterial&&(A.uniformsNeedUpdate=!1)}function r(p,A){p.opacity.value=A.opacity,A.color&&p.diffuse.value.copy(A.color),A.emissive&&p.emissive.value.copy(A.emissive).multiplyScalar(A.emissiveIntensity),A.map&&(p.map.value=A.map,t(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,t(A.alphaMap,p.alphaMapTransform)),A.bumpMap&&(p.bumpMap.value=A.bumpMap,t(A.bumpMap,p.bumpMapTransform),p.bumpScale.value=A.bumpScale,A.side===Kt&&(p.bumpScale.value*=-1)),A.normalMap&&(p.normalMap.value=A.normalMap,t(A.normalMap,p.normalMapTransform),p.normalScale.value.copy(A.normalScale),A.side===Kt&&p.normalScale.value.negate()),A.displacementMap&&(p.displacementMap.value=A.displacementMap,t(A.displacementMap,p.displacementMapTransform),p.displacementScale.value=A.displacementScale,p.displacementBias.value=A.displacementBias),A.emissiveMap&&(p.emissiveMap.value=A.emissiveMap,t(A.emissiveMap,p.emissiveMapTransform)),A.specularMap&&(p.specularMap.value=A.specularMap,t(A.specularMap,p.specularMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest);let x=e.get(A),T=x.envMap,P=x.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(hM.makeRotationFromEuler(P)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(pp),p.reflectivity.value=A.reflectivity,p.ior.value=A.ior,p.refractionRatio.value=A.refractionRatio),A.lightMap&&(p.lightMap.value=A.lightMap,p.lightMapIntensity.value=A.lightMapIntensity,t(A.lightMap,p.lightMapTransform)),A.aoMap&&(p.aoMap.value=A.aoMap,p.aoMapIntensity.value=A.aoMapIntensity,t(A.aoMap,p.aoMapTransform))}function o(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,A.map&&(p.map.value=A.map,t(A.map,p.mapTransform))}function a(p,A){p.dashSize.value=A.dashSize,p.totalSize.value=A.dashSize+A.gapSize,p.scale.value=A.scale}function l(p,A,x,T){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.size.value=A.size*x,p.scale.value=T*.5,A.map&&(p.map.value=A.map,t(A.map,p.uvTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,t(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function c(p,A){p.diffuse.value.copy(A.color),p.opacity.value=A.opacity,p.rotation.value=A.rotation,A.map&&(p.map.value=A.map,t(A.map,p.mapTransform)),A.alphaMap&&(p.alphaMap.value=A.alphaMap,t(A.alphaMap,p.alphaMapTransform)),A.alphaTest>0&&(p.alphaTest.value=A.alphaTest)}function h(p,A){p.specular.value.copy(A.specular),p.shininess.value=Math.max(A.shininess,1e-4)}function u(p,A){A.gradientMap&&(p.gradientMap.value=A.gradientMap)}function d(p,A){p.metalness.value=A.metalness,A.metalnessMap&&(p.metalnessMap.value=A.metalnessMap,t(A.metalnessMap,p.metalnessMapTransform)),p.roughness.value=A.roughness,A.roughnessMap&&(p.roughnessMap.value=A.roughnessMap,t(A.roughnessMap,p.roughnessMapTransform)),A.envMap&&(p.envMapIntensity.value=A.envMapIntensity)}function f(p,A,x){p.ior.value=A.ior,A.diffuseRoughness>0&&(p.diffuseRoughness.value=A.diffuseRoughness,A.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=A.diffuseRoughnessMap,t(A.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),A.sheen>0&&(p.sheenColor.value.copy(A.sheenColor).multiplyScalar(A.sheen),p.sheenRoughness.value=A.sheenRoughness,A.sheenColorMap&&(p.sheenColorMap.value=A.sheenColorMap,t(A.sheenColorMap,p.sheenColorMapTransform)),A.sheenRoughnessMap&&(p.sheenRoughnessMap.value=A.sheenRoughnessMap,t(A.sheenRoughnessMap,p.sheenRoughnessMapTransform))),A.clearcoat>0&&(p.clearcoat.value=A.clearcoat,p.clearcoatRoughness.value=A.clearcoatRoughness,A.clearcoatMap&&(p.clearcoatMap.value=A.clearcoatMap,t(A.clearcoatMap,p.clearcoatMapTransform)),A.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=A.clearcoatRoughnessMap,t(A.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),A.clearcoatNormalMap&&(p.clearcoatNormalMap.value=A.clearcoatNormalMap,t(A.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(A.clearcoatNormalScale),A.side===Kt&&p.clearcoatNormalScale.value.negate())),A.dispersion>0&&(p.dispersion.value=A.dispersion),A.retroreflectivity>0&&(p.retroreflectivity.value=A.retroreflectivity),A.iridescence>0&&(p.iridescence.value=A.iridescence,p.iridescenceIOR.value=A.iridescenceIOR,p.iridescenceThicknessMinimum.value=A.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=A.iridescenceThicknessMaximum,A.iridescenceMap&&(p.iridescenceMap.value=A.iridescenceMap,t(A.iridescenceMap,p.iridescenceMapTransform)),A.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=A.iridescenceThicknessMap,t(A.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),A.transmission>0&&(p.transmission.value=A.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),A.transmissionMap&&(p.transmissionMap.value=A.transmissionMap,t(A.transmissionMap,p.transmissionMapTransform)),p.thickness.value=A.thickness,A.thicknessMap&&(p.thicknessMap.value=A.thicknessMap,t(A.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=A.attenuationDistance,p.attenuationColor.value.copy(A.attenuationColor)),A.anisotropy>0&&(p.anisotropyVector.value.set(A.anisotropy*Math.cos(A.anisotropyRotation),A.anisotropy*Math.sin(A.anisotropyRotation)),A.anisotropyMap&&(p.anisotropyMap.value=A.anisotropyMap,t(A.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=A.specularIntensity,p.specularColor.value.copy(A.specularColor),A.specularColorMap&&(p.specularColorMap.value=A.specularColorMap,t(A.specularColorMap,p.specularColorMapTransform)),A.specularIntensityMap&&(p.specularIntensityMap.value=A.specularIntensityMap,t(A.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,A){A.matcap&&(p.matcap.value=A.matcap)}function M(p,A){let x=e.get(A).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function dM(i,e,t,n){let s={},r={};function o(x,T){let P=T.program;n.uniformBlockBinding(x,P,s[x.id])}function a(x,T){let P=s[x.id];P===void 0&&(g(x),P=l(x),s[x.id]=P,x.addEventListener("dispose",p));let C=T.program;n.updateUBOMapping(x,C);let w=e.render.frame;r[x.id]!==w&&(c(x),r[x.id]=w)}function l(x){let T=i.createBuffer(),P=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,T),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),T}function c(x){let T=s[x.id],P=x.uniforms,C=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let w=0,m=P.length;w<m;w++){let v=P[w];if(Array.isArray(v))for(let R=0,D=v.length;R<D;R++)h(v[R],w,R,C);else h(v,w,0,C)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,T,P,C){if(d(x,T,P,C)===!0){let w=x.__offset,m=x.value;if(Array.isArray(m)){let v=0;for(let R=0;R<m.length;R++){let D=m[R],k=M(D,!0);u(D,x.__data,v),v+=k.storage/Float32Array.BYTES_PER_ELEMENT}}else u(m,x.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,x.__data)}}function u(x,T,P){typeof x=="number"||typeof x=="boolean"?T[P]=x:x.isMatrix3?(T[P]=x.elements[0],T[P+1]=x.elements[1],T[P+2]=x.elements[2],T[P+3]=0,T[P+4]=x.elements[3],T[P+5]=x.elements[4],T[P+6]=x.elements[5],T[P+7]=0,T[P+8]=x.elements[6],T[P+9]=x.elements[7],T[P+10]=x.elements[8],T[P+11]=0):ArrayBuffer.isView(x)?T.set(x.subarray(0,T.length-P),P):x.toArray(T,P)}function d(x,T,P,C){let w=x.value,m=T+"_"+P;if(Array.isArray(w)){C[m]===void 0&&(C[m]=[]);let v=C[m],R=!1;for(let D=0;D<w.length;D++)f(w[D],v,D)===!0&&(R=!0);return R}return f(w,C,m)}function f(x,T,P){if(T[P]===void 0)return typeof x=="number"||typeof x=="boolean"?T[P]=x:ArrayBuffer.isView(x)?T[P]=x.slice():T[P]=x.clone(),!0;{let C=T[P];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return T[P]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function g(x){let T=x.uniforms,P=0,C=16;for(let m=0,v=T.length;m<v;m++){let R=Array.isArray(T[m])?T[m]:[T[m]];for(let D=0,k=R.length;D<k;D++){let V=R[D],U=Array.isArray(V.value)?V.value:[V.value],H=Array.isArray(T[m])||Array.isArray(V.value),X=P;for(let S=0,N=U.length;S<N;S++){let O=U[S],b=M(O,H),E=P%C,Y=E%b.boundary,K=E+Y;P+=Y,K!==0&&C-K<b.storage&&(P+=C-K),S===0&&(X=P),P+=b.storage}let $=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new $((P-X)/Float32Array.BYTES_PER_ELEMENT),V.__offset=X}}let w=P%C;return w>0&&(P+=C-w),x.__size=P,x.__cache={},this}function M(x,T){let P={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(P.boundary=4,P.storage=4):x.isVector2?(P.boundary=8,P.storage=8):x.isVector3||x.isColor?(P.boundary=16,P.storage=12):x.isVector4?(P.boundary=16,P.storage=16):x.isMatrix3?(P.boundary=16,P.storage=48):x.isMatrix4?(P.boundary=16,P.storage=64):x.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(P.boundary=16,P.storage=x.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",x),T===!0&&(P.boundary=16,P.storage=Math.ceil(P.storage/16)*16),P}function p(x){let T=x.target;T.removeEventListener("dispose",p),i.deleteBuffer(s[T.id]),delete s[T.id],delete r[T.id]}function A(){for(let x in s)i.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:A}}function pM(){return fi===null&&(fi=new dr(fM,16,16,ts,Yt),fi.name="DFG_LUT",fi.minFilter=Xt,fi.magFilter=Xt,fi.wrapS=Ln,fi.wrapT=Ln,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Em,Cm,Im,Dm,Rm,Lm,Nm,Om,zm,Bm,Um,Fm,Gm,km,Vm,Hm,Wm,jm,Xm,Zm,Ym,Qm,qm,Jm,Km,$m,eg,tg,ng,ig,sg,rg,og,ag,lg,cg,hg,ug,dg,fg,pg,Ag,mg,gg,vg,xg,Mg,yg,_g,wg,Pg,Sg,bg,Tg,Eg,Cg,Ig,Dg,Rg,Lg,Ng,Og,zg,Bg,Ug,Fg,Gg,kg,Vg,Hg,Wg,jg,Xg,Zg,Yg,Qg,qg,Jg,Kg,$g,ev,tv,nv,iv,sv,rv,ov,av,lv,cv,hv,uv,dv,fv,pv,Av,mv,gv,vv,xv,Mv,yv,_v,wv,Pv,Sv,bv,Tv,Ev,Cv,Iv,Dv,Rv,Lv,Nv,Ov,zv,Bv,Uv,Fv,Gv,kv,Vv,Hv,Wv,jv,Xv,Zv,Yv,Qv,qv,Jv,Kv,$v,e0,t0,n0,i0,s0,r0,o0,$e,Fo,jl,a0,Ff,l0,Fh,Pe,pi,Hl,h0,rp,Gf,m0,g0,op,ap,v0,x0,M0,Zl,D0,lp,cp,hp,up,dp,fp,kf,Vf,Hf,Wf,jf,Gh,kh,Vh,Bh,Pr,Mx,yx,Yf,Sx,Wl,Dx,Lx,Ox,Bx,Fx,Vx,Wh,jh,qx,eM,tM,nM,iM,ip,Bo,Uh,lM,cM,Xh,Zh,hM,pp,fM,fi,Yl,Sn=Gt(()=>{zh();zh();Em=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cm=`#ifdef USE_ALPHAHASH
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
#endif`,Im=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Nm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Om=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zm=`#ifdef USE_BATCHING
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
#endif`,Bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Um=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Fm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Gm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,km=`#ifdef USE_IRIDESCENCE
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
#endif`,Vm=`#ifdef USE_BUMPMAP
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
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ym=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Jm=`#define PI 3.141592653589793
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
} // validated`,Km=`vec3 transformedNormal = objectNormal;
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
#endif`,$m=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ng=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ig="gl_FragColor = linearToOutputTexel( gl_FragColor );",sg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rg=`#ifdef USE_ENVMAP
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
#endif`,og=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ag=`#ifdef USE_ENVMAP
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
#endif`,lg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ug=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pg=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,vg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,xg=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Mg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_g=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Sg=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,bg=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Tg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Eg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,Ig=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ng=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Og=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bg=`#if defined( USE_POINTS_UV )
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
#endif`,Ug=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,kg=`#if defined( USE_MORPHCOLORS )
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
#endif`,Vg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hg=`#ifdef USE_MORPHTARGETS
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
#endif`,Wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Xg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,qg=`#ifdef USE_NORMALMAP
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
#endif`,Jg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$g=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ev=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,iv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ov=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,av=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,uv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,dv=`float getShadowMask() {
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
}`,fv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pv=`#ifdef USE_SKINNING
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
#endif`,Av=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mv=`#ifdef USE_SKINNING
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
#endif`,gv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,yv=`#ifdef USE_TRANSMISSION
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
#endif`,_v=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iv=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
}`,Ov=`#define DISTANCE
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
}`,zv=`#define DISTANCE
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
}`,Bv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,kv=`#include <common>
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Hv=`#define LAMBERT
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
}`,Wv=`#define LAMBERT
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
}`,jv=`#define MATCAP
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
}`,Xv=`#define MATCAP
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
}`,Zv=`#define NORMAL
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
}`,Yv=`#define NORMAL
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
}`,Qv=`#define PHONG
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
}`,qv=`#define PHONG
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
}`,Jv=`#define STANDARD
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
}`,Kv=`#define STANDARD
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
}`,$v=`#define TOON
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
}`,e0=`#define TOON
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
}`,t0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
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
}`,o0=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Em,alphahash_pars_fragment:Cm,alphamap_fragment:Im,alphamap_pars_fragment:Dm,alphatest_fragment:Rm,alphatest_pars_fragment:Lm,aomap_fragment:Nm,aomap_pars_fragment:Om,batching_pars_vertex:zm,batching_vertex:Bm,begin_vertex:Um,beginnormal_vertex:Fm,bsdfs:Gm,iridescence_fragment:km,bumpmap_pars_fragment:Vm,clipping_planes_fragment:Hm,clipping_planes_pars_fragment:Wm,clipping_planes_pars_vertex:jm,clipping_planes_vertex:Xm,color_fragment:Zm,color_pars_fragment:Ym,color_pars_vertex:Qm,color_vertex:qm,common:Jm,defaultnormal_vertex:Km,displacementmap_pars_vertex:$m,displacementmap_vertex:eg,emissivemap_fragment:tg,emissivemap_pars_fragment:ng,colorspace_fragment:ig,colorspace_pars_fragment:sg,envmap_fragment:rg,envmap_common_pars_fragment:og,envmap_pars_fragment:ag,envmap_pars_vertex:lg,envmap_physical_pars_fragment:xg,envmap_vertex:cg,fog_vertex:hg,fog_pars_vertex:ug,fog_fragment:dg,fog_pars_fragment:fg,gradientmap_pars_fragment:pg,lightmap_pars_fragment:Ag,lights_lambert_fragment:mg,lights_lambert_pars_fragment:gg,lights_pars_begin:vg,lights_toon_fragment:Mg,lights_toon_pars_fragment:yg,lights_phong_fragment:_g,lights_phong_pars_fragment:wg,lights_physical_fragment:Pg,lights_physical_pars_fragment:Sg,lights_fragment_begin:bg,lights_fragment_maps:Tg,lights_fragment_end:Eg,lightprobes_pars_fragment:Cg,logdepthbuf_fragment:Ig,logdepthbuf_pars_fragment:Dg,logdepthbuf_pars_vertex:Rg,logdepthbuf_vertex:Lg,map_fragment:Ng,map_pars_fragment:Og,map_particle_fragment:zg,map_particle_pars_fragment:Bg,metalnessmap_fragment:Ug,metalnessmap_pars_fragment:Fg,morphinstance_vertex:Gg,morphcolor_vertex:kg,morphnormal_vertex:Vg,morphtarget_pars_vertex:Hg,morphtarget_vertex:Wg,normal_fragment_begin:jg,normal_fragment_maps:Xg,normal_pars_fragment:Zg,normal_pars_vertex:Yg,normal_vertex:Qg,normalmap_pars_fragment:qg,clearcoat_normal_fragment_begin:Jg,clearcoat_normal_fragment_maps:Kg,clearcoat_pars_fragment:$g,iridescence_pars_fragment:ev,opaque_fragment:tv,packing:nv,premultiplied_alpha_fragment:iv,project_vertex:sv,dithering_fragment:rv,dithering_pars_fragment:ov,roughnessmap_fragment:av,roughnessmap_pars_fragment:lv,shadowmap_pars_fragment:cv,shadowmap_pars_vertex:hv,shadowmap_vertex:uv,shadowmask_pars_fragment:dv,skinbase_vertex:fv,skinning_pars_vertex:pv,skinning_vertex:Av,skinnormal_vertex:mv,specularmap_fragment:gv,specularmap_pars_fragment:vv,tonemapping_fragment:xv,tonemapping_pars_fragment:Mv,transmission_fragment:yv,transmission_pars_fragment:_v,uv_pars_fragment:wv,uv_pars_vertex:Pv,uv_vertex:Sv,worldpos_vertex:bv,background_vert:Tv,background_frag:Ev,backgroundCube_vert:Cv,backgroundCube_frag:Iv,cube_vert:Dv,cube_frag:Rv,depth_vert:Lv,depth_frag:Nv,distance_vert:Ov,distance_frag:zv,equirect_vert:Bv,equirect_frag:Uv,linedashed_vert:Fv,linedashed_frag:Gv,meshbasic_vert:kv,meshbasic_frag:Vv,meshlambert_vert:Hv,meshlambert_frag:Wv,meshmatcap_vert:jv,meshmatcap_frag:Xv,meshnormal_vert:Zv,meshnormal_frag:Yv,meshphong_vert:Qv,meshphong_frag:qv,meshphysical_vert:Jv,meshphysical_frag:Kv,meshtoon_vert:$v,meshtoon_frag:e0,points_vert:t0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},Fo=class extends Bt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ao(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new zn(5,5,5),r=new It({name:"CubemapFromEquirect",uniforms:Ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Kt,blending:Ui});r.uniforms.tEquirect.value=t;let o=new Je(s,r),a=t.minFilter;return t.minFilter===hi&&(t.minFilter=Xt),new vr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},jl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new vr(1,10,null),this._boxMesh=new Je(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fi||e.mapping===es?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};a0=256,Ff=256,l0=512,Fh=class{constructor(e){this._cubeMapGenerator=new jl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(zo(6/r),16),a0),a=Math.min(2*o,Ff),l=2/a,c=2/o,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Xl(o,!1,!1),n.texture.minFilter=Xt);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=c0());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/a),d.sourceSize.value=a,d.radius.value=o>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fi||e.mapping===es?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(zo(s),Ff),l0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Xl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};Pe={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},pi={basic:{uniforms:ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:ln([Pe.common,Pe.specularmap,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:ln([Pe.common,Pe.envmap,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.roughnessmap,Pe.metalnessmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:ln([Pe.common,Pe.aomap,Pe.lightmap,Pe.emissivemap,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.gradientmap,Pe.fog,Pe.lights,{emissive:{value:new Ce(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:ln([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,Pe.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:ln([Pe.points,Pe.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:ln([Pe.common,Pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:ln([Pe.common,Pe.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:ln([Pe.common,Pe.bumpmap,Pe.normalmap,Pe.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:ln([Pe.sprite,Pe.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:ln([Pe.common,Pe.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:ln([Pe.lights,Pe.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};pi.physical={uniforms:ln([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};Hl={r:0,b:0,g:0},h0=new je,rp=new He;rp.set(-1,0,0,0,1,0,0,0,1);Gf=256,m0=3,g0=20,op=256,ap=16,v0=3,x0=new F,M0=new Ce,Zl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new jl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=x0}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,M=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,M===null&&(e.background=l.getClearColor(M0));let p=new vr(n,s,h);return p.position.copy(a),p.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,e.background=M,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gf,zo(e))}_fromTexture(e,t){e.mapping===Fi||e.mapping===es?this._setSize(e.image.length===0?Gf:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Xl(e,!1,!1),n=Math.log2(e)-m0;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Xl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=y0(),this._integrationMaterial=_0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/ap);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-v0)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(op*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=w0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};D0={[Mo]:"LINEAR_TONE_MAPPING",[yo]:"REINHARD_TONE_MAPPING",[_o]:"CINEON_TONE_MAPPING",[Cs]:"ACES_FILMIC_TONE_MAPPING",[Po]:"AGX_TONE_MAPPING",[So]:"NEUTRAL_TONE_MAPPING",[wo]:"CUSTOM_TONE_MAPPING"};lp=new Zt,cp=new Ti(1,1),hp=new lo(1),up=new Jr,dp=new ka,fp=new ao,kf=[],Vf=[],Hf=new Float32Array(16),Wf=new Float32Array(9),jf=new Float32Array(4);Gh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=K0(t.type)}},kh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vx(t.type)}},Vh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Bh=/(\w+)(\])?(\[|\.)?/g;Pr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);xx(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};Mx=37297,yx=0;Yf=new He;Sx={[Mo]:"Linear",[yo]:"Reinhard",[_o]:"Cineon",[Cs]:"ACESFilmic",[Po]:"AgX",[So]:"Neutral",[wo]:"Custom"};Wl=new F;Dx=/^[ \t]*#include +<([\w\d./]+)>/gm;Lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;Ox={[bs]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};Bx={[es]:"ENVMAP_MODE_REFRACTION"};Fx={[ph]:"ENVMAP_BLENDING_MULTIPLY",[vf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};Vx=0,Wh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new jh(e),t.set(e,n)),n}},jh=class{constructor(e){this.id=Vx++,this.code=e,this.usedTimes=0}};qx=0;eM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tM=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,nM=[new F(1,0,0),new F(-1,0,0),new F(0,1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1)],iM=[new F(0,-1,0),new F(0,-1,0),new F(0,0,1),new F(0,0,-1),new F(0,-1,0),new F(0,-1,0)],ip=new je,Bo=new F,Uh=new F;lM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,cM=`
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

}`,Xh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new co(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new It({vertexShader:lM,fragmentShader:cM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zh=class extends ii{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,M=typeof XRWebGLBinding<"u",p=new Xh,A={},x=t.getContextAttributes(),T=null,P=null,C=[],w=[],m=new Ee,v=null,R=null,D=new Wt;D.viewport=new ct;let k=new Wt;k.viewport=new ct;let V=[D,k],U=new tl,H=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(B){let Q=C[B];return Q===void 0&&(Q=new or,C[B]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(B){let Q=C[B];return Q===void 0&&(Q=new or,C[B]=Q),Q.getGripSpace()},this.getHand=function(B){let Q=C[B];return Q===void 0&&(Q=new or,C[B]=Q),Q.getHandSpace()};function $(B){let Q=w.indexOf(B.inputSource);if(Q===-1)return;let ne=C[Q];ne!==void 0&&(ne.update(B.inputSource,B.frame,c||o),ne.dispatchEvent({type:B.type,data:B.inputSource}))}function S(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",S),s.removeEventListener("inputsourceschange",N);for(let B=0;B<C.length;B++){let Q=w[B];Q!==null&&(w[B]=null,C[B].disconnect(Q))}H=null,X=null,p.reset();for(let B in A)delete A[B];if(e.setRenderTarget(T),f=null,d=null,u=null,s=null,P=null,K.stop(),n.isPresenting=!1,e.setPixelRatio(v),e.setSize(m.width,m.height,!1),R!==null){let B=R.camera;B.fov=R.fov,B.zoom=R.zoom,B.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(B){r=B,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(B){a=B,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(B){c=B},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&M&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(B){if(s=B,s!==null){if(T=e.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",S),s.addEventListener("inputsourceschange",N),x.xrCompatible!==!0&&await t.makeXRCompatible(),v=e.getPixelRatio(),e.getSize(m),M&&"createProjectionLayer"in XRWebGLBinding.prototype){let ne=null,re=null,se=null;x.depth&&(se=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=x.stencil?ui:ni,re=x.stencil?Is:Qn);let be={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),P=new Bt(d.textureWidth,d.textureHeight,{format:Bn,type:Pn,depthTexture:new Ti(d.textureWidth,d.textureHeight,re,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ne={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ne),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),P=new Bt(f.framebufferWidth,f.framebufferHeight,{format:Bn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}P.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),K.setContext(s),K.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function N(B){for(let Q=0;Q<B.removed.length;Q++){let ne=B.removed[Q],re=w.indexOf(ne);re>=0&&(w[re]=null,C[re].disconnect(ne))}for(let Q=0;Q<B.added.length;Q++){let ne=B.added[Q],re=w.indexOf(ne);if(re===-1){for(let be=0;be<C.length;be++)if(be>=w.length){w.push(ne),re=be;break}else if(w[be]===null){w[be]=ne,re=be;break}if(re===-1)break}let se=C[re];se&&se.connect(ne)}}function O(B,Q){Q===null?B.matrixWorld.copy(B.matrix):B.matrixWorld.multiplyMatrices(Q.matrixWorld,B.matrix),B.matrixWorldInverse.copy(B.matrixWorld).invert()}this.updateCamera=function(B){if(s===null)return;let Q=B.near,ne=B.far;p.texture!==null&&(p.depthNear>0&&(Q=p.depthNear),p.depthFar>0&&(ne=p.depthFar)),U.near=k.near=D.near=Q,U.far=k.far=D.far=ne,(H!==U.near||X!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,X=U.far),U.layers.mask=B.layers.mask|6,D.layers.mask=U.layers.mask&-5,k.layers.mask=U.layers.mask&-3;let re=B.parent,se=U.cameras;O(U,re);for(let be=0;be<se.length;be++)O(se[be],re);U.projectionMatrix.copy(D.projectionMatrix),U.projectionMatrixInverse.copy(D.projectionMatrixInverse),R===null&&B.isPerspectiveCamera&&(R={camera:B,fov:B.fov,zoom:B.zoom}),b(B,U,re)};function b(B,Q,ne){ne===null?B.matrix.copy(Q.matrixWorld):(B.matrix.copy(ne.matrixWorld),B.matrix.invert(),B.matrix.multiply(Q.matrixWorld)),B.matrix.decompose(B.position,B.quaternion,B.scale),B.updateMatrixWorld(!0),B.projectionMatrix.copy(Q.projectionMatrix),B.projectionMatrixInverse.copy(Q.projectionMatrixInverse),B.isPerspectiveCamera&&(B.fov=vs*2*Math.atan(1/B.projectionMatrix.elements[5]),B.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(B){l=B,d!==null&&(d.fixedFoveation=B),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=B)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(B){return A[B]};let E=null;function Y(B,Q){if(h=Q.getViewerPose(c||o),g=Q,h!==null){let ne=h.views;f!==null&&(e.setRenderTargetFramebuffer(P,f.framebuffer),e.setRenderTarget(P));let re=!1;ne.length!==U.cameras.length&&(U.cameras.length=0,re=!0);for(let we=0;we<ne.length;we++){let Be=ne[we],Ze=null;if(f!==null)Ze=f.getViewport(Be);else{let ut=u.getViewSubImage(d,Be);Ze=ut.viewport,we===0&&(e.setRenderTargetTextures(P,ut.colorTexture,ut.depthStencilTexture),e.setRenderTarget(P))}let Te=V[we];Te===void 0&&(Te=new Wt,Te.layers.enable(we),Te.viewport=new ct,V[we]=Te),Te.matrix.fromArray(Be.transform.matrix),Te.matrix.decompose(Te.position,Te.quaternion,Te.scale),Te.projectionMatrix.fromArray(Be.projectionMatrix),Te.projectionMatrixInverse.copy(Te.projectionMatrix).invert(),Te.viewport.set(Ze.x,Ze.y,Ze.width,Ze.height),we===0&&(U.matrix.copy(Te.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),re===!0&&U.cameras.push(Te)}let se=s.enabledFeatures;if(se&&se.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&M){u=n.getBinding();let we=u.getDepthInformation(ne[0]);we&&we.isValid&&we.texture&&p.init(we,s.renderState)}if(se&&se.includes("camera-access")&&M){e.state.unbindTexture(),u=n.getBinding();for(let we=0;we<ne.length;we++){let Be=ne[we].camera;if(Be){let Ze=A[Be];Ze||(Ze=new co,A[Be]=Ze);let Te=u.getCameraImage(Be);Ze.sourceTexture=Te}}}}for(let ne=0;ne<C.length;ne++){let re=w[ne],se=C[ne];re!==null&&se!==void 0&&se.update(re,Q,c||o)}E&&E(B,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let K=new sp;K.setAnimationLoop(Y),this.setAnimationLoop=function(B){E=B},this.dispose=function(){}}},hM=new je,pp=new He;pp.set(-1,0,0,0,1,0,0,0,1);fM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;Yl=class{constructor(e={}){let{canvas:t=If(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let M=f,p=new Set([cl,ll,al]),A=new Set([Pn,Qn,_r,Is,sl,rl]),x=new Uint32Array(4),T=new Int32Array(4),P={textures:[],min:[],max:[],resolution:[],intensity:[]},C=null,w=null,m=[],v=[],R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,k=!1,V=null,U=null,H=null,X=null;this._outputColorSpace=Ct;let $=0,S=0,N=null,O=-1,b=null,E=new ct,Y=new ct,K=null,B=new Ce(0),Q=0,ne=t.width,re=t.height,se=1,be=null,Xe=null,we=new ct(0,0,ne,re),Be=new ct(0,0,ne,re),Ze=!1,Te=new Ji,ut=new Va,rt=!1,Tt=!1,ot=new je,Vt=new F,At=new ct,hn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gn=!1;function vn(){return N===null?se:1}let G=n;function xn(_,z){return t.getContext(_,z)}let gt,_t,de,Rt,Ue,Fe,I,y,W,oe,ie,ue,me,ee,te,fe,Ie,L,J,ae,ce,xe,Me;try{let _={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",ye,!1),G===null){let z="webgl2";if(G=xn(z,_),G===null)throw xn(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ge()}catch(_){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),ke("WebGLRenderer: "+_.message),_}function Ge(){gt=new S0(G),gt.init(),ce=new aM(G,gt),_t=new p0(G,gt,e,ce),de=new rM(G,gt),_t.reversedDepthBuffer&&d&&de.buffers.depth.setReversed(!0),U=G.createFramebuffer(),H=G.createFramebuffer(),X=G.createFramebuffer(),Rt=new E0(G),Ue=new jx,Fe=new oM(G,gt,de,Ue,_t,ce,Rt),I=new P0(D),y=new Tm(G),xe=new d0(G,y),W=new b0(G,y,Rt,xe),oe=new I0(G,W,y,xe,Rt),L=new C0(G,_t,Fe),te=new A0(Ue),ie=new Wx(D,I,gt,_t,xe,te),ue=new uM(D,Ue),me=new Zx,ee=new $x(gt),Ie=new u0(D,I,de,oe,g,l),fe=new sM(D,oe,_t),Me=new dM(G,Rt,_t,de),J=new f0(G,gt,Rt),ae=new T0(G,gt,Rt),Rt.programs=ie.programs,D.capabilities=_t,D.extensions=gt,D.properties=Ue,D.renderLists=me,D.shadowMap=fe,D.state=de,D.info=Rt}M!==Pn&&(R=new R0(M,t.width,t.height,a,s,r));let le=new Zh(D,G);this.xr=le,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let _=gt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=gt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(_){_===void 0||_===se||(se=_,this.setSize(ne,re,!1))},this.getSize=function(_){return _.set(ne,re)},this.setSize=function(_,z,q=!0){if(le.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ne=_,re=z,t.width=Math.floor(_*se),t.height=Math.floor(z*se),q===!0&&(t.style.width=_+"px",t.style.height=z+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,_,z)},this.getDrawingBufferSize=function(_){return _.set(ne*se,re*se).floor()},this.setDrawingBufferSize=function(_,z,q){ne=_,re=z,se=q,t.width=Math.floor(_*q),t.height=Math.floor(z*q),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,_,z)},this.setEffects=function(_){if(M===Pn){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let z=0;z<_.length;z++)if(_[z].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(E)},this.getViewport=function(_){return _.copy(we)},this.setViewport=function(_,z,q,j){_.isVector4?we.set(_.x,_.y,_.z,_.w):we.set(_,z,q,j),de.viewport(E.copy(we).multiplyScalar(vn()).round())},this.getScissor=function(_){return _.copy(Be)},this.setScissor=function(_,z,q,j){_.isVector4?Be.set(_.x,_.y,_.z,_.w):Be.set(_,z,q,j),de.scissor(Y.copy(Be).multiplyScalar(vn()).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(_){de.setScissorTest(Ze=_)},this.setOpaqueSort=function(_){be=_},this.setTransparentSort=function(_){Xe=_},this.getClearColor=function(_){return _.copy(Ie.getClearColor())},this.setClearColor=function(){Ie.setClearColor(...arguments)},this.getClearAlpha=function(){return Ie.getClearAlpha()},this.setClearAlpha=function(){Ie.setClearAlpha(...arguments)},this.clear=function(_=!0,z=!0,q=!0){let j=0;if(_){let Z=!1;if(N!==null){let ge=N.texture.format;Z=p.has(ge)}if(Z){let ge=N.texture.type,De=A.has(ge),ve=Ie.getClearColor(),Se=Ie.getClearAlpha(),ze=ve.r,Ve=ve.g,it=ve.b;De?(x[0]=ze,x[1]=Ve,x[2]=it,x[3]=Se,G.clearBufferuiv(G.COLOR,0,x)):(T[0]=ze,T[1]=Ve,T[2]=it,T[3]=Se,G.clearBufferiv(G.COLOR,0,T))}else j|=G.COLOR_BUFFER_BIT}z&&(j|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(j|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&G.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),V=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",ye,!1),R!==null&&R.dispose(),Ie.dispose(),me.dispose(),ee.dispose(),Fe.dispose(),Ue.dispose(),I.dispose(),oe.dispose(),W.dispose(),xe.dispose(),Me.dispose(),ie.dispose(),le.dispose(),le.removeEventListener("sessionstart",Ju),le.removeEventListener("sessionend",Ku),ls.stop()};function Qe(_){_.preventDefault(),qr("WebGLRenderer: Context Lost."),k=!0}function Ne(){qr("WebGLRenderer: Context Restored."),k=!1;let _=Rt.autoReset,z=fe.enabled,q=fe.autoUpdate,j=fe.needsUpdate,Z=fe.type;Ge(),Rt.autoReset=_,fe.enabled=z,fe.autoUpdate=q,fe.needsUpdate=j,fe.type=Z}function ye(_){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ke(_){let z=_.target;z.removeEventListener("dispose",Ke),Ft(z)}function Ft(_){kn(_),Ue.remove(_)}function kn(_){let z=Ue.get(_).programs;z!==void 0&&(z.forEach(function(q){ie.releaseProgram(q)}),(_.isShaderMaterial||_.isNodeMaterial)&&ie.releaseShaderCache(_))}this.renderBufferDirect=function(_,z,q,j,Z,ge){z===null&&(z=hn);let De=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,ve=vA(_,z,q,j,Z);de.setMaterial(j,De);let Se=q.index,ze=1;if(j.wireframe===!0){if(Se=W.getWireframeAttribute(q),Se===void 0)return;ze=2}let Ve=q.drawRange,it=q.attributes.position,Le=Ve.start*ze,nt=(Ve.start+Ve.count)*ze;ge!==null&&(Le=Math.max(Le,ge.start*ze),nt=Math.min(nt,(ge.start+ge.count)*ze)),Se!==null?(Le=Math.max(Le,0),nt=Math.min(nt,Se.count)):it!=null&&(Le=Math.max(Le,0),nt=Math.min(nt,it.count));let Lt=nt-Le;if(Lt<0||Lt===1/0)return;xe.setup(Z,j,ve,q,Se);let wt,vt=J;if(Se!==null&&(wt=y.get(Se),vt=ae,vt.setIndex(wt)),Z.isMesh)j.wireframe===!0?(de.setLineWidth(j.wireframeLinewidth*vn()),vt.setMode(G.LINES)):vt.setMode(G.TRIANGLES);else if(Z.isLine){let nn=j.linewidth;nn===void 0&&(nn=1),de.setLineWidth(nn*vn()),Z.isLineSegments?vt.setMode(G.LINES):Z.isLineLoop?vt.setMode(G.LINE_LOOP):vt.setMode(G.LINE_STRIP)}else Z.isPoints?vt.setMode(G.POINTS):Z.isSprite&&vt.setMode(G.TRIANGLES);if(Z.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))vt.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let nn=Z._multiDrawStarts,Re=Z._multiDrawCounts,un=Z._multiDrawCount,ft=Se?y.get(Se).bytesPerElement:1,cs=Ue.get(j).currentProgram.getUniforms();for(let sn=0;sn<un;sn++)cs.setValue(G,"_gl_DrawID",sn),vt.render(nn[sn]/ft,Re[sn])}else if(Z.isInstancedMesh)vt.renderInstances(Le,Lt,Z.count);else if(q.isInstancedBufferGeometry){let nn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Re=Math.min(q.instanceCount,nn);vt.renderInstances(Le,Lt,Re)}else vt.render(Le,Lt)};function qu(_,z,q,j){V!==null&&_.isNodeMaterial&&V.setObject(j,_),rt===!0&&te.setState(_,q,!1),_.transparent===!0&&_.side===Ut&&_.forceSinglePass===!1?(_.side=Kt,_.needsUpdate=!0,zr(_,z,j),_.side=li,_.needsUpdate=!0,zr(_,z,j),_.side=Ut):zr(_,z,j)}this.compile=function(_,z,q=null){q===null&&(q=_),V!==null&&V.renderStart(_,z,q),w=ee.get(q),w.init(z),v.push(w),q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),_!==q&&_.traverseVisible(function(Z){Z.isLight&&Z.layers.test(z.layers)&&(w.pushLight(Z),Z.castShadow&&w.pushShadow(Z))}),w.setupLights(),V!==null&&V.updateLights(w.state.lightsArray),Tt=this.localClippingEnabled,rt=te.init(this.clippingPlanes,Tt),rt===!0&&te.setGlobalState(this.clippingPlanes,z),V!==null&&fe.render(w.state.shadowsArray,q,z);let j=new Set;return _.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let ge=Z.material;if(ge)if(Array.isArray(ge))for(let De=0;De<ge.length;De++){let ve=ge[De];qu(ve,q,z,Z),j.add(ve)}else qu(ge,q,z,Z),j.add(ge)}),w=v.pop(),V!==null&&V.renderEnd(),j},this.compileAsync=function(_,z,q=null){let j=this.compile(_,z,q);return new Promise(Z=>{function ge(){if(j.forEach(function(De){let Se=Ue.get(De).currentProgram;(Se===void 0||Se.isReady())&&j.delete(De)}),j.size===0){Z(_);return}setTimeout(ge,10)}gt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let wc=null;function mA(_){wc&&wc(_)}function Ju(){ls.stop()}function Ku(){ls.start()}let ls=new sp;ls.setAnimationLoop(mA),typeof self<"u"&&ls.setContext(self),this.setAnimationLoop=function(_){wc=_,le.setAnimationLoop(_),_===null?ls.stop():ls.start()},le.addEventListener("sessionstart",Ju),le.addEventListener("sessionend",Ku),this.render=function(_,z){if(z!==void 0&&z.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(k===!0)return;V!==null&&V.renderStart(_,z);let q=le.enabled===!0&&le.isPresenting===!0,j=R!==null&&(N===null||q)&&R.begin(D,N);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(z),z=le.getCamera()),_.isScene===!0&&_.onBeforeRender(D,_,z,N),w=ee.get(_,v.length),w.init(z),w.state.textureUnits=Fe.getTextureUnits(),v.push(w),ot.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?ut.setFromArrayCamera(z):Te.setFromProjectionMatrix(ot,Nn,z.reversedDepth),Tt=this.localClippingEnabled,rt=te.init(this.clippingPlanes,Tt),C=me.get(_,m.length),C.init(),m.push(C),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){let De=D.xr.getDepthSensingMesh();De!==null&&Pc(De,z,-1/0,D.sortObjects)}Pc(_,z,0,D.sortObjects),C.finish(),V!==null&&V.updateLights(w.state.lightsArray),D.sortObjects===!0&&C.sort(be,Xe),gn=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,gn&&Ie.addToRenderList(C,_),this.info.autoReset===!0&&this.info.reset(),rt===!0&&te.beginShadows();let Z=w.state.shadowsArray;if(fe.render(Z,_,z),rt===!0&&te.endShadows(),(j&&R.hasRenderPass())===!1){let De=C.opaque,ve=C.transmissive;if(w.setupLights(),z.isArrayCamera){let Se=z.cameras;if(ve.length>0)for(let ze=0,Ve=Se.length;ze<Ve;ze++){let it=Se[ze];ed(De,ve,_,it)}gn&&Ie.render(_);for(let ze=0,Ve=Se.length;ze<Ve;ze++){let it=Se[ze];$u(C,_,it,it.viewport)}}else ve.length>0&&ed(De,ve,_,z),gn&&Ie.render(_),$u(C,_,z)}N!==null&&S===0&&(Fe.updateMultisampleRenderTarget(N),Fe.updateRenderTargetMipmap(N)),j&&R.end(D),_.isScene===!0&&_.onAfterRender(D,_,z),xe.resetDefaultState(),O=-1,b=null,v.pop(),v.length>0?(w=v[v.length-1],Fe.setTextureUnits(w.state.textureUnits),rt===!0&&te.setGlobalState(D.clippingPlanes,w.state.camera)):w=null,m.pop(),m.length>0?C=m[m.length-1]:C=null,V!==null&&V.renderEnd()};function Pc(_,z,q,j){if(_.visible===!1)return;if(_.layers.test(z.layers)){if(_.isGroup)q=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(z);else if(_.isLight)w.pushLight(_),_.castShadow&&w.pushShadow(_);else if(_.isSprite){let De=z.isArrayCamera?ut:Te;if(!_.frustumCulled||_.intersectsFrustum(De)){j&&At.setFromMatrixPosition(_.matrixWorld).applyMatrix4(ot);let ve=oe.update(_),Se=_.material;Se.visible&&C.push(_,ve,Se,q,At.z,null,z)}}else if(_.isMesh||_.isLine||_.isPoints){let De=z.isArrayCamera?ut:Te;if(!_.frustumCulled||_.intersectsFrustum(De)){let ve=oe.update(_),Se=_.material;if(j&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),At.copy(_.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),At.copy(ve.boundingSphere.center)),At.applyMatrix4(_.matrixWorld).applyMatrix4(ot)),Array.isArray(Se)){let ze=ve.groups;for(let Ve=0,it=ze.length;Ve<it;Ve++){let Le=ze[Ve],nt=Se[Le.materialIndex];nt&&nt.visible&&C.push(_,ve,nt,q,At.z,Le,z)}}else Se.visible&&C.push(_,ve,Se,q,At.z,null,z)}}}let ge=_.children;for(let De=0,ve=ge.length;De<ve;De++)Pc(ge[De],z,q,j)}function $u(_,z,q,j){let{opaque:Z,transmissive:ge,transparent:De}=_;w.setupLightsView(q),rt===!0&&te.setGlobalState(D.clippingPlanes,q),j&&de.viewport(E.copy(j)),Z.length>0&&Ko(Z,z,q),ge.length>0&&Ko(ge,z,q),De.length>0&&Ko(De,z,q),de.buffers.depth.setTest(!0),de.buffers.depth.setMask(!0),de.buffers.color.setMask(!0),de.setPolygonOffset(!1)}function ed(_,z,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){let Le=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new Bt(1,1,{generateMipmaps:!0,type:Le?Yt:Pn,minFilter:hi,samples:Math.max(4,_t.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:qe.workingColorSpace})}let ge=w.state.transmissionRenderTarget[j.id],De=j.viewport||E;ge.setSize(De.z*D.transmissionResolutionScale,De.w*D.transmissionResolutionScale);let ve=D.getRenderTarget(),Se=D.getActiveCubeFace(),ze=D.getActiveMipmapLevel();D.setRenderTarget(ge),D.getClearColor(B),Q=D.getClearAlpha(),Q<1&&D.setClearColor(16777215,.5),D.clear(),gn&&Ie.render(q);let Ve=D.toneMapping;D.toneMapping=ci;let it=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),rt===!0&&te.setGlobalState(D.clippingPlanes,j),Ko(_,q,j),Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Le=!1;for(let nt=0,Lt=z.length;nt<Lt;nt++){let wt=z[nt],{object:vt,geometry:nn,material:Re,group:un}=wt;if(Re.side===Ut&&vt.layers.test(j.layers)){let ft=Re.side;Re.side=Kt,Re.needsUpdate=!0,td(vt,q,j,nn,Re,un),Re.side=ft,Re.needsUpdate=!0,Le=!0}}Le===!0&&(Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge))}D.setRenderTarget(ve,Se,ze),D.setClearColor(B,Q),it!==void 0&&(j.viewport=it),D.toneMapping=Ve}function Ko(_,z,q){let j=z.isScene===!0?z.overrideMaterial:null;for(let Z=0,ge=_.length;Z<ge;Z++){let De=_[Z],{object:ve,geometry:Se,group:ze}=De,Ve=De.material;Ve.allowOverride===!0&&j!==null&&(Ve=j),ve.layers.test(q.layers)&&td(ve,z,q,Se,Ve,ze)}}function td(_,z,q,j,Z,ge){V!==null&&Z.isNodeMaterial&&V.setObject(_,Z),_.onBeforeRender(D,z,q,j,Z,ge),_.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),Z.onBeforeRender(D,z,q,j,_,ge),Z.transparent===!0&&Z.side===Ut&&Z.forceSinglePass===!1?(Z.side=Kt,Z.needsUpdate=!0,D.renderBufferDirect(q,z,j,Z,_,ge),Z.side=li,Z.needsUpdate=!0,D.renderBufferDirect(q,z,j,Z,_,ge),Z.side=Ut):D.renderBufferDirect(q,z,j,Z,_,ge),_.onAfterRender(D,z,q,j,Z,ge)}function nd(_){let z=0;for(let q of _)q.texture!==null&&z++;return z}function zr(_,z,q){z.isScene!==!0&&(z=hn);let j=Ue.get(_),Z=w.state.lights,ge=w.state.shadowsArray,De=Z.state.version,ve=ie.getParameters(_,Z.state,ge,z,q,w.state.lightProbeGridArray),Se=ie.getProgramCacheKey(ve),ze=j.programs;j.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?z.environment:null,j.fog=z.fog;let Ve=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;j.envMap=I.get(_.envMap||j.environment,Ve),j.envMapRotation=j.environment!==null&&_.envMap===null?z.environmentRotation:_.envMapRotation,ze===void 0&&(_.addEventListener("dispose",Ke),ze=new Map,j.programs=ze,j.programVariants=new Map);let it=ze.get(Se);if(it!==void 0){if(j.currentProgram===it&&j.lightsStateVersion===De)return sd(_,ve),it}else ve.uniforms=ie.getUniforms(_),V!==null&&_.isNodeMaterial&&V.build(_,q,ve),_.onBeforeCompile(ve,D),it=ie.acquireProgram(ve,Se),ze.set(Se,it),j.uniforms=ve.uniforms;let Le=j.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Le.clippingPlanes=te.uniform),sd(_,ve),j.needsLights=MA(_),j.lightsStateVersion=De,j.needsLights&&(Le.ambientLightColor.value=Z.state.ambient,Le.sunLights.value=Z.state.sun,Le.sunLightShadows.value=Z.state.sunShadow,Le.directionalLights.value=Z.state.directional,Le.directionalLightShadows.value=Z.state.directionalShadow,Le.spotLights.value=Z.state.spot,Le.spotLightShadows.value=Z.state.spotShadow,Le.rectAreaLights.value=Z.state.rectArea,Le.ltc_1.value=Z.state.rectAreaLTC1,Le.ltc_2.value=Z.state.rectAreaLTC2,Le.pointLights.value=Z.state.point,Le.pointLightShadows.value=Z.state.pointShadow,Le.hemisphereLights.value=Z.state.hemi,Le.sunShadowMatrix.value=Z.state.sunShadowMatrix,Le.sunShadowCascade.value=Z.state.sunShadowCascade,Le.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Le.spotLightMatrix.value=Z.state.spotLightMatrix,Le.spotLightMap.value=Z.state.spotLightMap,Le.pointShadowMatrix.value=Z.state.pointShadowMatrix),j.numLightProbeGrids=nd(w.state.lightProbeGridArray),j.currentProgram=it,j.uniformsList=null,it}function gA(_,z,q,j,Z){let ge=Ue.get(_),De=ge.currentProgram.id+","+j+","+Z,ve=ge.programVariants.get(De);return ve===void 0?(ve=zr(_,z,q),ge.programVariants.set(De,ve)):(ge.currentProgram=ve,ge.uniformsList=null,ge.outputColorSpace=j,ge.toneMapping=Z),ve}function id(_){if(_.uniformsList===null){let z=_.currentProgram.getUniforms();_.uniformsList=Pr.seqWithValue(z.seq,_.uniforms)}return _.uniformsList}function sd(_,z){let q=Ue.get(_);q.outputColorSpace=z.outputColorSpace,q.batching=z.batching,q.batchingColor=z.batchingColor,q.instancing=z.instancing,q.instancingColor=z.instancingColor,q.instancingMorph=z.instancingMorph,q.skinning=z.skinning,q.morphTargets=z.morphTargets,q.morphNormals=z.morphNormals,q.morphColors=z.morphColors,q.morphTargetsCount=z.morphTargetsCount,q.numClippingPlanes=z.numClippingPlanes,q.numIntersection=z.numClipIntersection,q.vertexAlphas=z.vertexAlphas,q.vertexTangents=z.vertexTangents,q.toneMapping=z.toneMapping}function vA(_,z,q,j,Z){z.isScene!==!0&&(z=hn),Fe.resetTextureUnits();let ge=z.fog,De=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?z.environment:null,ve=N===null?D.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:qe.workingColorSpace,Se=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,ze=I.get(j.envMap||De,Se),Ve=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,it=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Le=!!q.morphAttributes.position,nt=!!q.morphAttributes.normal,Lt=!!q.morphAttributes.color,wt=ci;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(wt=D.toneMapping);let vt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,nn=vt!==void 0?vt.length:0,Re=Ue.get(j),un=w.state.lights;if(rt===!0&&(Tt===!0||_!==b)){let bt=_===b&&j.id===O;te.setState(j,_,bt)}let ft=!1,cs=!1;j.version===Re.__version?Re.needsLights&&Re.lightsStateVersion!==un.state.version||Z.isBatchedMesh&&Re.batching===!1||!Z.isBatchedMesh&&Re.batching===!0||Z.isBatchedMesh&&Re.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Re.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Re.instancing===!1||!Z.isInstancedMesh&&Re.instancing===!0||Z.isSkinnedMesh&&Re.skinning===!1||!Z.isSkinnedMesh&&Re.skinning===!0||Z.isInstancedMesh&&Re.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Re.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Re.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Re.instancingMorph===!1&&Z.morphTexture!==null||Re.envMap!==ze||j.fog===!0&&Re.fog!==ge||Re.numClippingPlanes!==void 0&&(Re.numClippingPlanes!==te.numPlanes||Re.numIntersection!==te.numIntersection)||Re.vertexAlphas!==Ve||Re.vertexTangents!==it||Re.morphTargets!==Le||Re.morphNormals!==nt||Re.morphColors!==Lt||Re.morphTargetsCount!==nn||Re.numLightProbeGrids!==nd(w.state.lightProbeGridArray)?ft=!0:(Re.outputColorSpace!==ve||Re.toneMapping!==wt)&&(cs=!0):(ft=!0,Re.__version=j.version);let sn=Re.currentProgram;(ft===!0||cs===!0)&&(sn=cs===!0?gA(j,z,Z,ve,wt):zr(j,z,Z),V&&j.isNodeMaterial&&V.onUpdateProgram(j,sn,Re));let $o=!1,Wi=!1,hs=!1,lt=sn.getUniforms(),Jt=Re.uniforms;if(de.useProgram(sn.program)&&($o=!0,Wi=!0,hs=!0),j.id!==O&&(O=j.id,Wi=!0),$o||b!==_){de.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),lt.setValue(G,"projectionMatrix",_.projectionMatrix),lt.setValue(G,"viewMatrix",_.matrixWorldInverse);let Ht=lt.map.cameraPosition;Ht!==void 0&&Ht.setValue(G,Vt.setFromMatrixPosition(_.matrixWorld)),_t.logarithmicDepthBuffer&&lt.setValue(G,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&lt.setValue(G,"isOrthographic",_.isOrthographicCamera===!0),b!==_&&(b=_,Wi=!0,hs=!0)}if(Re.needsLights&&(un.state.sunShadowMap.length>0&&lt.setValue(G,"sunShadowMap",un.state.sunShadowMap,Fe),un.state.directionalShadowMap.length>0&&lt.setValue(G,"directionalShadowMap",un.state.directionalShadowMap,Fe),un.state.spotShadowMap.length>0&&lt.setValue(G,"spotShadowMap",un.state.spotShadowMap,Fe),un.state.pointShadowMap.length>0&&lt.setValue(G,"pointShadowMap",un.state.pointShadowMap,Fe)),Z.isSkinnedMesh){lt.setOptional(G,Z,"bindMatrix"),lt.setOptional(G,Z,"bindMatrixInverse");let bt=Z.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),lt.setValue(G,"boneTexture",bt.boneTexture,Fe))}Z.isBatchedMesh&&(lt.setOptional(G,Z,"batchingTexture"),lt.setValue(G,"batchingTexture",Z._matricesTexture,Fe),lt.setOptional(G,Z,"batchingIdTexture"),lt.setValue(G,"batchingIdTexture",Z._indirectTexture,Fe),lt.setOptional(G,Z,"batchingColorTexture"),Z._colorsTexture!==null&&lt.setValue(G,"batchingColorTexture",Z._colorsTexture,Fe));let Vn=q.morphAttributes;if((Vn.position!==void 0||Vn.normal!==void 0||Vn.color!==void 0)&&L.update(Z,q,sn),(Wi||Re.receiveShadow!==Z.receiveShadow)&&(Re.receiveShadow=Z.receiveShadow,lt.setValue(G,"receiveShadow",Z.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&z.environment!==null&&(Jt.envMapIntensity.value=z.environmentIntensity),Jt.dfgLUT!==void 0&&(Jt.dfgLUT.value=pM()),Wi){if(lt.setValue(G,"toneMappingExposure",D.toneMappingExposure),Re.needsLights&&xA(Jt,hs),ge&&j.fog===!0&&ue.refreshFogUniforms(Jt,ge),ue.refreshMaterialUniforms(Jt,j,se,re,w.state.transmissionRenderTarget[_.id]),Re.needsLights&&Re.numLightProbeGrids>0){let bt=P,Ht=0;for(let Kn of w.state.lightProbeGridArray)Kn.texture!==null&&(bt.textures[Ht]=Kn.texture,bt.min[Ht]=Kn.boundingBox.min,bt.max[Ht]=Kn.boundingBox.max,bt.resolution[Ht]=Kn.resolution,bt.intensity[Ht]=Kn.intensity,Ht++);for(let Kn in bt)bt[Kn].length=Ht;Jt.probesSH.value=bt.textures,Jt.probesMin.value=bt.min,Jt.probesMax.value=bt.max,Jt.probesResolution.value=bt.resolution,Jt.probesIntensity.value=bt.intensity}Pr.upload(G,id(Re),Jt,Fe)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Pr.upload(G,id(Re),Jt,Fe),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&lt.setValue(G,"center",Z.center),lt.setValue(G,"modelViewMatrix",Z.modelViewMatrix),lt.setValue(G,"normalMatrix",Z.normalMatrix),lt.setValue(G,"modelMatrix",Z.matrixWorld),j.uniformsGroups!==void 0){let bt=j.uniformsGroups;for(let Ht=0,Kn=bt.length;Ht<Kn;Ht++){let od=bt[Ht];Me.update(od,sn),Me.bind(od,sn)}}return sn}function xA(_,z){_.ambientLightColor.needsUpdate=z,_.sunLights.needsUpdate=z,_.sunLightShadows.needsUpdate=z,_.directionalLights.needsUpdate=z,_.directionalLightShadows.needsUpdate=z,_.pointLights.needsUpdate=z,_.pointLightShadows.needsUpdate=z,_.spotLights.needsUpdate=z,_.spotLightShadows.needsUpdate=z,_.rectAreaLights.needsUpdate=z,_.hemisphereLights.needsUpdate=z}function MA(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(_,z,q){let j=Ue.get(_);j.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ue.get(_.texture).__webglTexture=z,Ue.get(_.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,z){let q=Ue.get(_);q.__webglFramebuffer=z,q.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(_,z=0,q=0){N=_,$=z,S=q;let j=null,Z=!1,ge=!1;if(_){let ve=Ue.get(_);if(ve.__useDefaultFramebuffer!==void 0){de.bindFramebuffer(G.FRAMEBUFFER,ve.__webglFramebuffer),E.copy(_.viewport),Y.copy(_.scissor),K=_.scissorTest,de.viewport(E),de.scissor(Y),de.setScissorTest(K),O=-1;return}else if(ve.__webglFramebuffer===void 0)Fe.setupRenderTarget(_);else if(ve.__hasExternalTextures)Fe.rebindTextures(_,Ue.get(_.texture).__webglTexture,Ue.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Ve=_.depthTexture;if(ve.__boundDepthTexture!==Ve){if(Ve!==null&&Ue.has(Ve)&&(_.width!==Ve.image.width||_.height!==Ve.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(_)}}let Se=_.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(ge=!0);let ze=Ue.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(ze[z])?j=ze[z][q]:j=ze[z],Z=!0):_.samples>0&&Fe.useMultisampledRTT(_)===!1?j=Ue.get(_).__webglMultisampledFramebuffer:Array.isArray(ze)?j=ze[q]:j=ze,E.copy(_.viewport),Y.copy(_.scissor),K=_.scissorTest}else E.copy(we).multiplyScalar(se).round(),Y.copy(Be).multiplyScalar(se).round(),K=Ze;if(q!==0&&(j=U),de.bindFramebuffer(G.FRAMEBUFFER,j)&&de.drawBuffers(_,j),de.viewport(E),de.scissor(Y),de.setScissorTest(K),Z){let ve=Ue.get(_.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+z,ve.__webglTexture,q)}else if(ge){let ve=z;for(let Se=0;Se<_.textures.length;Se++){let ze=Ue.get(_.textures[Se]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Se,ze.__webglTexture,q,ve)}}else if(_!==null&&q!==0){let ve=Ue.get(_.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ve.__webglTexture,q)}O=-1};function rd(_){let z=Ue.get(_);return(z.__readFormat!==_.format||z.__readType!==_.type)&&(z.__readFormat=_.format,z.__readType=_.type,z.__formatReadable=_t.textureFormatReadable(_.format),z.__typeReadable=_t.textureTypeReadable(_.type)),z}this.readRenderTargetPixels=function(_,z,q,j,Z,ge,De,ve=0){if(!(_&&_.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=Ue.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&De!==void 0&&(Se=Se[De]),Array.isArray(Se)&&(Se=Se[0]),Se){let ze=de.getBoundFramebuffer(G.READ_FRAMEBUFFER);de.bindFramebuffer(G.READ_FRAMEBUFFER,Se);try{let Ve=_.textures[ve],it=Ve.format,Le=Ve.type;_.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ve);let nt=rd(Ve);if(nt.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=_.width-j&&q>=0&&q<=_.height-Z&&G.readPixels(z,q,j,Z,ce.convert(it),ce.convert(Le),ge)}finally{de.bindFramebuffer(G.READ_FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(_,z,q,j,Z,ge,De,ve=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=Ue.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&De!==void 0&&(Se=Se[De]),Array.isArray(Se)&&(Se=Se[0]),Se)if(z>=0&&z<=_.width-j&&q>=0&&q<=_.height-Z){let ze=de.getBoundFramebuffer(G.READ_FRAMEBUFFER);de.bindFramebuffer(G.READ_FRAMEBUFFER,Se);let Ve=_.textures[ve],it=Ve.format,Le=Ve.type;_.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+ve);let nt=rd(Ve);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Lt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Lt),G.bufferData(G.PIXEL_PACK_BUFFER,ge.byteLength,G.STREAM_READ),G.readPixels(z,q,j,Z,ce.convert(it),ce.convert(Le),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),de.bindFramebuffer(G.READ_FRAMEBUFFER,ze);let wt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await Rf(G,wt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Lt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ge),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Lt),G.deleteSync(wt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,z=null,q=0){let j=Math.pow(2,-q),Z=Math.floor(_.image.width*j),ge=Math.floor(_.image.height*j),De=z!==null?z.x:0,ve=z!==null?z.y:0;Fe.setTexture2D(_,0),de.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,q,0,0,De,ve,Z,ge),de.unbindTexture()},this.copyTextureToTexture=function(_,z,q=null,j=null,Z=0,ge=0){let De,ve,Se,ze,Ve,it,Le,nt,Lt,wt=_.isCompressedTexture?_.mipmaps[ge]:_.image;if(q!==null)De=q.max.x-q.min.x,ve=q.max.y-q.min.y,Se=q.isBox3?q.max.z-q.min.z:1,ze=q.min.x,Ve=q.min.y,it=q.isBox3?q.min.z:0;else{let lt=Math.pow(2,-Z);De=Math.floor(_.width*lt),ve=Math.floor(_.height*lt),_.isDataArrayTexture?Se=wt.depth:_.isData3DTexture?Se=Math.floor(wt.depth*lt):Se=1,ze=0,Ve=0,it=0}j!==null?(Le=j.x,nt=j.y,Lt=j.z):(Le=0,nt=0,Lt=0);let vt=ce.convert(z.format),nn=ce.convert(z.type),Re;z.isData3DTexture?(Fe.setTexture3D(z,0),Re=G.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(Fe.setTexture2DArray(z,0),Re=G.TEXTURE_2D_ARRAY):(Fe.setTexture2D(z,0),Re=G.TEXTURE_2D),de.activeTexture(G.TEXTURE0),de.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,z.flipY),de.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),de.pixelStorei(G.UNPACK_ALIGNMENT,z.unpackAlignment);let un=de.getParameter(G.UNPACK_ROW_LENGTH),ft=de.getParameter(G.UNPACK_IMAGE_HEIGHT),cs=de.getParameter(G.UNPACK_SKIP_PIXELS),sn=de.getParameter(G.UNPACK_SKIP_ROWS),$o=de.getParameter(G.UNPACK_SKIP_IMAGES);de.pixelStorei(G.UNPACK_ROW_LENGTH,wt.width),de.pixelStorei(G.UNPACK_IMAGE_HEIGHT,wt.height),de.pixelStorei(G.UNPACK_SKIP_PIXELS,ze),de.pixelStorei(G.UNPACK_SKIP_ROWS,Ve),de.pixelStorei(G.UNPACK_SKIP_IMAGES,it);let Wi=_.isDataArrayTexture||_.isData3DTexture,hs=z.isDataArrayTexture||z.isData3DTexture;if(_.isDepthTexture){let lt=Ue.get(_),Jt=Ue.get(z),Vn=Ue.get(lt.__renderTarget),bt=Ue.get(Jt.__renderTarget);de.bindFramebuffer(G.READ_FRAMEBUFFER,Vn.__webglFramebuffer),de.bindFramebuffer(G.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Ht=0;Ht<Se;Ht++)Wi&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(_).__webglTexture,Z,it+Ht),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ue.get(z).__webglTexture,ge,Lt+Ht)),G.blitFramebuffer(ze,Ve,ze+De,Ve+ve,Le,nt,Le+De,nt+ve,G.DEPTH_BUFFER_BIT,G.NEAREST);de.bindFramebuffer(G.READ_FRAMEBUFFER,null),de.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(Z!==0||_.isRenderTargetTexture||Ue.has(_)){let lt=Ue.get(_),Jt=Ue.get(z);de.bindFramebuffer(G.READ_FRAMEBUFFER,H),de.bindFramebuffer(G.DRAW_FRAMEBUFFER,X);for(let Vn=0;Vn<Se;Vn++)Wi?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,lt.__webglTexture,Z,it+Vn):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,lt.__webglTexture,Z),hs?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Jt.__webglTexture,ge,Lt+Vn):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Jt.__webglTexture,ge),Z!==0?G.blitFramebuffer(ze,Ve,ze+De,Ve+ve,Le,nt,Le+De,nt+ve,G.COLOR_BUFFER_BIT,G.NEAREST):hs?G.copyTexSubImage3D(Re,ge,Le,nt,Lt+Vn,ze,Ve,De,ve):G.copyTexSubImage2D(Re,ge,Le,nt,ze,Ve,De,ve);de.bindFramebuffer(G.READ_FRAMEBUFFER,null),de.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else hs?_.isDataTexture||_.isData3DTexture?G.texSubImage3D(Re,ge,Le,nt,Lt,De,ve,Se,vt,nn,wt.data):z.isCompressedArrayTexture?G.compressedTexSubImage3D(Re,ge,Le,nt,Lt,wt.width,wt.height,Se,vt,wt.data):G.texSubImage3D(Re,ge,Le,nt,Lt,De,ve,Se,vt,nn,wt):_.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ge,Le,nt,De,ve,vt,nn,wt.data):_.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ge,Le,nt,wt.width,wt.height,vt,wt.data):G.texSubImage2D(G.TEXTURE_2D,ge,Le,nt,De,ve,vt,nn,wt);de.pixelStorei(G.UNPACK_ROW_LENGTH,un),de.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ft),de.pixelStorei(G.UNPACK_SKIP_PIXELS,cs),de.pixelStorei(G.UNPACK_SKIP_ROWS,sn),de.pixelStorei(G.UNPACK_SKIP_IMAGES,$o),ge===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&G.generateMipmap(Re),de.unbindTexture()},this.initRenderTarget=function(_){Ue.get(_).__webglFramebuffer===void 0&&Fe.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?Fe.setTextureCube(_,0):_.isData3DTexture?Fe.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?Fe.setTexture2DArray(_,0):Fe.setTexture2D(_,0),de.unbindTexture()},this.resetState=function(){$=0,S=0,N=null,de.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=qe._getUnpackColorSpace()}}});var Tr,Yh=Gt(()=>{Tr={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`}});var In,AM,Qh,mM,ns,Er=Gt(()=>{Sn();In=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},AM=new zi(-1,1,1,-1,0,1),Qh=class extends pt{constructor(){super(),this.setAttribute("position",new Ye([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ye([0,2,0,0,2,0],2))}},mM=new Qh,ns=class{constructor(e){this._mesh=new Je(mM,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,AM)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}});var Kl,Ap=Gt(()=>{Sn();Er();Kl=class extends In{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof It?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ki.clone(e.uniforms),this.material=new It({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ns(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var Go,$l,mp=Gt(()=>{Er();Go=class extends In{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},$l=class extends In{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}});var ec,gp=Gt(()=>{Sn();Yh();Ap();mp();ec=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ee);this._width=n.width,this._height=n.height,t=new Bt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kl(Tr),this.copyPass.material.blending=Ui,this.timer=new xo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Go!==void 0&&(o instanceof Go?n=!0:o instanceof $l&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ee);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}});var tc,vp=Gt(()=>{Sn();Er();tc=class extends In{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ce}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}}});var xp,Mp=Gt(()=>{Sn();xp={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`}});var Cr,yp=Gt(()=>{Sn();Er();Yh();Mp();Cr=class i extends In{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ee(e.x,e.y):new Ee(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Bt(r,o,{type:Yt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let u=new Bt(r,o,{type:Yt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let d=new Bt(r,o,{type:Yt,depthBuffer:!1});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),r=Math.round(r/2),o=Math.round(o/2)}let a=xp;this.highPassUniforms=ki.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new It({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ee(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1),new F(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=ki.clone(Tr.uniforms),this.blendMaterial=new It({uniforms:this.copyUniforms,vertexShader:Tr.vertexShader,fragmentShader:Tr.fragmentShader,premultipliedAlpha:!0,blending:Ts,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new St,this._fsQuad=new ns(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ee(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,c=a+l;s.push((o*a+(o+1)*l)/c),r.push(c)}return new It({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ee(.5,.5)},direction:{value:new Ee(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new It({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Cr.BlurDirectionX=new Ee(1,0);Cr.BlurDirectionY=new Ee(0,1)});var ko,_p=Gt(()=>{ko={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`}});var nc,wp=Gt(()=>{Sn();Er();_p();nc=class extends In{constructor(){super(),this.isOutputPass=!0,this.uniforms=ki.clone(ko.uniforms),this.material=new Ar({name:ko.name,uniforms:this.uniforms,vertexShader:ko.vertexShader,fragmentShader:ko.fragmentShader}),this._fsQuad=new ns(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},qe.getTransfer(this._outputColorSpace)===dt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Mo?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===yo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===_o?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Cs?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Po?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===So?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===wo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}});var qh,Pp,EP,Sp=Gt(()=>{qh={};(function i(e,t,n,s){var r=!!(e.Worker&&e.Blob&&e.Promise&&e.OffscreenCanvas&&e.OffscreenCanvasRenderingContext2D&&e.HTMLCanvasElement&&e.HTMLCanvasElement.prototype.transferControlToOffscreen&&e.URL&&e.URL.createObjectURL),o=typeof Path2D=="function"&&typeof DOMMatrix=="function",a=(function(){if(!e.OffscreenCanvas)return!1;try{var b=new OffscreenCanvas(1,1),E=b.getContext("2d");E.fillRect(0,0,1,1);var Y=b.transferToImageBitmap();E.createPattern(Y,"no-repeat")}catch{return!1}return!0})();function l(){}function c(b){var E=t.exports.Promise,Y=E!==void 0?E:e.Promise;return typeof Y=="function"?new Y(b):(b(l,l),null)}var h=(function(b,E){return{transform:function(Y){if(b)return Y;if(E.has(Y))return E.get(Y);var K=new OffscreenCanvas(Y.width,Y.height),B=K.getContext("2d");return B.drawImage(Y,0,0),E.set(Y,K),K},clear:function(){E.clear()}}})(a,new Map),u=(function(){var b=Math.floor(16.666666666666668),E,Y,K={},B=0;return typeof requestAnimationFrame=="function"&&typeof cancelAnimationFrame=="function"?(E=function(Q){var ne=Math.random();return K[ne]=requestAnimationFrame(function re(se){B===se||B+b-1<se?(B=se,delete K[ne],Q()):K[ne]=requestAnimationFrame(re)}),ne},Y=function(Q){K[Q]&&cancelAnimationFrame(K[Q])}):(E=function(Q){return setTimeout(Q,b)},Y=function(Q){return clearTimeout(Q)}),{frame:E,cancel:Y}})(),d=(function(){var b,E,Y={};function K(B){function Q(ne,re){B.postMessage({options:ne||{},callback:re})}B.init=function(re){var se=re.transferControlToOffscreen();B.postMessage({canvas:se},[se])},B.fire=function(re,se,be){if(E)return Q(re,null),E;var Xe=Math.random().toString(36).slice(2);return E=c(function(we){function Be(Ze){Ze.data.callback===Xe&&(delete Y[Xe],B.removeEventListener("message",Be),E=null,h.clear(),be(),we())}B.addEventListener("message",Be),Q(re,Xe),Y[Xe]=Be.bind(null,{data:{callback:Xe}})}),E},B.reset=function(){B.postMessage({reset:!0});for(var re in Y)Y[re](),delete Y[re]}}return function(){if(b)return b;if(!n&&r){var B=["var CONFETTI, SIZE = {}, module = {};","("+i.toString()+")(this, module, true, SIZE);","onmessage = function(msg) {","  if (msg.data.options) {","    CONFETTI(msg.data.options).then(function () {","      if (msg.data.callback) {","        postMessage({ callback: msg.data.callback });","      }","    });","  } else if (msg.data.reset) {","    CONFETTI && CONFETTI.reset();","  } else if (msg.data.resize) {","    SIZE.width = msg.data.resize.width;","    SIZE.height = msg.data.resize.height;","  } else if (msg.data.canvas) {","    SIZE.width = msg.data.canvas.width;","    SIZE.height = msg.data.canvas.height;","    CONFETTI = module.exports.create(msg.data.canvas);","  }","}"].join(`
`);try{b=new Worker(URL.createObjectURL(new Blob([B])))}catch(Q){return typeof console<"u"&&typeof console.warn=="function"&&console.warn("\u{1F38A} Could not load worker",Q),null}K(b)}return b}})(),f={particleCount:50,angle:90,spread:45,startVelocity:45,decay:.9,gravity:1,drift:0,ticks:200,x:.5,y:.5,shapes:["square","circle"],zIndex:100,colors:["#26ccff","#a25afd","#ff5e7e","#88ff5a","#fcff42","#ffa62d","#ff36ff"],disableForReducedMotion:!1,scalar:1};function g(b,E){return E?E(b):b}function M(b){return b!=null}function p(b,E,Y){return g(b&&M(b[E])?b[E]:f[E],Y)}function A(b){return b<0?0:Math.floor(b)}function x(b,E){return Math.floor(Math.random()*(E-b))+b}function T(b){return parseInt(b,16)}function P(b){return b.map(C)}function C(b){var E=String(b).replace(/[^0-9a-f]/gi,"");return E.length<6&&(E=E[0]+E[0]+E[1]+E[1]+E[2]+E[2]),{r:T(E.substring(0,2)),g:T(E.substring(2,4)),b:T(E.substring(4,6))}}function w(b){var E=p(b,"origin",Object);return E.x=p(E,"x",Number),E.y=p(E,"y",Number),E}function m(b){b.width=document.documentElement.clientWidth,b.height=document.documentElement.clientHeight}function v(b){var E=b.getBoundingClientRect();b.width=E.width,b.height=E.height}function R(b){var E=document.createElement("canvas");return E.style.position="fixed",E.style.top="0px",E.style.left="0px",E.style.pointerEvents="none",E.style.zIndex=b,E}function D(b,E,Y,K,B,Q,ne,re,se){b.save(),b.translate(E,Y),b.rotate(Q),b.scale(K,B),b.arc(0,0,1,ne,re,se),b.restore()}function k(b){var E=b.angle*(Math.PI/180),Y=b.spread*(Math.PI/180);return{x:b.x,y:b.y,wobble:Math.random()*10,wobbleSpeed:Math.min(.11,Math.random()*.1+.05),velocity:b.startVelocity*.5+Math.random()*b.startVelocity,angle2D:-E+(.5*Y-Math.random()*Y),tiltAngle:(Math.random()*(.75-.25)+.25)*Math.PI,color:b.color,shape:b.shape,tick:0,totalTicks:b.ticks,decay:b.decay,drift:b.drift,random:Math.random()+2,tiltSin:0,tiltCos:0,wobbleX:0,wobbleY:0,gravity:b.gravity*3,ovalScalar:.6,scalar:b.scalar,flat:b.flat}}function V(b,E){E.x+=Math.cos(E.angle2D)*E.velocity+E.drift,E.y+=Math.sin(E.angle2D)*E.velocity+E.gravity,E.velocity*=E.decay,E.flat?(E.wobble=0,E.wobbleX=E.x+10*E.scalar,E.wobbleY=E.y+10*E.scalar,E.tiltSin=0,E.tiltCos=0,E.random=1):(E.wobble+=E.wobbleSpeed,E.wobbleX=E.x+10*E.scalar*Math.cos(E.wobble),E.wobbleY=E.y+10*E.scalar*Math.sin(E.wobble),E.tiltAngle+=.1,E.tiltSin=Math.sin(E.tiltAngle),E.tiltCos=Math.cos(E.tiltAngle),E.random=Math.random()+2);var Y=E.tick++/E.totalTicks,K=E.x+E.random*E.tiltCos,B=E.y+E.random*E.tiltSin,Q=E.wobbleX+E.random*E.tiltCos,ne=E.wobbleY+E.random*E.tiltSin;if(b.fillStyle="rgba("+E.color.r+", "+E.color.g+", "+E.color.b+", "+(1-Y)+")",b.beginPath(),o&&E.shape.type==="path"&&typeof E.shape.path=="string"&&Array.isArray(E.shape.matrix))b.fill(S(E.shape.path,E.shape.matrix,E.x,E.y,Math.abs(Q-K)*.1,Math.abs(ne-B)*.1,Math.PI/10*E.wobble));else if(E.shape.type==="bitmap"){var re=Math.PI/10*E.wobble,se=Math.abs(Q-K)*.1,be=Math.abs(ne-B)*.1,Xe=E.shape.bitmap.width*E.scalar,we=E.shape.bitmap.height*E.scalar,Be=new DOMMatrix([Math.cos(re)*se,Math.sin(re)*se,-Math.sin(re)*be,Math.cos(re)*be,E.x,E.y]);Be.multiplySelf(new DOMMatrix(E.shape.matrix));var Ze=b.createPattern(h.transform(E.shape.bitmap),"no-repeat");Ze.setTransform(Be),b.globalAlpha=1-Y,b.fillStyle=Ze,b.fillRect(E.x-Xe/2,E.y-we/2,Xe,we),b.globalAlpha=1}else if(E.shape==="circle")b.ellipse?b.ellipse(E.x,E.y,Math.abs(Q-K)*E.ovalScalar,Math.abs(ne-B)*E.ovalScalar,Math.PI/10*E.wobble,0,2*Math.PI):D(b,E.x,E.y,Math.abs(Q-K)*E.ovalScalar,Math.abs(ne-B)*E.ovalScalar,Math.PI/10*E.wobble,0,2*Math.PI);else if(E.shape==="star")for(var Te=Math.PI/2*3,ut=4*E.scalar,rt=8*E.scalar,Tt=E.x,ot=E.y,Vt=5,At=Math.PI/Vt;Vt--;)Tt=E.x+Math.cos(Te)*rt,ot=E.y+Math.sin(Te)*rt,b.lineTo(Tt,ot),Te+=At,Tt=E.x+Math.cos(Te)*ut,ot=E.y+Math.sin(Te)*ut,b.lineTo(Tt,ot),Te+=At;else b.moveTo(Math.floor(E.x),Math.floor(E.y)),b.lineTo(Math.floor(E.wobbleX),Math.floor(B)),b.lineTo(Math.floor(Q),Math.floor(ne)),b.lineTo(Math.floor(K),Math.floor(E.wobbleY));return b.closePath(),b.fill(),E.tick<E.totalTicks}function U(b,E,Y,K,B){var Q=E.slice(),ne=b.getContext("2d"),re,se,be=c(function(Xe){function we(){re=se=null,ne.clearRect(0,0,K.width,K.height),h.clear(),B(),Xe()}function Be(){n&&!(K.width===s.width&&K.height===s.height)&&(K.width=b.width=s.width,K.height=b.height=s.height),!K.width&&!K.height&&(Y(b),K.width=b.width,K.height=b.height),ne.clearRect(0,0,K.width,K.height),Q=Q.filter(function(Ze){return V(ne,Ze)}),Q.length?re=u.frame(Be):we()}re=u.frame(Be),se=we});return{addFettis:function(Xe){return Q=Q.concat(Xe),be},canvas:b,promise:be,reset:function(){re&&u.cancel(re),se&&se()}}}function H(b,E){var Y=!b,K=!!p(E||{},"resize"),B=!1,Q=p(E,"disableForReducedMotion",Boolean),ne=r&&!!p(E||{},"useWorker"),re=ne?d():null,se=Y?m:v,be=b&&re?!!b.__confetti_initialized:!1,Xe=typeof matchMedia=="function"&&matchMedia("(prefers-reduced-motion)").matches,we;function Be(Te,ut,rt){for(var Tt=p(Te,"particleCount",A),ot=p(Te,"angle",Number),Vt=p(Te,"spread",Number),At=p(Te,"startVelocity",Number),hn=p(Te,"decay",Number),gn=p(Te,"gravity",Number),vn=p(Te,"drift",Number),G=p(Te,"colors",P),xn=p(Te,"ticks",Number),gt=p(Te,"shapes"),_t=p(Te,"scalar"),de=!!p(Te,"flat"),Rt=w(Te),Ue=Tt,Fe=[],I=b.width*Rt.x,y=b.height*Rt.y;Ue--;)Fe.push(k({x:I,y,angle:ot,spread:Vt,startVelocity:At,color:G[Ue%G.length],shape:gt[x(0,gt.length)],ticks:xn,decay:hn,gravity:gn,drift:vn,scalar:_t,flat:de}));return we?we.addFettis(Fe):(we=U(b,Fe,se,ut,rt),we.promise)}function Ze(Te){var ut=Q||p(Te,"disableForReducedMotion",Boolean),rt=p(Te,"zIndex",Number);if(ut&&Xe)return c(function(At){At()});Y&&we?b=we.canvas:Y&&!b&&(b=R(rt),document.body.appendChild(b)),K&&!be&&se(b);var Tt={width:b.width,height:b.height};re&&!be&&re.init(b),be=!0,re&&(b.__confetti_initialized=!0);function ot(){if(re){var At={getBoundingClientRect:function(){if(!Y)return b.getBoundingClientRect()}};se(At),re.postMessage({resize:{width:At.width,height:At.height}});return}Tt.width=Tt.height=null}function Vt(){we=null,K&&(B=!1,e.removeEventListener("resize",ot)),Y&&b&&(document.body.contains(b)&&document.body.removeChild(b),b=null,be=!1)}return K&&!B&&(B=!0,e.addEventListener("resize",ot,!1)),re?re.fire(Te,Tt,Vt):Be(Te,Tt,Vt)}return Ze.reset=function(){re&&re.reset(),we&&we.reset()},Ze}var X;function $(){return X||(X=H(null,{useWorker:!0,resize:!0})),X}function S(b,E,Y,K,B,Q,ne){var re=new Path2D(b),se=new Path2D;se.addPath(re,new DOMMatrix(E));var be=new Path2D;return be.addPath(se,new DOMMatrix([Math.cos(ne)*B,Math.sin(ne)*B,-Math.sin(ne)*Q,Math.cos(ne)*Q,Y,K])),be}function N(b){if(!o)throw new Error("path confetti are not supported in this browser");var E,Y;typeof b=="string"?E=b:(E=b.path,Y=b.matrix);var K=new Path2D(E),B=document.createElement("canvas"),Q=B.getContext("2d");if(!Y){for(var ne=1e3,re=ne,se=ne,be=0,Xe=0,we,Be,Ze=0;Ze<ne;Ze+=2)for(var Te=0;Te<ne;Te+=2)Q.isPointInPath(K,Ze,Te,"nonzero")&&(re=Math.min(re,Ze),se=Math.min(se,Te),be=Math.max(be,Ze),Xe=Math.max(Xe,Te));we=be-re,Be=Xe-se;var ut=10,rt=Math.min(ut/we,ut/Be);Y=[rt,0,0,rt,-Math.round(we/2+re)*rt,-Math.round(Be/2+se)*rt]}return{type:"path",path:E,matrix:Y}}function O(b){var E,Y=1,K="#000000",B='"Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji", "EmojiOne Color", "Android Emoji", "Twemoji Mozilla", "system emoji", sans-serif';typeof b=="string"?E=b:(E=b.text,Y="scalar"in b?b.scalar:Y,B="fontFamily"in b?b.fontFamily:B,K="color"in b?b.color:K);var Q=10*Y,ne=""+Q+"px "+B,re=new OffscreenCanvas(Q,Q),se=re.getContext("2d");se.font=ne;var be=se.measureText(E),Xe=Math.ceil(be.actualBoundingBoxRight+be.actualBoundingBoxLeft),we=Math.ceil(be.actualBoundingBoxAscent+be.actualBoundingBoxDescent),Be=2,Ze=be.actualBoundingBoxLeft+Be,Te=be.actualBoundingBoxAscent+Be;Xe+=Be+Be,we+=Be+Be,re=new OffscreenCanvas(Xe,we),se=re.getContext("2d"),se.font=ne,se.fillStyle=K,se.fillText(E,Ze,Te);var ut=1/Y;return{type:"bitmap",bitmap:re.transferToImageBitmap(),matrix:[ut,0,0,ut,-Xe*ut/2,-we*ut/2]}}t.exports=function(){return $().apply(this,arguments)},t.exports.reset=function(){$().reset()},t.exports.create=H,t.exports.shapeFromPath=N,t.exports.shapeFromText=O})((function(){return typeof window<"u"?window:typeof self<"u"?self:this||{}})(),qh,!1);Pp=qh.exports,EP=qh.exports.create});function Jh(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new pt;l.morphTargetsRelative=a;let c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in u.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(u.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in u.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(u.morphAttributes[g]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let g;if(t)g=u.index.count;else if(u.attributes.position!==void 0)g=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(t){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=bp(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let M=0;M<o[h].length;++M)f.push(o[h][M][d]);let g=bp(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function bp(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?an:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let o=new e(r),a=new zt(o,t,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let M=h.getComponent(d,g);a.setComponent(d+u,g,M)}}else o.set(h.array,l);l+=h.count*t}return s!==void 0&&(a.gpuType=s),a}function Kh(i,e){if(e===_h)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===wr||e===Oo){let t=i.getIndex();if(t===null){let r=[],o=i.getAttribute("position");if(o!==void 0){for(let a=0;a<o.count;a++)r.push(a);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===wr)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var gM,DP,$h=Gt(()=>{Sn();gM=new Float64Array(1),DP=new Int32Array(gM.buffer)});function Tp(i,e){let t=[Vo,Ho];Vo=[],Ho=[],e();let n=new jt;return tu(n),i.add(n),[Vo,Ho]=t,n}function he(i,e,t,n=0,s=1,r=s,o=s,a=0,l=0){return new je().compose(Ot(i,e,t),new pn().setFromEuler(new Yn(a,n,l,"YXZ")),Ot(s,r,o))}function _e(i,e,t,n=0){let s=(i.index?i.toNonIndexed():i.clone()).applyMatrix4(t);s.deleteAttribute("uv"),eu.set(e),n&&eu.multiplyScalar(n);let r=s.attributes.position.count,o=new Float32Array(r*3);for(let a=0;a<r;a++)eu.toArray(o,a*3);s.setAttribute("color",new zt(o,3)),(n?Ho:Vo).push(s)}function tu(i){let e=new Je(Jh(Vo),new _n({vertexColors:!0,roughness:.82,side:Ut}));e.castShadow=e.receiveShadow=!0;let t=new Je(Jh(Ho),new St({vertexColors:!0}));i.add(e,t)}function Rs(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new _s(n);return s.colorSpace=Ct,s.anisotropy=4,s}var Ot,Vo,Ho,eu,Ae,vM,Wo,nu=Gt(()=>{Sn();$h();Ot=(i,e,t)=>new F(i,e,t),Vo=[],Ho=[];eu=new Ce;Ae={box:new zn(1,1,1),ball:new ri(1,16,12),low:new Ci(1,1),cyl:new Cn(1,1,1,14).translate(0,.5,0),cone:new Ei(1,1,16).translate(0,.5,0),disc:new Ki(1,72).rotateX(-Math.PI/2)};vM=Rs(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.25,"rgba(255,255,255,.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)}),Wo=class{constructor(e,t){this.max=t,this.n=0,this.geo=new pt;for(let[n,s]of[["position",3],["color",3],["size",1]])this.geo.setAttribute(n,new zt(new Float32Array(t*s),s).setUsage(Th));this.mat=new It({uniforms:{map:{value:vM},h:{value:500}},vertexShader:`attribute float size; attribute vec3 color; uniform float h; varying vec3 c;
        void main(){ c = color; vec4 p = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*p;
          gl_PointSize = clamp(size*h/-p.z, 1.5, 160.); }`,fragmentShader:`uniform sampler2D map; varying vec3 c;
        void main(){ gl_FragColor = vec4(c*texture2D(map, gl_PointCoord).a, 1.); }`,blending:Ts,depthWrite:!1,transparent:!0}),this.points=new ys(this.geo,this.mat),this.points.frustumCulled=!1,e.add(this.points)}clear(){this.n=0}push(e,t,n,s,r,o,a){if(this.n>=this.max)return;let l=this.n++,c=this.geo.attributes;c.position.array.set([e,t,n],l*3),c.color.array.set([s,r,o],l*3),c.size.array[l]=a}done(){this.geo.setDrawRange(0,this.n);for(let e in this.geo.attributes)this.geo.attributes[e].needsUpdate=!0}}});function Mt(i,e,t,n,s,r,o=1,a=o,l=o){let c=new Je(e,xM(t));return c.position.set(n,s,r),c.scale.set(o,a,l),c.castShadow=!0,i.add(c),c}function ru(i){let e=new jt,t=jo(e,0,0,0),n=[-1,1].map(o=>{let a=jo(t,o*.11,.46,0);Mt(a,su(.085,.16),i.pants,0,0,0);let l=jo(a,0,-.19,0);return Mt(l,su(.078,.14),i.pants,0,0,0),Mt(l,cn,i.boot,0,-.22,.04,.105,.085,.14),{hip:a,knee:l}});Mt(t,new Cn(.17,.25,.38,18),i.coat,0,.64,0),Mt(t,cn,i.coat,0,.81,0,.185,.1,.16),Mt(t,cn,i.shirt,0,.72,.15,.085,.16,.075);for(let o=0;o<3;o++)Mt(t,cn,i.trim,.055,.72-o*.09,.205+o*.012,.018);Mt(t,new Ii(.13,.055,10,24).rotateX(Math.PI/2),i.scarf,0,.86,0),Mt(t,new zn(.09,.24,.05),i.scarf,.07,.74,.19).rotation.z=.12;let s=[-1,1].map(o=>{let a=jo(t,o*.22,.8,0);return Mt(a,su(.068,.24),i.coat,0,0,0),Mt(a,cn,i.skin,0,-.33,0,.062),a}),r=jo(t,0,1.14,0);Mt(r,cn,i.skin,0,0,0,.29,.275,.27);for(let o of[-1,1])Mt(r,cn,i.skin,o*.285,-.02,0,.045,.06,.035),Mt(r,cn,2759190,o*.1,-.015,.252,.038,.052,.022),Mt(r,cn,16777215,o*.1+.014,.006,.272,.012),Mt(r,cn,i.hair,o*.1,.065,.258,.05,.011,.012).rotation.z=-o*.12,Mt(r,cn,15764096,o*.17,-.085,.212,.045,.027,.02);if(Mt(r,cn,i.skin,0,-.055,.268,.022),Mt(r,new Ii(.042,.009,8,16,Math.PI),9059122,0,-.11,.252).rotation.z=Math.PI,Mt(r,Ep,i.hair,0,.02,-.015,.312,.3,.305).rotation.x=-.42,i.girl){Mt(r,cn,i.hair,0,-.12,-.13,.29,.31,.17);for(let o of[-1,1])for(let a=0;a<4;a++)Mt(r,cn,i.hair,o*(.25+a%2*.03),-.02-a*.09,.06-a*.02,.085);for(let o=0;o<5;o++)Mt(r,cn,i.hair,-.18+o*.085,.17-Math.abs(o-1.5)*.018,.21,.075,.055,.055);Mt(r,Ep,i.hat,0,.1,-.02,.325,.29,.315).rotation.x=-.16,Mt(r,new Ii(.305,.045,10,32).rotateX(Math.PI/2),i.hat,0,.115,-.02).rotation.x=-.16,Mt(r,new Ci(1,2),i.pom,0,.44,-.09,.1)}else{let o=0;for(let a=0;a<3;a++)for(let l=0;l<9-a*2;l++,o++){let c=l/(9-a*2)*Math.PI*2+a*.4,h=.24-a*.085;Mt(r,cn,i.hair,Math.sin(c)*h,.2+a*.065-Math.max(0,-Math.cos(c))*.03,Math.cos(c)*h-.03,.095-a*.008)}}return{root:e,body:t,legs:n,arms:s,head:r,phase:0}}function Cp(i,e,t,{walk:n=0,mode:s="stand",holdSide:r=-1,wave:o=0}){i.phase+=e*9*n;let a=Math.sin(i.phase)*n;i.body.position.y=Math.abs(Math.cos(i.phase))*.035*n+Math.sin(t*2.2)*.006,i.body.rotation.z=0,i.legs.forEach((l,c)=>{let h=c?-1:1;l.hip.rotation.x=a*h*.7,l.knee.rotation.x=Math.max(0,-a*h)*.7}),i.arms.forEach((l,c)=>{let h=c?1:-1;l.rotation.set(-a*h*.6,0,h*.16),c===r&&l.rotation.set(0,0,h*.28)}),i.head.rotation.set(Math.sin(t*1.3)*.03,0,Math.sin(t*.9)*.025),s==="sit"?(i.body.position.y=0,i.legs.forEach(l=>{l.hip.rotation.x=-1.45,l.knee.rotation.x=1.35}),i.arms.forEach((l,c)=>{l.rotation.set(-.6,0,(c?1:-1)*(c===r?.3:.1))}),i.head.rotation.z=r===0?.14:-.14):s==="dance"&&(i.body.position.y=Math.abs(Math.sin(t*4))*.08,i.body.rotation.z=Math.sin(t*4)*.09,i.arms.forEach((l,c)=>l.rotation.set(-1.25+Math.sin(t*4+c)*.15,0,(c?-1:1)*.25)),i.legs.forEach((l,c)=>{l.hip.rotation.x=Math.sin(t*4+c*Math.PI)*.25})),o>0&&i.arms[1].rotation.set(0,0,2.5+Math.sin(t*11)*.3)}var iu,xM,cn,Ep,su,jo,Ip=Gt(()=>{Sn();iu=new Map,xM=(i,e=.75)=>{let t=i+"_"+e;return iu.has(t)||iu.set(t,new _n({color:i,roughness:e,emissive:new Ce(i).multiplyScalar(.09)})),iu.get(t)};cn=new ri(1,20,16),Ep=new ri(1,24,14,0,Math.PI*2,0,Math.PI*.5),su=(i,e)=>new ho(i,e,4,10).translate(0,-e/2,0),jo=(i,e,t,n)=>{let s=new jt;return s.position.set(e,t,n),i.add(s),s}});function Dp(i){let e=new Map,t=new Map,n=i.clone();return Rp(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,o=e.get(s),a=o.skeleton.bones;r.skeleton=o.skeleton.clone(),r.bindMatrix.copy(o.bindMatrix),r.skeleton.bones=a.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Rp(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)Rp(i.children[n],e.children[n],t)}var Lp=Gt(()=>{});function MM(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function Dt(i,e,t){let n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}function wM(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new _n({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:li})),i.DefaultMaterial}function Ls(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Ai(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function PM(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){let u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],l=[];for(let c=0,h=e.length;c<h;c++){let u=e[c];if(n){let d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(d)}if(s){let d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(d)}if(r){let d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function SM(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function bM(i){let e,t=i.extensions&&i.extensions[tt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+lu(t.attributes):e=i.indices+":"+lu(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+lu(i.targets[n]);return e}function lu(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Lu(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function TM(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}function CM(i,e,t){let n=e.attributes,s=new An;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(s.set(new F(l[0],l[1],l[2]),new F(c[0],c[1],c[2])),a.normalized){let h=Lu(Ir[a.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new F,l=new F;for(let c=0,h=r.length;c<h;c++){let u=r[c];if(u.POSITION!==void 0){let d=t.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let M=Lu(Ir[d.componentType]);l.multiplyScalar(M)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Mn;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function Bp(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){i.setAttribute(a,l)})}for(let o in n){let a=Ru[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return qe.workingColorSpace!==fn&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${qe.workingColorSpace}" not supported.`),Ai(i,e),CM(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?PM(i,e.targets,t):i})}var ic,tt,cu,hu,uu,du,fu,pu,Au,mu,gu,vu,xu,Mu,yu,_u,wu,Pu,Su,sc,bu,Up,Xo,Np,Tu,Eu,Cu,Iu,rc,yM,Du,Un,Ir,Op,zp,ou,Ru,is,_M,au,EM,Nu,Fp=Gt(()=>{Sn();$h();Lp();ic=class extends ai{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new du(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new wu(t)}),this.register(function(t){return new Pu(t)}),this.register(function(t){return new Su(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new xu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new Mu(t)}),this.register(function(t){return new Au(t)}),this.register(function(t){return new _u(t)}),this.register(function(t){return new yu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new sc(t,tt.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new sc(t,tt.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new bu(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Bi.extractUrlBase(e);o=Bi.resolveURL(c,this.path)}else o=Bi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new mr(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(h){t(h),r.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Up){try{o[tt.KHR_BINARY_GLTF]=new Tu(e)}catch(u){s&&s(u);return}r=JSON.parse(o[tt.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Nu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case tt.KHR_MATERIALS_UNLIT:o[u]=new hu;break;case tt.KHR_DRACO_MESH_COMPRESSION:o[u]=new Eu(r,this.dracoLoader);break;case tt.KHR_TEXTURE_TRANSFORM:o[u]=new Cu;break;case tt.KHR_MESH_QUANTIZATION:o[u]=new Iu;break;default:d.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};tt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},cu=class{constructor(e){this.parser=e,this.name=tt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,h=new Ce(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],fn);let u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new Ss(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Oi(h),c.distance=u;break;case"spot":c=new go(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),Ai(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},hu=class{constructor(){this.name=tt.KHR_MATERIALS_UNLIT}getMaterialType(){return St}extendParams(e,t,n){let s=[];e.color=new Ce(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],fn),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,Ct))}return Promise.all(s)}},uu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},du=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ee(r,r)}return Promise.all(s)}},fu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}},pu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}},Au=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}},mu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SHEEN}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];if(t.sheenColor=new Ce(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],fn)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,Ct)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}},gu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}},vu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_VOLUME}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ce().setRGB(r[0],r[1],r[2],fn),Promise.all(s)}},xu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_IOR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},Mu=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));let r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ce().setRGB(r[0],r[1],r[2],fn),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,Ct)),Promise.all(s)}},yu=class{constructor(e){this.parser=e,this.name=tt.EXT_MATERIALS_BUMP}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}},_u=class{constructor(e){this.parser=e,this.name=tt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Dt(this.parser,e,this.name)!==null?mn:null}extendMaterialParams(e,t){let n=Dt(this.parser,e,this.name);if(n===null)return Promise.resolve();let s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}},wu=class{constructor(e){this.parser=e,this.name=tt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Pu=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},Su=class{constructor(e){this.parser=e,this.name=tt.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return n.loadTextureImage(e,o.source,l)}},sc=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}},bu=class{constructor(e){this.name=tt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let c of s.primitives)if(c.mode!==Un.TRIANGLES&&c.mode!==Un.TRIANGLE_STRIP&&c.mode!==Un.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(h=>(l[c]=h,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(let g of u){let M=new je,p=new F,A=new pn,x=new F(1,1,1),T=new so(g.geometry,g.material,d);for(let C=0;C<d;C++)l.TRANSLATION&&p.fromBufferAttribute(l.TRANSLATION,C),l.ROTATION&&A.fromBufferAttribute(l.ROTATION,C),l.SCALE&&x.fromBufferAttribute(l.SCALE,C),T.setMatrixAt(C,M.compose(p,A,x));let P=null;for(let C in l)if(C==="_COLOR_0"){let w=l[C];T.instanceColor=new bi(w.array,w.itemSize,w.normalized)}else if(C!=="TRANSLATION"&&C!=="ROTATION"&&C!=="SCALE"){if(P===null){let m=T.geometry;P=new pt,P.name=m.name;for(let v in m.attributes)P.setAttribute(v,m.attributes[v]);for(let v in m.morphAttributes)P.morphAttributes[v]=m.morphAttributes[v];m.index!==null&&P.setIndex(m.index),P.morphTargetsRelative=m.morphTargetsRelative;for(let v of m.groups)P.addGroup(v.start,v.count,v.materialIndex);m.boundingBox!==null&&(P.boundingBox=m.boundingBox.clone()),m.boundingSphere!==null&&(P.boundingSphere=m.boundingSphere.clone()),P.drawRange.start=m.drawRange.start,P.drawRange.count=m.drawRange.count,P.userData=Object.assign({},m.userData),T.geometry=P}let w=l[C];P.setAttribute(C,new bi(w.array,w.itemSize,w.normalized))}Nt.prototype.copy.call(T,g),this.parser.assignFinalMaterial(T),f.push(T)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}},Up="glTF",Xo=12,Np={JSON:1313821514,BIN:5130562},Tu=class{constructor(e){this.name=tt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Xo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Up)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Xo,r=new DataView(e,Xo),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===Np.JSON){let c=new Uint8Array(e,Xo+o,a);this.content=n.decode(c)}else if(l===Np.BIN){let c=Xo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},Eu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=tt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let h in o){let u=Ru[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Ru[h]||h.toLowerCase();if(o[h]!==void 0){let d=n.accessors[e.attributes[h]],f=Ir[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(let g in f.attributes){let M=f.attributes[g],p=l[g];p!==void 0&&(M.normalized=p)}u(f)},a,c,fn,d)})})}},Cu=class{constructor(){this.name=tt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},Iu=class{constructor(){this.name=tt.KHR_MESH_QUANTIZATION}},rc=class extends oi{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,g=e*c,M=g-c,p=-2*f+3*d,A=f-d,x=1-p,T=A-d+u;for(let P=0;P!==a;P++){let C=o[M+P+a],w=o[M+P+l]*h,m=o[g+P+a],v=o[g+P]*h;r[P]=x*C+T*w+p*m+A*v}return r}},yM=new pn,Du=class extends rc{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return yM.fromArray(r).normalize().toArray(r),r}},Un={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Ir={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Op={9728:Pt,9729:Xt,9984:yr,9985:nl,9986:Eo,9987:hi},zp={33071:Ln,33648:tr,10497:qi},ou={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Ru={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},is={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},_M={CUBICSPLINE:void 0,LINEAR:gs,STEP:ms},au={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};EM=new je,Nu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new MM,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let l=a.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?(this.textureLoader=new po(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new vo(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new mr(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return Ls(r,a,s),Ai(a,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){for(let l of a.scenes)l.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,h]of o.children.entries())r(h,a.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[tt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(Bi.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=ou[s.type],a=Ir[s.componentType],l=s.normalized===!0,c=new a(s.count*o);return Promise.resolve(new zt(c,o,l))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=ou[s.type],c=Ir[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,M,p;if(f&&f!==u){let A=Math.floor(d/f),x="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+A+":"+s.count,T=t.cache.get(x);T||(M=new c(a,A*f,s.count*f/h),T=new cr(M,f/h),t.cache.add(x,T)),p=new hr(T,l,d%f/h,g)}else a===null?M=new c(s.count*l):M=new c(a,d,s.count*l),p=new zt(M,l,g);if(s.sparse!==void 0){let A=ou.SCALAR,x=Ir[s.sparse.indices.componentType],T=s.sparse.indices.byteOffset||0,P=s.sparse.values.byteOffset||0,C=new x(o[1],T,s.sparse.count*A),w=new c(o[2],P,s.sparse.count*l);a!==null&&(p=new zt(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let m=0,v=C.length;m<v;m++){let R=C[m];if(p.setX(R,w[m*l]),l>=2&&p.setY(R,w[m*l+1]),l>=3&&p.setZ(R,w[m*l+2]),l>=4&&p.setW(R,w[m*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}p.normalized=g}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return h.magFilter=Op[d.magFilter]||Xt,h.minFilter=Op[d.minFilter]||hi,h.wrapS=zp[d.wrapS]||qi,h.wrapT=zp[d.wrapT]||qi,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pt&&h.minFilter!==Xt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());let o=s.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&o.bufferView!==void 0)h=n.getDependency("bufferView",o.bufferView).then(function(d){return new Promise(function(f,g){t.parse(d,f,g)})});else{if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(d){c=!0;let f=new Blob([d],{type:o.mimeType});return l=a.createObjectURL(f),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,g){let M=f;t.isImageBitmapLoader===!0&&(M=function(p){let A=new Zt(p);A.needsUpdate=!0,f(A)}),t.load(Bi.resolveURL(d,r.path),M,void 0,g)})})}let u=h.then(function(d){return c===!0&&a.revokeObjectURL(l),Ai(d,o),d.userData.mimeType=o.mimeType||TM(o.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[tt.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[tt.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[tt.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new pr,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new fr,yn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return _n}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[tt.KHR_MATERIALS_UNLIT]){let u=s[tt.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),c.push(u.extendParams(a,r,t))}else{let u=r.pbrMetallicRoughness||{};if(a.color=new Ce(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let d=u.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],fn),a.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",u.baseColorTexture,Ct)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Ut);let h=r.alphaMode||au.OPAQUE;if(h===au.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===au.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new Ee(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;a.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&o!==St&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==St){let u=r.emissiveFactor;a.emissive=new Ce().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&o!==St&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,Ct)),Promise.all(c).then(function(){let u=new o(a);return r.name&&(u.name=r.name),Ai(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ls(s,u,r),u})}createUniqueName(e){let t=xt.sanitizeNodeName(e||"");if(this.nodeNamesUsed.has(t)){let n=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,n),t+"_"+n}else return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[tt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return Bp(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],h=bM(c),u=s[h];if(u)o.push(u.promise);else{let d;c.extensions&&c.extensions[tt.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Bp(new pt,c,t),c.mode===Un.TRIANGLE_STRIP?d=d.then(f=>Kh(f,Oo)):c.mode===Un.TRIANGLE_FAN&&(d=d.then(f=>Kh(f,wr))),s[h]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let h=o[l].material===void 0?wM(this.cache):this.getDependency("material",o[l].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(async function(l){let c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){let M=h[f],p=o[f],A,x=c[f];if(p.mode===Un.TRIANGLES||p.mode===Un.TRIANGLE_STRIP||p.mode===Un.TRIANGLE_FAN||p.mode===void 0){let T=r.isSkinnedMesh===!0,P=M.hasAttribute("skinIndex")&&M.hasAttribute("skinWeight");T&&P===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),A=T&&P?new no(M,x):new Je(M,x),A.isSkinnedMesh===!0&&A.normalizeSkinWeights()}else if(p.mode===Un.LINES)A=new ro(M,x);else if(p.mode===Un.LINE_STRIP)A=new Ms(M,x);else if(p.mode===Un.LINE_LOOP)A=new oo(M,x);else if(p.mode===Un.POINTS)A=new ys(M,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+p.mode);Object.keys(A.geometry.morphAttributes).length>0&&SM(A,r),A.name=t.createUniqueName(r.name||"mesh_"+e),Ai(A,r),p.extensions&&Ls(s,A,p),t.assignFinalMaterial(A),u.push(A)}for(let f=0,g=u.length;f<g;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ls(s,u[0],r),u[0];let d=new jt;r.extensions&&Ls(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Wt(Vl.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new zi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Ai(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],l=[];for(let c=0,h=o.length;c<h;c++){let u=o[c];if(u){a.push(u);let d=new je;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new io(a,l)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){let f=s.channels[u],g=s.samplers[f.sampler],M=f.target,p=M.node,A=s.parameters!==void 0?s.parameters[g.input]:g.input,x=s.parameters!==void 0?s.parameters[g.output]:g.output;M.node!==void 0&&(o.push(this.getDependency("node",p)),a.push(this.getDependency("accessor",A)),l.push(this.getDependency("accessor",x)),c.push(g),h.push(M))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){let d=u[0],f=u[1],g=u[2],M=u[3],p=u[4],A=[];for(let T=0,P=d.length;T<P;T++){let C=d[T],w=f[T],m=g[T],v=M[T],R=p[T];if(C===void 0)continue;C.updateMatrix&&C.updateMatrix();let D=n._createAnimationTracks(C,w,m,v,R);if(D)for(let k=0;k<D.length;k++)A.push(D[k])}let x=new fo(r,void 0,A);return Ai(x,s),x})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=s.weights.length;l<c;l++)a.morphTargetInfluences[l]=s.weights[l]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let c=0,h=a.length;c<h;c++)o.push(n.getDependency("node",a[c]));let l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,EM)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){let f=h.userData.pivot,g=u[0];h.pivot=new F().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],g.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let h;if(r.isBone===!0?h=new ur:c.length>1?h=new jt:c.length===1?h=c[0]:h=new Nt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=o),Ai(h,r),r.extensions&&Ls(n,h,r),r.matrix!==void 0){let u=new je;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){let u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new jt;n.name&&(r.name=s.createUniqueName(n.name)),Ai(r,n),n.extensions&&Ls(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(s.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let h=0,u=l.length;h<u;h++){let d=l[h];d.parent!==null?r.add(Dp(d)):r.add(d)}let c=h=>{let u=new Map;for(let[d,f]of s.associations)(d instanceof yn||d instanceof Zt)&&u.set(d,f);return h.traverse(d=>{let f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}is[r.path]===is.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(a);let h;switch(is[r.path]){case is.weights:h=Ri;break;case is.rotation:h=Li;break;case is.translation:case is.scale:h=$i;break;default:n.itemSize===1?h=Ri:h=$i;break}let u=s.interpolation!==void 0?_M[s.interpolation]:gs,d=this._getArrayFromAccessor(n);for(let f=0,g=l.length;f<g;f++){let M=new h(l[f]+"."+is[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(M),o.push(M)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Lu(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Li?Du:rc;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}});var kp,Gp=Gt(()=>{kp={Campfire:"Z2xURgIAAAC8vQAAmAsAAEpTT057ImFjY2Vzc29ycyI6W3sibmFtZSI6IkNhbXBmaXJlX0N5bGluZGVyLjAwOS1NZXNoXzBfcG9zaXRpb25zIiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjkwMCwibWluIjpbLTAuNTM4OTMzOTkyMzg1ODY0MywtMC4xNTE1MzI5OTI3MjA2MDM5NCwtMC42NzQ2MjA5ODU5ODQ4MDIyXSwibWF4IjpbMC43MTAxNDcwMjMyMDA5ODg4LDAuMDYzNzYxMDAzMzE1NDQ4NzYsMC42NTU2OTU5NzQ4MjY4MTI3XSwidHlwZSI6IlZFQzMiLCJidWZmZXJWaWV3IjowLCJieXRlT2Zmc2V0IjowfSx7Im5hbWUiOiJDYW1wZmlyZV9DeWxpbmRlci4wMDktTWVzaF8wX25vcm1hbHMiLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6OTAwLCJtaW4iOlstMC45OTA2MTE1NTMxOTIxMzg3LC0wLjkyNzk4MTk3MjY5NDM5NywtMC45ODQ3ODkzNzE0OTA0Nzg1XSwibWF4IjpbMC45ODIwMTk0ODQwNDMxMjEzLDAuOTc3Nzk1Nzc5NzA1MDQ3NiwwLjk4ODM3MTg0OTA2MDA1ODZdLCJ0eXBlIjoiVkVDMyIsImJ1ZmZlclZpZXciOjEsImJ5dGVPZmZzZXQiOjB9LHsibmFtZSI6IkNhbXBmaXJlX0N5bGluZGVyLjAwOS1NZXNoXzBfdGV4Y29vcmRzIiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjkwMCwibWluIjpbMCwwLjUyNzYxNzk5MDk3MDYxMTZdLCJtYXgiOlsxLDFdLCJ0eXBlIjoiVkVDMiIsImJ1ZmZlclZpZXciOjIsImJ5dGVPZmZzZXQiOjB9LHsibmFtZSI6IkNhbXBmaXJlX0N5bGluZGVyLjAwOS1NZXNoXzBfaW5kaWNlcyIsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo5MDAsIm1pbiI6WzBdLCJtYXgiOls4OTldLCJ0eXBlIjoiU0NBTEFSIiwiYnVmZmVyVmlldyI6MywiYnl0ZU9mZnNldCI6MH0seyJuYW1lIjoiQ2FtcGZpcmVfQ3lsaW5kZXIuMDA5LU1lc2hfMV9wb3NpdGlvbnMiLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDMyLCJtaW4iOlstMC4yNTY3NjMwMTEyMTcxMTczLC0wLjE1OTA0MjAwMDc3MDU2ODg1LC0wLjMzMjc3NDk5Njc1NzUwNzNdLCJtYXgiOlswLjQyOTc0OTk5NTQ3MDA0NywwLjE5MzU4NzAwNTEzODM5NzIyLDAuMzE1NzQ4OTg5NTgyMDYxNzddLCJ0eXBlIjoiVkVDMyIsImJ1ZmZlclZpZXciOjAsImJ5dGVPZmZzZXQiOjEwODAwfSx7Im5hbWUiOiJDYW1wZmlyZV9DeWxpbmRlci4wMDktTWVzaF8xX25vcm1hbHMiLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6NDMyLCJtaW4iOlstMC45MzUyMTU4OTA0MDc1NjIzLC0wLjk5OTY2MzUzMTc4MDI0MjksLTAuOTg4Mjk5NDI5NDE2NjU2NV0sIm1heCI6WzAuOTk0ODM1NjE1MTU4MDgxLDAuOTk5Njc5MTQ4MTk3MTc0MSwwLjk3Njc0NjYxODc0NzcxMTJdLCJ0eXBlIjoiVkVDMyIsImJ1ZmZlclZpZXciOjEsImJ5dGVPZmZzZXQiOjEwODAwfSx7Im5hbWUiOiJDYW1wZmlyZV9DeWxpbmRlci4wMDktTWVzaF8xX3RleGNvb3JkcyIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50Ijo0MzIsIm1pbiI6WzAsMF0sIm1heCI6WzEsMC45OTAwMDAwMDk1MzY3NDMyXSwidHlwZSI6IlZFQzIiLCJidWZmZXJWaWV3IjoyLCJieXRlT2Zmc2V0Ijo3MjAwfSx7Im5hbWUiOiJDYW1wZmlyZV9DeWxpbmRlci4wMDktTWVzaF8xX2luZGljZXMiLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6NTc2LCJtaW4iOlswXSwibWF4IjpbNDMxXSwidHlwZSI6IlNDQUxBUiIsImJ1ZmZlclZpZXciOjMsImJ5dGVPZmZzZXQiOjE4MDB9XSwiYXNzZXQiOnsiZ2VuZXJhdG9yIjoib2JqMmdsdGYiLCJ2ZXJzaW9uIjoiMi4wIn0sImJ1ZmZlcnMiOlt7Im5hbWUiOiJDYW1wZmlyZSIsImJ5dGVMZW5ndGgiOjQ1NTc2fV0sImJ1ZmZlclZpZXdzIjpbeyJuYW1lIjoiYnVmZmVyVmlld18wIiwiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxNTk4NCwiYnl0ZU9mZnNldCI6MCwiYnl0ZVN0cmlkZSI6MTIsInRhcmdldCI6MzQ5NjJ9LHsibmFtZSI6ImJ1ZmZlclZpZXdfMSIsImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTU5ODQsImJ5dGVPZmZzZXQiOjE1OTg0LCJieXRlU3RyaWRlIjoxMiwidGFyZ2V0IjozNDk2Mn0seyJuYW1lIjoiYnVmZmVyVmlld18yIiwiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxMDY1NiwiYnl0ZU9mZnNldCI6MzE5NjgsImJ5dGVTdHJpZGUiOjgsInRhcmdldCI6MzQ5NjJ9LHsibmFtZSI6ImJ1ZmZlclZpZXdfMyIsImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6Mjk1MiwiYnl0ZU9mZnNldCI6NDI2MjQsInRhcmdldCI6MzQ5NjN9XSwibWF0ZXJpYWxzIjpbeyJuYW1lIjoiU3RvbmUiLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjExOTI3NiwwLjExOTI3NiwwLjExOTI3NiwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC45OTA5OTk5OTZ9LCJlbWlzc2l2ZUZhY3RvciI6WzAsMCwwXSwiYWxwaGFNb2RlIjoiT1BBUVVFIiwiZG91YmxlU2lkZWQiOmZhbHNlfSx7Im5hbWUiOiJXb29kIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC40MjkyMjYsMC4xMjY0MzEsMC4wNjE2MywxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC45Nzk3NTAwMDZ9LCJlbWlzc2l2ZUZhY3RvciI6WzAsMCwwXSwiYWxwaGFNb2RlIjoiT1BBUVVFIiwiZG91YmxlU2lkZWQiOmZhbHNlfV0sIm1lc2hlcyI6W3sibmFtZSI6IkNhbXBmaXJlX0N5bGluZGVyLjAwOS1NZXNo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AAAAAAAAAD8AAAAAAADAPgAAgD4AAMA+AACAPgAAwD4AAAAAAADAPgAAAAAAAIA+AACAPgAAgD4AAIA+AACAPgAAAAAAAIA+AAAAAAAAAD4AAIA+AAAAPgAAAD8AAAA/AACAPgAAAD8AAIA+AADAPgAAAD8AAMA+AAAAPwAAwD4AAIA+AADAPgAAgD4AAIA+AAAAPwAAgD4AAAA/AACAPgAAgD4AAIA+AACAPgAAAD4AAAA/AAAAPgAAQD8AAAA/AAAAPwAAAD8AAAA/AADAPgAAQD8AAMA+AABAPwAAwD4AAAA/AADAPgAAAD8AAIA+AABAPwAAgD4AAAA/AAAAPgAAAD8AAAA+AAAAPwAAgD4AAIA/AAAAPwAAQD8AAAA/AABAPwAAwD4AAIA/AADAPgAAgD8AAMA+AABAPwAAwD4AAEA/AACAPgAAgD8AAIA+AACAPwAAgD4AAEA/AACAPgAAQD8AAAA+AACAPwAAAD4AAAA/AACAPgAAAD8AAIA+AABAPwAAgD4AAEA/AACAPgAAQD8AAIA+AABAPwAAAD4AAEA/AAAAPgAAQD8AAAA+AAAAPwAAAD4AAIA/AAAAPgAAQD8AAAA+AABAPwAAAAAAAEA/AAAAPgAAAD8AAAA+AAAAPwAAAAAAAAA/AAAAPgAAgD4AAAA+AACAPgAAAAAAAIA+AAAAPgAAAAAAAAA+AAAAAAAAAAAAAEA/XI8CP1yPAj8AAEA/AABAP6RwfT+kcH0/AABAPwAAgD4AAAA/AAAAAAAAAD8AAAAAAADAPgAAgD4AAMA+AACAPgAAwD4AAAAAAADAPgAAAAAAAIA+AACAPgAAgD4AAIA+AACAPgAAAAAAAIA+AAAAAAAAAD4AAIA+AAAAPgAAAD8AAAA/AACAPgAAAD8AAIA+AADAPgAAAD8AAMA+AAAAPwAAwD4AAIA+AADAPgAAgD4AAIA+AAAAPwAAgD4AAAA/AACAPgAAgD4AAIA+AACAPgAAAD4AAAA/AAAAPgAAQD8AAAA/AAAAPwAAAD8AAAA/AADAPgAAQD8AAMA+AABAPwAAwD4AAAA/AADAPgAAAD8AAIA+AABAPwAAgD4AAAA/AAAAPgAAAD8AAAA+AAAAPwAAgD4AAIA/AAAAPwAAQD8AAAA/AABAPwAAwD4AAIA/AADAPgAAgD8AAMA+AABAPwAAwD4AAEA/AACAPgAAgD8AAIA+AACAPwAAgD4AAEA/AACAPgAAQD8AAAA+AACAPwAAAD4AAAA/AACAPgAAAD8AAIA+AABAPwAAgD4AAEA/AACAPgAAQD8AAIA+AABAPwAAAD4AAEA/AAAAPgAAQD8AAAA+AAAAPwAAAD4AAIA/AAAAPgAAQD8AAAA+AABAPwAAAAAAAEA/AAAAPgAAAD8AAAA+AAAAPwAAAAAAAAA/AAAAPgAAgD4AAAA+AACAPgAAAAAAAIA+AAAAPgAAAAAAAAA+AAAAAAAAAAAAAEA/XI8CP1yPAj8AAEA/AABAP6RwfT+kcH0/AABAPwAAgD4AAAA/AAAAAAAAAD8AAAAAAADAPgAAgD4AAMA+AACAPgAAwD4AAAAAAADAPgAAAAAAAIA+AACAPgAAgD4AAIA+AACAPgAAAAAAAIA+AAAAAAAAAD4AAIA+AAAAPgAAAD8AAAA/AACAPgAAAD8AAIA+AADAPgAAAD8AAMA+AAAAPwAAwD4AAIA+AADAPgAAgD4AAIA+AAAAPwAAgD4AAAA/AACAPgAAgD4AAIA+AACAPgAAAD4AAAA/AAAAPgAAQD8AAAA/AAAAPwAAAD8AAAA/AADAPgAAQD8AAMA+AABAPwAAwD4AAAA/AADAPgAAAD8AAIA+AABAPwAAgD4AAAA/AAAAPgAAAD8AAAA+AAAAPwAAgD4AAIA/AAAAPwAAQD8AAAA/AABAPwAAwD4AAIA/AADAPgAAgD8AAMA+AABAPwAAwD4AAEA/AACAPgAAgD8AAIA+AACAPwAAgD4AAEA/AACAPgAAQD8AAAA+AACAPwAAAD4AAAA/AACAPgAAAD8AAIA+AABAPwAAgD4AAEA/AACAPgAAQD8AAIA+AABAPwAAAD4AAEA/AAAAPgAAQD8AAAA+AAAAPwAAAD4AAIA/AAAAPgAAQD8AAAA+AABAPwAAAAAAAEA/AAAAPgAAAD8AAAA+AAAAPwAAAAAAAAA/AAAAPgAAgD4AAAA+AACAPgAAAAAAAIA+AAAAPgAAAAAAAAA+AAAAAAAAAAAAAEA/XI8CP1yPAj8AAEA/AABAP6RwfT+kcH0/AABAPwAAgD4AAAA/AAAAAAAAAD8AAAAAAADAPgAAgD4AAMA+AACAPgAAwD4AAAAAAADAPgAAAAAAAIA+AACAPgAAgD4AAIA+AACAPgAAAAAAAIA+AAAAAAAAAD4AAIA+AAAAPgAAAD8AAAA/AACAPgAAAD8AAIA+AADAPgAAAD8AAMA+AAAAPwAAwD4AAIA+AADAPgAAgD4AAIA+AAAAPwAAgD4AAAA/AACAPgAAgD4AAIA+AACAPgAAAD4AAAA/AAAAPgAAQD8AAAA/AAAAPwAAAD8AAAA/AADAPgAAQD8AAMA+AABAPwAAwD4AAAA/AADAPgAAAD8AAIA+AABAPwAAgD4AAAA/AAAAPgAAAD8AAAA+AAAAPwAAgD4AAIA/AAAAPwAAQD8AAAA/AABAPwAAwD4AAIA/AADAPgAAgD8AAMA+AABAPwAAwD4AAEA/AACAPgAAgD8AAIA+AACAPwAAgD4AAEA/AACAPgAAQD8AAAA+AACAPwAAAD4AAAA/AACAPgAAAD8AAIA+AABAPwAAgD4AAEA/AACAPgAAQD8AAIA+AABAPwAAAD4AAEA/AAAAPgAAQD8AAAA+AAAAPwAAAD4AAIA/AAAAPgAAQD8AAAA+AABAPwAAAAAAAEA/AAAAPgAAAD8AAAA+AAAAPwAAAAAAAAA/AAAAPgAAgD4AAAA+AACAPgAAAAAAAIA+AAAAPgAAAAAAAAA+AAAAAAAAAAAAAEA/XI8CP1yPAj8AAEA/AABAP6RwfT+kcH0/AABAPwAAgD4AAAA/AAAAAAAAAD8AAAAAAADAPgAAgD4AAMA+AACAPgAAwD4AAAAAAADAPgAAAAAAAIA+AACAPgAAgD4AAIA+AACAPgAAAAAAAIA+AAAAAAAAAD4AAIA+AAAAPgAAAD8AAAA/AACAPgAAAD8AAIA+AADAPgAAAD8AAMA+AAAAPwAAwD4AAIA+AADAPgAAgD4AAIA+AAAAPwAAgD4AAAA/AACAPgAAgD4AAIA+AACAPgAAAD4AAAA/AAAAPgAAQD8AAAA/AAAAPwAAAD8AAAA/AADAPgAAQD8AAMA+AABAPwAAwD4AAAA/AADAPgAAAD8AAIA+AABAPwAAgD4AAAA/AAAAPgAAAD8AAAA+AAAAPwAAgD4AAIA/AAAAPwAAQD8AAAA/AABAPwAAwD4AAIA/AADAPgAAgD8AAMA+AABAPwAAwD4AAEA/AACAPgAAgD8AAIA+AACAPwAAgD4AAEA/AACAPgAAQD8AAAA+AACAPwAAAD4AAAA/AACAPgAAAD8AAIA+AABAPwAAgD4AAEA/AACAPgAAQD8AAIA+AABAPwAAAD4AAEA/AAAAPgAAQD8AAAA+AAAAPwAAAD4AAIA/AAAAPgAAQD8AAAA+AABAPwAAAAAAAEA/AAAAPgAAAD8AAAA+AAAAPwAAAAAAAAA/AAAAPgAAgD4AAAA+AACAPgAAAAAAAIA+AAAAPgAAAAAAAAA+AAAAAAAAAAAAAEA/XI8CP1yPAj8AAEA/AABAP6RwfT+kcH0/AABAPwAAgD4AAAA/AAAAAAAAAD8AAAAAAADAPgAAgD4AAMA+AACAPgAAwD4AAAAAAADAPgAAAAAAAIA+AACAPgAAgD4AAIA+AACAPgAAAAAAAIA+AAAAAAAAAD4AAIA+AAAAPgAAAD8AAAA/AACAPgAAAD8AAIA+AADAPgAAAD8AAMA+AAAAPwAAwD4AAIA+AADAPgAAgD4AAIA+AAAAPwAAgD4AAAA/AACAPgAAgD4AAIA+AACAPgAAAD4AAAA/AAAAPgAAQD8AAAA/AAAAPwAAAD8AAAA/AADAPgAAQD8AAMA+AABAPwAAwD4AAAA/AADAPgAAAD8AAIA+AABAPwAAgD4AAAA/AAAAPgAAAD8AAAA+AAAAPwAAgD4AAIA/AAAAPwAAQD8AAAA/AABAPwAAwD4AAIA/AADAPgAAgD8AAMA+AABAPwAAwD4AAEA/AACAPgAAgD8AAIA+AACAPwAAgD4AAEA/AACAPgAAQD8AAAA+AACAPwAAAD4AAAA/AACAPgAAAD8AAIA+AABAPwAAgD4AAEA/AACAPgAAQD8AAIA+AABAPwAAAD4AAEA/AAAAPgAAQD8AAAA+AAAAPwAAAD4AAAEAAgADAAQABQAGAAcACAAJAAoACwAMAA0ADgAPABAAEQASABMAFAAVABYAFwAYABkAGgAbABwAHQAeAB8AIAAhACIAIwAkACUAJgAnACgAKQAqACsALAAtAC4ALwAwADEAMgAzADQANQA2ADcAOAA5ADoAOwA8AD0APgA/AEAAQQBCAEMARABFAEYARwBIAEkASgBLAEwATQBOAE8AUABRAFIAUwBUAFUAVgBXAFgAWQBaAFsAXABdAF4AXwBgAGEAYgBjAGQAZQBmAGcAaABpAGoAawBsAG0AbgBvAHAAcQByAHMAdAB1AHYAdwB4AHkAegB7AHwAfQB+AH8AgACBAIIAgwCEAIUAhgCHAIgAiQCKAIsAjACNAI4AjwCQAJEAkgCTAJQAlQCWAJcAmACZAJoAmwCcAJ0AngCfAKAAoQCiAKMApAClAKYApwCoAKkAqgCrAKwArQCuAK8AsACxALIAswC0ALUAtgC3ALgAuQC6ALsAvAC9AL4AvwDAAMEAwgDDAMQAxQDGAMcAyADJAMoAywDMAM0AzgDPANAA0QDSANMA1ADVANYA1wDYANkA2gDbANwA3QDeAN8A4ADhAOIA4wDkAOUA5gDnAOgA6QDqAOsA7ADtAO4A7wDwAPEA8gDzAPQA9QD2APcA+AD5APoA+wD8AP0A/gD/AAABAQECAQMBBAEFAQYBBwEIAQkBCgELAQwBDQEOAQ8BEAERARIBEwEUARUBFgEXARgBGQEaARsBHAEdAR4BHwEgASEBIgEjASQBJQEmAScBKAEpASoBKwEsAS0BLgEvATABMQEyATMBNAE1ATYBNwE4ATkBOgE7ATwBPQE+AT8BQAFBAUIBQwFEAUUBRgFHAUgBSQFKAUsBTAFNAU4BTwFQAVEBUgFTAVQBVQFWAVcBWAFZAVoBWwFcAV0BXgFfAWABYQFiAWMBZAFlAWYBZwFoAWkBagFrAWwBbQFuAW8BcAFxAXIBcwF0AXUBdgF3AXgBeQF6AXsBfAF9AX4BfwGAAYEBggGDAYQBhQGGAYcBiAGJAYoBiwGMAY0BjgGPAZABkQGSAZMBlAGVAZYBlwGYAZkBmgGbAZwBnQGeAZ8BoAGhAaIBowGkAaUBpgGnAagBqQGqAasBrAGtAa4BrwGwAbEBsgGzAbQBtQG2AbcBuAG5AboBuwG8Ab0BvgG/AcABwQHCAcMBxAHFAcYBxwHIAckBygHLAcwBzQHOAc8B0AHRAdIB0wHUAdUB1gHXAdgB2QHaAdsB3AHdAd4B3wHgAeEB4gHjAeQB5QHmAecB6AHpAeoB6wHsAe0B7gHvAfAB8QHyAfMB9AH1AfYB9wH4AfkB+gH7AfwB/QH+Af8BAAIBAgICAwIEAgUCBgIHAggCCQIKAgsCDAINAg4CDwIQAhECEgITAhQCFQIWAhcCGAIZAhoCGwIcAh0CHgIfAiACIQIiAiMCJAIlAiYCJwIoAikCKgIrAiwCLQIuAi8CMAIxAjICMwI0AjUCNgI3AjgCOQI6AjsCPAI9Aj4CPwJAAkECQgJDAkQCRQJGAkcCSAJJAkoCSwJMAk0CTgJPAlACUQJSAlMCVAJVAlYCVwJYAlkCWgJbAlwCXQJeAl8CYAJhAmICYwJkAmUCZgJnAmgCaQJqAmsCbAJtAm4CbwJwAnECcgJzAnQCdQJ2AncCeAJ5AnoCewJ8An0CfgJ/AoACgQKCAoMChAKFAoYChwKIAokCigKLAowCjQKOAo8CkAKRApICkwKUApUClgKXApgCmQKaApsCnAKdAp4CnwKgAqECogKjAqQCpQKmAqcCqAKpAqoCqwKsAq0CrgKvArACsQKyArMCtAK1ArYCtwK4ArkCugK7ArwCvQK+Ar8CwALBAsICwwLEAsUCxgLHAsgCyQLKAssCzALNAs4CzwLQAtEC0gLTAtQC1QLWAtcC2ALZAtoC2wLcAt0C3gLfAuAC4QLiAuMC5ALlAuYC5wLoAukC6gLrAuwC7QLuAu8C8ALxAvIC8wL0AvUC9gL3AvgC+QL6AvsC/AL9Av4C/wIAAwEDAgMDAwQDBQMGAwcDCAMJAwoDCwMMAw0DDgMPAxADEQMSAxMDFAMVAxYDFwMYAxkDGgMbAxwDHQMeAx8DIAMhAyIDIwMkAyUDJgMnAygDKQMqAysDLAMtAy4DLwMwAzEDMgMzAzQDNQM2AzcDOAM5AzoDOwM8Az0DPgM/A0ADQQNCA0MDRANFA0YDRwNIA0kDSgNLA0wDTQNOA08DUANRA1IDUwNUA1UDVgNXA1gDWQNaA1sDXANdA14DXwNgA2EDYgNjA2QDZQNmA2cDaANpA2oDawNsA20DbgNvA3ADcQNyA3MDdAN1A3YDdwN4A3kDegN7A3wDfQN+A38DgAOBA4IDgwMAAAEAAgADAAQABQAGAAcACAAJAAoACwANAA8ADAAPAA0ADgARABMAEAATABEAEgAVABcAFAAXABUAFgAZABsAGAAbABkAGgAdAB8AHAAfAB0AHgAhACMAIAAjACEAIgAlACcAJAAnACUAJgAqACsAKAAoACkAKgAuAC8ALAAsAC0ALgAwADEAMgA1ADYAMwAzADQANQA5ADoANwA3ADgAOQA9AD4AOwA7ADwAPQA/AEAAQQBCAEMARABFAEYARwBIAEkASgBLAEwATQBOAE8AUABRAFIAUwBWAFcAVABUAFUAVgBaAFsAWABYAFkAWgBeAF8AXABcAF0AXgBiAGMAYABgAGEAYgBmAGcAZABkAGUAZgBqAGsAaABoAGkAagBuAG8AbABsAG0AbgBxAHMAcABzAHEAcgB1AHcAdAB3AHUAdgB4AHkAegB8AH4AewB+AHwAfQCAAIIAfwCCAIAAgQCEAIYAgwCGAIQAhQCHAIgAiQCKAIsAjACNAI4AjwCQAJEAkgCTAJQAlQCWAJcAmACZAJoAmwCdAJ8AnACfAJ0AngChAKMAoACjAKEAogClAKcApACnAKUApgCpAKsAqACrAKkAqgCtAK8ArACvAK0ArgCxALMAsACzALEAsgC1ALcAtAC3ALUAtgC6ALsAuAC4ALkAugC+AL8AvAC8AL0AvgDAAMEAwgDFAMYAwwDDAMQAxQDJAMoAxwDHAMgAyQDNAM4AywDLAMwAzQDPANAA0QDSANMA1ADVANYA1wDYANkA2gDbANwA3QDeAN8A4ADhAOIA4wDmAOcA5ADkAOUA5gDqAOsA6ADoAOkA6gDuAO8A7ADsAO0A7gDyAPMA8ADwAPEA8gD1APcA9AD3APUA9gD5APsA+AD7APkA+gD9AP8A/AD/AP0A/gABAQMBAAEDAQEBAgEFAQcBBAEHAQUBBgEIAQkBCgENAQ4BCwELAQwBDQERARIBDwEPARABEQEVARYBEwETARQBFQEXARgBGQEaARsBHAEdAR4BHwEgASEBIgEjASQBJQEmAScBKAEpASoBKwEuAS8BLAEsAS0BLgEyATMBMAEwATEBMgE2ATcBNAE0ATUBNgE6ATsBOAE4ATkBOgE+AT8BPAE8AT0BPgFCAUMBQAFAAUEBQgFGAUcBRAFEAUUBRgFJAUsBSAFLAUkBSgFNAU8BTAFPAU0BTgFQAVEBUgFUAVYBUwFWAVQBVQFYAVoBVwFaAVgBWQFcAV4BWwFeAVwBXQFfAWABYQFiAWMBZAFlAWYBZwFoAWkBagFrAWwBbQFuAW8BcAFxAXIBcwF2AXcBdAF0AXUBdgF5AXsBeAF7AXkBegF9AX8BfAF/AX0BfgGBAYMBgAGDAYEBggGFAYcBhAGHAYUBhgGJAYsBiAGLAYkBigGNAY8BjAGPAY0BjgGSAZMBkAGQAZEBkgGWAZcBlAGUAZUBlgGYAZkBmgGdAZ4BmwGbAZwBnQGhAaIBnwGfAaABoQGlAaYBowGjAaQBpQGnAagBqQGqAasBrAGtAa4BrwE=",Log:"Z2xURgIAAAAMKAAAaAsAAEpTT057ImFjY2Vzc29ycyI6W3sibmFtZSI6IkxvZ19DeWxpbmRlci4wMDItTWVzaF8wX3Bvc2l0aW9ucyIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxOTYsIm1pbiI6Wy0wLjMzOTk5ODAwNjgyMDY3ODcsLTAuMjY0MDI2OTk5NDczNTcxOCwtMC45MjE3MTAwMTQzNDMyNjE3XSwibWF4IjpbMC4zODA3MDEwMDU0NTg4MzE4LDAuMjY0MDI2OTk5NDczNTcxOCwwLjkxNjcyNzAwNjQzNTM5NDNdLCJ0eXBlIjoiVkVDMyIsImJ1ZmZlclZpZXciOjAsImJ5dGVPZmZzZXQiOjB9LHsibmFtZSI6IkxvZ19DeWxpbmRlci4wMDItTWVzaF8wX25vcm1hbHMiLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MTk2LCJtaW4iOlstMC45OTkzNTU0MzUzNzEzOTg5LC0wLjg5NDcwNTExNjc0ODgwOTgsLTAuOTg5NzgwNzgzNjUzMjU5M10sIm1heCI6WzAuOTkzODI3NzYwMjE5NTc0LDAuODg4NjMyNzc0MzUzMDI3MywwLjk4NTkwMDg3ODkwNjI1XSwidHlwZSI6IlZFQzMiLCJidWZmZXJWaWV3IjoxLCJieXRlT2Zmc2V0IjowfSx7Im5hbWUiOiJMb2dfQ3lsaW5kZXIuMDAyLU1lc2hfMF90ZXhjb29yZHMiLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MTk2LCJtaW4iOlswLDBdLCJtYXgiOlsxLDAuOTkwMDAwMDA5NTM2NzQzMl0sInR5cGUiOiJWRUMyIiwiYnVmZmVyVmlldyI6MiwiYnl0ZU9mZnNldCI6MH0seyJuYW1lIjoiTG9nX0N5bGluZGVyLjAwMi1NZXNoXzBfaW5kaWNlcyIsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50IjozMDAsIm1pbiI6WzBdLCJtYXgiOlsxOTVdLCJ0eXBlIjoiU0NBTEFSIiwiYnVmZmVyVmlldyI6MywiYnl0ZU9mZnNldCI6MH0seyJuYW1lIjoiTG9nX0N5bGluZGVyLjAwMi1NZXNoXzFfcG9zaXRpb25zIiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjEyLCJtaW4iOlstMC4yNDQ4NzQ5OTg5MjcxMTY0LC0wLjE2MDU0NjAwNDc3MjE4NjI4LC0wLjg3Nzg2Nzk5NjY5MjY1NzVdLCJtYXgiOlswLjI5MjQ0NTk4NzQ2Mjk5NzQ0LDAuMTYwNTQ2MDA0NzcyMTg2MjgsMC44NzE2MDE5OTg4MDU5OTk4XSwidHlwZSI6IlZFQzMiLCJidWZmZXJWaWV3IjowLCJieXRlT2Zmc2V0IjoyMzUyfSx7Im5hbWUiOiJMb2dfQ3lsaW5kZXIuMDAyLU1lc2hfMV9ub3JtYWxzIiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjEyLCJtaW4iOlstMC4xNzM2MDI3NzQ3MzkyNjU0NCwwLC0wLjk4NDgxNTc3NjM0ODExNF0sIm1heCI6WzAuMTczNjAyNzc0NzM5MjY1NDQsMCwwLjk4NDgxNTc3NjM0ODExNF0sInR5cGUiOiJWRUMzIiwiYnVmZmVyVmlldyI6MSwiYnl0ZU9mZnNldCI6MjM1Mn0seyJuYW1lIjoiTG9nX0N5bGluZGVyLjAwMi1NZXNoXzFfdGV4Y29vcmRzIiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjEyLCJtaW4iOlswLjEyMzYxNjAwMjUwMDA1NzIyLDAuNTk1NzIyOTczMzQ2NzEwMl0sIm1heCI6WzAuODgzNjA3OTgzNTg5MTcyNCwwLjkwNDI3NzAyNjY1MzI4OThdLCJ0eXBlIjoiVkVDMiIsImJ1ZmZlclZpZXciOjIsImJ5dGVPZmZzZXQiOjE1Njh9LHsibmFtZSI6IkxvZ19DeWxpbmRlci4wMDItTWVzaF8xX2luZGljZXMiLCJjb21wb25lbnRUeXBlIjo1MTIzLCJjb3VudCI6MjQsIm1pbiI6WzBdLCJtYXgiOlsxMV0sInR5cGUiOiJTQ0FMQVIiLCJidWZmZXJWaWV3IjozLCJieXRlT2Zmc2V0Ijo2MDB9XSwiYXNzZXQiOnsiZ2VuZXJhdG9yIjoib2JqMmdsdGYiLCJ2ZXJzaW9uIjoiMi4wIn0sImJ1ZmZlcnMiOlt7Im5hbWUiOiJMb2ciLCJieXRlTGVuZ3RoIjo3MzA0fV0sImJ1ZmZlclZpZXdzIjpbeyJuYW1lIjoiYnVmZmVyVmlld18wIiwiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyNDk2LCJieXRlT2Zmc2V0IjowLCJieXRlU3RyaWRlIjoxMiwidGFyZ2V0IjozNDk2Mn0seyJuYW1lIjoiYnVmZmVyVmlld18xIiwiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoyNDk2LCJieXRlT2Zmc2V0IjoyNDk2LCJieXRlU3RyaWRlIjoxMiwidGFyZ2V0IjozNDk2Mn0seyJuYW1lIjoiYnVmZmVyVmlld18yIiwiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjoxNjY0LCJieXRlT2Zmc2V0Ijo0OTkyLCJieXRlU3RyaWRlIjo4LCJ0YXJnZXQiOjM0OTYyfSx7Im5hbWUiOiJidWZmZXJWaWV3XzMiLCJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjY0OCwiYnl0ZU9mZnNldCI6NjY1NiwidGFyZ2V0IjozNDk2M31dLCJtYXRlcmlhbHMiOlt7Im5hbWUiOiJXb29kIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC40MjkyMjYsMC4xMjY0MzEsMC4wNjE2MywxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC45Nzk3NTAwMDZ9LCJlbWlzc2l2ZUZhY3RvciI6WzAsMCwwXSwiYWxwaGFNb2RlIjoiT1BBUVVFIiwiZG91YmxlU2lkZWQiOmZhbHNlfSx7Im5hbWUiOiJXb29kX2xfc2hhZGUiLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjY4NTk1OCwwLjI4OTczNCwwLjE3Mzg4OSwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC45OTA5OTk5OTZ9LCJlbWlzc2l2ZUZhY3RvciI6WzAsMCwwXSwiYWxwaGFNb2RlIjoiT1BBUVVFIiwiZG91YmxlU2lkZWQiOmZhbHNlfV0sIm1lc2hlcyI6W3sibmFtZSI6IkxvZ19DeWxpbmRlci4wMDItTWVzaCIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjAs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s35nP97LHT9iv1M/3ssdP2K/Uz8AAEA/s35nPyI0Yj+eQCw/IjRiP2K/Uz8iNGI/Yr9TPyI0Yj+eQCw/waoqPkxTZD4tXsw9AACAPoSBdz4AAIA+n6qqPgAAgD6fqqo+cVQuPcGqKj5xVC49waoqPkxTZD6EgXc+AACAPoSBdz4AAIA+LV7MPQAAgD7Bqio+G4CNPsBaXT9xVC49UFVVP7xZAz3wT00/cVQuPQAAgD8AAIA+AACAP3FULj3AWl0/cVQuPVBVVT/g2V49UFVVPwAAgD7wT00/cVQuPVBVVT/g2V49wFpdP3FULj1lNXU/ixs/P7CqKj8mHvA+SDdiPyfBUz8iNGI/Yr9TPyI0Yj+eQCw/ZTV1P65HIT9lNXU/ixs/P0g3Yj8nwVM/sKoqPyYe8D6mthQ/AAAAPwAAgD7woxo/Z7XAPvhRLT/Kauo+rkchPwAAgD5cjwI/Z7XAPvhRLT9ntcA+CK5SP8pq6j5SuF4/ymrqPq5HIT9ntcA+CK5SPwAAgD4QXGU/AACAPqRwfT/Kauo+UrhePwAAgD4QXGU/Yyr9PQiuUj+sqSw9UrhePwAAgD6kcH0/Yyr9PQiuUj9jKv09+FEtP6ypLD2uRyE/rKksPVK4Xj9jKv09+FEtPwAAgD7woxo/AACAPlyPAj+sqSw9rkchP2e1wD74US0/AACAPvCjGj9jKv09+FEtP2Mq/T0IrlI/AACAPhBcZT9ntcA+CK5SPwAAQD9NgRg/IjRiP55ALD8iNGI/Yr9TPwAAQD+zfmc/3ssdP2K/Uz/eyx0/nkAsPwEABAAAAAQAAgADAAIABAABAAcACAAFAAUABgAHAAsADAAJAAkACgALAA8AEAANAA0ADgAPABIAFAARABQAEgATABYAGAAVABgAFgAXABoAHQAZAB0AGwAcABsAHQAaACAAIQAeAB4AHwAgACQAJQAiACIAIwAkACcAKQAmACkAJwAoACsALQAqAC0AKwAsAC8AMgAuADIAMAAxADAAMgAvADYANwAzADMANAA1ADUANgAzADoAOwA4ADgAOQA6AD4APwA8ADwAPQA+AEEARABAAEQAQgBDAEIARABBAEYASQBFAEkARwBIAEcASQBGAEsATQBKAE0ASwBMAFEAUgBOAE4ATwBQAFAAUQBOAFUAVgBTAFMAVABVAFkAWgBXAFcAWABZAF0AXgBbAFsAXABdAGAAYgBfAGIAYABhAGUAZgBjAGMAZABlAGgAawBnAGsAaQBqAGkAawBoAG4AbwBsAGwAbQBuAHIAcwBwAHAAcQByAHYAdwB0AHQAdQB2AHoAewB4AHgAeQB6AH4AfwB8AHwAfQB+AIIAgwCAAIAAgQCCAIUAhwCEAIcAhQCGAIoAiwCIAIgAiQCKAIwAjQCOAJIAkwCPAI8AkACRAJEAkgCPAJQAlQCWAJcAmACZAJsAngCaAJ4AnACdAJwAngCbAJ8AoAChAKIAowCkAKcAqAClAKUApgCnAKkAqgCrAK0ArwCsAK8ArQCuALEAswCwALMAsQCyALUAtwC0ALcAtQC2ALkAuwC4ALsAuQC6AL0AvwC8AL8AvQC+AMEAwwDAAMMAwQDCAAEABQAAAAUAAwAEAAMAAQACAAEAAwAFAAoACwAGAAYABwAIAAgACQAKAAoABgAIAA==",Tent:"Z2xURgIAAACIPwAA+AoAAEpTT057ImFjY2Vzc29ycyI6W3sibmFtZSI6IlRlbnRfQ3ViZS4wMDEtTWVzaF8wX3Bvc2l0aW9ucyIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMTQsIm1pbiI6Wy0wLjgwMDAwMDAxMTkyMDkyOSwtMC42NzgzMzI5ODQ0NDc0NzkyLC0wLjgwMDAwMDAxMTkyMDkyOV0sIm1heCI6WzAuODAwMDAwMDExOTIwOTI5LDAuNTM4NTk1MDIwNzcxMDI2NiwwLjg5MzkxNzAyNDEzNTU4OTZdLCJ0eXBlIjoiVkVDMyIsImJ1ZmZlclZpZXciOjAsImJ5dGVPZmZzZXQiOjB9LHsibmFtZSI6IlRlbnRfQ3ViZS4wMDEtTWVzaF8wX25vcm1hbHMiLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MTE0LCJtaW4iOlstMC45MTAyNzkyNzM5ODY4MTY0LC0wLjkzNzE3NDU1ODYzOTUyNjQsLTFdLCJtYXgiOlswLjkyNTAxNzExODQ1Mzk3OTUsMC41NzAzNzAxMzc2OTE0OTc4LDFdLCJ0eXBlIjoiVkVDMyIsImJ1ZmZlclZpZXciOjEsImJ5dGVPZmZzZXQiOjB9LHsibmFtZSI6IlRlbnRfQ3ViZS4wMDEtTWVzaF8wX3RleGNvb3JkcyIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoxMTQsIm1pbiI6WzAuMTI1LDAuMjVdLCJtYXgiOlswLjg3NSwxXSwidHlwZSI6IlZFQzIiLCJidWZmZXJWaWV3IjoyLCJieXRlT2Zmc2V0IjowfSx7Im5hbWUiOiJUZW50X0N1YmUuMDAxLU1lc2hfMF9pbmRpY2VzIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjE4MCwibWluIjpbMF0sIm1heCI6WzExM10sInR5cGUiOiJTQ0FMQVIiLCJidWZmZXJWaWV3IjozLCJieXRlT2Zmc2V0IjowfSx7Im5hbWUiOiJUZW50X0N1YmUuMDAxLU1lc2hfMV9wb3NpdGlvbnMiLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjcwLCJtaW4iOlstMS4xMjIzMDY5NDI5Mzk3NTgzLC0wLjc0NDYzMDk5MjQxMjU2NzEsLTAuODg3OTAyOTc1MDgyMzk3NV0sIm1heCI6WzEuMDkwMjM3MDIxNDQ2MjI4LDAuNTQ1NzEwOTgwODkyMTgxNCwwLjg4NzkwMjk3NTA4MjM5NzVdLCJ0eXBlIjoiVkVDMyIsImJ1ZmZlclZpZXciOjAsImJ5dGVPZmZzZXQiOjEzNjh9LHsibmFtZSI6IlRlbnRfQ3ViZS4wMDEtTWVzaF8xX25vcm1hbHMiLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6MjcwLCJtaW4iOlstMSwtMC43NzU3MDA4NjcxNzYwNTU5LC0wLjk5OTY0ODY5MDIyMzY5MzhdLCJtYXgiOlswLjk2NTQxOTE3MzI0MDY2MTYsMC45NzEzMzU1MzAyODEwNjY5LDAuOTk5NTAzNzMxNzI3NjAwMV0sInR5cGUiOiJWRUMzIiwiYnVmZmVyVmlldyI6MSwiYnl0ZU9mZnNldCI6MTM2OH0seyJuYW1lIjoiVGVudF9DdWJlLjAwMS1NZXNoXzFfdGV4Y29vcmRzIiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI3MCwibWluIjpbMCwwXSwibWF4IjpbMSwwLjk0NDE2Mzk3ODA5OTgyM10sInR5cGUiOiJWRUMyIiwiYnVmZmVyVmlldyI6MiwiYnl0ZU9mZnNldCI6OTEyfSx7Im5hbWUiOiJUZW50X0N1YmUuMDAxLU1lc2hfMV9pbmRpY2VzIiwiY29tcG9uZW50VHlwZSI6NTEyMywiY291bnQiOjM5MCwibWluIjpbMF0sIm1heCI6WzI2OV0sInR5cGUiOiJTQ0FMQVIiLCJidWZmZXJWaWV3IjozLCJieXRlT2Zmc2V0IjozNjB9XSwiYXNzZXQiOnsiZ2VuZXJhdG9yIjoib2JqMmdsdGYiLCJ2ZXJzaW9uIjoiMi4wIn0sImJ1ZmZlcnMiOlt7Im5hbWUiOiJUZW50IiwiYnl0ZUxlbmd0aCI6MTM0Mjh9XSwiYnVmZmVyVmlld3MiOlt7Im5hbWUiOiJidWZmZXJWaWV3XzAiLCJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQ2MDgsImJ5dGVPZmZzZXQiOjAsImJ5dGVTdHJpZGUiOjEyLCJ0YXJnZXQiOjM0OTYyfSx7Im5hbWUiOiJidWZmZXJWaWV3XzEiLCJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjQ2MDgsImJ5dGVPZmZzZXQiOjQ2MDgsImJ5dGVTdHJpZGUiOjEyLCJ0YXJnZXQiOjM0OTYyfSx7Im5hbWUiOiJidWZmZXJWaWV3XzIiLCJidWZmZXIiOjAsImJ5dGVMZW5ndGgiOjMwNzIsImJ5dGVPZmZzZXQiOjkyMTYsImJ5dGVTdHJpZGUiOjgsInRhcmdldCI6MzQ5NjJ9LHsibmFtZSI6ImJ1ZmZlclZpZXdfMyIsImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MTE0MCwiYnl0ZU9mZnNldCI6MTIyODgsInRhcmdldCI6MzQ5NjN9XSwibWF0ZXJpYWxzIjpbeyJuYW1lIjoiVGVudF9NIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC44LDAuMzEwOTM1LDAuMDgxOTYsMV0sIm1ldGFsbGljRmFjdG9yIjowLCJyb3VnaG5lc3NGYWN0b3IiOjAuOTkwOTk5OTk2fSwiZW1pc3NpdmVGYWN0b3IiOlswLDAsMF0sImFscGhhTW9kZSI6Ik9QQVFVRSIsImRvdWJsZVNpZGVkIjpmYWxzZX0seyJuYW1lIjoiVGVudF9TIiwicGJyTWV0YWxsaWNSb3VnaG5lc3MiOnsiYmFzZUNvbG9yRmFjdG9yIjpbMC40OTY5MjQsMC4xNTEyMywwLjA1NjIyOCwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC45OTA5OTk5OTZ9LCJlbWlzc2l2ZUZhY3RvciI6WzAsMCwwXSwiYWxwaGFNb2RlIjoiT1BBUVVFIiwiZG91YmxlU2lkZWQiOmZhbHNlfV0sIm1lc2hlcyI6W3sibmFtZSI6IlRlbnRfQ3ViZS4wMDEtTWVzaCIsInByaW1pdGl2ZXMiOlt7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjAsIk5PUk1BTCI6MSwiVEVYQ09PUkRfMCI6Mn0sImluZGljZXMiOjMsIm1hdGVyaWFsIjowLCJtb2RlIjo0fSx7ImF0dHJpYnV0ZXMiOnsiUE9TSVRJT04iOjQsIk5PUk1BTCI6NSwiVEVYQ09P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MAAxADcAOQA2ADkANwA4ADwAPQA6ADoAOwA8AD8AQQA+AEEAPwBAAEMARQBCAEUAQwBEAEgASQBGAEYARwBIAEwATQBKAEoASwBMAE8AUQBOAFEATwBQAFQAVQBSAFIAUwBUAFgAWQBWAFYAVwBYAFwAXQBaAFoAWwBcAGAAYQBeAF4AXwBgAGQAZQBiAGIAYwBkAGgAaQBmAGYAZwBoAGsAbQBqAG0AawBsAG8AcQBuAHEAbwBwAAEAAwAAAAMAAQACAAYABwAEAAQABQAGAAoACwAIAAgACQAKAA0ADwAMAA8ADQAOABEAEwAQABMAEQASABcAGAAUABQAFQAWABYAFwAUABkAGgAbABwAHQAeAB8AIAAhACIAIwAkACUAJgAnACkAKwAoACsAKQAqAC0ALwAsAC8ALQAuADIAMwAwADAAMQAyADUANwA0ADcANQA2ADkAOwA4ADsAOQA6AD0AQAA8AEAAPgA/AD4AQAA9AEIARABBAEQAQgBDAEYASABFAEgARgBHAEsATABJAEkASgBLAE4AUQBNAFEATwBQAE8AUQBOAFQAVQBSAFIAUwBUAFcAWQBWAFkAVwBYAF0AXgBaAFoAWwBcAFwAXQBaAF8AYABhAGIAYwBkAGUAZgBnAGgAaQBqAGsAbABtAG8AcQBuAHEAbwBwAHMAdQByAHUAcwB0AHcAeQB2AHkAdwB4AHwAfQB6AHoAewB8AIAAgQB+AH4AfwCAAIMAhgCCAIYAhACFAIQAhgCDAIkAigCHAIcAiACJAI0AjgCLAIsAjACNAJAAkgCPAJIAkACRAJQAlgCTAJYAlACVAJkAmgCXAJcAmACZAJ4AnwCbAJsAnACdAJ0AngCbAKAAoQCiAKMApAClAKYApwCoAKkAqgCrAKwArQCuALAAsgCvALIAsACxALQAtgCzALYAtAC1ALgAugC3ALoAuAC5ALwAvgC7AL4AvAC9AMAAwgC/AMIAwADBAMQAxwDDAMcAxQDGAMUAxwDEAMoAywDIAMgAyQDKAM0AzwDMAM8AzQDOANEA0wDQANMA0QDSANUA2ADUANgA1gDXANYA2ADVANsA3ADZANkA2gDbAN8A4ADdAN0A3gDfAOQA5QDhAOEA4gDjAOMA5ADhAOYA5wDoAOkA6gDrAOwA7QDuAO8A8ADxAPIA8wD0APYA+AD1APgA9gD3APoA/AD5APwA+gD7AP4AAAH9AAAB/gD/AAMBBAEBAQEBAgEDAQcBCAEFAQUBBgEHAQoBDQEJAQ0BCwEMAQsBDQEKAQ==",Rock:"Z2xURgIAAAC0LgAA9AYAAEpTT057ImFjY2Vzc29ycyI6W3sibmFtZSI6IlJvY2tfQ3ViZS1NZXNoXzBfcG9zaXRpb25zIiwiY29tcG9uZW50VHlwZSI6NTEyNiwiY291bnQiOjI4NiwibWluIjpbLTAuNDA0NjM5OTg5MTM3NjQ5NTQsLTAuNDA2MjA2MDExNzcyMTU1NzYsLTAuNDYzMjMyMDEwNjAyOTUxMDVdLCJtYXgiOlswLjQwNjg1MjAwNjkxMjIzMTQ1LDAuNTcyOTI1OTg0ODU5NDY2NiwwLjUwNDg2MjAxMDQ3ODk3MzRdLCJ0eXBlIjoiVkVDMyIsImJ1ZmZlclZpZXciOjAsImJ5dGVPZmZzZXQiOjB9LHsibmFtZSI6IlJvY2tfQ3ViZS1NZXNoXzBfbm9ybWFscyIsImNvbXBvbmVudFR5cGUiOjUxMjYsImNvdW50IjoyODYsIm1pbiI6Wy0wLjk5OTgxMjU0MzM5MjE4MTQsLTAuOTk5ODg1NjE4Njg2Njc2LC0wLjk5MzU2ODc3ODAzODAyNDldLCJtYXgiOlswLjk5OTQzMTE5Mjg3NDkwODQsMC45NDY0MzA2ODMxMzU5ODYzLDAuOTg3MjMzNjM4NzYzNDI3N10sInR5cGUiOiJWRUMzIiwiYnVmZmVyVmlldyI6MSwiYnl0ZU9mZnNldCI6MH0seyJuYW1lIjoiUm9ja19DdWJlLU1lc2hfMF90ZXhjb29yZHMiLCJjb21wb25lbnRUeXBlIjo1MTI2LCJjb3VudCI6Mjg2LCJtaW4iOlswLjEyNDgxNjk5ODgzOTM3ODM2LC0wLjAwOTk0MDk5OTU2MDA1ODExN10sIm1heCI6WzAuODcxMTYzMDEwNTk3MjI5LDFdLCJ0eXBlIjoiVkVDMiIsImJ1ZmZlclZpZXciOjIsImJ5dGVPZmZzZXQiOjB9LHsibmFtZSI6IlJvY2tfQ3ViZS1NZXNoXzBfaW5kaWNlcyIsImNvbXBvbmVudFR5cGUiOjUxMjMsImNvdW50Ijo0OTgsIm1pbiI6WzBdLCJtYXgiOlsyODVdLCJ0eXBlIjoiU0NBTEFSIiwiYnVmZmVyVmlldyI6MywiYnl0ZU9mZnNldCI6MH1dLCJhc3NldCI6eyJnZW5lcmF0b3IiOiJvYmoyZ2x0ZiIsInZlcnNpb24iOiIyLjAifSwiYnVmZmVycyI6W3sibmFtZSI6IlJvY2siLCJieXRlTGVuZ3RoIjoxMDE0OH1dLCJidWZmZXJWaWV3cyI6W3sibmFtZSI6ImJ1ZmZlclZpZXdfMCIsImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzQzMiwiYnl0ZU9mZnNldCI6MCwiYnl0ZVN0cmlkZSI6MTIsInRhcmdldCI6MzQ5NjJ9LHsibmFtZSI6ImJ1ZmZlclZpZXdfMSIsImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MzQzMiwiYnl0ZU9mZnNldCI6MzQzMiwiYnl0ZVN0cmlkZSI6MTIsInRhcmdldCI6MzQ5NjJ9LHsibmFtZSI6ImJ1ZmZlclZpZXdfMiIsImJ1ZmZlciI6MCwiYnl0ZUxlbmd0aCI6MjI4OCwiYnl0ZU9mZnNldCI6Njg2NCwiYnl0ZVN0cmlkZSI6OCwidGFyZ2V0IjozNDk2Mn0seyJuYW1lIjoiYnVmZmVyVmlld18zIiwiYnVmZmVyIjowLCJieXRlTGVuZ3RoIjo5OTYsImJ5dGVPZmZzZXQiOjkxNTIsInRhcmdldCI6MzQ5NjN9XSwibWF0ZXJpYWxzIjpbeyJuYW1lIjoiU3RvbmUiLCJwYnJNZXRhbGxpY1JvdWdobmVzcyI6eyJiYXNlQ29sb3JGYWN0b3IiOlswLjExOTI3NiwwLjExOTI3NiwwLjExOTI3NiwxXSwibWV0YWxsaWNGYWN0b3IiOjAsInJvdWdobmVzc0ZhY3RvciI6MC45OTA5OTk5OTZ9LCJlbWlzc2l2ZUZhY3RvciI6WzAsMCwwXSwiYWxwaGFNb2RlIjoiT1BBUVVFIiwiZG91YmxlU2lkZWQiOmZhbHNlfV0sIm1lc2hlcyI6W3sibmFtZSI6IlJvY2tfQ3ViZS1NZXNoIiwicHJpbWl0aXZlcyI6W3siYXR0cmlidXRlcyI6eyJQT1NJVElPTiI6MCwiTk9STUFMIjoxLCJURVhDT09SRF8wIjoyfSwiaW5kaWNlcyI6MywibWF0ZXJpYWwiOjAsIm1vZGUiOjR9XX1dLCJub2RlcyI6W3sibmFtZSI6IlJvY2tfQ3ViZSIsIm1lc2giOjB9XSwic2NlbmUiOjAsInNjZW5lcyI6W3sibm9kZXMiOlswXX1dfSAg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aCUFP+3XTT8JGgc/ObRsP+6zGj9zZmM/DJQQP5FGWT+kjAw/AACAPwkaBz85tGw/OX3dPvZDeD8s9ew+AACAP5l/ND/3rQ4/7rMaP3NmYz+Vux8/mWJiP4GUJD+hR1g/OKE0P7q/Hj/YDCg/2V4TPwyUED+RRlk/7rMaP3NmYz+ZfzQ/960OP2glBT/t100/UOARP9qrJz//IwM/1e08PwEACAAAAAgABgAHAAYABAAFAAQAAgADAAIACAABAAgABAAGAAQACAACAAsADAAJAAkACgALABUAFgANAA0ADgAPAA8AEAARABEAEgATABMAFAAVABUADQAPAA8AEQATABMAFQAPABgAHAAXABwAGgAbABoAGAAZABgAGgAcACcAKAAdAB0AHgAfAB8AIAAhACEAIgAjACMAJAAlACUAJgAnACcAHQAfAB8AIQAjACMAJQAnACcAHwAjACoALgApAC4ALAAtACwAKgArACoALAAuADAAMgAvADIAMAAxADQANgAzADYANAA1ADgAOwA3ADsAOQA6ADkAOwA4AD4APwA8ADwAPQA+AEEAQwBAAEMAQQBCAEUARwBEAEcARQBGAEoASwBIAEgASQBKAE0AUwBMAFMAUQBSAFEATwBQAE8ATQBOAE0AUQBTAFEATQBPAFUAVwBUAFcAVQBWAFoAWwBYAFgAWQBaAF4AXwBcAFwAXQBeAGEAYwBgAGMAYQBiAGUAZwBkAGcAZQBmAGkAawBoAGsAaQBqAG0AbwBsAG8AbQBuAHEAcwBwAHMAcQByAHUAdwB0AHcAdQB2AHsAfAB4AHgAeQB6AHoAewB4AH8AgAB9AH0AfgB/AIMAhACBAIEAggCDAIYAiACFAIgAhgCHAIoAjQCJAI0AiwCMAIsAjQCKAJAAkQCOAI4AjwCQAJQAlQCSAJIAkwCUAJcAmQCWAJkAlwCYAJsAnQCaAJ0AmwCcAKAAoQCeAJ4AnwCgAKQApQCiAKIAowCkAKgAqQCmAKYApwCoAKwArQCqAKoAqwCsALEAsgCuAK4ArwCwALAAsQCuALQAtgCzALYAtAC1ALgAugC3ALoAuAC5ALwAvgC7AL4AvAC9AMEAwgC/AL8AwADBAMQAygDDAMoAyADJAMgAxgDHAMYAxADFAMQAyADKAMgAxADGAMwAzgDLAM4AzADNANAA0gDPANIA0ADRANQA1gDTANYA1ADVANgA2gDXANoA2ADZANwA4wDbAOMA4QDiAOEA3wDgAN8A3QDeAN0A4wDcAOMA3wDhAN8A4wDdAOUA6gDkAOoA6ADpAOgA5gDnAOYA6gDlAOoA5gDoAOwA8QDrAPEA7wDwAO8A7QDuAO0A8QDsAPEA7QDvAPIA8wD0APUA9gD3APoA+wD4APgA+QD6AP8AAAH8APwA/QD+AP4A/wD8AAMBBAEBAQEBAgEDAQYBCQEFAQkBBwEIAQcBCQEGAQsBDQEKAQ0BCwEMAQ8BEQEOAREBDwEQARMBFgESARYBFAEVARQBFgETARgBGgEXARoBGAEZARsBHAEdAQ=="}});function Vp(i){let e=[],t=[],n=(S,N,O,b,E,Y=1)=>t.push([S,N,O,new Ce(b).multiplyScalar(Y),E]),s=(S,N,O)=>e.push([S,N,O]),r=new Je(new ri(300,32,16),new It({side:Kt,depthWrite:!1,vertexShader:"varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`varying vec3 p; void main(){ float h = clamp(normalize(p).y, 0., 1.);
      vec3 c = mix(vec3(.027,.035,.17), vec3(.010,.014,.075), smoothstep(0.,.3,h));
      c = mix(c, vec3(.002,.004,.025), smoothstep(.3,.8,h));
      gl_FragColor = vec4(c,1.); }`}));i.add(r);let o=new It({uniforms:{t:{value:0}},vertexShader:"varying vec3 w; void main(){ vec4 p = modelMatrix*vec4(position,1.); w = p.xyz; gl_Position = projectionMatrix*viewMatrix*p; }",fragmentShader:`varying vec3 w; uniform float t;
      void main(){
        float r = length(w.xz), d = distance(w, cameraPosition);
        float a = sin(w.x*.55+t*.9+sin(w.z*.23)*2.), b = sin(w.z*.8-t*1.3+sin(w.x*.31)*2.);
        float fine = 1. - smoothstep(30., 110., d);
        vec3 c = vec3(.006,.020,.11) + vec3(.004,.022,.06)*(a*b)*fine;
        c += vec3(.0,.10,.13)*(1.-smoothstep(23.,34.,r));                          // shallows
        c += vec3(.35,.45,.6)*smoothstep(.75,1., sin(r*2.6-t*1.8))*(1.-smoothstep(23.,26.5,r));   // foam
        float path = exp(-pow((w.x - w.z*.27)/(3.+abs(w.z)*.04),2.)) * step(w.z,-25.);
        c += vec3(.5,.45,.35)*path*smoothstep(.55,1., sin(w.z*1.7+t*2.+sin(w.x*1.3)*3.))*.55;    // moon path
        c = mix(c, vec3(.027,.035,.17), smoothstep(90.,230.,d));
        gl_FragColor = vec4(c,1.); }`}),a=new Je(new Ki(280,64).rotateX(-Math.PI/2),o);a.position.y=-.45,i.add(a);for(let[S,N,O]of[[190,17,593720],[150,10,461611]]){let E=[],Y=[];for(let B=0;B<=140;B++){let Q=B/140*Math.PI*2,ne=N*(.35+.3*Math.sin(Q*7+N)+.2*Math.sin(Q*17)+.25*Math.sin(Q*3+1)**2);if(E.push(Math.cos(Q)*S,-1,Math.sin(Q)*S,Math.cos(Q)*S,Math.max(2,ne),Math.sin(Q)*S),B<140){let re=B*2;Y.push(re,re+1,re+2,re+1,re+3,re+2)}}let K=new pt;K.setIndex(Y),K.setAttribute("position",new Ye(E,3)),i.add(new Je(K,new St({color:O,side:Ut})))}for(let S=0;S<150;S++){let N=st()*6.283;n(Math.cos(N)*148,.4+st()*2.5,Math.sin(N)*148,16767392,1.1,.9)}for(let S=0;S<650;S++){let N=st()*6.283,O=.08+st()*.92,b=Math.sqrt(1-O*O)*240;n(Math.cos(N)*b,O*240,Math.sin(N)*b,14673663,.8+st()**4*2.6,.5+st()*.5)}_e(Ae.ball,16773836,he(-40,46,-150,0,4.2),1.5),n(-40,46,-150,12372223,34,.5),_e(new Cn(22,23.4,.9,90),14729871,he(0,-.47,0)),_e(Ae.disc,6004309,he(0,.005,-2,0,17)),_e(Ae.disc,15129282,he(0,.02,-6.5,0,5.4));for(let S=0;S<48;S++){let N=S/48*6.283;_e(Ae.box,3116166,he(Math.cos(N)*4.2,.035,-6.5+Math.sin(N)*4.2,-N,.5,.012,.34))}let l=new Cn(1,1.08,1,6),c=(S,N,O,b,E)=>{let Y=Math.hypot(O-S,b-N),K=Math.ceil(Y/.46),B=(O-S)/Y,Q=(b-N)/Y;for(let ne=0;ne<=K;ne++)for(let re=0;re<E;re++){let se=(re-(E-1)/2)*.48+ne%2*.2;_e(l,[14273456,13286301,14997695][st()*3|0],he(S+B*ne*Y/K-Q*se,.03,N+Q*ne*Y/K+B*se,st(),.25,.035+st()*.012,.23))}};c(0,16,0,-1.4,5),c(-4,-5.5,-10.5,3,2),c(4,-5.5,10.5,3,2),c(-4.6,-7,-7.4,-6.4,2),c(4.6,-7,9.4,-5.6,2);let h=(()=>{let S=[],O=(E,Y)=>{let K=E/9,B=Math.sin(Math.PI*Math.min(.96,K+.06))*.34*(E%2?.72:1);return[Y*B,Math.sin(K*2.3)*.55-K*K*.75-Math.abs(Y)*.07,K*2.3]};for(let E=0;E<9;E++)for(let Y of[-1,1]){let K=O(E,0),B=O(E+1,0),Q=O(E,Y),ne=O(E+1,Y);S.push(...K,...Q,...B,...B,...Q,...ne)}let b=new pt;return b.setAttribute("position",new Ye(S,3)),b.computeVertexNormals(),b})(),u=new Cn(.8,1,1,9);function d(S,N,O){let b=st()*6.283,E=9,Y=S,K=N;for(let B=0;B<E;B++)Y=S+Math.sin(b)*(B/E)**2*.9,K=N+Math.cos(b)*(B/E)**2*.9,_e(u,B%2?9265208:7293484,he(Y,(B+.5)*O/E,K,0,.2-B*.009,O/E*1.08,.2-B*.009));for(let B=0;B<9;B++)_e(h,[4169288,5879895,3115588][B%3],he(Y,O+B%2*.08,K,B*.698+b,1.15,1.1,1.15+st()*.2,-.1-B%3*.13));for(let B=0;B<3;B++)_e(Ae.ball,5978654,he(Y+Math.sin(B*2.1)*.17,O-.14,K+Math.cos(B*2.1)*.17,0,.14));s(S,N,.35)}[[-16,6,4.6],[16,6,4.8],[-18,-5,5.4],[18,-3,5],[-14,-13,5.6],[14.5,-12,4.6],[-6,-17,5],[8,-17.5,5.4],[0,-19,4.4],[-7.5,12,4.2],[7.8,12.4,4.7],[-13,12,5],[13.5,11,4.3],[-5.5,-11.5,4.4],[6,-9.5,4.8],[-19,1,4],[19.4,2.5,4.2]].forEach(S=>d(...S));let f=(S,N,O)=>Math.abs(S)>2&&e.every(b=>Math.hypot(S-b[0],N-b[1])>b[2]+O)&&Object.values($t).every(b=>Math.hypot(S-b.x,N-b.z)>2.6+O)&&Math.hypot(S,N+6.5)>6;for(let S=0,N=0;S<400&&N<55;S++){let O=(st()-.5)*34,b=-2+(st()-.5)*34;if(!(Math.hypot(O,b+2)>16.4||!f(O,b,.4))){N++;for(let E=0;E<4;E++)_e(Ae.low,[3508042,4693072,2913090][E%3],he(O+(st()-.5)*.8,.17+st()*.14,b+(st()-.5)*.8,st()*6,.34+st()*.2));for(let E=0;E<5;E++)_e(Ae.low,[16746166,16765530,16777215][st()*3|0],he(O+(st()-.5)*1,.38+st()*.22,b+(st()-.5)*1,0,.055))}}let g=new Ei(.035,1,4).translate(0,.5,0);for(let S=0;S<1500;S+=5){let N=(st()-.5)*34,O=-2+(st()-.5)*34;if(!(Math.hypot(N,O+2)>16.7||Math.abs(N)<1.6||Math.hypot(N,O+6.5)<5.6))for(let b=0;b<5;b++)_e(g,b%2?7321948:5216844,he(N+(st()-.5)*.3,0,O+(st()-.5)*.3,st()*6,1,.18+st()*.2,1,(st()-.5)*.7,(st()-.5)*.7))}function M(S,N){_e(Ae.cyl,1910080,he(S,0,N,0,.13,.12)),_e(Ae.cyl,2831704,he(S,0,N,0,.045,2.3)),_e(Ae.ball,16771517,he(S,2.45,N,0,.17),1.7),n(S,2.45,N,16762222,1.7,.55),s(S,N,.2)}[[-2,13],[2,13],[-6,1],[6,1],[-13,1],[13,0],[-7,-13],[8,-13],[-12,8],[12.5,7]].forEach(S=>M(...S));let p=new Ei(.14,.3,3).rotateX(Math.PI);function A(S,N,O,b){let E=Math.ceil(S.distanceTo(N)/.42);for(let Y=0;Y<=E;Y++){let K=S.clone().lerp(N,Y/E);K.y-=Math.sin(Y/E*Math.PI)*O,b?_e(p,Ns[Y%6],he(K.x,K.y-.14,K.z,Math.atan2(N.x-S.x,N.z-S.z)+Math.PI/2,1,1,.1)):(_e(Ae.ball,16773324,he(K.x,K.y,K.z,0,.042),2),n(K.x,K.y,K.z,16764800,.42,.45))}}let x=[-3.1,3.1].map(S=>[8.2,3.4,-.8].map(N=>(_e(Ae.cyl,15853264,he(S,0,N,0,.055,3)),_e(Ae.ball,14263361,he(S,3.05,N,0,.09)),s(S,N,.2),Ot(S,3,N))));x.forEach(S=>{A(S[0],S[1],.45),A(S[1],S[2],.45)}),A(x[0][2],x[1][2],.6),A(x[0][1],x[1][1],.5,!0),A(x[0][0],x[1][0],.5,!0);for(let S of[-1,1])A(Ot(0,7.4,-8.6),Ot(S*9,3.2,-1),1.1),A(Ot(0,7.4,-8.6),Ot(S*11,3.4,-11),1.1,!0),_e(Ae.cyl,15853264,he(S*9,0,-1,0,.06,3.2)),_e(Ae.cyl,15853264,he(S*11,0,-11,0,.06,3.4)),s(S*9,-1,.2);let T=Tp(i,()=>{for(let S=0;S<=40;S++){let N=S/40*Math.PI,O=Math.cos(N)*2.5,b=.9+Math.sin(N)*2.6;_e(Ae.ball,Ns[S%5],he(O,b,10+S%2*.16,0,.27)),_e(Ae.ball,Ns[(S+2)%5],he(O*1.1,b+Math.sin(N)*.14,9.86,0,.19)),S%3===0&&(_e(Ae.ball,16773324,he(O*.93,b-.06,10.3,0,.05),2),n(O*.93,b-.06,10.3,16764800,.5,.5))}for(let S of[-1,1])_e(Ae.cyl,15853264,he(S*2.5,0,10,0,.1,1)),s(S*2.5,10,.4)});_e(Ae.box,2054743,he(0,.3,-8.6,0,2.9,.6,2.9)),_e(Ae.box,14263361,he(0,.62,-8.6,0,3,.08,3)),_e(new Cn(1.05,1.4,3.6,4).rotateY(Math.PI/4),15854558,he(0,2.45,-8.6)),_e(Ae.box,2054743,he(0,4.28,-8.6,0,2.05,.18,2.05)),_e(Ae.box,14263361,he(0,4.45,-8.6,0,2.3,.16,2.3)),_e(Ae.box,16183782,he(0,5.32,-8.6,0,1.75,1.6,1.75)),_e(Ae.box,14263361,he(0,6.2,-8.6,0,2.1,.16,2.1)),_e(new Ei(1.45,1.35,4).rotateY(Math.PI/4),2257515,he(0,6.95,-8.6)),_e(Ae.cyl,14263361,he(0,7.5,-8.6,0,.04,.7)),_e(Ae.ball,16768130,he(0,8.25,-8.6,0,.14),2),n(0,8.25,-8.6,16765562,1.6,.7),_e(Ae.box,6962980,he(0,1.25,-7.42,0,.62,1.2,.1,-.09)),_e(Ae.ball,6962980,he(0,1.85,-7.47,0,.31,.31,.06));for(let S=0;S<24;S++){let N=-1.1+S%12*.2,O=S<12?4.6:6.33;_e(Ae.ball,16773324,he(N,O,-7.44,0,.035),2)}let P=Rs(256,256,S=>{S.fillStyle="#d9a441",S.beginPath(),S.arc(128,128,126,0,7),S.fill(),S.fillStyle="#fff8e6",S.beginPath(),S.arc(128,128,112,0,7),S.fill(),S.fillStyle="#2b2b33",S.font="bold 26px Georgia",S.textAlign="center",S.textBaseline="middle";for(let N=1;N<=12;N++){let O=N/6*Math.PI;S.fillText(N,128+Math.sin(O)*90,128-Math.cos(O)*90)}}),C=new Je(new Ki(.68,40),new St({map:P,color:14540253}));C.position.set(0,5.32,-7.71),i.add(C);let w=[[.3,.075],[.48,.045]].map(([S,N])=>{let O=new Je(new zn(N,S,.03).translate(0,S/2-.04,0),new St({color:2302764}));return O.position.set(0,5.32,-7.68),i.add(O),O});s(0,-8.6,1.9);function m(S,N,O,b,E){let Y=he(S,0,N,O),K=(Q,ne,re,se)=>_e(Q,ne,Y.clone().multiply(re),se);K(Ae.box,9067058,he(0,.12,.25,0,3,.24,2.9)),K(Ae.box,b,he(0,1.2,0,0,2.4,2,2));for(let Q of[-1,1]){K(Ae.box,E,he(0,2.62,Q*.68,0,2.95,.14,1.62,Q*.46));for(let ne=0;ne<9;ne++)K(Ae.box,14674662,he(-1.36+ne*.34,2.7,Q*.68,0,.05,.06,1.62,Q*.46));K(Ae.cyl,15853264,he(Q*1.35,0,1.55,0,.06,2.2))}K(Ae.box,14472911,he(-.55,.95,1.02,0,.62,1.45,.05)),K(Ae.box,16766858,he(.55,1.35,1.02,0,.62,.6,.04),1.35),K(Ae.box,6964776,he(.55,1.35,1.05,0,.04,.62,.02)),K(Ae.box,6964776,he(.55,1.35,1.05,0,.64,.04,.02)),K(Ae.box,8014632,he(.55,.97,1.1,0,.72,.14,.16));for(let Q=0;Q<5;Q++)K(Ae.low,Ns[Q],he(.3+Q*.125,1.1,1.12,0,.075));let B=Ot(.55,1.35,1.3).applyMatrix4(Y);n(B.x,B.y,B.z,16758364,1.8,.35),s(S,N,1.8)}m(-14.5,-3,1.1,15326382,2324079),m(13,-10.5,-.6,9422799,13192011),(()=>{_e(Ae.box,2919830,he(4.6,.55,-13,0,2.4,1.1,.9)),_e(Ae.box,15853264,he(4.6,1.13,-13,0,2.6,.08,1.05));for(let O of[-1,1])_e(Ae.cyl,15853264,he(4.6+O*1.15,0,-13+.4,0,.05,2.5));for(let O=0;O<10;O++)_e(Ae.box,O%2?16774890:14238543,he(4.6-1.17+O*.26,2.55,-13+.25,0,.26,.07,1.2,.35));_e(Ae.ball,12155194,he(4.6-.6,1.34,-13,0,.2,.18,.2)),_e(Ae.cyl,12155194,he(4.6-.38,1.3,-13,0,.035,.2,.035,0,-.9));for(let O=0;O<5;O++)_e(Ae.cyl,[16774890,6962980][O%2],he(4.6+.1+O*.2,1.17,-13+.15,0,.07,.13));for(let O=0;O<4;O++)_e(Ae.cyl,Ns[O],he(4.6-.75+O*.5,1.75,-13-.35,0,.12,.3));_e(Ae.box,8014632,he(4.6,1.7,-13-.38,0,2.3,.07,.3)),n(4.6,2.1,-13+.6,16760938,2.4,.35),s(4.6,-13,1.4)})();for(let S=0;S<26;S++){let N=S/26*6.283+st()*.2,O=21+st()*2.2;Math.sin(N)>.55||_e(Ae.low,S%2?7041161:5593715,he(Math.cos(N)*O,.02,Math.sin(N)*O,st()*6,.5+st()*.8,.35+st()*.5,.5+st()*.6))}let v=$t;_e(Ae.cyl,7029800,he(v.desk.x,0,v.desk.z,0,.09,.72)),_e(Ae.cyl,10118714,he(v.desk.x,.72,v.desk.z,0,.62,.08)),_e(Ae.box,16773590,he(v.desk.x,.83,v.desk.z,.3,.55,.05,.38)),_e(Ae.ball,14233674,he(v.desk.x,.87,v.desk.z,0,.07,.03,.07)),n(v.desk.x,1.2,v.desk.z,16748477,1.4,.45),s(v.desk.x,v.desk.z,.65),_e(Ae.cyl,14271130,he(v.balloon.x,0,v.balloon.z,0,2.1,.1)),_e(Ae.cyl,2398862,he(v.balloon.x,0,v.balloon.z,0,1.55,.13)),_e(Ae.cyl,16183524,he(v.balloon.x,0,v.balloon.z,0,1.25,.15));for(let S=0;S<10;S++){let N=S*.628,O=v.balloon.x+Math.cos(N)*1.82,b=v.balloon.z+Math.sin(N)*1.82;_e(Ae.cyl,16773324,he(O,.1,b,0,.09,.2),1.6),n(O,.28,b,16764800,.7,.5)}for(let S=0;S<36;S++)_e(Ae.box,Ns[(S+(S/6|0))%4],he(v.dance.x-1.5+S%6*.6,.05,v.dance.z-1.5+(S/6|0)*.6,0,.56,.06,.56),.45);for(let[S,N]of[[-1,-1],[1,-1],[-1,1],[1,1]])_e(Ae.cyl,14673134,he(v.dance.x+S*1.95,0,v.dance.z+N*1.95,0,.05,3.2));for(let S of[-1,1])_e(Ae.box,14673134,he(v.dance.x,3.2,v.dance.z+S*1.95,0,3.95,.06,.06)),_e(Ae.box,14673134,he(v.dance.x+S*1.95,3.2,v.dance.z,0,.06,.06,3.95)),_e(Ae.box,1776940,he(v.dance.x+S*1.6,.55,v.dance.z-2.3,0,.7,1.1,.5)),_e(Ae.ball,7831449,he(v.dance.x+S*1.6,.72,v.dance.z-2.04,0,.22,.22,.04));_e(new Ci(1,2),13621503,he(v.dance.x,2.85,v.dance.z-1.9,0,.3),.9),n(v.dance.x,2.85,v.dance.z-1.9,11451647,1.8,.5);for(let S=0;S<12;S++)_e(Ae.box,S%2?13194623:14974111,he(v.booth.x-1.65+S*.3,1.6,v.booth.z-1.2,0,.29,3,.1+S%2*.05));for(let S of[-1,1]){_e(Ae.box,14263361,he(v.booth.x+S*1.9,1.6,v.booth.z-1.2,0,.14,3.2,.2));for(let N=0;N<9;N++)_e(Ae.ball,Ns[(N+(S>0?2:0))%5],he(v.booth.x+S*1.82+Math.sin(N*2)*.12,.25+N*.34,v.booth.z-.95,0,.24))}_e(Ae.box,14263361,he(v.booth.x,3.2,v.booth.z-1.2,0,3.95,.14,.2)),_e(Ae.box,15853264,he(v.booth.x,.48,v.booth.z-.6,0,1.9,.1,.45));for(let S of[-1,1])_e(Ae.box,2059880,he(v.booth.x+S*.7,.22,v.booth.z-.6,0,.12,.45,.35));for(let S=0;S<12;S++){let N=v.booth.x-1.7+S*.31;_e(Ae.ball,16773324,he(N,3.33,v.booth.z-1.1,0,.045),2),n(N,3.33,v.booth.z-1.1,16764800,.4,.5)}let R=new Je(new si(2.4,1),new St({transparent:!0,map:Rs(480,200,S=>{S.font="bold 150px Georgia",S.textAlign="center",S.textBaseline="middle",S.shadowColor="#ffcf6a",S.shadowBlur=18,S.fillStyle="#fff6e0",S.fillText("2027",240,105)})}));R.position.set(v.booth.x,2.3,v.booth.z-1.05),i.add(R),s(v.booth.x,v.booth.z-1.3,1.5);for(let S of[-1,1])_e(Ae.cyl,7029800,he(v.board.x+S*.95,0,v.board.z,0,.07,2.3));_e(Ae.box,9067058,he(v.board.x,1.5,v.board.z,0,2.1,1.35,.1)),_e(Ae.box,13192011,he(v.board.x,2.3,v.board.z+.08,0,2.3,.1,.45,.25));for(let S=0;S<8;S++){let N=v.board.x-.9+S*.257;_e(Ae.ball,16773324,he(N,2.22,v.board.z+.3,0,.035),2),n(N,2.22,v.board.z+.3,16764800,.35,.5)}s(v.board.x-.6,v.board.z,.45),s(v.board.x+.6,v.board.z,.45);let D=Rs(640,390,()=>{}),k=new Je(new si(1.9,1.16),new St({map:D,color:11184810,fog:!1}));k.position.set(v.board.x,1.5,v.board.z+.057),i.add(k);let V=S=>{let N=D.image.getContext("2d");N.fillStyle="#fff5de",N.fillRect(0,0,640,390),N.textAlign="center",N.textBaseline="middle",N.fillStyle="#b3304d",N.font="bold 44px Georgia, serif",N.fillText("\u2605 New Year Wish \u2605",320,50),N.fillStyle="#3a2410";let O=56,b;do{N.font=`bold ${O}px Georgia, serif`,b=[""];for(let E of String(S).split(/\s+/)){let Y=b[b.length-1]?b[b.length-1]+" "+E:E;N.measureText(Y).width>580&&b[b.length-1]?b.push(E):b[b.length-1]=Y}O-=3}while(b.length*O*1.3>270&&O>18);b.forEach((E,Y)=>N.fillText(E,320,230+(Y-(b.length-1)/2)*O*1.35,600)),D.needsUpdate=!0},U=new ic,H=(S,N,O,b,E,Y=0)=>{let K=Uint8Array.from(atob(kp[S]),B=>B.charCodeAt(0));U.parse(K.buffer,"",B=>{let Q=B.scene;Q.scale.setScalar(E),Q.rotation.y=b,Q.updateMatrixWorld(!0),Q.position.set(N,-new An().setFromObject(Q).min.y+Y,O),Q.traverse(ne=>{ne.isMesh&&(ne.castShadow=ne.receiveShadow=!0)}),i.add(Q)})},X=v.fire;H("Campfire",X.x,X.z-1.4,0,1.1),H("Log",X.x,X.z+.05,Math.PI/2,1.05),H("Log",X.x-1.7,X.z-1.4,0,1),H("Tent",X.x-4.4,X.z-3,.8,1.9),s(X.x,X.z-1.4,.85),s(X.x-4.4,X.z-3,1.9),n(X.x,.7,X.z-1.4,16747050,3.6,.55);let $=new Oi(16747061,14,11,1.6);return $.position.set(X.x,1.1,X.z-1.4),i.add($),tu(i),{arch:T,solids:e,halos:t,hands:w,setWish:V,fireLight:$,sea:o,fire:{x:X.x,z:X.z-1.4}}}var $t,Ns,st,Hp=Gt(()=>{Sn();Fp();nu();Gp();$t={clock:{x:0,z:-5.4},desk:{x:3.8,z:-2.8},board:{x:-3.9,z:3.2},balloon:{x:10.5,z:3.5},dance:{x:-10.5,z:4},fire:{x:-8,z:-6.2},booth:{x:10,z:-6}},Ns=[14960987,16039231,2398862,8022232,16183524,16746166],st=(()=>{let i=7;return()=>(i=i*16807%2147483647)/2147483647})()});var ny=yA(()=>{Sn();gp();vp();yp();wp();Sp();nu();Ip();Hp();var pe=i=>document.getElementById(i),DM=new URLSearchParams(location.search),Zo=window.WISH||{},ss=i=>typeof i=="string"?i:"",Ou=i=>Array.isArray(i)?i.filter(e=>typeof e=="string"&&e).slice(0,8):[],Os={};try{Os=JSON.parse(localStorage.getItem("islandWish")||"{}")||{}}catch{}var ht={from:ss(Os.from)||ss(Zo.from),to:ss(Os.to)||ss(Zo.to),letter:ss(Os.letter)||ss(Zo.letter),wish:ss(Zo.wish)||ss(Os.wish),photos:Ou(Os.photos).length?Ou(Os.photos):Ou(Zo.photos)},xc=["May 2027 bring you happiness, health and love.","New year, same us. Forever together.","May all your dreams come true in 2027.","Thank you for being my favourite person."],RM=()=>ht.letter||`Dear ${ht.to},

This year was special because you were in it. Thank you for every smile and every memory.

May 2027 bring us more days together.

Happy New Year!
${ht.from}`,Jn=pe("c"),vi;try{vi=new Yl({canvas:Jn,antialias:!0,powerPreference:"high-performance"})}catch(i){throw pe("loading").textContent="This phone does not support 3D graphics.",i}vi.toneMapping=Cs;vi.toneMappingExposure=1.15;vi.shadowMap.enabled=!0;vi.shadowMap.type=bs;var tn=new eo;tn.fog=new $r(2764912,45,210);var bn=new Wt(50,1,.1,700);tn.add(new Ao(10465535,6968136,1.55));var Us=new Ss(14673663,1.7);Us.position.set(-14,26,16);Us.castShadow=!0;Us.shadow.mapSize.set(2048,2048);Object.assign(Us.shadow.camera,{left:-24,right:24,top:24,bottom:-24,far:70});Us.shadow.normalBias=.04;tn.add(Us);var nA=new Oi(16761208,22,16,1.6);nA.position.set(0,3.6,-3.5);tn.add(nA);var Dn=Vp(tn),Gu=new Wo(tn,Dn.halos.length);for(let[i,e,t,n,s]of Dn.halos)Gu.push(i,e,t,n.r,n.g,n.b,s);Gu.done();var Gn=new Wo(tn,4200),Lr=new ec(vi,new Bt(1,1,{type:Yt,samples:2}));Lr.addPass(new tc(tn,bn));var LM=new Cr(new Ee(256,256),.42,.4,.95);Lr.addPass(LM);Lr.addPass(new nc);var Jo=1,Uu="";function NM(){let i=Jn.clientWidth,e=Jn.clientHeight,t=Math.min(devicePixelRatio||1,Jo?1.6:1.1),n=i+"x"+e+"x"+t;if(n===Uu)return;Uu=n,vi.setPixelRatio(t),vi.setSize(i,e,!1),Lr.setPixelRatio(t),Lr.setSize(i,e),bn.aspect=i/e,bn.fov=e>i?62:46,bn.updateProjectionMatrix();let s=e*t/(2*Math.tan(bn.fov*Math.PI/360));Gu.mat.uniforms.h.value=Gn.mat.uniforms.h.value=s}function iA(i){Jo=i,Uu="",vi.shadowMap.enabled=!!i,Us.castShadow=!!i,tn.traverse(e=>{e.material&&(e.material.needsUpdate=!0)}),pe("hq").textContent=i?"\u2728":"\u26A1"}var ku=ru({skin:15906188,hair:3809304,coat:9318213,shirt:16049871,scarf:15779170,trim:15779170,pants:2568783,boot:5911334}),Vu=ru({girl:!0,skin:16170391,hair:5515549,coat:2854794,shirt:16773602,scarf:16032184,trim:16181192,pants:3482954,boot:10106448,hat:10121168,pom:14271487});ku.root.scale.setScalar(1.12);Vu.root.scale.setScalar(1.06);tn.add(ku.root,Vu.root);var We={x:0,y:0,z:15,yaw:Math.PI,walk:0},yt={x:.62,y:0,z:15,yaw:Math.PI,walk:0},OM=[[-3.9,12.2],[3.9,12.2],[-4.2,-.4],[4.3,1.6],[-7.2,-.2],[7.4,-1],[-2.9,-13],[-10.8,10]];function Hu(i,e){let t=document.createElement("canvas");t.width=480,t.height=600;let n=t.getContext("2d");if(n.fillStyle="#fffaf0",n.fillRect(0,0,480,600),i){let s=Math.max(448/i.width,568/i.height),r=448/s,o=568/s;n.drawImage(i,(i.width-r)/2,(i.height-o)/2,r,o,16,16,448,568)}else{let s=n.createLinearGradient(0,0,0,600);s.addColorStop(0,"#ff9ec4"),s.addColorStop(1,"#6a55d8"),n.fillStyle=s,n.fillRect(16,16,448,568),n.fillStyle="#fff",n.textAlign="center",n.font="150px sans-serif",n.fillText("\u2764",240,320),n.font="bold 44px sans-serif",n.fillText("Photo "+(e+1),240,430)}return t}function sA(i,e){let t=s=>{let r=Hu(s,i.i);i.url=r.toDataURL("image/jpeg",.86),i.tex.image=r,i.tex.dispose(),i.tex.needsUpdate=!0};if(t(null),!e)return;let n=new Image;/^https?:/i.test(e)&&(n.crossOrigin="anonymous"),n.onload=()=>t(n),n.onerror=()=>console.warn("Photo "+(i.i+1)+" could not be loaded (check the link and CORS)"),n.src=e}var hc=i=>new _n({color:i,roughness:.8}),rA=new si(1,1.25),Or=OM.map(([i,e],t)=>{let n=new jt;n.position.set(i,0,e),n.rotation.y=Math.atan2(-i,14);let s=(l,c,h,u,d,f,g,M=0)=>{let p=new Je(Ae.box,hc(u));p.scale.set(l,c,h),p.position.set(d,f,g),p.rotation.x=M,p.castShadow=!0,n.add(p)};for(let l of[-1,1])s(.09,2.5,.09,2502746,l*.62,1.25,-.06);s(1.24,1.5,.09,9380928,0,1.48,-.06);for(let l=0;l<7;l++)s(.21,.06,.55,l%2?16774890:14238543,-.63+l*.21,2.5,.08,.4);for(let l=0;l<12;l++){let c=new Je(Ae.ball,new St({color:new Ce(16769702).multiplyScalar(1.6)}));c.scale.setScalar(.03),c.position.set(l<6?-.56:.56,.85+l%6*.25,.02),n.add(c)}let r=new _s(Hu(null,t));r.colorSpace=Ct;let o=new Je(rA,new St({map:r,color:13619151}));o.scale.setScalar(1.05),o.position.set(0,1.48,0),n.add(o),tn.add(n),Dn.solids.push([i,e,.7]);let a={x:i,z:e,i:t,tex:r,url:"",seen:!1};return sA(a,ht.photos[t]),a}),zM=()=>Math.min(ht.photos.length||8,8),qn=new jt;(()=>{let i=[];for(let o=0;o<=24;o++){let a=o/24,l=a*Math.PI,c=a>.5?2.25*Math.sin(l):.55+1.7*Math.sin(l);i.push(new Ee(Math.max(.001,c),a<.5?2.6+a*2*2.6:5.2+-Math.cos(l)*2))}let e=[14960987,16183524,16039231,2398862,8022232,16183524];for(let o=0;o<18;o++){let a=new Je(new ws(i,4,o/18*Math.PI*2,Math.PI*2/18),new _n({color:e[o%6],emissive:e[o%6],emissiveIntensity:.28,roughness:.6,side:Ut}));qn.add(a)}let t=hc(9067058),n=hc(11893055),s=new Je(new ws([[0,0],[.85,0],[1.08,.66],[.98,.66],[.79,.09],[0,.09]].map(o=>new Ee(...o)),24),t);s.material.side=Ut,s.castShadow=!0,qn.add(s);for(let o of[.66,.28]){let a=new Je(new Ii(o>.5?1.05:.95,.075,8,36).rotateX(Math.PI/2),n);a.position.y=o,qn.add(a)}for(let o=0;o<4;o++){let a=o*Math.PI/2+Math.PI/4,l=new Je(Ae.cyl,hc(15852488)),c=Ot(Math.cos(a)*.98,.66,Math.sin(a)*.98),h=Ot(Math.cos(a)*.55,2.65,Math.sin(a)*.55);l.position.copy(c),l.scale.set(.022,c.distanceTo(h),.022),l.quaternion.setFromUnitVectors(Ot(0,1,0),h.sub(c).normalize()),qn.add(l)}let r=new Je(Ae.ball,new St({color:new Ce(16756810).multiplyScalar(2.2)}));r.scale.set(.14,.25,.14),r.position.y=2.35,qn.add(r),qn.position.set($t.balloon.x,.12,$t.balloon.z),tn.add(qn)})();var BM=new ws([[.17,0],[.3,.2],[.34,.45],[.26,.62],[.001,.68]].map(i=>new Ee(...i)),14),UM=new St({side:Ut,map:Rs(8,128,i=>{let e=i.createLinearGradient(0,0,0,128);e.addColorStop(0,"#d9581e"),e.addColorStop(.55,"#ffab45"),e.addColorStop(1,"#fff0b8"),i.fillStyle=e,i.fillRect(0,0,8,128)})}),os=[];function Wu(i,e,t,n){let s=new Je(BM,UM);s.position.set(i,e,t),tn.add(s),os.push({m:s,mine:n,seed:Math.random()*9,v:n?.85:.3+Math.random()*.2,age:0}),os.length>70&&tn.remove(os.splice(os.findIndex(r=>r.mine),1)[0].m)}var oA=i=>i.m.position.set((Math.random()-.5)*90,3+Math.random()*26,-12-Math.random()*55);for(let i=0;i<22;i++)Wu(0,0,0,!1),oA(os[i]);var rs=[],uc=[],dc=[],Wp=[[1,.72,.25],[1,.3,.52],[.35,.7,1],[.45,1,.55],[.95,.95,1],[.75,.45,1]],jp=()=>Wp[Math.random()*Wp.length|0];function Qo(i,e,t,n,s,r,o,a,l,c=2){rs.length<3e3&&rs.push({x:i,y:e,z:t,vx:n,vy:s,vz:r,col:o,life:a,size:l,grav:c,age:0})}function FM(i,e,t,n=1){let s=jp(),r=Math.random()<.4?jp():s,o=Math.random()<.2,a=Math.round(150*n),l=(3+Math.random()*2.5)*n;for(let c=0;c<a;c++){let h=o?(Math.random()-.5)*.15:Math.random()*2-1,u=Math.random()*6.283,d=Math.sqrt(1-h*h),f=l*(o?1:.55+Math.random()*.5);Qo(i,e,t,Math.cos(u)*d*f,h*f,Math.sin(u)*d*f,c%2?s:r,1.3+Math.random()*.9,.55,1.5)}Sound.sparkle()}function aA(i,e,t,n,s){uc.push({x:i,y:e,z:t,vy:9+Math.random()*3,top:n,power:s,vx:(Math.random()-.5)*1.2}),Sound.whistle()}function GM(i){let e={rocket:1.8,anar:-1.4,chakri:1.2,ladi:0}[i],t=Math.sin(We.yaw),n=Math.cos(We.yaw),s=We.x+t*2.8+n*e,r=We.z+n*2.8-t*e;i==="rocket"?aA(s,.2,r,7+Math.random()*4,.8):dc.push({kind:i,x:s,z:r,t:0,next:0}),Hi.crackers=!0,as()}function kM(i){for(let e=uc.length-1;e>=0;e--){let t=uc[e];t.y+=t.vy*i,t.x+=t.vx*i,Qo(t.x,t.y,t.z,(Math.random()-.5)*.5,-1,(Math.random()-.5)*.5,[1,.75,.35],.45,.4,1),Gn.push(t.x,t.y,t.z,.8,.6,.35,.35),t.y>=t.top&&(FM(t.x,t.y,t.z,t.power),uc.splice(e,1))}for(let e=dc.length-1;e>=0;e--){let t=dc[e];if(t.t+=i,t.next-=i,t.kind==="anar"){let n=Math.min(1,t.t*2)*Math.min(1,5-t.t);for(let s=0;s<4;s++)Qo(t.x,.25,t.z,(Math.random()-.5)*1.5,(2.5+Math.random()*2.8)*n,(Math.random()-.5)*1.5,Math.random()<.7?[1,.7,.2]:[1,1,.9],1+Math.random()*.4,.24,4.5);Gn.push(t.x,.2,t.z,.7*n,.4*n,.12*n,.8),t.next<=0&&(Sound.hiss(),t.next=.35)}else if(t.kind==="chakri"){let n=t.t*(8+t.t*3);for(let s=0;s<12;s++){let r=n+s%3*2.094+s*.03;Qo(t.x+Math.cos(r)*.2,.12,t.z+Math.sin(r)*.2,-Math.sin(r)*2.8,Math.random()*.7,Math.cos(r)*2.8,s%3===2?[.5,1,.7]:[1,.65,.2],.35+Math.random()*.25,.22,3)}t.next<=0&&(Sound.hiss(),t.next=.3)}else if(t.next<=0){let n=t.x+(Math.random()-.5)*.8,s=t.z+(Math.random()-.5)*.8;for(let r=0;r<16;r++)Qo(n,.2,s,(Math.random()-.5)*4,Math.random()*3,(Math.random()-.5)*4,Math.random()<.5?[1,.9,.5]:[1,.35,.2],.3,.25,6);Gn.push(n,.25,s,1,.7,.3,.9),Sound.pop(),t.next=.09+Math.random()*.1}t.t>(t.kind==="ladi"?3:5)&&dc.splice(e,1)}for(let e=rs.length-1;e>=0;e--){let t=rs[e];if(t.age+=i,t.age>t.life){rs[e]=rs[rs.length-1],rs.pop();continue}let n=1-.9*i;t.vx*=n,t.vz*=n,t.vy=t.vy*n-t.grav*i,t.x+=t.vx*i,t.y=Math.max(.05,t.y+t.vy*i),t.z+=t.vz*i;let s=Math.min(1,(1-t.age/t.life)*1.8)*1.15;Gn.push(t.x,t.y,t.z,t.col[0]*s,t.col[1]*s,t.col[2]*s,t.size)}}var mi=10,Et=null,lA=[],fc=0;function Xp(i,e,t,n,s){let r=document.createElement("canvas");r.width=640,r.height=110;let o=r.getContext("2d",{willReadFrequently:!0});o.textAlign="center",o.textBaseline="middle",o.fillStyle="#fff";let a=84;do o.font=`bold ${a}px Georgia, serif`,a-=4;while(o.measureText(i).width>620&&a>20);o.fillText(i,320,58);let l=o.getImageData(0,0,640,110).data,c=[],h=t/640,u=new Ce(n);for(let d=2;d<110;d+=5)for(let f=2;f<640;f+=5)l[(d*640+f)*4+3]>130&&c.push({x:(f-320)*h,y:e-(d-55)*h,z:-6,col:u,size:s,seed:Math.random()});return c}var Mc=Array.from({length:30},(i,e)=>{let t=e/30*Math.PI*2,n=16*Math.sin(t)**3,s=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t),r=1-(e+.5)/30*2,o=Math.sqrt(1-r*r),a=e*2.399,l=new Je(rA,new St({map:Or[0].tex,color:14013909,side:Ut}));return l.visible=!1,tn.add(l),{i:e,m:l,heart:Ot(n*.29,11.2+s*.29,-6.2+e*.006),globe:Ot(Math.cos(a)*o*2.4,r*2.4,Math.sin(a)*o*2.4)}}),cA=Pp.create(pe("confetti"),{resize:!0});function ju(){Et={t:0,done:!1},fc=0,yc(),pe("tray").hidden=!0,lA=Xp("2027",18,8,15251530,.28).concat(Xp(`${ht.from} \u2764 ${ht.to}`,15.7,11,16758488,.28)),Object.assign(We,{x:-.3,z:1.5,y:0,yaw:Math.PI,walk:0}),Object.assign(yt,{x:.3,z:1.5,y:0,yaw:Math.PI,walk:0}),Mc.forEach(i=>{i.m.material.map=Or[i.i%zM()].tex,i.m.visible=!0}),document.body.classList.add("show"),pe("end").hidden=!0,Hi.show=!0}function VM(){Et=null,document.body.classList.remove("show"),pe("end").hidden=!0,pe("count").textContent="",pe("wishline").textContent="",Mc.forEach(i=>i.m.visible=!1),en=0,cA.reset(),as()}var pc=i=>(i=Math.min(Math.max(i,0),1),i*i*(3-2*i));function hA(i){Et.t+=i;let e=Math.ceil(mi-Et.t),t=pe("count"),n=e>0?String(e):Et.t<mi+5?"Happy New Year!":"";if(t.textContent!==n){if(e>0)Sound.tick();else if(n){Sound.midnight(),pe("wishline").textContent=ht.wish||xc[0],cA({particleCount:140,spread:100,origin:{y:.7},disableForReducedMotion:!0});for(let a=0;a<26;a++)Wu((Math.random()-.5)*26,.5+Math.random(),-14-Math.random()*8,!0)}t.textContent=n,t.className=e>0?"num":"wish",t.getAnimations().forEach(a=>a.cancel()),t.animate([{transform:"scale(1.7)",opacity:0},{transform:"scale(1)",opacity:1}],{duration:450,easing:"ease-out"})}if(Et.t>mi&&(fc-=i,fc<=0)){let a=Et.t<mi+1.5?4:1+(Math.random()<.35);for(let l=0;l<a;l++){let c=Math.PI*(1.12+Math.random()*.76);aA(Math.cos(c)*22,0,Math.sin(c)*22,9+Math.random()*12,1.25)}fc=.4+Math.random()*.4}Et.t>mi+7&&!Et.done&&(Et.done=!0,pe("end").hidden=!1);let s=pc(Et.t/3),r=pc((Et.t-mi)/2.6),o=Et.t*.7;for(let a of Mc){let l=a.globe.clone().applyAxisAngle(Ot(0,1,0),o).add(Ot(0,12,-8)),c=Or[a.i%8];a.m.position.set(c.x,1.5,c.z).lerp(l,s).lerp(a.heart,r),a.m.scale.setScalar(.6+.3*r)}if(Et.t>mi){let a=pc((Et.t-mi)/2.2);for(let l of lA){let c=(1-a)*(l.seed-.5)*14,h=a*(.95+.25*Math.sin(Vi*4+l.seed*20));Gn.push(l.x+c,l.y+c*.6,l.z,l.col.r*h,l.col.g*h,l.col.b*h,l.size)}}}var Zp=!1;setInterval(()=>{let i=new Date;!Zp&&zs&&!Et&&!at&&i.getMonth()===11&&i.getDate()===31&&i.getHours()===23&&i.getMinutes()===59&&i.getSeconds()>=48&&(Zp=!0,_c(),ju())},500);var Xu=0,Zu=0,en=0,Ac=0,zs=!1,oc=0,Vi=0,Fn=null,at=null,Bs=pe("joy"),uA=pe("knob");function dA(i){let e=Bs.getBoundingClientRect(),t=(i.clientX-e.left-e.width/2)/44,n=(i.clientY-e.top-e.height/2)/44,s=Math.hypot(t,n);s>1&&(t/=s,n/=s),Xu=t,Zu=n,uA.style.transform=`translate(${t*36}px,${n*36}px)`}function yc(){Xu=Zu=0,uA.style.transform=""}Bs.onpointerdown=i=>{Bs.setPointerCapture(i.pointerId),dA(i)};Bs.onpointermove=i=>{Bs.hasPointerCapture(i.pointerId)&&dA(i)};Bs.onpointerup=Bs.onpointercancel=yc;var Dr=null;Jn.onpointerdown=i=>{Dr=[i.pointerId,i.clientX],Jn.setPointerCapture(i.pointerId),pe("tray").hidden=!0};Jn.onpointermove=i=>{Dr&&Dr[0]===i.pointerId&&(en-=(i.clientX-Dr[1])*.007,Dr[1]=i.clientX)};Jn.onpointerup=Jn.onpointercancel=()=>{Dr=null};var gi={};addEventListener("keydown",i=>gi[i.key.toLowerCase()]=!0);addEventListener("keyup",i=>gi[i.key.toLowerCase()]=!1);var Yp,Fu,Hi={};function Nr(i,e){pe("say").innerHTML="<b></b><span></span>",pe("say").firstChild.textContent=i,pe("say").lastChild.textContent=e,pe("say").style.opacity=1,clearTimeout(Yp),Yp=setTimeout(()=>pe("say").style.opacity=0,4200)}function fA(){pe("title").textContent=ht.from&&ht.to?`${ht.from} \u2764 ${ht.to}`:"Island New Year 2027",pe("n1").textContent=ht.from,pe("n2").textContent=ht.to}function as(){let i=[["q1",Or.filter(e=>e.seen).length,8],["q2",["balloon","dance","sit"].filter(e=>Hi[e]).length,3],["q3",["letter","wish","lantern","crackers","show"].filter(e=>Hi[e]).length,5]];for(let[e,t,n]of i)pe(e).querySelector("em").textContent=`${t}/${n}`,pe(e).querySelector("i").style.width=t/n*100+"%"}var HM=()=>[...document.querySelectorAll(".sheet")].some(i=>!i.hidden);function mc(i){_c(),pe(i).hidden=!1,yc()}function _c(){document.querySelectorAll(".sheet").forEach(i=>i.hidden=!0),clearInterval(Fu)}document.querySelectorAll(".close").forEach(i=>i.onclick=_c);xc.forEach(i=>{let e=document.createElement("label"),t=document.createElement("input");t.type="radio",t.name="wish",t.value=i,e.append(t,i),pe("choices").append(e)});pe("choices").onchange=()=>pe("custom").value="";pe("custom").oninput=()=>document.querySelectorAll("input[name=wish]").forEach(i=>i.checked=!1);pe("pin").onclick=()=>{let i=pe("custom").value.trim()||document.querySelector("input[name=wish]:checked")?.value;if(!i){pe("custom").focus();return}ht.wish=i,Dn.setWish(i),Hi.wish=!0,as(),_c(),Sound.midnight(),Nr(ht.to,"Our wish is on the board now \u2728"),dispatchEvent(new CustomEvent("island:wish",{detail:{wish:i}}))};var Yu={clock:["\u{1F386}","Midnight beach show",ju],desk:["\u{1F48C}","Read the letter",()=>{Hi.letter=!0,as(),mc("letter");let i=RM(),e=0;pe("ltext").textContent="",Fu=setInterval(()=>{pe("ltext").textContent=i.slice(0,++e),e>=i.length&&clearInterval(Fu)},28)}],board:["\u{1F4DD}","Write a wish",()=>{mc("wishbox")}],balloon:["\u{1F388}","Fly the balloon",()=>ac("balloon")],dance:["\u{1F483}","Dance together",()=>ac("dance")],fire:["\u{1F525}","Sit by the fire",()=>ac("sit")],booth:["\u{1F4F8}","Take a photo",()=>ac("booth")]},WM=[...Object.entries($t).map(([i,e])=>({...e,kind:i})),...Or.map(i=>({x:i.x,z:i.z,frame:i}))];function jM(){let i=null,e=2.3;for(let t of WM){let n=Math.hypot(We.x-t.x,We.z-t.z);n<e&&(e=n,i=t)}if(i===Fn){pe("act").hidden=!Fn||!zs;return}if(Fn=i,pe("act").hidden=!Fn||!zs,Fn){let[t,n]=Fn.frame?["\u{1F5BC}\uFE0F","Look back at us"]:Yu[Fn.kind];pe("act").querySelector("b").textContent=t,pe("act").querySelector("span").textContent=n}}pe("act").onclick=()=>{Fn&&(Sound.chime(),Fn.frame?(Fn.frame.seen=!0,pe("vhint").hidden=!0,pe("vimg").src=Fn.frame.url,mc("viewer"),as()):Yu[Fn.kind][2]())};pe("mute").onclick=()=>{pe("mute").textContent=Sound.toggle()?"\u{1F507}":"\u{1F50A}"};pe("hq").onclick=()=>iA(Jo?0:1);pe("wave").onclick=()=>{Ac=2.2};pe("sky").onclick=()=>{let i=Math.sin(We.yaw),e=Math.cos(We.yaw);Wu((We.x+yt.x)/2+i*.9,.7,(We.z+yt.z)/2+e*.9,!0),Hi.lantern||Nr(ht.to,"Make a wish before it flies away!"),Hi.lantern=!0,as(),Sound.chime()};pe("boom").onclick=()=>{pe("tray").hidden=!pe("tray").hidden};pe("tray").querySelectorAll("button").forEach(i=>i.onclick=()=>GM(i.dataset.k));pe("again").onclick=ju;pe("back").onclick=VM;var Qu=!1;pe("shot").onclick=()=>{Qu=!0};function XM(){Qu=!1;let i=document.createElement("canvas");i.width=Jn.width,i.height=Jn.height;let e=i.getContext("2d");e.drawImage(Jn,0,0);let t=Math.min(i.width,i.height)/22;e.textAlign="center",e.fillStyle="#ffe6a8",e.shadowColor="#000",e.shadowBlur=12,e.font=`bold ${t*1.4}px Georgia, serif`,e.fillText("Happy New Year 2027",i.width/2,i.height-t*2.4),e.font=`bold ${t}px Georgia, serif`,e.fillText(`${ht.from} \u2764 ${ht.to}`,i.width/2,i.height-t),pe("vimg").src=i.toDataURL("image/jpeg",.9),pe("vhint").hidden=!1,mc("viewer")}var Qp={balloon:["to","We're flying! Don't let go of my hand."],dance:["from","One dance for every month we had."],sit:["to","Stay here with me a little longer."],booth:["from","Smile! This one is for 2027."]},ZM={balloon:"Get off",dance:"Stop dancing",sit:"Stand up",booth:"Leave the booth"};function ac(i){at={type:i,t:0},i!=="booth"&&(Hi[i]=!0),yc(),en=0,pe("tray").hidden=!0,document.body.classList.add("ride"),pe("stop").hidden=!1,pe("stop").textContent=ZM[i],Nr(ht[Qp[i][0]],Qp[i][1]),as()}function YM(){let i=$t[at.type==="sit"?"fire":at.type],e={balloon:2.4,sit:1,dance:0,booth:1}[at.type];Object.assign(We,{x:i.x-.3,y:0,z:i.z+e,walk:0}),Object.assign(yt,{x:i.x+.3,y:0,z:i.z+e,walk:0}),qn.position.set($t.balloon.x,.12,$t.balloon.z),at=null,en=0,document.body.classList.remove("ride"),pe("stop").hidden=!0}pe("stop").onclick=YM;function QM(i){at.t+=i;let e=at.t;if(at.type==="balloon"){let t=pc(e/8),n=Math.max(0,e-4)*.13,s=$t.balloon;qn.position.set(s.x*Math.cos(n)-s.z*Math.sin(n),.12+t*10+Math.sin(e*1.2)*.18*t,s.x*Math.sin(n)+s.z*Math.cos(n));let r=qn.position;Object.assign(We,{x:r.x-.32,y:r.y+.06,z:r.z,yaw:en}),Object.assign(yt,{x:r.x+.32,y:r.y+.06,z:r.z,yaw:en})}else if(at.type==="dance"){let t=e*.9,n=$t.dance;for(let[s,r]of[[We,1],[yt,-1]])Object.assign(s,{x:n.x+Math.cos(t)*.36*r,y:.08,z:n.z+Math.sin(t)*.36*r,yaw:Math.atan2(-Math.cos(t)*r,-Math.sin(t)*r)})}else if(at.type==="sit"){let t=$t.fire;Object.assign(We,{x:t.x+.33,y:-.01,z:t.z+.02,yaw:Math.PI}),Object.assign(yt,{x:t.x-.33,y:-.01,z:t.z+.02,yaw:Math.PI})}else{let t=$t.booth;Object.assign(We,{x:t.x+.3,y:0,z:t.z,yaw:0}),Object.assign(yt,{x:t.x-.3,y:0,z:t.z,yaw:0})}We.walk=yt.walk=0}function qp(i){for(let[t,n,s]of Dn.solids){let r=i.x-t,o=i.z-n,a=Math.hypot(r,o);a<s+.3&&a>0&&(i.x=t+r/a*(s+.3),i.z=n+o/a*(s+.3))}let e=Math.hypot(i.x,i.z);e>20.8&&(i.x*=20.8/e,i.z*=20.8/e)}var zu=(i,e,t)=>i+Math.atan2(Math.sin(e-i),Math.cos(e-i))*Math.min(t,1);function qM(i){let e=Xu+(gi.d||gi.arrowright?1:0)-(gi.a||gi.arrowleft?1:0),t=Zu+(gi.s||gi.arrowdown?1:0)-(gi.w||gi.arrowup?1:0),n=Math.hypot(e,t);if(n>1&&(e/=n,t/=n,n=1),(!zs||HM())&&(n=0),n>.12){let h=Math.sin(en),u=Math.cos(en),d=e*u+t*h,f=-e*h+t*u;We.x+=d*2.9*i,We.z+=f*2.9*i,qp(We),We.yaw=zu(We.yaw,Math.atan2(d,f),10*i),en=zu(en,Math.atan2(-d,-f),Math.max(0,-t)*i*.8)}We.walk+=((n>.12?1:0)-We.walk)*Math.min(1,i*9);let s=We.x-Math.cos(We.yaw)*.6,r=We.z+Math.sin(We.yaw)*.6,o=s-yt.x,a=r-yt.z,l=Math.hypot(o,a),c=l>.05;if(l>3)yt.x=s,yt.z=r;else if(c){let h=Math.min(l,(l>.9?4.5:3)*i);yt.x+=o/l*h,yt.z+=a/l*h,qp(yt)}yt.yaw=zu(yt.yaw,c&&l>.4?Math.atan2(o,a):We.yaw,9*i),yt.walk+=((c&&l>.1?1:0)-yt.walk)*Math.min(1,i*9),oc===0&&We.z<9&&zs&&(oc=1,Nr(ht.to,"It's so beautiful here!")),oc===1&&We.z<-2&&(oc=2,Nr(ht.from,"At midnight the whole beach lights up. Come to the clock."))}var Jp=Ot(0,3,22),Kp=Ot(0,1,14);function JM(i){let e=bn.aspect<1,t=Ot(),n=Ot();if(Et){let r=Math.tan(bn.fov*Math.PI/360),o=Math.max(10.6/r,6.6/(r*bn.aspect));t.set(Math.sin(Et.t*.15)*1.5,4.2,-6+o),n.set(0,10,-7)}else if(at)if(at.type==="balloon"){let r=qn.position,o=e?12:9.5;t.set(r.x+Math.sin(en)*o,r.y+3.2,r.z+Math.cos(en)*o),n.set(r.x,r.y+2.2,r.z)}else{let r=$t[at.type==="sit"?"fire":at.type],o=en+(at.type==="sit"?-.55:at.type==="dance"?Math.sin(at.t*.2)*.25:0),a=at.type==="booth"?e?5.6:4.4:at.type==="sit"?3.6:4.4;t.set(r.x+Math.sin(o)*a,at.type==="booth"?1.7:2.3,r.z+Math.cos(o)*a),n.set(r.x,at.type==="booth"?1.35:.9,r.z-(at.type==="sit"?.7:0))}else{let r=e?6.6:5.6;t.set(We.x+Math.sin(en)*r,2.7,We.z+Math.cos(en)*r),n.set(We.x-Math.sin(en)*2.2,1.35,We.z-Math.cos(en)*2.2)}let s=1-Math.exp(-i*(Et?2:at?3.5:12));Jp.lerp(t,s),Kp.lerp(n,s),bn.position.copy(Jp),bn.lookAt(Kp)}var mt=pe("map").getContext("2d"),$p=0;function KM(){let i=2.391304347826087,e=(s,r)=>[55+s*i,55+r*i];mt.clearRect(0,0,110,110),mt.fillStyle="#1b2a63",mt.fillRect(0,0,110,110),mt.fillStyle="#d9bd8b",mt.beginPath(),mt.arc(55,55,22*i,0,7),mt.fill(),mt.fillStyle="#4f8f52",mt.beginPath(),mt.arc(...e(0,-2),17*i,0,7),mt.fill(),mt.font="11px sans-serif",mt.textAlign="center",mt.textBaseline="middle";for(let[s,r]of Object.entries($t))mt.fillText(Yu[s][0],...e(r.x,r.z));let[t,n]=e(We.x,We.z);mt.save(),mt.translate(t,n),mt.rotate(Math.PI-We.yaw),mt.fillStyle="#ff4d5e",mt.strokeStyle="#fff",mt.beginPath(),mt.moveTo(0,-7),mt.lineTo(5,5),mt.lineTo(-5,5),mt.closePath(),mt.fill(),mt.stroke(),mt.restore()}var lc=Ot();function eA(i,e,t,n){lc.set(e,t,n).project(bn);let s=lc.z<1;i.style.visibility=s?"visible":"hidden",s&&(i.style.left=(lc.x*.5+.5)*innerWidth+"px",i.style.top=(.5-lc.y*.5)*innerHeight+"px")}var tA=performance.now(),cc=0,$M=0;function pA(i){let e=(i-tA)/1e3,t=Math.min(e,.05);tA=i,Vi+=t,Jo&&zs&&!DM.has("hq")&&++$M>40&&(cc=e>.045?cc+1:Math.max(0,cc-1),cc>45&&iA(0)),NM(),Gn.clear(),Et?hA(t):at?QM(t):qM(t),jM(),Ac=Math.max(0,Ac-t);for(let[o,a,l]of[[We,ku,0],[yt,Vu,1]]){let c=Math.hypot(We.x-yt.x,We.z-yt.z)<.85,h=at?.type==="sit"?"sit":at?.type==="dance"?"dance":"stand";a.root.position.set(o.x,o.y+.02,o.z),a.root.rotation.y=o.yaw,Cp(a,t,Vi,{walk:o.walk,mode:h,holdSide:c?l:-1,wave:Ac})}kM(t);for(let o=os.length-1;o>=0;o--){let a=os[o],l=a.m.position;if(a.age+=t,l.y+=a.v*t,l.x+=Math.sin(Vi*.6+a.seed)*t*.2,l.z-=(a.mine?.25:0)*t,l.y>34){if(a.mine){tn.remove(a.m),os.splice(o,1);continue}oA(a),l.y=1}Gn.push(l.x,l.y+.25,l.z,.5,.26,.08,1.5)}let n=.85+.15*Math.sin(Vi*13)*Math.sin(Vi*7.3);Dn.fireLight.intensity=14*n;let s=Dn.fire;for(let o=0;o<14;o++){let a=(Vi*.8+o/14)%1;Gn.push(s.x+Math.sin(o*9+Vi*3)*.17*(1-a),.25+a*1.1,s.z+Math.cos(o*5)*.15*(1-a),1.6*(1-a),.7*(1-a)**2,.1*(1-a),.55*(1-a)+.12)}if(at&&(at.type==="dance"||at.type==="sit")){let o=at.type==="dance"?$t.dance:$t.fire;for(let a=0;a<46;a++){let l=(at.t*.25+a/46)%1,c=a*2.399+at.t*.5,h=Math.sin(l*Math.PI),u=a%2===0;Gn.push(o.x+Math.cos(c)*1.05,.2+l*2.8,o.z+Math.sin(c)*1.05,(u?1.3:.4)*h,.45*h,(u?.8:1.4)*h,.2)}}Gn.done(),Dn.arch.visible=!Et,Dn.sea.uniforms.t.value=Vi;let r=Et?Math.min(Et.t,mi)-mi:-900;Dn.hands[0].rotation.z=-((r/43200+1)%1)*Math.PI*2,Dn.hands[1].rotation.z=-((r/3600+1)%1)*Math.PI*2,JM(t),Mc.forEach(o=>o.m.visible&&o.m.lookAt(bn.position.x,o.m.position.y,bn.position.z)),Jo?Lr.render():vi.render(tn,bn),Qu&&XM(),eA(pe("n1"),We.x,We.y+1.85,We.z),eA(pe("n2"),yt.x,yt.y+1.85,yt.z),($p-=t)<=0&&($p=.12,KM()),requestAnimationFrame(pA)}window.Island={load(i={}){for(let e of["from","to","letter","wish"])typeof i[e]=="string"&&(ht[e]=i[e]);Array.isArray(i.photos)&&(ht.photos=i.photos.slice(0,8),Or.forEach(e=>sA(e,ht.photos[e.i]))),fA(),Dn.setWish(ht.wish||xc[0])}};var Rr=8,AA=pe("setup"),Yo=pe("go"),gc=pe("sphotos"),qo={sfrom:i=>i.trim()?"":"Please enter your name.",sto:i=>i.trim()?"":"Please enter their name.",sletter:i=>i.trim()?"":"Please write a letter."};function vc(i,e){let t=AA.querySelector(`.err[data-for="${i}"]`);t&&(t.textContent=e||""),pe(i).setAttribute("aria-invalid",e?"true":"false"),pe(i).closest(".fld").classList.toggle("bad",!!e)}function ey(i){return i.length?i.length>Rr?`Please choose up to ${Rr} photos (you picked ${i.length}).`:i.some(e=>!/^image\//.test(e.type))?"Please choose image files only.":"":"Please add at least one photo."}function ty(i){return new Promise(e=>{let t=URL.createObjectURL(i),n=new Image;n.onload=()=>{e(Hu(n,0).toDataURL("image/jpeg",.82)),URL.revokeObjectURL(t)},n.onerror=()=>{URL.revokeObjectURL(t),e("")},n.src=t})}var Bu=[];gc.onchange=()=>{Bu.forEach(URL.revokeObjectURL),Bu=[];let i=[...gc.files],e=i.filter(t=>/^image\//.test(t.type)).slice(0,Rr).map(t=>{let n=URL.createObjectURL(t);Bu.push(n);let s=new Image;return s.src=n,s.alt="",s});pe("sthumbs").replaceChildren(...e),pe("scount").textContent=i.length?i.length>Rr?`${i.length} selected (max ${Rr})`:`${i.length} of ${Rr} photos`:"1\u20138 photos",vc("sphotos","")};for(let i in qo)pe(i).oninput=()=>{pe(i).getAttribute("aria-invalid")==="true"&&vc(i,qo[i](pe(i).value))};AA.onsubmit=async i=>{if(i.preventDefault(),Yo.disabled)return;let e=pe("sfrom").value.trim(),t=pe("sto").value.trim(),n=pe("sletter").value.trim(),s=[...gc.files],r=[];for(let[l,c]of[["sfrom",qo.sfrom(e)],["sto",qo.sto(t)],["sletter",qo.sletter(n)],["sphotos",ey(s)]])vc(l,c),c&&r.push(l);if(r.length){pe(r[0]).focus();return}Sound.start(),Yo.disabled=!0,Yo.textContent="Opening the island\u2026";let o=(await Promise.all(s.map(ty))).filter(Boolean);if(o.length!==s.length){vc("sphotos","Some photos could not be read. Please choose JPG or PNG photos."),Yo.disabled=!1,Yo.textContent="Enter the island",gc.focus();return}let a={from:e,to:t,letter:n,wish:ht.wish,photos:o};window.Island.load(a);try{localStorage.setItem("islandWish",JSON.stringify(a))}catch{}pe("start").remove(),zs=!0,document.body.classList.add("on"),Nr(ht.from,`It's the last night of 2026, ${ht.to}. I saved it for us.`)};pe("sfrom").value=ht.from;pe("sto").value=ht.to;pe("sletter").value=ht.letter;window.__island={me:We,her:yt,get ride(){return at},get show(){return Et},updateShow:hA,live:Gn};fA();Dn.setWish(ht.wish||xc[0]);as();pe("loading").remove();requestAnimationFrame(pA)});ny();})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
