// "Crea tu Sumar": construye un logotipo (principal u horizontal) con un texto propio en vez de
// "ANDALUCÍA" (p. ej. "CÓRDOBA", "DOS HERMANAS"), con colores a elegir, y permite descargarlo.
// El texto se ajusta en tamaño/espaciado para encajar con el ancho de "Sumar" (plantilla principal).
(() => {
  const SVGNS = 'http://www.w3.org/2000/svg';

  const STAR = 'M 31.35 0.00 L 41.97 -10.62 L 41.97 -31.05 L 62.61 -31.05 L 77.00 -45.74 L 91.39 -31.05 L 112.03 -31.05 L 112.03 -10.62 L 122.65 0.00 L 112.84 0.00 L 105.70 -7.14 L 105.70 -23.90 L 88.69 -23.90 L 77.00 -35.53 L 65.31 -23.90 L 48.30 -23.90 L 48.30 -7.14 L 41.16 0.00 Z';
  const SUMAR_PATHS = [
    'M0,36.7134599 L7.90322581,36.7134599 C8.23167155,40.6104194 10.8079179,43.0716569 14.872434,43.0716569 C18.5469208,43.0716569 21.0205279,41.5333834 21.0205279,38.6311742 C21.0205279,31.1243997 1.1085044,36.8775424 1.1085044,21.8024625 C1.1085044,15.4442655 6.59970674,10.952507 14.3900293,10.952507 C22.6730205,10.952507 28.2668622,15.7211548 28.4926686,23.012571 L20.6304985,23.012571 C20.3533724,19.997555 18.0542522,18.028565 14.3797654,18.028565 C11.1466276,18.028565 9.1143695,19.5668384 9.1143695,21.8127177 C9.1143695,29.8117397 29.3035191,23.3509911 29.3035191,38.5286226 C29.3035191,45.7072321 23.483871,50.2092457 14.872434,50.2092457 C6.14809384,50.1989906 0.328445748,44.8765644 0,36.7134599 Z',
    'M58.5043988,49.7580189 L50.8269795,49.7580189 L50.8269795,45.9225904 C49.28739,48.6094413 46.2184751,50.1989906 42.431085,50.1989906 C36.1803519,50.1989906 32.1158358,45.7072321 32.1158358,39.3490351 L32.1158358,22.1306275 L39.7932551,22.1306275 L39.7932551,37.6466792 C39.7932551,40.9898601 41.9281525,43.3998219 45.1099707,43.3998219 C48.4560117,43.3998219 50.8167155,40.8257776 50.8167155,37.2569832 L50.8167155,22.1306275 L58.5043988,22.1306275 L58.5043988,49.7580189 Z',
    'M62.3533724,22.1306275 L70.0307918,22.1306275 L70.0307918,26.0275869 C71.5087977,23.5048185 74.1466276,21.6999109 77.872434,21.6999109 C82.2038123,21.6999109 85.0058651,23.4535427 86.3196481,26.7454479 C87.6334311,24.0585969 91.0923754,21.6999109 95.5366569,21.6999109 C101.571848,21.6999109 105.472141,26.1403937 105.472141,31.6781781 L105.472141,49.768274 L97.8460411,49.768274 L97.8460411,34.0778847 C97.8460411,30.5090903 95.9266862,28.1606595 92.9604106,28.1606595 C89.7785924,28.1606595 87.7463343,30.5193455 87.7463343,34.0778847 L87.7463343,49.7580189 L80.068915,49.7580189 L80.068915,34.0778847 C80.068915,30.5090903 78.2008798,28.1606595 75.244868,28.1606595 C72.0630499,28.1606595 70.0307918,30.5193455 70.0307918,34.0778847 L70.0307918,49.7580189 L62.3431085,49.7580189 L62.3533724,22.1306275 Z',
    'M132.671554,31.996088 L132.671554,49.7580189 L125.096774,49.7580189 L125.096774,45.9225904 C124.162757,48.4966346 121.093842,50.1989906 117.306452,50.1989906 C111.928152,50.1989906 108.253666,46.6301962 108.253666,41.9230794 C108.253666,36.4981016 112.318182,33.2061964 118.353372,33.2061964 L123.013196,33.2061964 C124.388563,33.2061964 125.096774,32.324253 125.096774,31.1756755 C125.096774,28.8682653 123.290323,27.278716 120.159824,27.278716 C116.813783,27.278716 115.109971,29.3605128 115.007331,31.667923 L108.202346,31.667923 C108.530792,26.1301385 113.026393,21.6896558 120.601173,21.6896558 C127.570381,21.6896558 132.671554,25.7506977 132.671554,31.996088 Z M125.096774,38.4158159 L125.096774,38.0363751 L119.502933,38.0363751 C117.203812,38.0363751 115.55132,39.4618418 115.55132,41.5949144 C115.55132,43.3998219 117.090909,44.6612061 119.225806,44.6612061 C122.961877,44.6612061 125.096774,41.9230794 125.096774,38.4158159 Z',
    'M149.442815,28.4888245 C145.655425,28.4888245 143.961877,31.6166472 143.961877,36.323764 L143.961877,49.7580189 L136.274194,49.7580189 L136.274194,22.1306275 L143.951613,22.1306275 L143.951613,26.7351927 C145.429619,23.279205 147.513196,22.1306275 150.859238,22.1306275 L153.989736,22.1306275 L153.989736,28.4888245 L149.442815,28.4888245 Z',
  ];

  const COLORES = [
    { nombre: 'Rosa Sumar', hex: '#E51C55' },
    { nombre: 'Verde Andalucía', hex: '#007A33' },
    { nombre: 'Negro tinta', hex: '#161518' },
    { nombre: 'Blanco', hex: '#FFFFFF' },
  ];

  const PLANTILLAS = {
    principal: { viewBox: '-6 -55.1 166 144', anchoBarra: 154 },
    horizontal: { viewBox: '-2.85 -49.83 390 108', anchoBarra: 154 },
  };

  // Peso y tamaño calibrados para igualar el "ANDALUCÍA" real del logotipo (su trazado va de
  // y=75.01 a y=88, es decir, caja de mayúsculas de ~13 unidades; con Bold y font-size fijo el
  // texto propio salía mucho más grueso y grande de lo debido).
  const PESO_TEXTO = '700';
  // Misma idea para la plantilla horizontal, calibrada contra su propio "ANDALUCÍA" real
  // (cap-height ~19.3 unidades ahí, más grande que en la vertical — son logotipos distintos).
  // Píxeles por unidad del viewBox en las descargas (PNG/JPG y tamaño propio del SVG).
  const ESCALA_EXPORT = 6;
  // Proporción del lado del JPG que ocupa el logotipo (0,6 = 60 %): el resto es margen para avatares.
  const MARGEN_AVATAR = 0.6;
  const ALTO_CAJA_HORIZONTAL = 17.7;
  const ANCHO_TEXTO_HORIZONTAL = 178.5;

  function crea(tag, atributos) {
    const el = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(atributos || {})) el.setAttribute(k, v);
    return el;
  }

  function init() {
    initEstrella();
    document.querySelectorAll('[data-bm-gen-item]').forEach(initItem);
  }

  // Selector de la estrella (verde o rosa): cambia las dos previsualizaciones a la vez
  function initEstrella() {
    const botones = document.querySelectorAll('[data-bm-gen-estrella]');
    botones.forEach((b) => b.addEventListener('click', () => {
      botones.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
      document.dispatchEvent(new CustomEvent('bm-gen-estrella', { detail: b.getAttribute('data-bm-gen-estrella') }));
    }));
  }

  // Una instancia por recuadro de vista previa (horizontal y vertical), con el mismo texto
  function initItem(raiz) {
    const plantillaFija = raiz.getAttribute('data-bm-gen-item');
    const svg = raiz.querySelector('[data-bm-gen-svg]');
    const botonesPlantilla = raiz.querySelectorAll('[data-plantilla]');
    const inputTexto = document.querySelector('[data-bm-gen-texto]');
    if (!inputTexto || !svg) return;
    const gruposColor = raiz.querySelectorAll('[data-bm-gen-colores]');
    const dlSvg = raiz.querySelector('[data-bm-gen-dl="svg"]');
    const dlPng = raiz.querySelector('[data-bm-gen-dl="png"]');
    const dlJpg = raiz.querySelector('[data-bm-gen-dl="jpg"]');
    const stage = raiz.querySelector('[data-bm-gen-stage]');

    let estado = {
      plantilla: plantillaFija,
      texto: inputTexto.value || 'CÓRDOBA',
      colorEstrella: '#E51C54',
      colorPrincipal: '#E51C54',
      colorTexto: '#1E7E52',
      colorFondo: '#FFFFFF',
    };

    function limpiaSvg() {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
    }

    function dibuja() {
      const texto = (estado.texto || '').toUpperCase().slice(0, 24) || 'ANDALUCÍA';
      const p = PLANTILLAS[estado.plantilla];
      svg.setAttribute('viewBox', p.viewBox);
      limpiaSvg();

      // Estrella + "Sumar" según el color elegido; la barra es SIEMPRE negra (en el logotipo
      // real nunca cambia de color, solo lo hacen la estrella y "Sumar")
      svg.appendChild(crea('path', { d: STAR, fill: estado.colorEstrella }));
      svg.appendChild(crea('rect', { x: 0, y: 0, width: p.anchoBarra, height: 6.7, fill: '#1C1C1C' }));
      const gSumar = crea('g', { transform: 'translate(0,5)', fill: estado.colorPrincipal });
      SUMAR_PATHS.forEach((d) => gSumar.appendChild(crea('path', { d })));
      svg.appendChild(gSumar);

      const textoEl = crea('text', {
        'font-family': "'Roobert', 'Helvetica Neue', Arial, sans-serif",
        'font-weight': PESO_TEXTO,
        fill: estado.colorTexto,
      });
      textoEl.textContent = texto;

      if (estado.plantilla === 'principal') {
        // Mismos atributos que el <text> del logotipo vertical (mismo tamaño, espaciado, peso,
        // base y centro); solo cambia la cadena. Así "ANDALUCÍA" sale idéntico al logotipo.
        textoEl.setAttribute('x', 79.05);
        textoEl.setAttribute('y', 79);
        textoEl.setAttribute('text-anchor', 'middle');
        textoEl.setAttribute('font-family', "'Roobert', 'Helvetica Neue', Arial, sans-serif");
        textoEl.setAttribute('font-weight', '700');
        textoEl.setAttribute('font-size', 18.2);
        textoEl.setAttribute('letter-spacing', 4.1);
        svg.appendChild(textoEl);
        if (texto === 'ANDALUCÍA') {
          textoEl.setAttribute('textLength', 150);
          textoEl.setAttribute('lengthAdjust', 'spacingAndGlyphs');
        } else {
          // Nombre más largo que el original: se ajusta hasta caber en 150 sin deformarlo
          encajaTexto(textoEl, 150);
        }
      } else {
        // Horizontal: divisor y texto con las medidas reales del logotipo horizontal (medidas
        // sobre el archivo): la mayúscula mide 17,7 unidades, con base en y=14,17, y el texto
        // ocupa de x=195,85 a 374,3. Igual que la vertical, el texto se ajusta a ese ancho y
        // nunca se sale de la plantilla.
        svg.appendChild(crea('rect', { x: 180, y: -14, width: 2.2, height: 38, fill: '#111111' }));
        textoEl.setAttribute('x', 195.85);
        textoEl.setAttribute('y', 14.17);
        textoEl.setAttribute('text-anchor', 'start');
        textoEl.setAttribute('font-family', "'Roobert', 'Helvetica Neue', Arial, sans-serif");
        textoEl.setAttribute('font-weight', '700');
        const tamanoH = tamanoNaturalParaAltura(textoEl, ALTO_CAJA_HORIZONTAL, true);
        textoEl.setAttribute('font-size', tamanoH.toFixed(2));
        textoEl.setAttribute('letter-spacing', (tamanoH * 0.2).toFixed(2));
        svg.appendChild(textoEl);
        if (texto === 'ANDALUCÍA') {
          textoEl.setAttribute('textLength', ANCHO_TEXTO_HORIZONTAL);
          textoEl.setAttribute('lengthAdjust', 'spacingAndGlyphs');
        } else {
          encajaTexto(textoEl, ANCHO_TEXTO_HORIZONTAL);
        }
      }
      stage.style.background = estado.colorFondo;
    }

    // Tamaño de letra al que la caja de mayúsculas (sin acentos ni colas) mide exactamente
    // altoObjetivo unidades, igual que el "ANDALUCÍA" real de cada logotipo (principal y
    // horizontal tienen cap-heights distintos). Se mide una vez por objetivo con un texto de
    // referencia sin tildes ("HX") y se reutiliza (el ratio no depende del texto que se
    // muestre, solo de la tipografía/peso, que no cambian).
    const tamanoNaturalCache = new Map();
    function tamanoNaturalParaAltura(textoEl, altoObjetivo, porMayuscula) {
      const clave = (porMayuscula ? 'cap' : 'caja') + altoObjetivo;
      if (tamanoNaturalCache.has(clave)) return tamanoNaturalCache.get(clave);
      if (porMayuscula) {
        // Altura de la H (mayúscula sin tilde), medida con canvas: la caja de texto del
        // navegador incluye el espacio de ascendentes y descendentes y da tamaños demasiado pequeños.
        const ctx = document.createElement('canvas').getContext('2d');
        ctx.font = `${PESO_TEXTO} 100px 'Roobert'`;
        const cap = ctx.measureText('H').actualBoundingBoxAscent;
        const tam = cap > 0 ? (100 * altoObjetivo) / cap : 18;
        tamanoNaturalCache.set(clave, tam);
        return tam;
      }
      const textoOriginal = textoEl.textContent;
      textoEl.removeAttribute('letter-spacing');
      textoEl.setAttribute('font-size', 100);
      textoEl.textContent = 'HX';
      const altoCaja = textoEl.getBBox().height;
      textoEl.textContent = textoOriginal;
      const tamano = altoCaja > 0 ? (100 * altoObjetivo) / altoCaja : 18;
      tamanoNaturalCache.set(clave, tamano);
      return tamano;
    }

    // Encaja un nombre que no cabe en el ancho disponible SIN deformarlo: primero quita aire entre
    // letras (hasta un mínimo legible, nunca solapadas) y, si ni así cabe, reduce el tamaño de
    // letra proporcionalmente. Antes se usaba textLength+lengthAdjust="spacing", que recorta el
    // espaciado sin límite: las letras se montaban unas sobre otras y se perdían los espacios.
    function encajaTexto(textoEl, anchoMax) {
      const letras = [...(textoEl.textContent || '')].length;
      let ancho = textoEl.getComputedTextLength();
      if (ancho <= anchoMax || letras < 2) return;
      const tamano = Number(textoEl.getAttribute('font-size'));
      const ideal = Number(textoEl.getAttribute('letter-spacing')) || 0;
      const sinEspaciado = ancho - ideal * letras; // el espaciado se suma tras cada letra
      const minimo = -0.04 * tamano;
      const necesario = (anchoMax - sinEspaciado) / letras;
      if (necesario >= minimo) {
        textoEl.setAttribute('letter-spacing', Math.min(necesario, ideal).toFixed(3));
        return;
      }
      const factor = anchoMax / (sinEspaciado + minimo * letras);
      textoEl.setAttribute('font-size', (tamano * factor).toFixed(2));
      textoEl.setAttribute('letter-spacing', (minimo * factor).toFixed(3));
      ancho = textoEl.getComputedTextLength();
      if (ancho > anchoMax) {
        textoEl.setAttribute('font-size', (tamano * factor * (anchoMax / ancho)).toFixed(2));
        textoEl.setAttribute('letter-spacing', (minimo * factor * (anchoMax / ancho)).toFixed(3));
      }
    }

    botonesPlantilla.forEach((b) => {
      b.addEventListener('click', () => {
        botonesPlantilla.forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
        estado.plantilla = b.dataset.plantilla;
        dibuja();
      });
    });
    gruposColor.forEach((grupo) => {
      const rol = grupo.dataset.bmGenColores; // 'principal' | 'texto' | 'fondo'
      grupo.querySelectorAll('button').forEach((b) => {
        b.addEventListener('click', () => {
          grupo.querySelectorAll('button').forEach((o) => o.setAttribute('aria-pressed', String(o === b)));
          if (rol === 'principal') estado.colorPrincipal = b.dataset.hex;
          if (rol === 'estrella') estado.colorEstrella = b.dataset.hex;
          if (rol === 'texto') estado.colorTexto = b.dataset.hex;
          if (rol === 'fondo') estado.colorFondo = b.dataset.hex;
          dibuja();
        });
      });
    });

    // --- Descargas ---
    let fuenteB64 = null;
    async function cargaFuente() {
      if (fuenteB64) return fuenteB64;
      const res = await fetch('/assets/Roobert-TRIAL-Bold.otf');
      const buf = await res.arrayBuffer();
      let binario = '';
      const bytes = new Uint8Array(buf);
      const trozo = 0x8000;
      for (let i = 0; i < bytes.length; i += trozo) {
        binario += String.fromCharCode.apply(null, bytes.subarray(i, i + trozo));
      }
      fuenteB64 = btoa(binario);
      return fuenteB64;
    }

    function construyeSvgDescargable(b64Fuente, fondo) {
      const colorFondoSvg = fondo || estado.colorFondo;
      const p = PLANTILLAS[estado.plantilla];
      const clon = svg.cloneNode(true);
      clon.setAttribute('xmlns', SVGNS);
      // Tamaño explícito y proporción fijada: con solo viewBox, Safari/WebKit da al SVG un tamaño por defecto de
      // 300x150 al dibujarlo en el lienzo y lo estira al tamaño final (la imagen sale achatada o estirada). Los
      // programas de diseño tampoco saben qué tamaño darle.
      const [, , vw0, vh0] = p.viewBox.split(' ').map(Number);
      clon.setAttribute('width', String(vw0 * ESCALA_EXPORT));
      clon.setAttribute('height', String(vh0 * ESCALA_EXPORT));
      clon.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      clon.setAttribute('style', `background:${colorFondoSvg}`);
      const defs = crea('defs');
      const estilo = document.createElementNS(SVGNS, 'style');
      estilo.textContent = `@font-face{font-family:'Roobert';font-weight:${PESO_TEXTO};src:url(data:font/otf;base64,${b64Fuente});}`;
      defs.appendChild(estilo);
      clon.insertBefore(defs, clon.firstChild);
      const rectFondo = crea('rect', { x: p.viewBox.split(' ')[0], y: p.viewBox.split(' ')[1], width: p.viewBox.split(' ')[2], height: p.viewBox.split(' ')[3], fill: colorFondoSvg });
      clon.insertBefore(rectFondo, defs.nextSibling);
      return new XMLSerializer().serializeToString(clon);
    }

    async function actualizaDescargas() {
      try {
        const b64 = await cargaFuente();
        const svgTexto = construyeSvgDescargable(b64);
        const blob = new Blob([svgTexto], { type: 'image/svg+xml' });
        const url = URL.createObjectURL(blob);
        dlSvg._url = url;
        dlSvg.href = url;
        const nombreArchivo = (estado.texto || 'sumar').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') || 'sumar';
        dlSvg.download = `sumar-${nombreArchivo}-${estado.plantilla}.svg`;

        const p = PLANTILLAS[estado.plantilla];
        const [vx, vy, vw, vh] = p.viewBox.split(' ').map(Number);
        const escala = ESCALA_EXPORT;
        const img = new Image();
        await new Promise((resolve, reject) => {
          img.onload = resolve;
          img.onerror = reject;
          img.src = url;
        });
        const canvas = document.createElement('canvas');
        canvas.width = vw * escala;
        canvas.height = vh * escala;
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = estado.colorFondo;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const png = await new Promise((r) => canvas.toBlob(r, 'image/png'));
        const urlPng = URL.createObjectURL(png);
        dlPng._url = urlPng;
        dlPng.href = urlPng;
        dlPng.download = `sumar-${nombreArchivo}-${estado.plantilla}.png`;

        // JPG: fondo #FAFAFA (el color de la marca se ve mejor sobre gris muy claro que sobre blanco puro)
        const svgJpg = construyeSvgDescargable(b64, '#FAFAFA');
        const imgJ = new Image();
        await new Promise((resolve, reject) => {
          const uJ = URL.createObjectURL(new Blob([svgJpg], { type: 'image/svg+xml' }));
          imgJ.onload = () => { URL.revokeObjectURL(uJ); resolve(); };
          imgJ.onerror = reject;
          imgJ.src = uJ;
        });
        // JPG listo para avatar: lienzo CUADRADO con mucho aire alrededor (el logotipo ocupa el 60 % del lado largo)
        // y fondo siempre #FAFAFA, elijas el color que elijas para el PNG/SVG.
        const lado = Math.round(Math.max(canvas.width, canvas.height) / MARGEN_AVATAR);
        const canvasJ = document.createElement('canvas');
        canvasJ.width = lado;
        canvasJ.height = lado;
        const ctxJ = canvasJ.getContext('2d');
        ctxJ.fillStyle = '#FAFAFA';
        ctxJ.fillRect(0, 0, lado, lado);
        ctxJ.drawImage(imgJ, Math.round((lado - canvas.width) / 2), Math.round((lado - canvas.height) / 2), canvas.width, canvas.height);
        const jpg = await new Promise((r) => canvasJ.toBlob(r, 'image/jpeg', 0.92));
        const urlJpg = URL.createObjectURL(jpg);
        dlJpg._url = urlJpg;
        dlJpg.href = urlJpg;
        dlJpg.download = `sumar-${nombreArchivo}-${estado.plantilla}.jpg`;
      } catch (err) {
        console.error('No se pudieron preparar las descargas del generador', err);
      }
    }

    // Redibuja las descargas con un pequeño retraso tras cada cambio (evita trabajo de más
    // mientras el usuario todavía está escribiendo o cambiando opciones)
    let temporizador = null;
    const programaDescargas = () => {
      clearTimeout(temporizador);
      temporizador = setTimeout(actualizaDescargas, 250);
    };

    dibuja();
    actualizaDescargas();
    // El primer dibujo puede medir el texto con la tipografía de reserva si Roobert todavía no
    // ha cargado (font-display:swap); en cuanto esté lista, se invalida la caché de tamaño (si
    // no, se quedaría calibrada para siempre con las métricas de la tipografía de reserva) y se
    // vuelve a dibujar.
    if (document.fonts && document.fonts.ready) {
      document.fonts.load(`${PESO_TEXTO} 16px 'Roobert'`).catch(() => {});
      document.fonts.ready.then(() => {
        tamanoNaturalCache.clear();
        dibuja();
        actualizaDescargas();
      });
    }

    document.addEventListener('bm-gen-estrella', (e) => {
      estado.colorEstrella = e.detail;
      dibuja();
      programaDescargas();
    });
    inputTexto.addEventListener('input', () => {
      estado.texto = inputTexto.value;
      dibuja();
      programaDescargas();
    });
    botonesPlantilla.forEach((b) => b.addEventListener('click', programaDescargas));
    gruposColor.forEach((grupo) => grupo.querySelectorAll('button').forEach((b) => b.addEventListener('click', programaDescargas)));
  }

  document.addEventListener('astro:page-load', init);
  document.addEventListener('DOMContentLoaded', () => setTimeout(() => { if (!document.documentElement.dataset.bmGenInit && document.querySelector('[data-bm-gen]')) { document.documentElement.dataset.bmGenInit = '1'; init(); } }, 0));
})();
