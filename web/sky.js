import {t as translate} from "./i18n.js?v=0.6.1";
import {inPhoto,fieldObjects,createMarkers,placeMarkers} from "./annotations.js?v=0.6.1";
const $ = id => document.getElementById(id);
const canvas = $("sky"), rad = Math.PI/180;
const gl = canvas.getContext("webgl",{alpha:false,antialias:true});
const state = {az:0,alt:0,fov:2.2,horizon:true,session:null,rows:[],current:null};
const dot = (a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function basis(rows) {
  return new Float32Array([rows[0][0],rows[1][0],rows[2][0],0,rows[0][1],rows[1][1],rows[2][1],0,rows[0][2],rows[1][2],rows[2][2],0,0,0,0,1]);
}
function mul(a,b){
  const out=new Float32Array(16);
  for(let i=0;i<4;i++) for(let j=0;j<4;j++)
    for(let k=0;k<4;k++) out[4*i+j]+=a[4*k+j]*b[4*i+k];
  return out;
}
function localAxes(){
  const days=Date.now()/86400000 - 10957.5;
  const t=(280.46061837+360.98564736629*days-73.68)*rad, l=45.57*rad;
  const c=Math.cos(t),s=Math.sin(t),cl=Math.cos(l),sl=Math.sin(l);
  return [[-s,0,c],[cl*c,sl,cl*s],[sl*c,-cl,sl*s]];
}
function camera(az,alt){
  const c=Math.cos(az),s=Math.sin(az),h=Math.cos(alt),v=Math.sin(alt);
  return basis([[c,0,s],[-s*v,h,c*v],[-s*h,-v,c*h]]);
}
function perspective(aspect,fov=state.fov){
  const f=1/Math.tan(fov*rad/2);
  return new Float32Array([f/aspect,0,0,0,0,f,0,0,0,0,-1.002,-1,0,0,-0.02002,0]);
}
function dialog(title,lines){
  $("dialogTitle").textContent=title;
  $("dialogBody").replaceChildren(...lines.map(s=>{const p=document.createElement("p");p.textContent=s;return p;}));
  $("dialog").showModal();
}
$("about").onclick=()=>dialog(translate("À propos"),["GNU Rebuild The Sky",translate("Auteur")+" · Steve Prud’Homme","Version · 0.6.1",translate("Année")+" · 2026"]);
$("licenses").onclick=()=>{
  dialog(translate("Licences"),[
    translate("Logiciel original : GPL-3.0-only."),
    translate("Photographies du Seestar : Steve Prud’Homme conserve ses droits."),
    translate("Panorama : Axel Mellinger, distribué avec Stellarium. Étoiles : Hipparcos–Gaia et Stellarium."),
    translate("Cartes DSS2 : STScI/NASA, traitement CDS, diffusion ESA.")
  ]);
  const repository="https://github.com/steveprudhomme/GNU-Rebuild-the-sky/blob/main/";
  const english=document.documentElement.lang.startsWith("en");
  for(const [text,file] of [["Lire la licence du logiciel","LICENSE.md"],["Sources et conditions des données","docs/donnees-tierces"+(english?".en":"")+".md"]]){
    const link=document.createElement("a");
    link.href=repository+file;link.textContent=translate(text);
    $("dialogBody").append(link);
  }
};
function shader(type,source){
  const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);
  if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
  return sh;
}
let pg,pos,uv,mat,solid,elements,ring,indicesCount,photoAlpha;
let opacity=1;
function buffer(target,data){
  const b=gl.createBuffer();gl.bindBuffer(target,b);gl.bufferData(target,data,gl.STATIC_DRAW);return b;
}
function initGL(n){
  pg=gl.createProgram();
  gl.attachShader(pg,shader(gl.VERTEX_SHADER,'attribute vec3 p;attribute vec2 t;uniform mat4 m;uniform mediump int mode;uniform float pointScale;varying vec2 v;void main(){v=t;gl_PointSize=mode==7?50.*pointScale:pointScale*clamp(5.8-.43*t.x,1.2,7.);gl_Position=m*vec4(p,1.);}'));
  gl.attachShader(pg,shader(gl.FRAGMENT_SHADER,'precision mediump float;varying vec2 v;uniform sampler2D photo;uniform mediump int mode;uniform float strength;uniform float photoAlpha;void main(){if(mode==8){float light=dot(texture2D(photo,v).rgb,vec3(.299,.587,.114));gl_FragColor=vec4((vec3(.025,.045,.065)+vec3(.63,.82,1.)*light)*strength,1.);}else if(mode==7){gl_FragColor=texture2D(photo,(v+gl_PointCoord)/vec2(16.,8.));}else if(mode==6){float dist=2.*length(gl_PointCoord-.5);float a=(1.-smoothstep(.1,1.,dist))*clamp(1.6-.11*v.x,.23,1.);gl_FragColor=vec4(vec3(.62,.79,.97)*strength,a);}else if(mode==0){gl_FragColor=vec4(texture2D(photo,v).rgb,photoAlpha);}else if(mode==2){float b=texture2D(photo,v).r;gl_FragColor=vec4((vec3(.025,.045,.065)+vec3(.54,.72,.91)*b)*strength,1.);}else if(mode==3){gl_FragColor=vec4(.24,.43,.55,1.);}else if(mode==4){gl_FragColor=vec4(.30,.68,.61,photoAlpha);}else if(mode==5){gl_FragColor=vec4(1.,.76,.33,1.);}else{gl_FragColor=vec4(.29,.49,.48,1.);}}'));
  gl.linkProgram(pg);if(!gl.getProgramParameter(pg,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(pg));
  gl.useProgram(pg);pos=gl.getAttribLocation(pg,'p');uv=gl.getAttribLocation(pg,'t');
  mat=gl.getUniformLocation(pg,'m');solid=gl.getUniformLocation(pg,'mode');
  gl.enableVertexAttribArray(pos);gl.enableVertexAttribArray(uv);
  const ix=[];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=y*(n+1)+x;ix.push(i,i+1,i+n+1,i+1,i+n+2,i+n+1);
  }
  elements=buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix));indicesCount=ix.length;
  photoAlpha=gl.getUniformLocation(pg,"photoAlpha");
  pointScale=gl.getUniformLocation(pg,'pointScale');
  initLayers(n);prepareDiffuse();prepareStars();prepareLabels();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);
  const line=[];
  for(let i=0;i<720;i++){const angle=i*Math.PI/360;line.push(Math.sin(angle),0,Math.cos(angle),0,0);}
  ring=buffer(gl.ARRAY_BUFFER,new Float32Array(line));
  for(const r of state.rows){
    const arr=[];
    r.vertices.forEach((p,i)=>arr.push(...p,(i%(n+1))/n,Math.floor(i/(n+1))/n));
    r.center=r.vertices[Math.floor(r.vertices.length/2)];
    r.radius=Math.max(...r.vertices.map(p=>Math.hypot(...p.map((x,i)=>x-r.center[i]))));
    r.mesh=buffer(gl.ARRAY_BUFFER,new Float32Array(arr));
  }
}

const background={strength:.55}, grids=[];
let outline,polarRing;
function direction(ra,dec){
  const d=dec*rad,a=ra*rad;
  return [Math.cos(d)*Math.cos(a),Math.sin(d),Math.cos(d)*Math.sin(a)];
}
const polarRa=37.94614689, polarDec=89.26413805;
function initLayers(grid){
  state.grid=grid;
  const edge=[];
  for(let i=0;i<grid;i++)edge.push(i);
  for(let i=0;i<grid;i++)edge.push(i*(grid+1)+grid);
  for(let i=grid;i>0;i--)edge.push(grid*(grid+1)+i);
  for(let i=grid;i>0;i--)edge.push(i*(grid+1));
  outline=buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(edge));
  const verts=[],ix=[],nx=144,ny=72;
  for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++){
    verts.push(...direction(90-360*x/nx,90-180*y/ny),x/nx,y/ny);
    if(x<nx && y<ny){
      const i=y*(nx+1)+x;
      ix.push(i,i+1,i+nx+1,i+1,i+nx+2,i+nx+1);
    }
  }
  background.mesh=buffer(gl.ARRAY_BUFFER,new Float32Array(verts));
  background.index=buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix));background.count=ix.length;
  background.uniform=gl.getUniformLocation(pg,'strength');
  const im=new Image();
  im.onload=()=>{
    let source=im;
    const max=gl.getParameter(gl.MAX_TEXTURE_SIZE);
    if(im.width>max){source=document.createElement("canvas");source.width=max;source.height=max/2;source.getContext("2d").drawImage(im,0,0,max,max/2);}
    background.texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,background.texture);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,source);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.generateMipmap(gl.TEXTURE_2D);
  };
  im.onerror=()=>{$("notice").textContent=translate("Le fond de référence est indisponible.");};
  im.src="stars/panorama.jpg";
  for(const id of ["meridians","parallels"]){
    const pts=[];
    function segment(a,b){pts.push(...a,0,0,...b,0,0);}
    if(id==="meridians"){
      for(let a=0;a<360;a+=15)for(let d=-90;d<90;d+=2)segment(direction(a,d),direction(a,d+2));
    }else{
      for(let d=-80;d<=80;d+=10)for(let a=0;a<360;a+=2)segment(direction(a,d),direction(a+2,d));
    }
    grids.push({control:$(id),mesh:buffer(gl.ARRAY_BUFFER,new Float32Array(pts)),count:pts.length/5});
  }
  fetch("catalog-data/lines.json").then(r=>{if(!r.ok)throw Error();return r.json();}).then(lines=>{
    const points=[];
    for(const [a,d,b,e] of lines)points.push(...direction(a,d),0,0,...direction(b,e),0,0);
    grids.push({control:$("constellations"),mesh:buffer(gl.ARRAY_BUFFER,new Float32Array(points)),count:points.length/5});
  }).catch(()=>{$("constellations").disabled=true;});
  const circle=[],p=direction(polarRa,polarDec),east=direction(polarRa+90,0),north=direction(polarRa,polarDec+90);
  for(let i=0;i<64;i++){
    const t=i*Math.PI/32, radius=.025*rad;
    circle.push(...p.map((v,j)=>v*Math.cos(radius)+(east[j]*Math.cos(t)+north[j]*Math.sin(t))*Math.sin(radius)),0,0);
  }
  polarRing=buffer(gl.ARRAY_BUFFER,new Float32Array(circle));
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);
}
const diffuseTiles=[];
function prepareDiffuse(){
  const n=24,indices=[];
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
    const i=y*(n+1)+x;indices.push(i,i+1,i+n+1,i+1,i+n+2,i+n+1);
  }
  background.patchIndices=buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices));
  background.patchCount=indices.length;
  for(let y=0;y<2;y++)for(let x=0;x<4;x++){
    const verts=[];
    for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
      const u=i/n,v=j/n;
      verts.push(...direction(90-(x+u)*90,90-(y+v)*90),u,v);
    }
    diffuseTiles.push({center:direction(45-x*90,45-y*90),radius:1.01,
      mesh:buffer(gl.ARRAY_BUFFER,new Float32Array(verts)),file:"stars/diffuse-"+x+"-"+y+".jpg"});
  }
}
function drawDiffuse(world){
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,background.patchIndices);
  for(const tile of diffuseTiles){
    if(!visible(tile,world))continue;
    if(tile.texture){
      bind(tile.mesh);gl.bindTexture(gl.TEXTURE_2D,tile.texture);
      gl.drawElements(gl.TRIANGLES,background.patchCount,gl.UNSIGNED_SHORT,0);continue;
    }
    if(tile.loading||inFlight>=4||tile.retry>performance.now())continue;
    tile.loading=true;inFlight++;
    const image=new Image();
    image.onload=()=>{
      tile.loading=false;inFlight--;
      tile.texture=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tile.texture);
      gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,image);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
      for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
      gl.generateMipmap(gl.TEXTURE_2D);
    };
    image.onerror=()=>{inFlight--;tile.loading=false;tile.retry=performance.now()+30000;};
    image.src=tile.file;
  }
}

function drawBackground(world){
  if(!background.texture || background.strength<=0)return;
  bind(background.mesh);gl.uniform1i(solid,2);gl.uniform1f(background.uniform,background.strength);
  gl.bindTexture(gl.TEXTURE_2D,background.texture);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,background.index);
  gl.drawElements(gl.TRIANGLES,background.count,gl.UNSIGNED_SHORT,0);
  drawDiffuse(world);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);gl.uniform1i(solid,0);
}
$("brightness").oninput=e=>{background.strength=e.target.valueAsNumber/100;$("level").textContent=e.target.value+" %";};
$("polaris").onclick=()=>{
  const photos=state.groups?.get("Polaris");
  if(!photos){dialog("Polaris",[translate("Aucune observation de Polaris dans cet atlas.")]);return;}
  choose(photos[photos.length-1]);
  $("layers").hidePopover();
};

let pending=0;
function requestTexture(row,small=false){
  const slot=small?"preview":"texture";
  const failed=small?"previewFailed":"textureFailed";
  if(row.loading||row[failed]||pending>=3)return;
  row.loading=true;pending++;
  const im=new Image();
  im.onload=()=>{
    pending--;row.loading=false;
    const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);
    const maxSize=gl.getParameter(gl.MAX_TEXTURE_SIZE);
    if(im.naturalWidth>maxSize || im.naturalHeight>maxSize){
      gl.deleteTexture(t);
      row[failed]=true;
      return;
    }
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,im);
    if(gl.getError()!==gl.NO_ERROR){
      gl.deleteTexture(t);
      row[failed]=true;
      return;
    }
    row[slot]=t;row.used=performance.now();
  };
  im.onerror=()=>{pending--;row.loading=false;row[failed]=true;$("notice").textContent=translate("Une photographie est illisible.");};
  im.src="atlas/"+(small?row.tex.replace(".jpg","-sm.jpg"):row.tex);
}
function bind(b){
  gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.vertexAttribPointer(pos,3,gl.FLOAT,false,20,0);gl.vertexAttribPointer(uv,2,gl.FLOAT,false,20,12);
}
function visible(r,m){
  const p=r.center;
  const coord=i=>m[i]*p[0]+m[i+4]*p[1]+m[i+8]*p[2]+m[i+12];
  const w=coord(3);
  if(w < -r.radius)return false;
  return [0,1].every(i=>Math.abs(coord(i))<=w+r.radius*(1+Math.hypot(m[i],m[i+4],m[i+8])));
}
function draw(view,projection,earth,height,eye=null){
  const local=mul(projection,view), world=mul(local,earth);
  gl.uniformMatrix4fv(mat,false,world);gl.uniform1i(solid,0);
  drawBackground(world);
  const field=2*Math.atan(1/projection[5])/rad;
  drawStars(world,field,height);
  drawSurvey(world,field,height);
  const rows=opacity>0 ? state.rows.filter(r=>visible(r,world)) : [];
  gl.uniform1f(photoAlpha,opacity);
  if(opacity<1){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);}
  for(const r of rows){
    const small=Boolean(state.session) || r.radius/rad*2*canvas.height/state.fov<60;
    const texture=small?(r.preview||r.texture):(r.texture||r.preview);
    if(!texture){
      requestTexture(r,(small || Boolean(cardboard) || r.textureFailed) && !r.previewFailed);
      continue;
    }
    if(!small && !r.texture)requestTexture(r);
    bind(r.mesh);gl.bindTexture(gl.TEXTURE_2D,texture);gl.drawElements(gl.TRIANGLES,indicesCount,gl.UNSIGNED_SHORT,0);
    if(background.strength>0 && background.texture){
      gl.uniform1i(solid,4);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,outline);
      gl.drawElements(gl.LINE_LOOP,4*state.grid,gl.UNSIGNED_SHORT,0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);gl.uniform1i(solid,0);
    }
    if(texture===r.texture)r.used=performance.now();
  }
  if(!state.session && !cardboard)positionAstrometryButton(world, rows.includes(state.current));
  gl.disable(gl.BLEND);
  for(const r of state.rows){
    if(r.texture && performance.now()-(r.used??performance.now())>2500){
      gl.deleteTexture(r.texture);r.texture=null;
    }
  }
  gl.uniform1i(solid,3);
  for(const layer of grids){
    if(layer.control.checked){bind(layer.mesh);gl.drawArrays(gl.LINES,0,layer.count);}
  }
  if(state.polaris){gl.uniform1i(solid,5);bind(polarRing);gl.drawArrays(gl.LINE_LOOP,0,64);}
  if(!state.session && !cardboard){
    const occupied=[];
    const markedObjects=new Set();
    // The last photo is in front and gets first choice of labels.
    for(let index=state.rows.length-1;index>=0;index--){
      const photo=state.rows[index];
      if(!photo.markers)continue;
      photo.markers.layer.style.display=rows.includes(photo)?"":"none";
      if(rows.includes(photo))placeMarkers(photo.markers,world,canvas.clientWidth,canvas.clientHeight,occupied,markedObjects);
    }
  }
  if(eye){
    const occupied=[],seen=new Set();
    for(let index=state.rows.length-1;index>=0;index--){
      const photo=state.rows[index];
      if(!photo.showAnnotations)continue;
      let markers=eye.markers.get(photo);
      const show=rows.includes(photo);
      if(!markers && show){
        markers=createMarkers(photo,null,eye.svg);
        eye.markers.set(photo,markers);
      }
      if(!markers)continue;
      markers.layer.style.display=show?"":"none";
      if(show)placeMarkers(markers,world,eye.svg.clientWidth,eye.svg.clientHeight,occupied,seen);
    }
  }
  drawLabels(world,height);
  if(state.horizon){
    gl.uniformMatrix4fv(mat,false,local);gl.uniform1i(solid,1);bind(ring);
    gl.drawArrays(gl.LINE_LOOP,0,720);
  }
}
function desktop(){
  if(state.session)return;
  const scale=Math.min(devicePixelRatio,2),w=Math.max(1,Math.round(canvas.clientWidth*scale)),h=Math.max(1,Math.round(canvas.clientHeight*scale));
  if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
  gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT);
  if(cardboard){
    const earth=basis(localAxes()),half=Math.floor(w/2);
    const view=cardboardView();
    for(const [index,x] of [0,half].entries()){
      const width=x===0?half:w-half;
      gl.viewport(x,0,width,h);
      draw(view,perspective(width/h),earth,h,cardboard.eyes[index]);
    }
  }else draw(camera(state.az,state.alt),perspective(w/h),basis(localAxes()),h);
  $("bearing").textContent="Az "+((state.az/rad%360+360)%360).toFixed(1)+"°   Alt "+(state.alt/rad).toFixed(1)+"°";
  requestAnimationFrame(desktop);
}
function center(){
  if(!state.current)return;
  const target=state.polaris ? direction(polarRa,polarDec) : state.current.center;
  const xyz=localAxes().map(a=>dot(a,target));
  state.az=Math.atan2(xyz[0],-xyz[2]);state.alt=Math.asin(Math.min(1,Math.max(-1,xyz[1])));
  zoom(Math.max(.4,state.current.radius/rad*2.7));
}
function zoom(f){state.fov=Math.max(.08,Math.min(120,f));$("angle").textContent=state.fov.toFixed(1)+"°";}
function choose(r,recenter=true){
  const index=state.rows.indexOf(r);
  if(index>=0){state.rows.splice(index,1);state.rows.push(r);}

  state.polaris=r.name==="Polaris";state.current=r;$("target").textContent=r.name;$("detail").textContent=translate(r.kind);
  const all=state.groups.get(r.name);
  if(all.length>1){
    const sel=document.createElement("select");sel.setAttribute("aria-label",translate("Choisir une observation"));
    for(const photo of all){
      const opt=new Option((photo.date||translate("Date inconnue"))+" · "+(photo.exposure ? Math.round(photo.exposure)+" s" : "—"),photo.tex);
      opt.selected=photo===r;sel.add(opt);
    }
    sel.onchange=()=>choose(all.find(o=>o.tex===sel.value));$("detail").append(sel);
  }else $("detail").append(" · "+(r.date||translate("Date inconnue")));
  const timing=document.createElement("div");
  const minutes=Math.floor(r.exposure/60), seconds=Math.round(r.exposure%60);
  const total=r.exposure ? [minutes && minutes+" min",seconds && seconds+" s"].filter(Boolean).join(" ") : "—";
  timing.textContent=total+translate(" au total · ")+(r.singleExposure ? r.singleExposure+" s" : "—")+translate(" par pose");
  $("detail").append(timing);
  if(state.polaris)$("detail").append(translate(" · Cercle or : position Hipparcos"));
  document.querySelectorAll(".row").forEach(b=>b.classList.toggle("active",b.dataset.name===r.name));
  showAstrometryControl(r);
  if(recenter)center();
}
$("catalog-picker").addEventListener("beforetoggle",event=>{
  if(event.newState!=="open")return;
  const box=$("catalog-toggle").getBoundingClientRect();
  const menu=$("catalog-picker");
  menu.style.left=box.left+"px";
  if(innerHeight-box.bottom<270){menu.style.top="auto";menu.style.bottom=(innerHeight-box.top)+"px";}
  else {menu.style.top=box.bottom+"px";menu.style.bottom="auto";}
});
function list(){
  const q=$("search").value.trim().toLocaleLowerCase().replace(/\s/g,"");
  $("list").replaceChildren();
  if($("show-photos").checked){
  for(const [name,photos] of state.groups){
    const r=photos[photos.length-1];
    if(!(name+" "+translate(r.kind)).toLocaleLowerCase().replace(/\s/g,"").includes(q))continue;
    const b=document.createElement("button");b.className="row";b.dataset.name=name;
    const img=document.createElement("img");img.src="atlas/"+r.tex.replace(".jpg","-sm.jpg");img.alt="";img.loading="lazy";
    const label=document.createElement("span");label.textContent=name;
    const small=document.createElement("small");small.textContent=translate(r.kind)+" · "+photos.length+(photos.length>1?translate(" prises"):translate(" prise"));
    label.append(small);b.append(img,label);b.onclick=()=>choose(r);b.classList.toggle("active",state.current?.name===name);
    $("list").append(b);
  }
  }
  appendCatalogueRows(q);
  if(!$("list").children.length)$("list").textContent=translate("Aucune cible correspondante.");
}
$("photo-opacity").oninput=e=>{
  opacity=e.target.valueAsNumber/100;
  $("photo-percent").textContent=e.target.value+" %";
};
// Convertir une direction de la caméra vers le repère équatorial.
function inverseRotation(m,v){
  return [0,4,8].map(i=>m[i]*v[0]+m[i+1]*v[1]+m[i+2]*v[2]);
}
function pickPhoto(ray){
  if(!opacity)return;
  const n=state.grid;
  const hits=state.rows.filter(photo=>inPhoto(photo,ray,n));
  // Promouvoir la prise la plus en arrière permet de parcourir toutes les superpositions.
  if(hits.length)choose(hits[0],false);
}
const pointers=new Map();
let didDrag=false;
canvas.onpointerdown=e=>{
  if(e.button!==0 || pointers.size>=2)return;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId,[e.clientX,e.clientY]);
  didDrag=pointers.size>1;
};
canvas.onpointermove=e=>{
  const previous=pointers.get(e.pointerId);
  if(!previous)return;
  const dx=e.clientX-previous[0],dy=e.clientY-previous[1];
  if(pointers.size===2){
    const other=[...pointers.values()].find(point=>point!==previous);
    const before=Math.hypot(previous[0]-other[0],previous[1]-other[1]);
    const after=Math.hypot(e.clientX-other[0],e.clientY-other[1]);
    if(before>1 && after>1)zoom(state.fov*before/after);
  }else{
    if(!didDrag && Math.hypot(dx,dy)<5)return;
    didDrag=true;
    const factor=state.fov*rad/canvas.clientHeight;
    state.az-=dx*factor/Math.max(.12,Math.cos(state.alt));
    state.alt=Math.max(-Math.PI/2,Math.min(Math.PI/2,state.alt+dy*factor));
  }
  pointers.set(e.pointerId,[e.clientX,e.clientY]);
};
canvas.onpointerup=e=>{
  if(!pointers.delete(e.pointerId))return;
  if(!didDrag){
    const box=canvas.getBoundingClientRect(),scale=Math.tan(state.fov*rad/2);
    const width=cardboard?box.width/2:box.width;
    let x=e.clientX-box.left;
    if(cardboard && x>=width)x-=width;
    const v=[(2*x-width)/box.height*scale,(1-2*(e.clientY-box.top)/box.height)*scale,-1];
    const norm=Math.hypot(...v);
    pickPhoto(inverseRotation(mul(cardboard?cardboardView():camera(state.az,state.alt),basis(localAxes())),v.map(a=>a/norm)));
  }
};
canvas.onlostpointercapture=canvas.onpointercancel=e=>pointers.delete(e.pointerId);
canvas.onwheel=e=>{e.preventDefault();zoom(state.fov*Math.exp(Math.sign(e.deltaY)*.15));};
canvas.onkeydown=e=>{
  const step=state.fov*rad/12;
  if(!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','+','-'].includes(e.key))return;
  e.preventDefault();if(e.key==='ArrowLeft')state.az-=step;if(e.key==='ArrowRight')state.az+=step;
  if(e.key==='ArrowUp')state.alt=Math.min(Math.PI/2,state.alt+step);if(e.key==='ArrowDown')state.alt=Math.max(-Math.PI/2,state.alt-step);
  if(e.key==='+')zoom(state.fov/1.4);if(e.key==='-')zoom(state.fov*1.4);
};
$("center").onclick=center;$("plus").onclick=()=>zoom(state.fov/1.5);$("minus").onclick=()=>zoom(state.fov*1.5);
$("horizon").onchange=()=>{state.horizon=$("horizon").checked;};
$("search").oninput=list;
let cardboard=null;
function stopCardboard(){
  if(!cardboard)return;
  for(const eye of cardboard.eyes)eye.svg.remove();
  window.removeEventListener("deviceorientation",orientCardboard);
  cardboard=null;
  document.body.classList.remove("cardboard");
  pointers.clear();
  $("cardboard-tools").hidden=true;
  $("cardboard").focus();
}
function orientCardboard(event){
  if(!cardboard || ![event.alpha,event.beta,event.gamma].every(Number.isFinite))return;
  const a=event.alpha*rad,b=event.beta*rad,g=event.gamma*rad;
  const ca=Math.cos(a),sa=Math.sin(a),cb=Math.cos(b),sb=Math.sin(b),cg=Math.cos(g),sg=Math.sin(g);
  // Intrinsic Z-X-Y rotation from the device frame into the Earth frame.
  const rotation=basis([[ca*cg-sa*sb*sg,-sa*cb,ca*sg+sa*sb*cg],
    [sa*cg+ca*sb*sg,ca*cb,sa*sg-ca*sb*cg],[-cb*sg,sb,cb*cg]]);
  const angle=(screen.orientation?.angle??window.orientation??0)*rad;
  const c=Math.cos(angle),s=Math.sin(angle);
  const pose=mul(rotation,basis([[c,s,0],[-s,c,0],[0,0,1]]));
  if(!cardboard.origin || cardboard.angle!==angle){
    cardboard.origin=pose;
    cardboard.angle=angle;
  }
  const inverse=basis([[pose[0],pose[1],pose[2]],[pose[4],pose[5],pose[6]],[pose[8],pose[9],pose[10]]]);
  cardboard.rotation=mul(inverse,cardboard.origin);
}
function cardboardView(){
  const manual=camera(state.az,state.alt);
  return cardboard.rotation?mul(cardboard.rotation,manual):manual;
}
$("cardboard").onclick=async()=>{
  if(!gl || cardboard)return;
  const eyes=["left","right"].map(side=>{
    const svg=document.createElementNS("http://www.w3.org/2000/svg","svg");
    svg.setAttribute("class","eye-annotations "+side);
    svg.setAttribute("aria-hidden","true");
    canvas.after(svg);
    return {svg,markers:new Map()};
  });
  const session={eyes};
  cardboard=session;
  document.body.classList.add("cardboard");
  $("cardboard-tools").hidden=false;
  $("track-cardboard").hidden=!window.DeviceOrientationEvent || !window.isSecureContext;
  $("track-cardboard").disabled=false;
  $("track-cardboard").setAttribute("aria-pressed","false");
  if(state.current?.vertices){
    const field=state.fov;
    center();
    zoom(field);
    if(!state.current.preview && !state.current.texture)requestTexture(state.current,true);
  }
  canvas.focus();
};
$("recenter-cardboard").onclick=()=>{
  if(!cardboard)return;
  center();
  cardboard.origin=null;
  cardboard.rotation=null;
};
$("track-cardboard").onclick=async()=>{
  const session=cardboard;
  if(!session)return;
  const button=$("track-cardboard");
  if(button.getAttribute("aria-pressed")==="true"){
    window.removeEventListener("deviceorientation",orientCardboard);
    session.rotation=null;
    session.origin=null;
    button.setAttribute("aria-pressed","false");
    return;
  }
  button.disabled=true;
  try{
    const sensor=window.DeviceOrientationEvent;
    if(!sensor || !window.isSecureContext)return;
    if(sensor.requestPermission && await sensor.requestPermission()!=="granted")throw Error();
    if(cardboard===session){
      session.origin=null;
      window.addEventListener("deviceorientation",orientCardboard);
      button.setAttribute("aria-pressed","true");
    }
  }catch{
    if(cardboard===session)dialog(translate("Suivre les mouvements"),[translate("Autorisez les mouvements ou faites glisser le ciel avec le doigt.")]);
  }finally{
    if(cardboard===session)button.disabled=false;
  }
};
$("leave-cardboard").onclick=stopCardboard;
window.addEventListener("keydown",e=>{if(e.key==="Escape")stopCardboard();});
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopCardboard();});
$("vr").onclick=async()=>{
  let session;
  try{
    if(!navigator.xr || !(await navigator.xr.isSessionSupported("immersive-vr"))){
      if(location.protocol==="https:"){
        dialog(translate("Ouvrir dans le casque"),[translate("Dans le navigateur Meta Quest, ouvrez cette page et choisissez l’icône du casque Meta Quest."),location.href]);
        return;
      }
      dialog(translate("Ouvrir dans le casque"),[translate("Branche le Meta Quest en USB en mode développeur et autorise le débogage dans le casque."),translate("Sur le PC, lance Connecter-Quest.cmd, puis ouvre http://localhost:8765 dans Meta Quest Browser. Choisis une cible et choisis l’icône du casque Meta Quest.")]);return;
    }
    session=await navigator.xr.requestSession("immersive-vr");
    await gl.makeXRCompatible();
    const layer=new XRWebGLLayer(session,gl);session.updateRenderState({baseLayer:layer});
    const ref=await session.requestReferenceSpace("local"), heading=state.az;
    state.session=session;
    session.addEventListener("select",e=>{
      const pose=e.frame.getPose(e.inputSource.targetRaySpace,ref);
      if(!pose)return;
      const m=pose.transform.matrix;
      pickPhoto(inverseRotation(mul(camera(heading,0),basis(localAxes())),[-m[8],-m[9],-m[10]]));
    });
    session.addEventListener("end",()=>{state.session=null;gl.bindFramebuffer(gl.FRAMEBUFFER,null);requestAnimationFrame(desktop);},{once:true});
    function frame(t,fr){
      session.requestAnimationFrame(frame);const pose=fr.getViewerPose(ref);if(!pose)return;
      gl.bindFramebuffer(gl.FRAMEBUFFER,layer.framebuffer);gl.clear(gl.COLOR_BUFFER_BIT);
      const earth=basis(localAxes());
      for(const eye of pose.views){
        const vp=layer.getViewport(eye);gl.viewport(vp.x,vp.y,vp.width,vp.height);
        const view=new Float32Array(eye.transform.inverse.matrix);view[12]=view[13]=view[14]=0;
        draw(mul(view,camera(heading,0)),eye.projectionMatrix,earth,vp.height);
      }
    }
    session.requestAnimationFrame(frame);
  }catch(e){if(session)await session.end().catch(()=>{});dialog(translate("Mode VR indisponible"),[e.message]);}
};
// Tuiles HEALPix NESTED du relevé photographique DSS2, en coordonnées équatoriales.
const surveyCache=new Map();
const surveyFaces=[1,3,5,7,0,2,4,6,1,3,5,7];
const surveyBase="https://cdn.skies.esac.esa.int/DSSColor";
let surveyPending=0,surveyRetry=0;
function healpixPoint(face,x,y){
  const ring=2+Math.floor(face/4)-x-y;
  const cap=Math.min(ring,4-ring,1);
  const z=ring<1?1-cap*cap/3:ring>3?cap*cap/3-1:(2-ring)*2/3;
  const phi=(surveyFaces[face]+(cap>1e-12?(x-y)/cap:0))*Math.PI/4;
  const r=Math.sqrt(Math.max(0,1-z*z));
  return [r*Math.cos(phi),z,r*Math.sin(phi)];
}
function surveyGeometry(tile){
  const pts=[],n=8;
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){
    const u=i/n,v=j/n;
    pts.push(...healpixPoint(tile.face,tile.x+v*tile.step,tile.y+u*tile.step),u,v);
  }
  return buffer(gl.ARRAY_BUFFER,new Float32Array(pts));
}
function surveyLoad(tile){
  surveyPending++;tile.loading=true;
  const image=new Image();image.crossOrigin="anonymous";
  image.onload=()=>{
    surveyPending--;tile.loading=false;
    tile.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tile.tex);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,image);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
    for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
    tile.mesh=surveyGeometry(tile);
  };
  image.onerror=()=>{surveyPending--;tile.loading=false;surveyRetry=performance.now()+30000;};
  const dir=Math.floor(tile.pixel/10000)*10000;
  image.src=surveyBase+"/Norder"+tile.order+"/Dir"+dir+"/Npix"+tile.pixel+".jpg";
}
let surveyIndices;
function drawSurvey(world,field,height){
  if(!$("survey").checked || background.strength<=0 || field>40){
    const label=$("survey").checked?translate("Plaques DSS2 au zoom (champ de 40° ou moins)"):translate("Fond local");
    if($("survey-status").textContent!==label)$("survey-status").textContent=label;
    return;
  }
  if(!surveyIndices){
    const ix=[];
    for(let j=0;j<8;j++)for(let i=0;i<8;i++){
      const k=j*9+i;ix.push(k,k+1,k+9,k+1,k+10,k+9);
    }
    surveyIndices=buffer(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(ix));
  }
  const order=Math.min(9,Math.max(3,Math.ceil(Math.log2(59*height/(field*512)))));
  const now=performance.now(),tiles=[];
  function walk(face,x,y,step,k,pixel){
    const center=healpixPoint(face,x+step/2,y+step/2);
    if(!visible({center,radius:1.25*step},world))return;
    if(k<order){
      for(let child=0;child<4;child++){
        walk(face,x+(child%2)*step/2,y+(child>>1)*step/2,step/2,k+1,4*pixel+child);
      }
      return;
    }
    const key=k+"/"+pixel;
    let tile=surveyCache.get(key);
    if(!tile){tile={face,x,y,step,order:k,pixel,center};surveyCache.set(key,tile);}
    tile.used=now;tiles.push(tile);
  }
  for(let face=0;face<12;face++)walk(face,0,0,1,0,face);
  const score=t=>world[3]*t.center[0]+world[7]*t.center[1]+world[11]*t.center[2];
  tiles.sort((a,b)=>score(b)-score(a));
  gl.uniform1i(solid,8);gl.uniform1f(background.uniform,background.strength);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,surveyIndices);
  for(const tile of tiles){
    if(tile.tex){
      bind(tile.mesh);gl.bindTexture(gl.TEXTURE_2D,tile.tex);gl.drawElements(gl.TRIANGLES,384,gl.UNSIGNED_SHORT,0);
    }else if(!tile.loading && surveyPending<3 && now>=surveyRetry)surveyLoad(tile);
  }
  for(const [key,tile] of surveyCache){
    if(!tile.loading && tile.used!==now && (now-tile.used>15000 || surveyCache.size>80)){
      if(tile.tex){gl.deleteTexture(tile.tex);gl.deleteBuffer(tile.mesh);}
      surveyCache.delete(key);
    }
  }
  const status=surveyRetry>now?translate("DSS2 indisponible · fond local actif"):tiles.some(t=>t.tex)?translate("DSS2 · plaques photographiques"):translate("Chargement des plaques DSS2…");
  if($("survey-status").textContent!==status)$("survey-status").textContent=status;
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,elements);gl.uniform1i(solid,0);
}

const starTiles=[];
let inFlight=0;

function prepareStars(){
  for(const [level,nx] of [4,12,36].entries()){
    const step=360/nx;
    for(let y=0;y<nx/2;y++)for(let x=0;x<nx;x++){
      const dec=-90+(y+.5)*step,ra=(x+.5)*step;
      const center=direction(ra,dec);
      const radius=Math.max(...[-1,1].map(sign=>{
        const corner=direction(ra+step/2,dec+sign*step/2);
        return Math.hypot(...corner.map((v,j)=>v-center[j]));
      }));
      starTiles.push({level,center,radius,file:"stars/"+level+"-"+(y*nx+x)+".bin",used:0});
    }
  }
}
async function loadStars(tile){
  tile.loading=true;inFlight++;
  try{
    const response=await fetch(tile.file);
    if(!response.ok)throw Error(response.status);
    const data=new Float32Array(await response.arrayBuffer());
    if(!data.length || data.length%4)throw Error(translate("Tuile incomplète"));
    tile.mesh=buffer(gl.ARRAY_BUFFER,data);tile.count=data.length/4;
  }catch{tile.retry=performance.now()+30000;}
  finally{tile.loading=false;inFlight--;}
}
function drawStars(world,field,height){
  if(background.strength<=0)return;
  const now=performance.now(),limit=field<32?2:field<85?1:0;
  const active=starTiles.filter(t=>t.level<=limit && visible(t,world));
  const distance=t=>1-(world[3]*t.center[0]+world[7]*t.center[1]+world[11]*t.center[2]);
  active.sort((a,b)=>a.level-b.level || distance(a)-distance(b));
  gl.uniform1i(solid,6);gl.uniform1f(background.uniform,background.strength);
  gl.uniform1f(pointScale,Math.max(1,Math.min(3,height/650)));
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE);
  for(const tile of active){
    tile.used=now;
    if(!tile.mesh){
      if(!tile.loading && inFlight<4 && !(tile.retry>now))loadStars(tile);
      continue;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,tile.mesh);
    gl.vertexAttribPointer(pos,3,gl.FLOAT,false,16,0);gl.vertexAttribPointer(uv,1,gl.FLOAT,false,16,12);
    gl.drawArrays(gl.POINTS,0,tile.count);
  }
  gl.disable(gl.BLEND);gl.uniform1i(solid,0);
  for(const tile of starTiles){
    if(tile.mesh && now-tile.used>15000){gl.deleteBuffer(tile.mesh);tile.mesh=null;}
  }
}

let astrometryButton;
function positionAstrometryButton(matrix, visiblePhoto){
  if(!astrometryButton)return;
  const photo=state.current;
  if(!visiblePhoto || !(photo.preview || photo.texture)){astrometryButton.hidden=true;return;}
  const n=state.grid, last=photo.vertices.length-1;
  const corners=[];
  for(const index of [0,n,last,last-n]){
    const [x,y,z]=photo.vertices[index];
    const clip=i=>matrix[i]*x+matrix[i+4]*y+matrix[i+8]*z+matrix[i+12];
    const w=clip(3);
    if(w<=0){astrometryButton.hidden=true;return;}
    corners.push([(1+clip(0)/w)*canvas.clientWidth/2,(1-clip(1)/w)*canvas.clientHeight/2]);
  }
  // Find the displayed lower-left corner even when the exposure is rotated.
  if(photo.astrometryCorner===undefined){
    const score=([x,y])=>y-x;
    const corner=corners.reduce((best,p)=>score(p)>score(best)?p:best);
    photo.astrometryCorner=corners.indexOf(corner);
  }
  // Keep the same point in the image mesh as the view moves and rotates.
  const i=photo.astrometryCorner;
  const u=(i===0 || i===3 ? 0.065 : 0.935)*n;
  const v=(i<2 ? 0.038 : 0.962)*n;
  const cell=Math.floor(v)*(n+1)+Math.floor(u);
  const du=u%1,dv=v%1;
  const weights=du+dv<=1 ? [1-du-dv,du,dv,0] : [0,1-dv,1-du,du+dv-1];
  const indices=[cell,cell+1,cell+n+1,cell+n+2];
  const point=[0,1,2].map(axis=>indices.reduce((sum,j,k)=>sum+weights[k]*photo.vertices[j][axis],0));
  const clip=k=>matrix[k]*point[0]+matrix[k+4]*point[1]+matrix[k+8]*point[2]+matrix[k+12];
  const w=clip(3);
  const left=(1+clip(0)/w)*canvas.clientWidth/2,top=(1-clip(1)/w)*canvas.clientHeight/2;
  if(w<=0 || left<0 || top<0 || left>canvas.clientWidth || top>canvas.clientHeight){astrometryButton.hidden=true;return;}
  // Fit the visible disc between the anchor and the two adjacent photo edges.
  const [x,y]=corners[i];
  const edgeDistance=([ex,ey])=>Math.abs((ex-x)*(top-y)-(ey-y)*(left-x))/(Math.hypot(ex-x,ey-y)||1);
  const radius=Math.min(15,edgeDistance(corners[(i+1)%4]),edgeDistance(corners[(i+3)%4]));
  astrometryButton.style.setProperty("--disc",Math.max(1,2*radius-2)+"px");
  astrometryButton.style.left=left+"px";
  astrometryButton.style.top=top+"px";
  astrometryButton.hidden=false;
}
function showAstrometryControl(photo){
  astrometryButton?.remove();
  const button=document.createElement("button");
  button.className="astrometry";
  button.type="button";
  button.innerHTML='<svg aria-hidden="true" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="16" cy="16" r="14"/><g transform="rotate(-40 16 16)"><rect x="6" y="12" width="20" height="8" rx="1"/><path d="M10 12v4m4-4v3m4-3v4m4-4v3"/></g></svg>';
  button.title=translate("Astrométrie");
  button.setAttribute("aria-label",translate("Astrométrie")+" · "+photo.name);
  button.setAttribute("aria-pressed",String(Boolean(photo.showAnnotations)));
  button.hidden=true;
  canvas.after(button);
  astrometryButton=button;
  button.onclick=async()=>{
    button.disabled=true;
    try{
      if(!photo.annotations){
        photo.annotations=await fieldObjects(photo,(row,point)=>inPhoto(row,point,state.grid),direction,translate,[...catalogues.ic,...catalogues.ngc,...catalogues.messier,...catalogues.caldwell]);
        if(!photo.annotations.length){
          const [x,y,z]=photo.center;
          const ra=(Math.atan2(z,x)/rad+360)%360,dec=Math.asin(y)/rad;
          photo.annotations=[{center:photo.center,name:photo.name,label:ra.toFixed(2)+"° "+dec.toFixed(2)+"°",ra,dec,kind:photo.kind,source:"WCS"}];
        }
      }
      photo.showAnnotations=!photo.showAnnotations;
      if(photo.showAnnotations){
        photo.markers=createMarkers(photo,obj=>dialog(obj.label,[translate(obj.kind),translate("Ascension droite")+" "+obj.ra.toFixed(5)+"°",translate("Déclinaison")+" "+obj.dec.toFixed(5)+"°",translate("Source")+" · "+obj.source,translate("Position du catalogue. L’objet peut être trop faible pour être visible sur la photo.")]));
      }else {photo.markers.layer.remove();photo.markers=null;}
      button.setAttribute("aria-pressed",String(photo.showAnnotations));
    }catch{
      $("notice").textContent=translate("Annotations indisponibles.");
    }finally{button.disabled=false;}
  };
}
const photoMatches=new Map();
function matchObservations(){
  const groups=new Map();
  const norm=name=>name.toUpperCase().replace(/\s+/g,"");
  function keys(obj){
    return [norm(obj.name),...(obj.alias.match(/\b(?:NGC|IC|M)\s*\d+\b/gi)||[]).map(norm)];
  }
  for(const obj of Object.values(catalogues).flat()){
    const ids=keys(obj);
    for(const key of ids){
      const names=groups.get(key)||new Set();
      ids.forEach(id=>names.add(id));groups.set(key,names);
    }
  }
  for(const [name,photos] of state.groups){
    const key=norm(name);
    for(const alias of groups.get(key)||[key]){
      const matches=photoMatches.get(alias)||[];
      matches.push(...photos);photoMatches.set(alias,matches);
    }
  }
}
const catalogues = {messier: [], ngc: [], caldwell: [], ic: [], ldn: [], sh2: []};
let selectedObjects = [], listLimit = 120;
let pointScale, labelMesh, labelTexture, labelCanvas, labelKey;
function prepareLabels(){
  labelCanvas=document.createElement("canvas");
  labelCanvas.width=1024; labelCanvas.height=512;
  labelMesh=gl.createBuffer();
  labelTexture=gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D,labelTexture);
  gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
}
function drawLabels(matrix,height){
  const occupied=new Set(), points=[], names=[];
  const scale=Math.min(2,Math.max(1,height/800));
  const width=cardboard ? canvas.width/2 : state.session ? height : canvas.width;
  function add(obj){
    if(names.length>=128)return;
    const [x,y,z]=obj.center;
    const project=i=>matrix[i]*x+matrix[i+4]*y+matrix[i+8]*z+matrix[i+12];
    const w=project(3);
    if(w<=0)return;
    const u=project(0)/w,v=project(1)/w;
    if(Math.abs(u)>1 || Math.abs(v)>1)return;
    const cell=Math.floor((u+1)*width/(110*scale))+","+Math.floor((v+1)*height/(75*scale));
    if(occupied.has(cell))return;
    occupied.add(cell);
    const i=names.length;
    names.push(obj.name);
    points.push(x,y,z,i%16,Math.floor(i/16));
  }
  // Place each coordinate near the middle of the visible part of its line.
  if(opacity>0){
    for(const photo of state.rows){
      if(state.session && photo.showAnnotations && visible(photo,matrix)){
        for(const obj of photo.annotations)add(obj);
      }
    }
  }
  const dec=Math.atan2(matrix[7],Math.hypot(matrix[3],matrix[11]))/rad;
  const ra=Math.atan2(matrix[11],matrix[3])/rad;
  if($("meridians").checked){
    for(let a=0;a<360;a+=15)add({name:a+"°",center:direction(a,Math.max(-89.9,Math.min(89.9,dec)))});
  }
  if($("parallels").checked){
    for(let d=-80;d<=80;d+=10)add({name:(d>0?"+":"")+d+"°",center:direction(ra,d)});
  }
  for(const obj of selectedObjects)add(obj);
  if(!names.length)return;
  gl.bindTexture(gl.TEXTURE_2D,labelTexture);
  const key=JSON.stringify(names);
  if(key!==labelKey){
    labelKey=key;
    const ctx=labelCanvas.getContext("2d");
    ctx.clearRect(0,0,1024,512);
    ctx.font="bold 15px sans-serif";ctx.textAlign="center";
    names.forEach((name,i)=>{
      const x=(i%16)*64+32,y=Math.floor(i/16)*64+32;
      ctx.strokeStyle="#edc480";ctx.lineWidth=2;
      ctx.beginPath();ctx.arc(x,y,5,0,2*Math.PI);ctx.stroke();
      ctx.strokeStyle="#14171a";ctx.lineWidth=3;ctx.strokeText(name,x,y+22,61);
      ctx.fillStyle="#ffe19e";ctx.fillText(name,x,y+22,61);
    });
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,labelCanvas);
  }
  bind(labelMesh);
  gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.DYNAMIC_DRAW);
  gl.uniform1i(solid,7);gl.uniform1f(pointScale,scale);
  gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  gl.drawArrays(gl.POINTS,0,names.length);gl.disable(gl.BLEND);
}
function appendCatalogueRows(query){
  let shown=0;
  for(const obj of selectedObjects){
    if(!obj.search.includes(query))continue;
    if(shown++===listLimit){
      const more=document.createElement("button");
      more.textContent=translate("Afficher la suite");
      more.onclick=()=>{listLimit+=120;list();};
      $("list").append(more);break;
    }
    const b=document.createElement("button");b.className="row";b.dataset.name=obj.name;
    b.classList.toggle("active",state.current===obj);
    const label=document.createElement("span"),desc=document.createElement("small");
    label.textContent=obj.name;
    const photos=photoMatches.get(obj.name.replace(/\s+/g,""));
    desc.textContent=translate(obj.kind)+" · "+(photos?.length ? photos.length+translate(photos.length===1?" prise S50":" prises S50") : translate("Repère du catalogue"));
    label.append(desc);b.append(label);
    b.onclick=()=>{
      if(photos?.length){choose(photos[photos.length-1]);return;}
      state.polaris=false;state.current=obj;$("target").textContent=obj.name;
      $("detail").textContent=translate(obj.kind)+translate(" · Repère du catalogue");
      center();list();
    };
    $("list").append(b);
  }
}

async function start(){
  if(!gl)throw Error(translate("WebGL est indisponible. Active l’accélération graphique dans le navigateur."));
  const res=await fetch("atlas/catalog.json",{cache:"no-store"});
  if(!res.ok)throw Error(translate("Lance Lancer.cmd pour importer les photos."));
  const data=await res.json();state.rows=data.photos;
  state.groups=new Map();
  for(const r of state.rows){if(!state.groups.has(r.name))state.groups.set(r.name,[]);state.groups.get(r.name).push(r);}
  state.groups=new Map([...state.groups].sort((a,b)=>a[0].localeCompare(b[0],document.documentElement.lang,{numeric:true})));
  $("count").textContent=state.groups.size+translate(" cibles · ")+state.rows.length+" photos";
  $("report").onclick=()=>dialog(translate("Rapport d’importation"),[observations,data.filtered+translate(" prises écartées après le filtrage des dossiers."),data.errors.length+translate(" prises admises sans projection."),...data.errors.map(e=>e.source+" — "+(/WCS|projection/i.test(e.reason)?translate("Résolution astrométrique requise")+" · ":"")+translate(e.reason))]);
  const observations=$("count").textContent;
  await Promise.all(Object.keys(catalogues).map(async name=>{
    try{
      const response=await fetch((["ic","ldn","sh2"].includes(name)?"catalog-data/":"")+name+".json");
      if(!response.ok)throw Error(name);
      catalogues[name]=(await response.json()).map(obj=>({...obj,
        center:direction(obj.ra,obj.dec),radius:.8*rad,
        search:(obj.name+" "+translate(obj.kind)+" "+obj.alias).toLowerCase().replace(/\s/g,"")
      }));
    }catch{
      $("show-"+name).disabled=true;
      $("notice").textContent=translate("Catalogue indisponible")+" · "+name;
    }
  }));
  matchObservations();
  function updateSelection(){
    listLimit=120;
    selectedObjects=Object.entries(catalogues).filter(([key])=>$("show-"+key).checked).flatMap(([,rows])=>rows);
    $("catalog-title").textContent=selectedObjects.length?translate("Catalogue"):translate("Mes observations");
    $("count").textContent=[$("show-photos").checked?observations:"",selectedObjects.length?selectedObjects.length+" "+translate("objets"):""].filter(Boolean).join(" · ");
    $("list").setAttribute("aria-label",translate("Catalogue"));
    list();
  }
  for(const key of ["photos",...Object.keys(catalogues)])$("show-"+key).onchange=updateSelection;
  $("search").oninput=()=>{listLimit=120;list();};
  initGL(data.grid);list();zoom(60);
  const initial=state.groups.get("Polaris") || state.groups.values().next().value;
  if(initial)choose(initial[initial.length-1]);else $("notice").textContent=translate("Aucune photographie admissible avec une solution WCS.");
  requestAnimationFrame(desktop);
}
start().catch(e=>{$("notice").textContent=e.message;});
