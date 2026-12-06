import { useEffect, useRef } from 'react'

/**
 * Cromo prata líquido sobre preto, em loop perfeito. WebGL puro, sem
 * biblioteca.
 *
 * COMO O METAL PARECE METAL: o campo deformado é tratado como ALTURA. A cada
 * pixel calculamos a normal da superfície por diferenças finitas, refletimos a
 * câmera nela e lemos um "estúdio" de faixas claras e escuras. Cromo é isso:
 * não um degradê cinza, e sim o reflexo de um ambiente de alto contraste. É de
 * onde vêm os estouros brancos e os vincos preto no meio da fita.
 *
 * O LOOP NÃO TEM EMENDA porque todo coeficiente de `t` no campo é INTEIRO:
 * depois de uma volta completa de fase (TAU) o último quadro é idêntico ao
 * primeiro.
 *
 * Portado de `liquid-chrome.js` do projeto Claude Design "Liquid Chrome".
 * Os shaders estão verbatim; só o ciclo de vida virou idiomático em React.
 */

const TAU = Math.PI * 2

/** Teto de pixels desenhados por quadro (~1280x780). */
const MAX_PIXELS = 1_000_000
/** Menor fator de resolucao que o ajuste automatico pode usar. */
const QUALIDADE_MIN = 0.5

const VERT = `attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}`

const FRAG = `precision highp float;
uniform vec2 uRes;
uniform float uT;    // fase 0..TAU (loop exato)
uniform float uAmp;  // intensidade
uniform float uAmb;  // 1.0 = modo ambiente

const vec3 BG = vec3(0.016, 0.018, 0.023);

mat2 rot(float a){ return mat2(cos(a),-sin(a),sin(a),cos(a)); }

// Campo de altura. Todo coeficiente de t é INTEIRO, então o último quadro do
// loop é idêntico ao primeiro e a emenda não existe.
float field(vec2 uv, float t, float amp){
  vec2 p = uv * 2.7;
  p *= rot(0.10 * sin(t));
  for (int i = 0; i < 7; i++) {
    float fi = float(i) + 1.0;
    p += (0.72 * amp / fi) * vec2(
      sin(fi * 1.86 * p.y + t * (fi)),
      cos(fi * 1.62 * p.x - t * (fi + 1.0))
    );
    p *= rot(0.29);
  }
  return sin(p.x * 1.05 + p.y * 0.72);
}

// Estúdio de alto contraste: faixas duras, finas e cruzadas. É o reflexo delas
// na normal, e não um degradê cinza, que faz o olho ler "cromo".
vec3 env(vec3 r){
  float b1 = 0.5 + 0.5 * sin(r.y * 17.0 + 0.7);
  float b2 = 0.5 + 0.5 * sin(r.x * 11.0 - 1.2);
  float b = mix(b1, b1 * 0.65 + b2 * 0.35, 0.55);
  vec3 c = mix(vec3(0.045), vec3(0.97), smoothstep(0.26, 0.64, b));
  c += vec3(1.0) * pow(smoothstep(0.76, 1.0, b), 2.5) * 0.9;   // estouro branco
  c *= mix(0.52, 1.0, smoothstep(-0.9, 0.5, r.y));              // chão escuro
  return c;
}

void main(){
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  float t = uT;
  float amp = uAmp;

  float e = 1.6 / uRes.y;
  float h  = field(uv, t, amp);
  float hx = field(uv + vec2(e, 0.0), t, amp);
  float hy = field(uv + vec2(0.0, e), t, amp);

  vec3 n = normalize(vec3((h - hx) / e * 0.016, (h - hy) / e * 0.016, 1.0));
  vec3 V = vec3(0.0, 0.0, 1.0);
  vec3 r = reflect(-V, n);

  vec3 col = env(r);

  // Especular curto: pontos que estouram, não áreas.
  vec3 L = normalize(vec3(0.32, 0.72, 0.62));
  col += vec3(1.0) * pow(max(dot(r, L), 0.0), 70.0) * 1.2;
  vec3 L2 = normalize(vec3(-0.58, -0.34, 0.74));
  col += vec3(0.86, 0.89, 0.96) * pow(max(dot(r, L2), 0.0), 140.0) * 0.7;

  // Fresnel: a borda da fita sempre acende, e é isso que dá volume.
  col += vec3(0.92, 0.94, 1.0) * pow(1.0 - max(n.z, 0.0), 3.2) * 0.35;

  // Máscara: fitas finas de metal recortadas no preto, como nas referências.
  float m = smoothstep(0.46, 0.04, abs(h));
  // Vinco preto no meio da fita: separa os lóbulos que se sobrepõem.
  m *= 1.0 - 0.72 * pow(max(0.0, 1.0 - abs(h) * 22.0), 2.0);

  // Composição: preto respirando à esquerda, metal entrando pela direita.
  float side = smoothstep(-0.95, 0.35, uv.x);
  float v = smoothstep(1.5, 0.15, length(uv * vec2(0.7, 1.0)));
  m *= (0.06 + 0.94 * side) * (0.10 + 0.90 * v);

  col = BG + col * m;
  col *= mix(1.0, 0.34, uAmb);

  float nz = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453);
  col += (nz - 0.5) * 0.010;

  gl_FragColor = vec4(min(col, vec3(1.0)), 1.0);
}`

/** Fundo usado quando o navegador não tem WebGL. */
const SEM_WEBGL =
  'radial-gradient(120% 90% at 62% 45%, #2b2f36 0%, #0a0b0e 60%, #040507 100%)'

type Props = {
  /** 1 a 10. Amplitude da deformação do metal. */
  intensity?: number
  /** Multiplicador de velocidade. 1 = tempo real. */
  speed?: number
  /** 'ambient' cai para 34% do brilho, devolvendo contraste ao texto. */
  mode?: 'hero' | 'ambient'
  /** Duração do loop em segundos. */
  loop?: number
  className?: string
}

export function LiquidChrome({
  // Padrão neutro do componente, igual ao do original. Quem usa declara a
  // própria intenção: o hero pede 9, o modo ambiente pede 4. Deixar o valor
  // de verdade no padrão criaria dois lugares dizendo a mesma coisa.
  intensity = 5,
  speed = 1,
  mode = 'hero',
  loop = 18,
  className = '',
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null)

  // As props entram no loop de desenho por ref: mudá-las não precisa
  // reconstruir o contexto WebGL nem religar o ResizeObserver.
  const propsRef = useRef({ intensity, speed, mode, loop })
  propsRef.current = { intensity, speed, mode, loop }

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const canvas = document.createElement('canvas')
    canvas.style.cssText = 'display:block;position:absolute;inset:0;width:100%;height:100%;'
    host.appendChild(canvas)

    const gl = canvas.getContext('webgl', {
      antialias: false,
      alpha: false,
      powerPreference: 'low-power',
    })

    if (!gl) {
      canvas.remove()
      host.style.background = SEM_WEBGL
      return
    }

    const compilar = (tipo: number, src: string) => {
      const s = gl.createShader(tipo)!
      gl.shaderSource(s, src)
      gl.compileShader(s)
      return s
    }

    const prog = gl.createProgram()!
    gl.attachShader(prog, compilar(gl.VERTEX_SHADER, VERT))
    gl.attachShader(prog, compilar(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(prog)
    gl.useProgram(prog)

    // Um único triângulo que cobre a tela inteira, mais barato que dois.
    const buf = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buf)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(prog, 'a')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u = {
      res: gl.getUniformLocation(prog, 'uRes'),
      t: gl.getUniformLocation(prog, 'uT'),
      amp: gl.getUniformLocation(prog, 'uAmp'),
      amb: gl.getUniformLocation(prog, 'uAmb'),
    }

    let ultimo = 0

    const desenhar = (segundos: number) => {
      const { intensity: i, speed: s, mode: m, loop: l } = propsRef.current
      ultimo = segundos
      // Mesma curva do original: intensidade 1..10 -> amplitude 0.15..1.2.
      const amp = Math.max(0.15, Math.min(1.2, (Number.isNaN(i) ? 5 : i) / 10 + 0.14))
      gl.useProgram(prog)
      gl.uniform2f(u.res, canvas.width, canvas.height)
      gl.uniform1f(u.t, ((segundos * s) / l) * TAU)
      gl.uniform1f(u.amp, amp)
      gl.uniform1f(u.amb, m === 'ambient' ? 1 : 0)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
    }

    // Fator extra de resolucao, ajustado em tempo real: comeca em 1 e cai se
    // os quadros ficarem lentos (ver `tick`).
    let qualidade = 1

    const redimensionar = () => {
      // O custo deste shader cresce com o numero de pixels: 3 avaliacoes do
      // campo, 7 iteracoes cada, por pixel. Medido numa RTX 4060: 1,5 ms por
      // quadro em 1440x900 e 6,4 ms em 2880x1800 (tela 2x). Numa GPU integrada
      // isso vira dezenas de ms e a pagina trava. Por isso a resolucao interna
      // tem teto em pixels, nao em dpr; o canvas e esticado pelo CSS e, como o
      // metal e liquido e suave, a diferenca nao aparece.
      const cssW = Math.max(1, host.clientWidth)
      const cssH = Math.max(1, host.clientHeight)
      const dpr = Math.min(devicePixelRatio || 1, 2)
      const teto = Math.sqrt(MAX_PIXELS / (cssW * cssH * dpr * dpr))
      const escala = dpr * Math.min(1, teto) * qualidade
      const w = Math.max(1, Math.round(cssW * escala))
      const h = Math.max(1, Math.round(cssH * escala))
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w
        canvas.height = h
        gl.viewport(0, 0, w, h)
      }
      desenhar(ultimo)
    }

    const ro = new ResizeObserver(redimensionar)
    ro.observe(host)
    redimensionar()

    const semMovimento = matchMedia('(prefers-reduced-motion: reduce)').matches

    let raf = 0
    let inicio = performance.now()

    const parar = () => {
      if (raf) cancelAnimationFrame(raf)
      raf = 0
    }

    const tocar = () => {
      if (raf || semMovimento) return
      inicio = performance.now() - ultimo * 1000
      let anterior = 0
      let lentos = 0
      let amostras = 0
      const tick = (agora: number) => {
        raf = requestAnimationFrame(tick)
        desenhar((agora - inicio) / 1000)

        // Se a maioria dos quadros passa de ~22 ms (abaixo de 45 fps), baixa a
        // resolucao em 25%, ate metade. Intervalos enormes (aba voltando do
        // fundo) nao contam.
        const dt = anterior ? agora - anterior : 0
        anterior = agora
        if (dt <= 0 || dt > 250 || qualidade <= QUALIDADE_MIN) return
        amostras++
        if (dt > 22) lentos++
        if (amostras === 60) {
          if (lentos > 30) {
            qualidade = Math.max(QUALIDADE_MIN, qualidade * 0.75)
            redimensionar()
          }
          amostras = 0
          lentos = 0
        }
      }
      raf = requestAnimationFrame(tick)
    }

    if (semMovimento) {
      // Um quadro parado, escolhido num ponto bonito do loop.
      desenhar(4.5)
    } else {
      // Fora da tela o shader nao roda. O original vivia num canvas de design,
      // sempre visivel; numa pagina que rola, deixar um fragment shader de
      // tela cheia girando em secao invisivel e queimar GPU e bateria a troco
      // de nada.
      const io = new IntersectionObserver(
        ([entrada]) => (entrada.isIntersecting ? tocar() : parar()),
        { threshold: 0 },
      )
      io.observe(host)

      return () => {
        io.disconnect()
        parar()
        ro.disconnect()
        canvas.remove()
      }
    }

    return () => {
      parar()
      ro.disconnect()
      canvas.remove()
    }
  }, [])

  return <div ref={hostRef} aria-hidden="true" className={`absolute inset-0 ${className}`} />
}
