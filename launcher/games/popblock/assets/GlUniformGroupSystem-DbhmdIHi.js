import{E as D,h as F,u as L,o as g,c as I,d as R,w as T}from"./CanvasPool-BGiANamF.js";import{c as N,a as O,U as G,B as E,b as d}from"./BufferResource-Dxvgy81O.js";const P={f32:4,i32:4,"vec2<f32>":8,"vec3<f32>":12,"vec4<f32>":16,"vec2<i32>":8,"vec3<i32>":12,"vec4<i32>":16,u32:4,"vec2<u32>":8,"vec3<u32>":12,"vec4<u32>":16,"mat2x2<f32>":16*2,"mat3x3<f32>":16*3,"mat4x4<f32>":16*4};function B(t){const e=t.map(a=>({data:a,offset:0,size:0})),r=16;let n=0,o=0;for(let a=0;a<e.length;a++){const i=e[a];if(n=P[i.data.type],!n)throw new Error(`Unknown type ${i.data.type}`);i.data.size>1&&(n=Math.max(n,r)*i.data.size);const s=n===12?16:n;i.size=n;const c=o%r;c>0&&r-c<s?o+=(r-c)%16:o+=(n-c%n)%n,i.offset=o,o+=n}return o=Math.ceil(o/16)*16,{uboElements:e,size:o}}function k(t,e){const r=Math.max(P[t.data.type]/16,1),n=t.data.value.length/t.data.size,o=(4-n%4)%4,a=t.data.type.indexOf("i32")>=0?"dataInt32":"data";return`
        v = uv.${t.data.name};
        offset += ${e};

        arrayOffset = offset;

        t = 0;

        for(var i=0; i < ${t.data.size*r}; i++)
        {
            for(var j = 0; j < ${n}; j++)
            {
                ${a}[arrayOffset++] = v[t++];
            }
            ${o!==0?`arrayOffset += ${o};`:""}
        }
    `}function C(t){return N(t,O,k)}class M extends G{constructor(){super({createUboElements:B,generateUboSync:C})}}M.extension={type:[D.WebGLSystem],name:"ubo"};class w extends F{constructor(e,r){super(),this._resourceType="textureView",this._resourceId=L("resource"),this.source=e,this.viewDescriptor=r,this._onChange=this._onChange.bind(this),this._onDestroy=this._onDestroy.bind(this),this.source.on("change",this._onChange),this.source.on("destroy",this._onDestroy)}_onChange(){this.emit("change",this)}_onDestroy(){this.destroy()}get destroyed(){return this.source.destroyed}destroy(){this.source&&(this.source.off("change",this._onChange),this.source.off("destroy",this._onDestroy)),this.emit("destroy",this),this.removeAllListeners()}}function $(t){const e={};for(const r in t)e[t[r]]=r;return e}function V(t,e){const r=[],n=[`
        var g = s.groups;
        var sS = r.shader;
        var p = s.glProgram;
        var ugS = r.uniformGroup;
        var resources;
    `];let o=!1,a=0;const i=e._getProgramData(t.glProgram);for(const c in t.groups){const v=t.groups[c],u=v.layout?$(v.layout):t._uniformBindMap[c];r.push(`
            resources = g[${c}].resources;
        `);for(const f in v.resources){const l=v.resources[f];if(l instanceof g&&!l.ubo)r.push(`
                    ugS.updateUniformGroup(resources[${f}], p, sD);
                `);else if(l instanceof g||l instanceof E){const m=u[Number(f)];t.glProgram._uniformBlockData[m]&&r.push(`
                        sS.bindUniformBlock(
                            resources[${f}],
                            '${m}'
                        );
                    `)}else if(l instanceof I||l instanceof w){const m=u[Number(f)],h=i.uniformData[m];h&&(o||(o=!0,n.push(`
                        var tS = r.texture;
                        `)),e._gl.uniform1i(h.location,a),r.push(`
                        tS.bind(resources[${f}], ${a});
                    `),a++)}}}const s=[...n,...r].join(`
`);return new Function("r","s","sD",s)}class H{constructor(e,r){this.program=e,this.uniformData=r,this.uniformGroups={},this.uniformDirtyGroups={}}destroy(){this.uniformData=null,this.uniformGroups=null,this.uniformDirtyGroups=null,this.program=null}}function b(t,e,r){const n=t.createShader(e);return t.shaderSource(n,r),t.compileShader(n),n}function S(t){const e=new Array(t);for(let r=0;r<e.length;r++)e[r]=!1;return e}function U(t,e){switch(t){case"float":return 0;case"vec2":return new Float32Array(2*e);case"vec3":return new Float32Array(3*e);case"vec4":return new Float32Array(4*e);case"int":case"uint":case"sampler2D":case"sampler2DArray":case"sampler3D":return 0;case"ivec2":return new Int32Array(2*e);case"ivec3":return new Int32Array(3*e);case"ivec4":return new Int32Array(4*e);case"uvec2":return new Uint32Array(2*e);case"uvec3":return new Uint32Array(3*e);case"uvec4":return new Uint32Array(4*e);case"bool":return!1;case"bvec2":return S(2*e);case"bvec3":return S(3*e);case"bvec4":return S(4*e);case"mat2":return new Float32Array([1,0,0,1]);case"mat3":return new Float32Array([1,0,0,0,1,0,0,0,1]);case"mat4":return new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1])}return null}let _=null;const p={FLOAT:"float",FLOAT_VEC2:"vec2",FLOAT_VEC3:"vec3",FLOAT_VEC4:"vec4",INT:"int",INT_VEC2:"ivec2",INT_VEC3:"ivec3",INT_VEC4:"ivec4",UNSIGNED_INT:"uint",UNSIGNED_INT_VEC2:"uvec2",UNSIGNED_INT_VEC3:"uvec3",UNSIGNED_INT_VEC4:"uvec4",BOOL:"bool",BOOL_VEC2:"bvec2",BOOL_VEC3:"bvec3",BOOL_VEC4:"bvec4",FLOAT_MAT2:"mat2",FLOAT_MAT3:"mat3",FLOAT_MAT4:"mat4",SAMPLER_2D:"sampler2D",INT_SAMPLER_2D:"sampler2D",UNSIGNED_INT_SAMPLER_2D:"sampler2D",SAMPLER_2D_SHADOW:"sampler2DShadow",SAMPLER_CUBE:"samplerCube",INT_SAMPLER_CUBE:"samplerCube",UNSIGNED_INT_SAMPLER_CUBE:"samplerCube",SAMPLER_CUBE_SHADOW:"samplerCubeShadow",SAMPLER_2D_ARRAY:"sampler2DArray",INT_SAMPLER_2D_ARRAY:"sampler2DArray",UNSIGNED_INT_SAMPLER_2D_ARRAY:"sampler2DArray",SAMPLER_2D_ARRAY_SHADOW:"sampler2DArrayShadow",SAMPLER_3D:"sampler3D",INT_SAMPLER_3D:"sampler3D",UNSIGNED_INT_SAMPLER_3D:"sampler3D"},j={float:"float32",vec2:"float32x2",vec3:"float32x3",vec4:"float32x4",int:"sint32",ivec2:"sint32x2",ivec3:"sint32x3",ivec4:"sint32x4",uint:"uint32",uvec2:"uint32x2",uvec3:"uint32x3",uvec4:"uint32x4",bool:"uint32",bvec2:"uint32x2",bvec3:"uint32x3",bvec4:"uint32x4"};function x(t,e){if(!_){const r=Object.keys(p);_={};for(let n=0;n<r.length;++n){const o=r[n];_[t[o]]=p[o]}}return _[e]}function W(t,e){const r=x(t,e);return j[r]||"float32"}function z(t,e,r=!1){const n={},o=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<o;i++){const s=e.getActiveAttrib(t,i);if(s.name.startsWith("gl_"))continue;const c=W(e,s.type);n[s.name]={location:0,format:c,stride:R(c).stride,offset:0,instance:!1,start:0}}const a=Object.keys(n);if(r){a.sort((i,s)=>i>s?1:-1);for(let i=0;i<a.length;i++)n[a[i]].location=i,e.bindAttribLocation(t,i,a[i]);e.linkProgram(t)}else for(let i=0;i<a.length;i++)n[a[i]].location=e.getAttribLocation(t,a[i]);return n}function Y(t,e,r=0){if(!e.ACTIVE_UNIFORM_BLOCKS)return{};const n={},o=e.getProgramParameter(t,e.ACTIVE_UNIFORM_BLOCKS);for(let a=0;a<o;a++){const i=e.getActiveUniformBlockName(t,a),s=e.getUniformBlockIndex(t,i),c=e.getActiveUniformBlockParameter(t,a,e.UNIFORM_BLOCK_DATA_SIZE);n[i]={name:i,index:s,binding:s+r,size:c}}return n}function K(t,e){const r={},n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;o++){const a=e.getActiveUniform(t,o),i=a.name.replace(/\[.*?\]$/,""),s=!!a.name.match(/\[.*?\]$/),c=x(e,a.type);r[i]={name:i,index:o,type:c,size:a.size,isArray:s,value:U(c,a.size)}}return r}function A(t,e){const r=t.getShaderSource(e);if(r===null){console.error("PixiJS Error: Could not retrieve shader source (WebGL context may be lost).");return}const n=r.split(`
`).map((u,f)=>`${f}: ${u}`),o=t.getShaderInfoLog(e)??"",a=o.split(`
`),i={},s=a.map(u=>parseFloat(u.replace(/^ERROR\: 0\:([\d]+)\:.*$/,"$1"))).filter(u=>u&&!i[u]?(i[u]=!0,!0):!1),c=[""];s.forEach(u=>{n[u-1]=`%c${n[u-1]}%c`,c.push("background: #FF0000; color:#FFFFFF; font-size: 10px","font-size: 10px")});const v=n.join(`
`);c[0]=v,console.error(o),console.groupCollapsed("click to view full shader code"),console.warn(...c),console.groupEnd()}function J(t,e,r,n){t.getProgramParameter(e,t.LINK_STATUS)||(t.getShaderParameter(r,t.COMPILE_STATUS)||A(t,r),t.getShaderParameter(n,t.COMPILE_STATUS)||A(t,n),console.error("PixiJS Error: Could not initialize shader."),t.getProgramInfoLog(e)!==""&&console.warn("PixiJS Warning: gl.getProgramInfoLog()",t.getProgramInfoLog(e)))}function X(t,e){const r=b(t,t.VERTEX_SHADER,e.vertex),n=b(t,t.FRAGMENT_SHADER,e.fragment),o=t.createProgram();t.attachShader(o,r),t.attachShader(o,n);const a=e.transformFeedbackVaryings;a&&(typeof t.transformFeedbackVaryings!="function"?T("TransformFeedback is not supported but TransformFeedbackVaryings are given."):t.transformFeedbackVaryings(o,a.names,a.bufferMode==="separate"?t.SEPARATE_ATTRIBS:t.INTERLEAVED_ATTRIBS)),t.linkProgram(o),t.getProgramParameter(o,t.LINK_STATUS)||J(t,o,r,n),e._attributeData=z(o,t,!/^[ \t]*#[ \t]*version[ \t]+300[ \t]+es[ \t]*$/m.test(e.vertex)),e._uniformData=K(o,t),e._uniformBlockData=Y(o,t,a?1:0);for(const c in e._uniformBlockData){const{index:v,binding:u}=e._uniformBlockData[c];t.uniformBlockBinding(o,v,u)}t.deleteShader(r),t.deleteShader(n);const i={};for(const c in e._uniformData){const v=e._uniformData[c];i[c]={location:t.getUniformLocation(o,c),value:U(v.type,v.size)}}return new H(o,i)}const y={textureCount:0};class Z{constructor(e){this._activeProgram=null,this._programDataHash=Object.create(null),this._shaderSyncFunctions=Object.create(null),this._renderer=e}contextChange(e){this._gl=e,this._programDataHash=Object.create(null),this._shaderSyncFunctions=Object.create(null),this._activeProgram=null}bind(e,r){if(this._setProgram(e.glProgram),r)return;y.textureCount=0;let n=this._shaderSyncFunctions[e.glProgram._key];n||(n=this._shaderSyncFunctions[e.glProgram._key]=this._generateShaderSync(e,this)),n(this._renderer,e,y)}updateUniformGroup(e){this._renderer.uniformGroup.updateUniformGroup(e,this._activeProgram,y)}bindUniformBlock(e,r){const n=this._renderer.buffer,{binding:o}=this._activeProgram._uniformBlockData[r],a=e._bufferResource;a||this._renderer.ubo.updateUniformGroup(e);const i=n.updateBuffer(e.buffer);if(!a){n.bindBufferBase(i,o);return}const{offset:s,size:c}=e;if(s===0&&(c===void 0||c===i.byteLength)){n.bindBufferBase(i,o);return}const v=this._renderer.limits.minUniformBufferOffsetAlignment;s%v!==0&&T(`[GlShaderSystem] uniform block "${r}" has a BufferResource offset of ${s}, which is not a multiple of renderer.limits.minUniformBufferOffsetAlignment (${v}). WebGL will not bind it.`),n.bindBufferRange(i,o,s,c)}_setProgram(e){if(this._activeProgram===e)return;this._activeProgram=e;const r=this._getProgramData(e);this._gl.useProgram(r.program),this._renderer.renderTarget.adaptor.setFragmentOutputs(e)}_getProgramData(e){return this._programDataHash[e._key]||this._createProgramData(e)}_createProgramData(e){const r=e._key;return this._programDataHash[r]=X(this._gl,e),this._programDataHash[r]}destroy(){for(const e of Object.keys(this._programDataHash))this._programDataHash[e].destroy();this._programDataHash=null,this._shaderSyncFunctions=null,this._activeProgram=null,this._renderer=null,this._gl=null}_generateShaderSync(e,r){return V(e,r)}resetState(){this._activeProgram=null}}Z.extension={type:[D.WebGLSystem],name:"shader"};const q={f32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1f(location, v);
        }`,"vec2<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2f(location, v[0], v[1]);
        }`,"vec3<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3f(location, v[0], v[1], v[2]);
        }`,"vec4<f32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4f(location, v[0], v[1], v[2], v[3]);
        }`,i32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,"vec2<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,"vec3<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,"vec4<i32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,u32:`if (cv !== v) {
            cu.value = v;
            gl.uniform1ui(location, v);
        }`,"vec2<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2ui(location, v[0], v[1]);
        }`,"vec3<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3ui(location, v[0], v[1], v[2]);
        }`,"vec4<u32>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4ui(location, v[0], v[1], v[2], v[3]);
        }`,bool:`if (cv !== v) {
            cu.value = v;
            gl.uniform1i(location, v);
        }`,"vec2<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1]) {
            cv[0] = v[0];
            cv[1] = v[1];
            gl.uniform2i(location, v[0], v[1]);
        }`,"vec3<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            gl.uniform3i(location, v[0], v[1], v[2]);
        }`,"vec4<bool>":`if (cv[0] !== v[0] || cv[1] !== v[1] || cv[2] !== v[2] || cv[3] !== v[3]) {
            cv[0] = v[0];
            cv[1] = v[1];
            cv[2] = v[2];
            cv[3] = v[3];
            gl.uniform4i(location, v[0], v[1], v[2], v[3]);
        }`,"mat2x2<f32>":"gl.uniformMatrix2fv(location, false, v);","mat3x3<f32>":"gl.uniformMatrix3fv(location, false, v);","mat4x4<f32>":"gl.uniformMatrix4fv(location, false, v);"},Q={f32:"gl.uniform1fv(location, v);","vec2<f32>":"gl.uniform2fv(location, v);","vec3<f32>":"gl.uniform3fv(location, v);","vec4<f32>":"gl.uniform4fv(location, v);","mat2x2<f32>":"gl.uniformMatrix2fv(location, false, v);","mat3x3<f32>":"gl.uniformMatrix3fv(location, false, v);","mat4x4<f32>":"gl.uniformMatrix4fv(location, false, v);",i32:"gl.uniform1iv(location, v);","vec2<i32>":"gl.uniform2iv(location, v);","vec3<i32>":"gl.uniform3iv(location, v);","vec4<i32>":"gl.uniform4iv(location, v);",u32:"gl.uniform1iv(location, v);","vec2<u32>":"gl.uniform2iv(location, v);","vec3<u32>":"gl.uniform3iv(location, v);","vec4<u32>":"gl.uniform4iv(location, v);",bool:"gl.uniform1iv(location, v);","vec2<bool>":"gl.uniform2iv(location, v);","vec3<bool>":"gl.uniform3iv(location, v);","vec4<bool>":"gl.uniform4iv(location, v);"};function ee(t,e){const r=[`
        var v = null;
        var cv = null;
        var cu = null;
        var t = 0;
        var gl = renderer.gl;
        var name = null;
    `];for(const n in t.uniforms){if(!e[n]){t.uniforms[n]instanceof g?t.uniforms[n].ubo?r.push(`
                        renderer.shader.bindUniformBlock(uv.${n}, "${n}");
                    `):r.push(`
                        renderer.shader.updateUniformGroup(uv.${n});
                    `):t.uniforms[n]instanceof E&&r.push(`
                        renderer.shader.bindBufferResource(uv.${n}, "${n}");
                    `);continue}const o=t.uniformStructures[n];let a=!1;for(let i=0;i<d.length;i++){const s=d[i];if(o.type===s.type&&s.test(o)){r.push(`name = "${n}";`,d[i].uniform),a=!0;break}}if(!a){const s=(o.size===1?q:Q)[o.type].replace("location",`ud["${n}"].location`);r.push(`
            cu = ud["${n}"];
            cv = cu.value;
            v = uv["${n}"];
            ${s};`)}}return new Function("ud","uv","renderer","syncData",r.join(`
`))}class te{constructor(e){this._cache={},this._uniformGroupSyncHash={},this._renderer=e,this.gl=null,this._cache={}}contextChange(e){this.gl=e}updateUniformGroup(e,r,n){const o=this._renderer.shader._getProgramData(r);(!e.isStatic||e._dirtyId!==o.uniformDirtyGroups[e.uid])&&(o.uniformDirtyGroups[e.uid]=e._dirtyId,this._getUniformSyncFunction(e,r)(o.uniformData,e.uniforms,this._renderer,n))}_getUniformSyncFunction(e,r){return this._uniformGroupSyncHash[e._signature]?.[r._key]||this._createUniformSyncFunction(e,r)}_createUniformSyncFunction(e,r){const n=this._uniformGroupSyncHash[e._signature]||(this._uniformGroupSyncHash[e._signature]={}),o=this._getSignature(e,r._uniformData,"u");return this._cache[o]||(this._cache[o]=this._generateUniformsSync(e,r._uniformData)),n[r._key]=this._cache[o],n[r._key]}_generateUniformsSync(e,r){return ee(e,r)}_getSignature(e,r,n){const o=e.uniforms,a=[`${n}-`];for(const i in o)a.push(i),r[i]&&a.push(r[i].type);return a.join("-")}destroy(){this._renderer=null,this._cache=null}}te.extension={type:[D.WebGLSystem],name:"uniformGroup"};export{M as G,w as T,P as W,te as a,Z as b};
