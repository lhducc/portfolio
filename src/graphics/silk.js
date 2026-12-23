import { bindPortrait, portraitProgress, workBridge, edgeFlow } from './organism'
import * as THREE from 'three'

// Each vertex stores its position along the ribbon, filament offset and seed.
const vertexShader = `
uniform float time, aspect, progress, pixel, intro, markGain, unfold;
uniform vec2 pointer, origin;
attribute vec2 glyph;
attribute vec4 face, launch;
uniform float morph, faceScale, exposure;
uniform float nextChapter, orbitSize;
uniform vec2 orbitCenter;
uniform vec2 center;
uniform float life, waveGain;
uniform vec2 indexBand;
uniform vec4 projectMix;
uniform vec2 artCenter;
uniform float artScale, artGain, careerMix, reveal;
varying vec3 tint;
vec2 bezier(vec2 p0, vec2 p1, vec2 p2, vec2 p3, float t){
  vec2 mid=mix(p1,p2,t);
  return mix(mix(mix(p0,p1,t),mid,t),mix(mid,mix(p2,p3,t),t),t);
}
void main(){
  float u=position.x, v=position.y, seed=position.z;
  float phase=time+progress*1.4;
  float wispy=step(.68,seed);
  float dust=step(.995,seed);
  float f=v + wispy*(seed-.82)*.10;
  float wave=u*5.5+phase;
  float twist=u*7.5-phase+f*1.45;
  vec2 p=vec2(.54*u,.092*sin(wave)+.021*sin(2.*wave+f));
  p.y+=.095*f*cos(twist)+.036*sin(11.*u+phase+f*3.);
  p.y+=wispy*(seed-.82)*.21;
  p.y*=1.-.25*abs(u);
  p.y+=.13*u*min(progress,1.);
  p+=dust*vec2(sin(seed*4578.),cos(seed*3467.))*.42;
  p+=pointer*(.02+.025*v);
  p.y*=min(1.,aspect*1.7);
  gl_Position=vec4((origin+p)*vec2(2.,-2.),0.,1.);
  gl_PointSize=pixel*(1.7+wispy*.2+dust*.4);
  float glow=.34+.66*pow(abs(cos(6.*f+phase+u*5.)),2.);
  glow*=1.-smoothstep(.45,1.1,abs(u));
  glow*=1.-smoothstep(.13,.22,abs(p.y));
  // Echo the mark's jade and mint, softened for additive overlap.
  vec3 jade=vec3(.33,.78,.61);
  vec3 mint=vec3(.79,.98,.89);
  tint=mix(jade,mint,smoothstep(.05,1.,v))*
       glow*(.135+wispy*.065+dust*.38);
  if(artScale>0.){
    // Cognia's four sectors have straight gutters and an open right side.
    float a=3.141593*u;
    float b=6.283185*seed+.5*time;
    float quadrant=floor(seed*4.);
    vec2 side=vec2(2.*mod(quadrant,2.)-1.,2.*step(2.,quadrant)-1.);
    float t=.5+.5*u;
    float angle=t*(side.x>0.?1.125:1.5708);
    float layer=.5+.5*v;
    float r=sqrt(mix(.016,.134,layer))+.007*sin(4.*a+time*2.+v*6.)+.009*cos(b*12.);
    vec3 cog=vec3(side*(.021+r*vec2(sin(angle),cos(angle))),.053*sin(b*12.+a));
    float amp=.36*sqrt(max(0.,1.-u*u));
    float voice=sin(13.*u+time*4.+v*2.)*.6+.35*sin(22.*u-time*3.);
    vec3 sound=vec3(.45*u,amp*(.62*voice+.46*v),.21*cos(a*2.+v*2.));
    float page=floor((1.+v)*4.)/7.;
    float sheet=fract(seed*5.);
    sheet=mix(sheet,step(.5,sheet),.97*step(.72,seed));
    vec3 book=vec3(.43*u*(1.-.24*page),.38*(sheet-.5)+.14-.10*abs(u)-.225*page*sin(1.85*abs(u)),.30*(sheet-.5));
    book.y+=.022*sin(time*2.+page*4.)*abs(u)+.065*sin(abs(u)*5.+3.)*abs(u);
    // The gold leaf sits just above the right page.
    if(seed>.97){
      float fold=.048*v*sin(3.14159*t);
      book=vec3(.23+.15*t+fold,-.26-.14*t+fold+.009*sin(time*2.),.04*v);
    }
    // Mental Model First: two crossing strokes, a rising tail and a four-point spark.
    vec2 stroke;
    if(seed<.33)
      stroke=bezier(vec2(-.47,.02),vec2(-.36,-.52),vec2(.20,.40),vec2(.35,-.01),t);
    else if(seed<.61)
      stroke=bezier(vec2(-.41,.12),vec2(-.17,-.25),vec2(.23,.32),vec2(.35,-.01),t);
    else if(seed<.82)
      stroke=bezier(vec2(-.26,.15),vec2(-.35,.05),vec2(-.05,-.51),vec2(.12,.06),t);
    else
      stroke=bezier(vec2(-.21,.19),vec2(.02,.19),vec2(.27,-.10),vec2(.35,-.01),t);
    float width=.008+.034*sin(3.14159*t);
    stroke.y+=width*(v+.36*sin(3.*a+b*5.)+.32*sin(time*2.+a));
    vec3 mark=vec3(stroke,.055*sin(b*5.+a));
    if(seed>.95){
      vec2 ray=vec2(cos(a),sin(a));
      float reach=1./pow(abs(ray.x)+abs(ray.y),4.);
      mark=vec3(vec2(.39,-.08)+(.084+.007*sin(time*3.))*ray*reach*sqrt(layer),0.);
    }
    vec3 shape=cog*projectMix.x+sound*projectMix.y+book*projectMix.z+mark*projectMix.w;
    shape.xy+=shape.z*pointer*.36;
    // Three filament bundles spiral from the skill figure into the selected project.
    float strand=floor(seed*3.);
    float spin=3.75*u+strand*2.094395+time*.8+v*.52;
    float radius=.195+.054*cos(3.14159*u+time*.6)+.045*sin(5.*v+2.*u);
    vec3 helix=vec3(radius*cos(spin),.47*u+.04*v,radius*sin(spin));
    helix.x+=.095*u;
    shape=mix(shape,helix,careerMix);
    // Each sculpture opens along its own axis, leaving the media clear.
    if(reveal>0.){
      float openT=smoothstep(.16*seed,.8+.2*seed,reveal);
      vec2 axis=vec2(cos(a),sin(a));
      vec2 curtain=axis*vec2(.52,.405);
      curtain+=.04*vec2(cos(b),sin(b));
      vec2 direction=projectMix.x*vec2(-axis.y,axis.x)+projectMix.y*vec2(0.,sign(sound.y))+
        projectMix.z*vec2(sign(u),0.)+projectMix.w*vec2(sin(2.*a),cos(a));
      shape.xy=mix(shape.xy,curtain,openT)+.18*sin(3.14159*openT)*direction;
      shape.z*=1.-openT;
    }
    float noise=smoothstep(.93,1.,fract(seed*17.));
    shape.xy+=noise*.16*vec2(sin(u*563.+time),cos(seed*3728.-time));
    vec2 target=artCenter+shape.xy*artScale*vec2(1./aspect,1.)/(1.-.4*shape.z);
    gl_Position.xy=target*vec2(2.,-2.);
    float flash=pow(.5+.5*cos(6.*a-time*3.+v),6.);
    float shine=.45+.45*cos(b+a);
    vec3 indigo=mix(vec3(.19,.13,1.),vec3(.51,.45,1.),.5+.24*side.x-.20*side.y);
    indigo*=1.45+.55*cos(4.*a+v*5.-time*2.);
    vec3 pink=mix(vec3(.52,.035,1.),vec3(1.,.12,.46),.5+.5*sin(a+v+time));
    vec3 sky=mix(vec3(.02,.54,1.),vec3(.23,.93,1.),shine);
    if(seed>.97) sky=vec3(1.,.61,.09);
    vec3 silver=mix(vec3(.02,.81,.86),vec3(.91,.96,1.),smoothstep(.25,.70,seed));
    if(seed>.82) silver=vec3(.01,.84,1.)*1.55;
    vec3 ink=indigo*projectMix.x+pink*projectMix.y+sky*projectMix.z+silver*projectMix.w*.49;
    tint=mix(ink,mix(vec3(.12,.8,.52),mint,shine),careerMix)*
      (.074+.05*flash+.045*noise)*max(.32,.94+2.3*shape.z)*artGain;
    tint*=mix(1.,(1.-smoothstep(.72,1.,abs(u)))*(.65+.6*step(1.5,strand)),careerMix);
    gl_PointSize=pixel*(1.48+.24*flash);
  }
  if(nextChapter>0.){
    // Carry each project vertex into the two arcs, keeping its source position.
    float t=smoothstep(seed*.18,.82+seed*.18,nextChapter);
    float inner=step(.60,seed);
    float a=2.59*u+3.14159*(1.-inner)+.13*sin(time+v*2.);
    float twistAngle=2.5*a+time+v*1.7;
    float radius=mix(.40,.23,inner)+.07*v*cos(twistAngle)+.04*sin(twistAngle);
    vec3 ring=vec3(radius*cos(a),radius*sin(a),.12*sin(twistAngle)+v*.08);
    ring.xy+=ring.z*(pointer*.32+vec2(.15,-.18));
    ring.xy+=wispy*(seed-.82)*.15*vec2(cos(a),sin(a));
    ring.xy+=dust*.32*vec2(cos(seed*4542.),sin(seed*2134.));
    float core=step(.988,seed)*(1.-dust);
    ring.xy=mix(ring.xy,.026*sqrt(abs(v))*vec2(cos(50.*u),sin(50.*u)),core);
    vec2 end=orbitCenter+ring.xy*orbitSize*vec2(1./aspect,1.);
    float arc=4.*t*(1.-t);
    vec2 flow=vec2(.055*sin(3.14159*u+time),.052*cos(2.*a+time+v));
    gl_Position.xy=mix(gl_Position.xy,end*vec2(2.,-2.),t)+arc*flow;
    gl_PointSize=mix(gl_PointSize,pixel*(1.7+wispy*.2+dust*.4),t);
    vec3 hue=mix(mint,jade,inner);
    float brightness=.10+.09*cos(twistAngle+v*4.)+.07*wispy+.27*dust;
    tint=mix(tint,hue*brightness*min(markGain,1.8),t);
    // Keep the moving project names legible as the two shapes overlap.
    float margin=abs(gl_Position.y-indexBand.x)-indexBand.y;
    tint*=mix(.085,1.,smoothstep(0.,.15,margin))*(1.-.34*arc);
  }
  if(morph>0.){
    // Strands nearest the portrait arrive first, then the finer trailing dust.
    float layer=.50*seed+.32*(.5-.5*u)+.18*(.5+.5*v);
    float blend=smoothstep(.34*layer,.56+.44*layer,morph);
    vec3 q=face.xyz;
    float yaw=.32*pointer.x+.033*sin(time*1.9);
    float pitch=.19*pointer.y;
    q.xz=mat2(cos(yaw),-sin(yaw),sin(yaw),cos(yaw))*q.xz;
    q.yz=mat2(cos(pitch),-sin(pitch),sin(pitch),cos(pitch))*q.yz;
    float halo=smoothstep(.91,1.,seed);
    q.xy+=halo*vec2(sin(u*427.+time),cos(v*223.+time))*.19;
    vec2 dest=center+q.xy*faceScale*vec2(1./aspect,1.)/(1.-q.z*.08);
    float drift=4.*blend*(1.-blend);
    vec2 flow=vec2(.065*cos(wave+v),.105*sin(twist+blend*2.));
    gl_Position.xy=(mix(origin+p,dest,blend)+drift*flow)*vec2(2.,-2.);
    gl_Position.z=-q.z*blend;
    float shimmer=.89+.11*sin(time*5.+u*29.);
    float contour=pow(.5+.5*cos(280.*face.y-95.*q.z+time),5.);
    float power=face.w*(.85+.32*contour)*shimmer;
    vec3 ink=mix(vec3(.18,.83,.56),mint,smoothstep(.1,.86,power));
    tint=mix(tint,ink*power*exposure*(1.-.58*halo),blend);
    gl_PointSize=mix(gl_PointSize,pixel*(1.95+.45*seed),blend);
    // Pick out a sparse set of glints only while the particles are travelling.
    float glint=step(.991,fract(seed*53.))*drift*drift;
    tint=tint*(1.-.2*drift)+mint*.52*glint;
    gl_PointSize+=pixel*.95*glint;
  }
  if(life>0.){
    float age=life-launch.w;
    float pull=smoothstep(0.,.28,age);
    vec2 path=launch.xy+vec2(.38*launch.z,-.13)*pull;
    vec2 anchor=center+path*faceScale*vec2(1./aspect,1.);
    float gather=smoothstep(0.,.24,age);
    float swirl=sin(gather*3.14159);
    gl_Position.xy=mix(gl_Position.xy,anchor*vec2(2.,-2.),gather)
      +swirl*.035*vec2(sin(seed*81.),cos(u*43.));
    tint=(tint+mint*.065*swirl)*(1.-smoothstep(.07,.22,age));
  }
  tint*=waveGain;
  if(intro<4.5){
    // Trace two opposing arcs, then release the same points into the wave.
    float inner=step(.73,seed);
    float along=.5+.5*u;
    float draw=smoothstep(.24,1.34,intro-.48*inner-.50*along);
    float release=smoothstep(2.84,4.16,intro-.19*seed-.07*v);
    float a=.55+5.18*along+3.141593*inner;
    a+=(1.-draw)*(1.8+.55*f)+release*1.1;
    float haze=step(.72,abs(f));
    float r=mix(.42,.23,inner)+.07*f;
    r+=haze*(.06+.1*(1.-draw))*sin(4.*a+time*3.+f*8.);
    r+=.12*(1.-draw)*sin(3.*a+f*4.);
    vec2 arc=vec2(cos(a),sin(a))*r*draw;
    // The lettering, spark and particles share one horizontal reveal.
    float size=min(.16,.21*aspect);
    arc.x+=1.37*unfold;
    float intensity=mix(.056,.016,haze)*draw*draw*max(.19,pow(size/.31,2.)*markGain);
    vec3 brand=mix(vec3(.97,.96,.88),vec3(.24,.95,.61),inner);
    if(seed<.25){
      // Particles condense at the reveal edge and lift off the same letters.
      float edge=unfold-(glyph.x+1.87)/2.67;
      float forming=1.-smoothstep(-.04,.1,edge);
      float lift=smoothstep(2.74,3.24,intro-.15*glyph.x-.12*f);
      float shimmer=smoothstep(-.06,.03,edge)*forming*(1.-smoothstep(.89,1.,unfold));
      arc=glyph+vec2(1.37*(1.-unfold),0.);
      arc+=vec2(cos(a*3.),sin(a*2.))*(forming*.08+lift*.19)*f;
      release=smoothstep(2.96,4.28,intro-.09*glyph.x-.1*f);
      intensity=(shimmer*.14+lift*.11)*markGain*pow(size/.16,2.);
      brand=mix(mint,jade,.5+.5*f);
    }
    arc*=size*vec2(1./aspect,1.);
    vec2 path=mix(arc,origin+p,release);
    path.y+=.11*sin(3.14159*release)*sin(a+f);
    gl_Position.xy=path*vec2(2.,-2.);
    tint=mix(brand*intensity,tint,release);
  }
}`
const fragmentShader = `
varying vec3 tint;
void main(){
  gl_FragColor=vec4(tint*(1.-smoothstep(.15,.63,length(gl_PointCoord-.5))),1.);
}`

// Sample the same Manrope lettering once in units of the Double C diameter.
function sampleName(coords, rand) {
  const glyph = new Float32Array((coords.length / 3) * 2)
  const mask = document.createElement('canvas')
  mask.width = 416
  mask.height = 200
  const ctx = mask.getContext('2d')
  ctx.font = '800 176.64px "Manrope Variable", sans-serif'
  ctx.letterSpacing = '-10.6px'
  ctx.fillText('lhdu', 0, 156)
  const pixels = ctx.getImageData(0, 0, 416, 200).data
  const ink = []
  for (let i = 3; i < pixels.length; i += 4) if (pixels[i] > 127) ink.push(i >> 2)
  for (let i = 0; i < coords.length / 3; i++) {
    if (coords[3 * i + 2] >= 0.25) continue
    const k = ink[Math.floor(rand() * ink.length)]
    glyph[2 * i] = (k % 416) / 128 - 1.91
    glyph[2 * i + 1] = (Math.floor(k / 416) - 100) / 128
  }
  return glyph
}

export function createSilk(canvas, paused) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true })
  const scene = new THREE.Scene(),
    camera = new THREE.Camera()
  const uniforms = {
    reveal: { value: 0 },
    careerMix: { value: 0 },
    projectMix: { value: new THREE.Vector4(1, 0, 0, 0) },
    artScale: { value: 0 },
    artGain: { value: 1 },
    artCenter: { value: new THREE.Vector2() },
    indexBand: { value: new THREE.Vector2() },
    life: { value: 0 },
    waveGain: { value: 1 },
    nextChapter: { value: 0 },
    orbitSize: { value: 0 },
    orbitCenter: { value: new THREE.Vector2() },
    morph: { value: 0 },
    faceScale: { value: 1 },
    exposure: { value: 1 },
    center: { value: new THREE.Vector2() },
    intro: { value: 4.5 },
    unfold: { value: 0 },
    time: { value: 0 },
    aspect: { value: 1 },
    progress: { value: 0 },
    pixel: { value: 1 },
    origin: { value: new THREE.Vector2() },
    pointer: { value: new THREE.Vector2() },
  }
  const geometry = new THREE.BufferGeometry()
  const mobile = innerWidth < 650
  const strands = mobile ? 110 : 246,
    samples = mobile ? 640 : 1100
  // Match the desktop exposure when fewer particles trace the mark.
  uniforms.markGain = { value: (246 * 1100) / (strands * samples) }
  const coords = new Float32Array(strands * samples * 3)
  let seed = 47
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  for (let i = 0; i < strands; i++) {
    const f = rand() * 2 - 1
    for (let j = 0; j < samples; j++) {
      const k = 3 * (i * samples + j)
      coords[k] = (2 * (j + rand())) / samples - 1
      coords[k + 1] = f
      coords[k + 2] = rand()
    }
  }
  geometry.setAttribute('position', new THREE.BufferAttribute(coords, 3))
  if (canvas.closest('.opening')) {
    geometry.setAttribute('glyph', new THREE.BufferAttribute(sampleName(coords, rand), 2))
  }
  const material = new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader,
    uniforms,
    blending: THREE.AdditiveBlending,
    transparent: true,
    depthWrite: false,
    depthTest: false,
  })
  const points = new THREE.Points(geometry, material)
  points.frustumCulled = false
  scene.add(points)
  const target = new THREE.Vector2()
  const stage = canvas.parentElement
  const opening = stage.getAnimations().find((a) => a.animationName === 'arrival')
  let frame,
    last = 0
  const about = document.getElementById('about')
  const exploration = document.getElementById('exploration')
  const work = document.getElementById('work')
  const career = work.querySelector('.career-art')
  const body = exploration.querySelector('.organism')
  const showcase = document.getElementById('projects')
  const art = work.querySelector('.project-art')
  const projectTarget = new THREE.Vector4()
  const projectIndex = showcase.querySelector('.project-index')
  const projectChange = new MutationObserver(() => {
    if (paused) render()
  })
  projectChange.observe(work, {
    attributes: true,
    attributeFilter: ['data-project', 'data-preview'],
  })
  let cleared = false
  const contact = document.getElementById('contact')
  const request = new AbortController()
  fetch(new URL('../assets/origin.bin', import.meta.url), { signal: request.signal })
    .then((response) => {
      if (!response.ok) throw Error('Portrait unavailable')
      return response.arrayBuffer()
    })
    .then((buffer) => {
      const data = new Int16Array(buffer)
      const face = new Float32Array(strands * samples * 4)
      // Cover every vertex once per pass without introducing scan-line patterns.
      const order = Uint32Array.from({ length: data.length / 4 }, (_, i) => i)
      for (let i = order.length - 1; i > 0; i--) {
        const j = Math.floor(rand() * (i + 1))
        const tmp = order[i]
        order[i] = order[j]
        order[j] = tmp
      }
      for (let i = 0; i < face.length; i += 4) {
        const k = order[(i / 4) % order.length] * 4
        face[i] = (data[k] - 189 + (rand() - 0.5) * 0.87) / 430
        face[i + 1] = (data[k + 1] - 244 + (rand() - 0.5) * 0.87) / 430
        face[i + 2] = (data[k + 2] / 100 - 44) / 430
        face[i + 3] = data[k + 3] / 10000
      }
      geometry.setAttribute('launch', new THREE.BufferAttribute(bindPortrait(face), 4))
      geometry.setAttribute('face', new THREE.BufferAttribute(face, 4))
      render()
    })
    .catch((error) => {
      if (!request.signal.aborted) console.warn(error)
    })
  function render(dt = 0) {
    uniforms.intro.value = opening?.currentTime == null ? 4.5 : opening.currentTime / 1000
    const t = uniforms.intro.value
    if (t < 4.5) {
      const unfold = THREE.MathUtils.smootherstep(t, 0.88, 2.42)
      const dissolve = THREE.MathUtils.smoothstep(t, 2.82, 3.48)
      uniforms.unfold.value = unfold
      stage.style.setProperty('--unfold', unfold)
      stage.style.setProperty('--dissolve', dissolve)
    }
    const small = innerWidth <= 650
    const chapter = exploration.getBoundingClientRect()
    const enter = portraitProgress(about, exploration, chapter.top)
    const exit = chapter.bottom / Math.min(innerHeight, chapter.height)
    const life = THREE.MathUtils.clamp(Math.min(enter, exit), 0, 1)
    const leavingPortrait = chapter.top > 0
    const contactTop = contact.getBoundingClientRect().top
    const projectTop = showcase.getBoundingClientRect().top
    const theme = projectTop < innerHeight * 0.5 && contactTop > innerHeight * 0.5
      ? work.dataset.project
      : ''
    if (stage.dataset.project !== theme) stage.dataset.project = theme
    const progressToContact = THREE.MathUtils.clamp(
      -projectTop / Math.max(1, contactTop - projectTop),
      0,
      1,
    )
    const toContact = paused ? Number(progressToContact >= 0.5) : progressToContact
    const edgeContact = paused ? 0 : edgeFlow(toContact)
    const inWork = !leavingPortrait && toContact < 1
    const rect = art.getBoundingClientRect()
    const history = career.getBoundingClientRect()
    const bridge = workBridge(body.getBoundingClientRect(), history, chapter)
    const toProjects = THREE.MathUtils.smoothstep(
      -chapter.bottom,
      0,
      showcase.offsetTop - career.parentElement.offsetTop,
    )
    const showArt = inWork && (paused ? history.top < innerHeight : bridge.travel > 0.12)
    const reveal = Number(work.dataset.preview === 'true' && showArt)
    uniforms.reveal.value = paused
      ? reveal
      : THREE.MathUtils.damp(uniforms.reveal.value, reveal, 5, dt)
    uniforms.artScale.value = 0
    if (showArt) {
      const mix = THREE.MathUtils.lerp
      const targetY = rect.top + 0.5 * rect.height - projectTop
      const edge = paused ? 0 : Math.max(edgeFlow(toProjects), edgeContact)
      const width = paused
        ? rect.width
        : mix(bridge.width, rect.width, toProjects) * (1 - 0.56 * edge)
      const cx = paused
        ? rect.left + 0.5 * rect.width
        : mix(bridge.x, rect.left + 0.5 * rect.width, toProjects) + edge * 0.435 * innerWidth
      let cy = mix(bridge.y, targetY, toProjects)
      if (paused) {
        cy = toProjects < 0.5 ? history.top + history.height / 2 : rect.top + rect.height / 2
      }
      // Follow the inline media frame even if the section is partially scrolled.
      const focus = uniforms.reveal.value
      cy = mix(cy, rect.top + rect.height / 2, focus)
      uniforms.artScale.value = mix(width, rect.width, focus) / innerHeight
      uniforms.careerMix.value = 1 - toProjects
      uniforms.artCenter.value.set(
        mix(cx, rect.left + rect.width / 2, focus) / innerWidth - 0.5,
        cy / innerHeight - 0.5,
      )
      uniforms.artGain.value =
        (uniforms.markGain.value * (width / 530) ** 1.7) / Math.max(1, innerHeight / 760) ** 2
      if (!paused) uniforms.artGain.value *= 1 - 0.7 * Math.max(edge, edgeFlow(bridge.travel))
      uniforms.artGain.value *= 1 - 0.87 * uniforms.reveal.value
      projectTarget.set(0, 0, 0, 0).setComponent(Number(work.dataset.project), 1)
      uniforms.projectMix.value.lerp(projectTarget, paused ? 1 : 1 - Math.exp(-6 * dt))
    }
    uniforms.life.value = leavingPortrait && !paused ? life : 0
    uniforms.waveGain.value =
      leavingPortrait && !paused ? 1 : 1 - THREE.MathUtils.smoothstep(life, 0.04, 0.85)
    if (showArt)
      uniforms.waveGain.value = paused ? 1 : THREE.MathUtils.smoothstep(bridge.travel, 0.12, 0.78)
    if (!leavingPortrait) uniforms.morph.value = 0
    if (toContact > 0) {
      const index = projectIndex.getBoundingClientRect()
      uniforms.indexBand.value.set(
        1 - (index.top + index.bottom) / innerHeight,
        index.height / innerHeight,
      )
      uniforms.waveGain.value = 1 - 0.72 * edgeContact
    }
    if (
      (leavingPortrait && !paused ? life >= 0.53 : inWork ? !showArt : life >= 0.85) &&
      t >= 4.5
    ) {
      if (!cleared) renderer.clear()
      cleared = true
      return
    }
    cleared = false
    // The strands are randomly distributed. Thin them as they fade away.
    const fraction =
      leavingPortrait && !paused ? 1 - 0.88 * THREE.MathUtils.smoothstep(life, 0.07, 0.53) : 1
    geometry.setDrawRange(0, Math.ceil(strands * fraction) * samples)
    uniforms.nextChapter.value = toContact
    uniforms.orbitSize.value =
      (Math.min(innerHeight * (small ? 0.31 : 0.66), innerWidth * (small ? 0.79 : 0.42)) *
        (1 - 0.56 * edgeContact)) /
      innerHeight
    uniforms.orbitCenter.value.set(
      (small ? 0 : Math.min(0.22, 315 / innerWidth)) + edgeContact * (small ? 0.435 : 0.21),
      small ? -0.215 : 0,
    )
    const scroll = window.scrollY / about.offsetTop
    const distance = about.getBoundingClientRect().top
    const extent = distance >= 0 ? about.offsetTop : about.offsetHeight
    const amount = Math.max(0, 1 - Math.abs(distance) / extent)
    const goal = geometry.hasAttribute('face') ? (distance < 0 && chapter.top > 0 ? 1 : amount) : 0
    const previous = uniforms.morph.value
    const morph =
      paused || Math.abs(goal - previous) < 0.0001
        ? goal
        : THREE.MathUtils.damp(previous, goal, 6, dt)
    uniforms.morph.value = distance < 0 && chapter.top > 0 ? goal : morph
    const height = Math.min(innerHeight * (small ? 0.4 : 0.74), innerWidth * (small ? 1.18 : 0.64))
    // Keep the portrait aligned with the right column of the capped bio layout.
    const spread = about.clientWidth - 2 * about.firstElementChild.offsetLeft
    uniforms.center.value.set(small ? 0 : (0.26 * spread) / innerWidth, small ? -0.2 : 0.035)
    uniforms.faceScale.value = height / innerHeight
    uniforms.exposure.value =
      (0.245 * (height / 570) ** 2 * uniforms.markGain.value) /
      (uniforms.pixel.value / renderer.getPixelRatio()) ** 2
    const progress = distance > 0 && geometry.hasAttribute('face') ? morph : Math.min(1, scroll)
    const x = small ? 0.5 : 0.5 + 0.2 * progress
    const y = THREE.MathUtils.lerp(small ? 0.55 : 0.59, small ? 0.26 : 0.42, progress)
    uniforms.origin.value.set(x - 0.5, y - 0.5)
    uniforms.progress.value = scroll
    renderer.render(scene, camera)
  }
  function resize() {
    const ratio = Math.min(devicePixelRatio, 1.75)
    renderer.setPixelRatio(ratio)
    renderer.setSize(innerWidth, innerHeight, false)
    uniforms.aspect.value = innerWidth / innerHeight
    uniforms.pixel.value = ratio * Math.max(1, innerHeight / 760)
    render()
  }
  function tick(now) {
    const dt = Math.min(100, now - last) / 1000
    uniforms.time.value += dt * 0.32
    last = now
    uniforms.pointer.value.lerp(target, 0.04)
    render(dt)
    frame = requestAnimationFrame(tick)
  }
  function move(e) {
    target.set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5)
  }
  function scroll() {
    if (paused) render()
  }
  function setPaused(value) {
    paused = value
    cancelAnimationFrame(frame)
    if (!paused) frame = requestAnimationFrame(tick)
  }
  resize()
  setPaused(paused)
  window.addEventListener('resize', resize)
  window.addEventListener('pointermove', move)
  window.addEventListener('scroll', scroll)
  return {
    setPaused,
    dispose() {
      projectChange.disconnect()
      request.abort()
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', move)
      window.removeEventListener('scroll', scroll)
      geometry.dispose()
      material.dispose()
      renderer.dispose()
    },
  }
}
