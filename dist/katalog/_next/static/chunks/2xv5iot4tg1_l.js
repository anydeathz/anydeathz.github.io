(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,57931,(e,t,r)=>{t.exports={id:"home",name:{tr:"Ev",en:"Home"},background:{type:"color",color:"#E4ECF4",note:"sky seen through the window"},room:"/scenes/home/room.glb",roomMaterial:"unlit (baked, display-referred: MeshBasicMaterial, toneMapped=false)",environment:"/scenes/home/env.hdr",environmentIntensity:1,toneMapping:"AgX",exposure:.342,door:{position:[0,0,0],openAngleDeg:70,openDirection:"away"},camera:{position:[2.3,1.5,4.1],target:[-.45,1,.35],fovDeg:78.6},controls:{minDistance:1.6,maxDistance:4.2,minPolarDeg:55,maxPolarDeg:95,minAzimuthDeg:-55,maxAzimuthDeg:55,enablePan:!1},note:"three.js is Y-up: Blender (x, y, z) -> three (x, z, -y). Room is pre-lit: draw with MeshBasicMaterial(map=room-light)."}},36147,(e,t,r)=>{t.exports={id:"office",name:{tr:"Ofis",en:"Office"},background:{type:"color",color:"#E4ECF4",note:"sky seen through the glazing (not part of the baked room)"},room:"/scenes/office/room.glb",roomMaterial:"unlit (baked, display-referred: MeshBasicMaterial, toneMapped=false)",environment:"/scenes/office/env.hdr",environmentIntensity:1,toneMapping:"AgX",exposure:.189,door:{position:[0,0,0],openAngleDeg:70,openDirection:"away"},camera:{position:[2.5,1.5,4.7],target:[-.4,1.05,.2],fovDeg:78.6},controls:{minDistance:1.6,maxDistance:5,minPolarDeg:55,maxPolarDeg:95,minAzimuthDeg:-60,maxAzimuthDeg:60,enablePan:!1},note:"three.js is Y-up: Blender (x, y, z) -> three (x, z, -y). Room is pre-lit: draw with MeshBasicMaterial."}},51942,(e,t,r)=>{t.exports={id:"studio",name:{tr:"Stüdyo",en:"Studio"},background:{type:"radial",inner:"#F3F4F2",outer:"#DCDEDB"},environment:"/scenes/studio/env.hdr",environmentIntensity:1,door:{position:[0,0,0],openAngleDeg:62,openDirection:"away"},camera:{position:[1.85,1.38,4.45],target:[0,1.02,0],fovDeg:39.6},controls:{minDistance:2.2,maxDistance:7.5,minPolarDeg:35,maxPolarDeg:92,azimuth:"free",enablePan:!1},shadow:{type:"contact",opacity:.55,blur:2.6,far:1.2,size:[4,4]},note:"three.js is Y-up: Blender (x, y, z) -> three (x, z, -y)"}},32170,e=>{"use strict";var t=e.i(43476),r=e.i(75056),a=e.i(38408),n=e.i(31067),i=e.i(71645),o=e.i(90072),s=e.i(98903);let u={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},l={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},v=i.forwardRef(({scale:e=10,frames:t=1/0,opacity:r=1,width:v=1,height:c=1,blur:f=1,near:m=0,far:d=10,resolution:p=512,smooth:g=!0,color:h="#000000",depthWrite:x=!1,renderOrder:D,...y},b)=>{let M,U,w=i.useRef(null),A=(0,a.f)(e=>e.scene),k=(0,a.f)(e=>e.gl),j=i.useRef(null);v*=Array.isArray(e)?e[0]:e||1,c*=Array.isArray(e)?e[1]:e||1;let[P,E,z,C,S,B,R]=i.useMemo(()=>{let e=new o.qL(p,p),t=new o.qL(p,p);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let r=new o.CQ(v,c).rotateX(Math.PI/2),a=new o.kE(r),n=new o.QQ;n.depthTest=n.depthWrite=!1,n.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new o.Es(h)}},e.fragmentShader=e.fragmentShader.replace("void main() {",`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace("vec4( vec3( 1.0 - fragCoordZ ), opacity );","vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );")};let i=new o.Zg(u),s=new o.Zg(l);return s.depthTest=i.depthTest=!1,[e,r,n,a,i,s,t]},[p,v,c,e,h]),T=e=>{C.visible=!0,C.material=S,S.uniforms.tDiffuse.value=P.texture,S.uniforms.h.value=e/256,k.setRenderTarget(R),k.render(C,j.current),C.material=B,B.uniforms.tDiffuse.value=R.texture,B.uniforms.v.value=e/256,k.setRenderTarget(P),k.render(C,j.current),C.visible=!1},F=0;return(0,s.f)(()=>{j.current&&(1/0===t||F<t)&&(F++,M=A.background,U=A.overrideMaterial,w.current.visible=!1,A.background=null,A.overrideMaterial=z,k.setRenderTarget(P),k.render(A,j.current),T(f),g&&T(.4*f),k.setRenderTarget(null),w.current.visible=!0,A.overrideMaterial=U,A.background=M)}),i.useImperativeHandle(b,()=>w.current,[]),i.createElement("group",(0,n.f)({"rotation-x":Math.PI/2},y,{ref:w}),i.createElement("mesh",{renderOrder:D,geometry:E,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},i.createElement("meshBasicMaterial",{transparent:!0,map:P.texture,opacity:r,depthWrite:x})),i.createElement("orthographicCamera",{ref:j,args:[-v/2,v/2,c/2,-c/2,m,d]}))});var c=e.i(43257),f=e.i(30297);let m=(0,i.createContext)(null);function d({iterations:e=10,ms:t=250,threshold:r=.75,step:a=.1,factor:n=.5,flipflops:o=1/0,bounds:u=e=>e>100?[60,100]:[40,60],onIncline:l,onDecline:v,onChange:c,onFallback:f,children:p}){let[g,h]=(0,i.useState)(()=>({fps:0,index:0,factor:n,flipped:0,refreshrate:0,fallback:!1,frames:[],averages:[],subscriptions:new Map,subscribe:e=>{let t=Symbol();return g.subscriptions.set(t,e.current),()=>void g.subscriptions.delete(t)}})),x=0;return(0,s.f)(()=>{let{frames:n,averages:i}=g;if(!g.fallback&&i.length<e){n.push(performance.now());let s=n[n.length-1]-n[0];if(s>=t){if(g.fps=Math.round(n.length/s*1e3)/1,g.refreshrate=Math.max(g.refreshrate,g.fps),i[g.index++%e]=g.fps,i.length===e){let[t,n]=u(g.refreshrate),s=i.filter(e=>e>=n),m=i.filter(e=>e<t);s.length>e*r&&(g.factor=Math.min(1,g.factor+a),g.flipped++,l&&l(g),g.subscriptions.forEach(e=>e.onIncline&&e.onIncline(g))),m.length>e*r&&(g.factor=Math.max(0,g.factor-a),g.flipped++,v&&v(g),g.subscriptions.forEach(e=>e.onDecline&&e.onDecline(g))),x!==g.factor&&(x=g.factor,c&&c(g),g.subscriptions.forEach(e=>e.onChange&&e.onChange(g))),g.flipped>o&&!g.fallback&&(g.fallback=!0,f&&f(g),g.subscriptions.forEach(e=>e.onFallback&&e.onFallback(g))),g.averages=[]}g.frames=[]}}}),i.createElement(m.Provider,{value:g},p)}var p=e.i(57285),g=e.i(75263),h=e.i(78140);function x({url:e}){let{scene:r}=(0,h.f)(e,g.A),a=(0,i.useMemo)(()=>{let e=r.clone(!0);return e.traverse(e=>{if(!e.isMesh)return;let t=e.material;e.material=new o.p$({map:t.map,toneMapped:!1})}),e},[r]);return(0,t.jsx)("primitive",{object:a})}var D=e.i(51942),y=e.i(57931),b=e.i(36147),M=e.i(93209);let U=Object.fromEntries(Object.entries({studio:D.default,home:y.default,office:b.default}).map(([e,t])=>[e,{...t,environment:(0,M.f)(t.environment),room:t.room?(0,M.f)(t.room):void 0}]));var w=e.i(10018);let A=o.rB.degToRad;function k({spec:e,resetKey:r}){let{camera:n,size:s,gl:u}=(0,a.f)(),l=(0,i.useRef)(null),[v,c]=[e.camera.position,e.camera.target],m=Math.atan2(v[0]-c[0],v[2]-c[2]);(0,i.useEffect)(()=>{var t,r;let a,i;n.position.set(v[0],v[1],v[2]),t=e.camera.fovDeg,r=s.width/s.height,a=2*Math.atan(Math.tan(A(t)/2)/1.4)*1.3,i=r<1.2?Math.min(1.6,1.2/r):1,n.fov=Math.min(95,o.rB.radToDeg(a*i)),n.near=.05,n.far=60,n.updateProjectionMatrix(),l.current?.target.set(c[0],c[1],c[2]),l.current?.update()},[e,r,s.width,s.height]),(0,i.useEffect)(()=>{u.toneMapping="studio"===e.id?o.N9:o.Li,u.toneMappingExposure="studio"===e.id?.8122523963562356:e.exposure??1},[u,e]);let d=e.controls;return(0,t.jsx)(f.f,{ref:l,makeDefault:!0,enablePan:!1,enableDamping:!0,dampingFactor:.08,minDistance:d.minDistance,maxDistance:d.maxDistance,minPolarAngle:A(d.minPolarDeg),maxPolarAngle:A(d.maxPolarDeg),minAzimuthAngle:void 0!==d.minAzimuthDeg?m+A(d.minAzimuthDeg):-1/0,maxAzimuthAngle:void 0!==d.maxAzimuthDeg?m+A(d.maxAzimuthDeg):1/0})}function j({label:e}){let{progress:r,active:a}=(0,p.f)(),n=a||r<100;return(0,t.jsx)("div",{className:`stage-loader ${n?"":"done"}`,children:(0,t.jsx)(w.f,{label:e,progress:r})})}e.s(["Stage",0,function({sceneId:e,door:a,config:n,open:o,resetKey:s,loadingLabel:u,onGl:l}){let f=U[e],[m,p]=(0,i.useState)(1.5),h=(0,i.useMemo)(()=>"radial"===f.background.type?`radial-gradient(75% 75% at 50% 42%, ${f.background.inner}, ${f.background.outer})`:f.background.color??"#E4ECF4",[f]);return(0,t.jsxs)("div",{className:"stage3d",style:{background:h},children:[(0,t.jsxs)(r.f,{dpr:m,shadows:!1,gl:{antialias:!0,alpha:!0,preserveDrawingBuffer:!1},camera:{fov:40,position:[3,1.5,4]},onCreated:({gl:e})=>l?.(e),children:[(0,t.jsx)(d,{onDecline:()=>p(1),onIncline:()=>p(Math.min(2,window.devicePixelRatio))}),(0,t.jsxs)(i.Suspense,{fallback:null,children:[(0,t.jsx)(c.f,{files:f.environment}),f.room&&(0,t.jsx)(x,{url:f.room}),(0,t.jsx)(g.h,{spec:a,config:n,open:o,openAngleDeg:f.door.openAngleDeg}),f.shadow&&(0,t.jsx)(v,{position:[0,.001,0],opacity:f.shadow.opacity,blur:f.shadow.blur,far:f.shadow.far,scale:f.shadow.size[0],resolution:512,frames:1/0})]}),(0,t.jsx)(k,{spec:f,resetKey:s})]}),(0,t.jsx)(j,{label:u})]})}],32170)},59610,function(e){e.n(e.i(32170))}]);