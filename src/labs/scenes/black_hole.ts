// A black hole and its disc of hot gas. The light rays are really bent: each pixel follows a photon through Schwarzschild's geometry.
import { THREE, type Bench } from "../bench";

export interface S { T: number; rs: number; M: number }   // Hawking temperature (K), horizon radius (m), mass (kg)
export function build(b: Bench, s0: S) {
  b.view(0.5, 0.13, 17, [0, 0, 0]); b.lo = -0.6; b.hi = 1.2; b.near = 0.55; b.far = 1.6; void s0;
  const m = new THREE.ShaderMaterial({
    depthWrite: false, depthTest: false, uniforms: { t: { value: 0 }, eye: { value: new THREE.Vector3() }, inv: { value: new THREE.Matrix4() }, glow: { value: 0 } },
    vertexShader: "varying vec2 q;void main(){q=position.xy;gl_Position=vec4(position.xy,1.,1.);}",
    fragmentShader: `uniform float t,glow;uniform vec3 eye;uniform mat4 inv;varying vec2 q;
      float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float n(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      vec3 sky(vec3 d){vec3 c=vec3(0.);for(int k=0;k<2;k++){float s=k==0?90.:170.;vec3 p=d*s;float v=h(floor(p));vec3 f=fract(p)-.5;c+=smoothstep(.9965,1.,v)*exp(-dot(f,f)*14.)*mix(vec3(.7,.82,1.),vec3(1.,.85,.65),fract(v*7e3))*2.2;}float b=n(d*3.)*n(d*7.+4.);return c+vec3(.05,.07,.13)*b*b*2.4;}
      vec3 hot(float x){return mix(vec3(1.,.28,.05),mix(vec3(1.,.72,.36),vec3(.92,.96,1.),clamp(x*1.6-.7,0.,1.)),clamp(x*1.7,0.,1.));}
      void main(){
        vec4 a=inv*vec4(q,1.,1.);vec3 p=eye,v=normalize(a.xyz/a.w-eye);vec3 L=cross(p,v);float h2=dot(L,L);vec3 c=vec3(0.);float tr=1.;bool in_=false;float near=99.;
        for(int i=0;i<150;i++){
          float r2=dot(p,p),r=sqrt(r2);near=min(near,r);if(r<1.){in_=true;break;}if(r>24.&&dot(p,v)>0.)break;
          float d=clamp(r*.07,.035,.9);if(r>14.)d=r*.12;vec3 o=p;v+=-1.5*h2*p/(r2*r2*r)*d;p+=v*d;
          if(o.y*p.y<0.){float k=o.y/(o.y-p.y);vec3 s=mix(o,p,k);float R=length(s.xz);
            if(R>2.6&&R<9.){float w=2.2*pow(R,-1.5),an=atan(s.z,s.x);vec3 u=normalize(vec3(-s.z,0.,s.x));float be=sqrt(.5/(R-1.)),D=sqrt(1.-be*be)/(1.+be*dot(u,normalize(v)))*sqrt(1.-1./R);
              float g=n(vec3(R*2.6,cos(an+t*w)*3.,sin(an+t*w)*3.)),g2=n(vec3(R*9.,cos(an+t*w)*9.,sin(an+t*w)*9.));float I=pow(2.6/R,2.1)*(.45+.85*g+.35*g2)*smoothstep(2.6,3.,R)*smoothstep(9.,6.2,R);
              c+=tr*hot(D*pow(3./R,.75))*I*pow(D,3.)*1.9;tr*=1.-clamp(I*1.5,0.,.86);}}
        }
        if(!in_)c+=tr*sky(normalize(v));c+=vec3(.45,.65,1.)*glow*exp(-abs(near-1.35)*5.)*(in_?0.:1.);
        c=c/(1.+c*.45);gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }` });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), m); quad.frustumCulled = false; b.add(quad);
  return { update(q: S) { m.uniforms.glow.value = Math.max(0, Math.min(1.4, (Math.log10(Math.max(q.T, 1e-20)) - 2) / 6)); }, tick(t: number) { m.uniforms.t.value = t; m.uniforms.eye.value.copy(b.cam.position); m.uniforms.inv.value.copy(b.cam.projectionMatrixInverse).premultiply(b.cam.matrixWorld); } };
}
