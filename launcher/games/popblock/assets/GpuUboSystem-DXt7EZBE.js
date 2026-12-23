import{E as z}from"./CanvasPool-BGiANamF.js";import{c as r,u as g,U as c}from"./BufferResource-Dxvgy81O.js";const f={i32:{align:4,size:4},u32:{align:4,size:4},f32:{align:4,size:4},f16:{align:2,size:2},"vec2<i32>":{align:8,size:8},"vec2<u32>":{align:8,size:8},"vec2<f32>":{align:8,size:8},"vec2<f16>":{align:4,size:4},"vec3<i32>":{align:16,size:12},"vec3<u32>":{align:16,size:12},"vec3<f32>":{align:16,size:12},"vec3<f16>":{align:8,size:6},"vec4<i32>":{align:16,size:16},"vec4<u32>":{align:16,size:16},"vec4<f32>":{align:16,size:16},"vec4<f16>":{align:8,size:8},"mat2x2<f32>":{align:8,size:16},"mat2x2<f16>":{align:4,size:8},"mat3x2<f32>":{align:8,size:24},"mat3x2<f16>":{align:4,size:12},"mat4x2<f32>":{align:8,size:32},"mat4x2<f16>":{align:4,size:16},"mat2x3<f32>":{align:16,size:32},"mat2x3<f16>":{align:8,size:16},"mat3x3<f32>":{align:16,size:48},"mat3x3<f16>":{align:8,size:24},"mat4x3<f32>":{align:16,size:64},"mat4x3<f16>":{align:8,size:32},"mat2x4<f32>":{align:16,size:32},"mat2x4<f16>":{align:8,size:16},"mat3x4<f32>":{align:16,size:48},"mat3x4<f16>":{align:8,size:24},"mat4x4<f32>":{align:16,size:64},"mat4x4<f16>":{align:8,size:32}};function o(i){const n=i.map(t=>({data:t,offset:0,size:0}));let e=0;for(let t=0;t<n.length;t++){const a=n[t];let s=f[a.data.type].size;const l=f[a.data.type].align;if(!f[a.data.type])throw new Error(`[Pixi.js] WebGPU UniformBuffer: Unknown type ${a.data.type}`);a.data.size>1&&(s=Math.max(s,l)*a.data.size),e=Math.ceil(e/l)*l,a.size=s,a.offset=e,e+=s}return e=Math.ceil(e/16)*16,{uboElements:n,size:e}}function m(i,n){const{size:e,align:t}=f[i.data.type],a=(Math.max(e,t)-e)/4,s=i.data.type.indexOf("i32")>=0?"dataInt32":"data";return`
         v = uv.${i.data.name};
         ${n!==0?`offset += ${n};`:""}

         arrayOffset = offset;

         t = 0;

         for(var i=0; i < ${i.data.size}; i++)
         {
             for(var j = 0; j < ${e/4}; j++)
             {
                 ${s}[arrayOffset++] = v[t++];
             }
             ${a!==0?`arrayOffset += ${a};`:""}
         }
     `}function x(i){return r(i,g,m)}class y extends c{constructor(){super({createUboElements:o,generateUboSync:x})}}y.extension={type:[z.WebGPUSystem],name:"ubo"};export{y as G,f as W};
