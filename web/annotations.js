// Project the same celestial directions as the WCS mesh used to draw each photo.
const cache=new Map();
async function catalogue(key){
  if(!cache.has(key)){
    const request=fetch(key==="named"?"field-stars.json":"catalog-data/"+key+".json").then(response=>{
      if(!response.ok)throw Error(key);
      return response.json();
    }).catch(error=>{cache.delete(key);throw error;});
    cache.set(key,request);
  }
  return cache.get(key);
}

export async function fieldObjects(photo,contains,direction,translate,extra=[]){
  const rad=Math.PI/180;
  const dec=Math.asin(photo.center[1])/rad;
  const span=2*Math.asin(Math.min(1,photo.radius/2))/rad;
  const band=d=>Math.min(17,Math.max(0,Math.floor((d+90)/10)));
  const requests=[];
  for(let i=band(dec-span);i<=band(dec+span);i++)requests.push(catalogue("hd-"+i));
  const [objects,named,...bands]=await Promise.all([catalogue("dso"),catalogue("named"),...requests]);
  const observed=[],seen=new Set();
  const normalize=s=>s.toUpperCase().replace(/\s/g,"");
  const target=normalize(photo.name);
  function add(obj,source){
    const center=direction(obj.ra,obj.dec);
    if(!contains(photo,center))return;
    const ids=[obj.name,...(obj.alias||"").split(" · ").filter(Boolean)];
    if(ids.some(id=>seen.has(normalize(id))))return;
    ids.forEach(id=>seen.add(normalize(id)));
    observed.push({...obj,source,center,label:ids.map(translate).join(" · "),target:ids.some(id=>normalize(id)===target)});
  }
  for(const obj of objects)add(obj,obj.name.split(/[ -]/)[0]+" · Stellarium");
  for(const obj of extra)add(obj,obj.name.split(" ")[0]+" · MyWorks");
  for(const stars of bands)for(const [id,ra,dec,mag] of stars)add({name:"HD "+id,alias:"",ra,dec,mag,kind:"Étoile"},"HD · Hipparcos");
  for(const [name,ra,dec] of named){
    const center=direction(ra,dec);
    if(!contains(photo,center))continue;
    const match=observed.find(o=>o.name.startsWith("HD ") && Math.hypot(...center.map((v,i)=>v-o.center[i]))<0.000005);
    if(match){match.label+=" · "+name;match.target ||= normalize(name)===target;}
    else add({name,ra,dec,kind:"Étoile"},"MyWorks");
  }
  observed.sort((a,b)=>Number(b.target)-Number(a.target) || Number(a.name.startsWith("HD "))-Number(b.name.startsWith("HD ")) || (a.mag??Infinity)-(b.mag??Infinity));
  return observed;
}

const ns="http://www.w3.org/2000/svg";
function element(type,parent){
  const node=document.createElementNS(ns,type);
  parent.append(node);
  return node;
}
function axisEnd(obj,angle,size){
  const rad=Math.PI/180,a=obj.ra*rad,d=obj.dec*rad,p=angle*rad,r=size*rad/2;
  const north=[-Math.sin(d)*Math.cos(a),Math.cos(d),-Math.sin(d)*Math.sin(a)];
  const east=[-Math.sin(a),0,Math.cos(a)];
  return obj.center.map((v,i)=>v*Math.cos(r)+(north[i]*Math.cos(p)+east[i]*Math.sin(p))*Math.sin(r));
}

export function createMarkers(photo,open,parent=document.getElementById("annotations")){
  const layer=element("g",parent);
  const items=photo.annotations.map(obj=>{
    const group=element("g",layer);
    if(open){
      group.setAttribute("role","button"); group.setAttribute("tabindex","0");
      group.setAttribute("aria-label",obj.label);
      group.onclick=()=>open(obj);
      group.onkeydown=e=>{if(["Enter"," "].includes(e.key)){e.preventDefault();open(obj);}};
    }
    const ring=element(obj.major?"ellipse":"circle",group);
    if(obj.major){ring.setAttribute("rx",1);ring.setAttribute("ry",1);}
    else ring.setAttribute("r",5);
    const label=element("text",group);label.textContent=obj.label;
    const ends=obj.major?[axisEnd(obj,obj.pa||0,obj.major),axisEnd(obj,(obj.pa||0)+90,obj.minor||obj.major)]:null;
    return {obj,group,ring,label,ends};
  });
  return {layer,items};
}

export function placeMarkers(markers,m,width,height,occupied,markedObjects){
  function project([x,y,z]){
    const value=i=>m[i]*x+m[i+4]*y+m[i+8]*z+m[i+12];
    const w=value(3);
    return w>0?[(1+value(0)/w)*width/2,(1-value(1)/w)*height/2]:null;
  }
  for(const {group,obj,ring,label,ends} of markers.items){
    const p=project(obj.center);
    const visible=p && p[0]>=0 && p[1]>=0 && p[0]<=width && p[1]<=height;
    const identity=obj.name+"|"+obj.ra+"|"+obj.dec;
    const show=visible && !markedObjects.has(identity);
    group.style.display=show?"":"none";
    if(!show)continue;
    markedObjects.add(identity);
    const [x,y]=p;
    group.setAttribute("transform",`translate(${x} ${y})`);
    if(ends){
      const [a,b]=ends.map(project);
      if(a && b)ring.setAttribute("transform",`matrix(${a[0]-x} ${a[1]-y} ${b[0]-x} ${b[1]-y} 0 0)`);
    }
    const length=label.getComputedTextLength()||obj.label.length*8;
    label.style.visibility="hidden";
    for(const [dx,dy] of [[8,-8],[8,20],[-length-8,-8],[-length-8,20],[8,-26],[8,38]]){
      const box=[x+dx,y+dy-14,x+dx+length,y+dy+3];
      if(box[0]<0||box[1]<0||box[2]>width||box[3]>height)continue;
      if(occupied.some(b=>box[0]<b[2] && box[2]>b[0] && box[1]<b[3] && box[3]>b[1]))continue;
      label.setAttribute("x",dx);label.setAttribute("y",dy);label.style.visibility="visible";occupied.push(box);break;
    }
  }
}

function edgeSide(a,b,p){
  return (a[1]*b[2]-a[2]*b[1])*p[0]+(a[2]*b[0]-a[0]*b[2])*p[1]+(a[0]*b[1]-a[1]*b[0])*p[2];
}
export function inPhoto(photo,ray,n){
    if(Math.hypot(...ray.map((v,i)=>v-photo.center[i]))>photo.radius+1e-7)return false;
    const v=photo.vertices;
    function inside(a,b,c){
      const sides=[edgeSide(a,b,ray),edgeSide(b,c,ray),edgeSide(c,a,ray)];
      return sides.every(s=>s>=-1e-12)||sides.every(s=>s<=1e-12);
    }
    for(let y=0;y<n;y++)for(let x=0;x<n;x++){
      const i=y*(n+1)+x;
      if(inside(v[i],v[i+1],v[i+n+1])||inside(v[i+1],v[i+n+2],v[i+n+1]))return true;
    }
    return false;
  }
