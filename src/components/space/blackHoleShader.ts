/**
 * Fragment shader for the hero black hole.
 *
 * Each pixel's ray is bent around a Schwarzschild black hole (radius 1) by integrating
 * the photon's acceleration -1.5·h²·p/r⁵. When the ray crosses the disk plane (y = 0)
 * it picks up the accretion disk's light, so the far side of the disk shows above and
 * below the shadow the way it does around a real one.
 *
 * Uniforms
 *   R   viewport size in device pixels
 *   T   time in seconds
 *   M   camera parallax, each axis in -0.5..0.5
 *   C   cursor position in device pixels (GL origin: bottom-left)
 *   CA  cursor black hole strength, 0 (off) to ~1.7 (grows during a merger)
 *   P   palette: 0 warm, 1 monochrome
 *   S   apparent size, 1 before a merger, larger after it (see merger.ts)
 *   F   merger flash, 0..1
 *   HS  gravitational-wave strain: amplitude, phase
 *   WV  gravitational-wave ripple: radius, amplitude, width (shader units)
 */
export const VERTEX_SHADER = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'

export const FRAGMENT_SHADER = /* glsl */ `
precision highp float;
uniform vec2 R;
uniform float T;
uniform vec2 M;
uniform vec2 C;
uniform float CA;
uniform float P;
uniform float S;
uniform float F;
uniform vec2 HS;
uniform vec3 WV;

const float DISK_INNER = 2.4;
const float DISK_OUTER = 10.0;
const float CAMERA_DISTANCE = 24.0;
const float CURSOR_RADIUS = 0.013;

float h1(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float h2(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n2(p);p=p*2.07+13.1;a*=.5;}return s;}

vec3 stars(vec3 d){
  vec3 c=vec3(0);
  for(int l=0;l<3;l++){
    float fl=float(l);
    vec3 p=d*(80.+fl*110.);
    vec3 i=floor(p);vec3 f=fract(p)-.5;
    float r=h1(i+fl*17.);
    if(r>.990-.002*fl){
      vec3 o=vec3(h1(i+1.),h1(i+2.),h1(i+3.))-.5;
      float b=smoothstep(.14-fl*.03,0.,length(f-o*.6))*(.25+.75*h1(i+5.))/(1.+fl);
      vec3 tint=mix(vec3(.72,.8,1.),vec3(1.,.86,.72),h1(i+9.));
      c+=tint*b*(.75+.25*sin(T*1.7+r*80.));
    }
  }
  return c;
}

vec3 temperature(float t){
  return mix(mix(vec3(.9,.22,.05),vec3(1.,.55,.2),smoothstep(0.,.5,t)),vec3(1.,.96,.88),smoothstep(.5,1.,t));
}

vec4 disk(vec3 p,vec3 rd){
  float r=length(p.xz);
  if(r<DISK_INNER*.85||r>DISK_OUTER)return vec4(0);
  // Keplerian shear: inner material orbits faster, stretching the dust into streaks.
  float ang=T*.32*pow(3./r,1.5);
  float c=cos(ang),s=sin(ang);
  vec2 q=mat2(c,-s,s,c)*p.xz;
  vec2 qn=q/r;
  float d1=fbm(vec2(r*5.5+qn.x*2.2,qn.y*2.2+r*.7));
  float d2=fbm(vec2(r*14.+qn.x*1.3,qn.y*1.3)+7.);
  float dens=pow(d1,1.6)*1.7+pow(d2,3.)*1.2;
  // Particles riding the same orbit.
  vec2 g=q*5.;vec2 gi=floor(g);vec2 gf=fract(g)-.5;
  float sparkA=step(.86,h2(gi))*smoothstep(.13,0.,length(gf-(vec2(h2(gi+3.),h2(gi+5.))-.5)*.6));
  vec2 g2=q*13.;vec2 gi2=floor(g2);vec2 gf2=fract(g2)-.5;
  float sparkB=step(.8,h2(gi2+9.))*smoothstep(.12,0.,length(gf2));
  float edge=smoothstep(DISK_INNER*.85,DISK_INNER*1.25,r)*smoothstep(DISK_OUTER,DISK_INNER*2.2,r);
  float t=clamp((DISK_OUTER-r)/(DISK_OUTER-DISK_INNER),0.,1.);
  // Relativistic beaming: the side moving towards the camera is brighter.
  vec3 v=normalize(vec3(-p.z,0.,p.x));
  float beam=pow(clamp(1.+.6*dot(v,-rd),.25,1.7),3.);
  float intensity=(dens*1.3+sparkA*2.6+sparkB*1.4)*edge*beam*(.35+1.6*t*t)*(1.+7.*F);
  return vec4(temperature(t)*intensity,clamp(edge*(dens*.75+.1),0.,.97));
}

void main(){
  vec2 fc=gl_FragCoord.xy;
  vec2 uv=(fc-.5*R)/R.y;

  // The cursor is a small lens of its own: it bends the rays before they leave the camera.
  vec2 dC=(fc-C)/R.y;
  float rc=length(dC);
  float mr=CURSOR_RADIUS*CA;
  if(CA>.001){uv-=(dC/max(rc,1e-4))*(mr*mr*2.6/max(rc,mr*.6));}
  // Portrait screens: zoom out so the whole disk fits the width.
  uv*=max(1.,.9*R.y/R.x);
  uv.y-=.06;

  // Gravitational waves from the merger: an expanding ripple...
  float rw=length(uv);
  float waveFront=0.;
  if(WV.y>0.){
    float d=(rw-WV.x)/WV.z;
    uv+=uv/max(rw,1e-3)*WV.y*exp(-d*d)*sin(d*3.1416);
    waveFront=WV.y*exp(-d*d*4.);
  }
  // ...and the plus/cross strain that squeezes space one way and stretches it the other.
  if(HS.x>0.){
    float hc=HS.x*cos(HS.y),hx=HS.x*sin(HS.y);
    uv=vec2(uv.x*(1.+hc)+uv.y*hx,uv.y*(1.-hc)+uv.x*hx);
  }
  // The merged black hole is heavier, so everything around it looks bigger.
  uv/=S;

  float yaw=M.x*.5;
  float pitch=.075+M.y*.12;
  vec3 ro=CAMERA_DISTANCE*vec3(sin(yaw)*cos(pitch),sin(pitch),-cos(yaw)*cos(pitch));
  vec3 fw=normalize(-ro);
  vec3 rt=normalize(cross(vec3(0,1,0),fw));
  vec3 up=cross(fw,rt);
  vec3 rd=normalize(fw*1.55+uv.x*rt+uv.y*up);

  vec3 p=ro;vec3 v=rd;
  vec3 hc=cross(p,v);float hh=dot(hc,hc);
  vec3 col=vec3(0);float transmit=1.;bool captured=false;float rmin=1e9;
  for(int i=0;i<170;i++){
    float r2=dot(p,p);float r=sqrt(r2);
    rmin=min(rmin,r);
    if(r<1.){captured=true;break;}
    float dt=clamp(.07*r,.025,1.3);
    v+=-1.5*hh*p/(r2*r2*r)*dt;
    vec3 np=p+v*dt;
    if(p.y*np.y<0.){
      vec3 hp=mix(p,np,p.y/(p.y-np.y));
      vec4 dc=disk(hp,normalize(v));
      col+=transmit*dc.rgb;
      transmit*=1.-dc.a;
    }
    p=np;
    if(transmit<.02)break;
    if(r>45.&&dot(p,v)>0.)break;
  }
  if(!captured){
    col+=transmit*stars(normalize(v));
    col+=vec3(1.,.6,.3)*.05*exp(-(rmin-1.5)*2.2);
  }
  // Merger flare from the gas caught between the two black holes.
  col+=vec3(1.,.82,.6)*F*2.*exp(-length(uv)*3.5);
  // A faint bright front marks where the gravitational wave is.
  col+=vec3(1.,.78,.55)*waveFront*7.;
  col=1.-exp(-col*1.15);

  if(CA>.001){
    col*=smoothstep(mr*.9,mr*1.02,rc);
    col+=vec3(1.,.82,.62)*exp(-pow((rc-mr*1.08)/(mr*.1),2.))*.9*CA;
    col+=vec3(1.,.6,.3)*.012*CA/max(rc,mr)*smoothstep(mr*6.,mr,rc);
  }
  if(P>.5){float l=dot(col,vec3(.3,.59,.11));col=vec3(l)*vec3(.94,.96,1.);}

  vec2 vu=(fc-.5*R)/R.y;
  col*=1.-.3*dot(vu,vu);
  col*=smoothstep(0.,.18,fc.y/R.y);
  gl_FragColor=vec4(pow(col,vec3(.92)),1.);
}
`
