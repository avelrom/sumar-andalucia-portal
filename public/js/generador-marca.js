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
  // Medidas reales del ANDALUCÍA del logotipo vertical (medidas sobre el archivo, no supuestas):
  // ocupa x 3.82 → 150.04, con la base en y 79.36 y una altura de banda de 13.84 (incluye la tilde).
  const ALTO_CAJA_OBJETIVO = 12.2; // altura de mayúscula real (sin tilde)
  const TEXTO_X_PRINCIPAL = 3.82;
  const TEXTO_Y_PRINCIPAL = 79.36;
  const ANCHO_TEXTO_PRINCIPAL = 146.2;
  // Misma idea para la plantilla horizontal, calibrada contra su propio "ANDALUCÍA" real
  // (cap-height ~19.3 unidades ahí, más grande que en la vertical — son logotipos distintos).
  // ANCHO_MAXIMO_HORIZONTAL: hueco real entre el divisor y el borde derecho del viewBox.
  const ALTO_CAJA_HORIZONTAL = 17.7;
  const ANCHO_TEXTO_HORIZONTAL = 178.5;
  const ANCHO_MAXIMO_HORIZONTAL = 184;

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
    const inputTamano = raiz.querySelector('[data-bm-gen-tamano]');
    const tamanoValor = raiz.querySelector('[data-bm-gen-tamano-valor]');
    const gruposColor = raiz.querySelectorAll('[data-bm-gen-colores]');
    const dlSvg = raiz.querySelector('[data-bm-gen-dl="svg"]');
    const dlPng = raiz.querySelector('[data-bm-gen-dl="png"]');
    const dlJpg = raiz.querySelector('[data-bm-gen-dl="jpg"]');
    const stage = raiz.querySelector('[data-bm-gen-stage]');

    let estado = {
      plantilla: plantillaFija,
      texto: inputTexto.value || 'CÓRDOBA',
      // Multiplicador manual sobre el tamaño calculado automáticamente (100% = el ajuste
      // automático tal cual). Deja al usuario agrandar o encoger el texto a mano, por ejemplo
      // si el nombre de su localidad se ve pequeño en la plantilla horizontal.
      escalaTexto: 1,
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
        } else if (textoEl.getComputedTextLength() > 150) {
          // Nombre más largo que el original: se encoge el espaciado hasta caber en 150
          textoEl.setAttribute('textLength', 150);
          textoEl.setAttribute('lengthAdjust', 'spacing');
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
        } else if (textoEl.getComputedTextLength() > ANCHO_TEXTO_HORIZONTAL) {
          textoEl.setAttribute('textLength', ANCHO_TEXTO_HORIZONTAL);
          textoEl.setAttribute('lengthAdjust', 'spacing');
        }
      }
      stage.style.background = estado.colorFondo;
    }

    // Multiplicador manual del control deslizante: se aplica DESPUÉS del ajuste automático,
    // sobre el tamaño y el espaciado ya calculados (ambos escalan igual para no romper la
    // proporción). Con el mando al 100% no cambia nada.
    function aplicaEscalaManual(textoEl) {
      if (estado.escalaTexto === 1) return;
      const tamano = Number(textoEl.getAttribute('font-size')) || 0;
      const espaciado = Number(textoEl.getAttribute('letter-spacing')) || 0;
      textoEl.setAttribute('font-size', (tamano * estado.escalaTexto).toFixed(2));
      textoEl.setAttribute('letter-spacing', (espaciado * estado.escalaTexto).toFixed(3));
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

    // Encaja el texto en el ancho de la barra/"Sumar": primero fija el tamaño que iguala la
    // altura real de "ANDALUCÍA", y solo TOCA el espaciado entre letras para que quepa —
    // separándolas si sobra ancho, o comprimiéndolas (espaciado negativo, como en rótulos
    // reales) si falta. El tamaño de letra solo se reduce como último recurso, si un nombre es
    // tan largo que ni comprimiendo al máximo cabría de forma legible (p. ej. "Dos Hermanas").
    function ajustaAnchoTexto(textoEl, anchoObjetivo) {
      const tamanoNatural = tamanoNaturalParaAltura(textoEl, ALTO_CAJA_OBJETIVO, true);
      textoEl.removeAttribute('letter-spacing');
      textoEl.setAttribute('font-size', tamanoNatural.toFixed(2));
      let ancho = textoEl.getComputedTextLength();
      if (ancho <= 0) return;
      const letras = [...(textoEl.textContent || '')].length;

      if (ancho < anchoObjetivo) {
        // Más estrecho que la barra. Primero se intenta llenar solo con espaciado entre letras,
        // sin tocar el tamaño. Si con eso no llega, la letra crece como mucho un 12 % y el
        // espaciado se queda en su tope; lo que sobre se centra bajo "Sumar". Así un nombre de
        // dos o tres letras no se convierte en un bloque gigante.
        const ESPACIADO_MAXIMO_REL = 0.5;
        const ESCALA_MAXIMA = 1.12;
        const huecos = Math.max(letras - 1, 0);
        const espacioIdeal = huecos > 0 ? (anchoObjetivo - ancho) / huecos : 0;
        let tamano = tamanoNatural;
        let espacio = 0;
        if (huecos === 0 || espacioIdeal <= tamanoNatural * ESPACIADO_MAXIMO_REL) {
          espacio = huecos > 0 ? espacioIdeal : 0;
        } else {
          tamano = Math.min(tamanoNatural * ESCALA_MAXIMA, tamanoNatural * (anchoObjetivo / (ancho + huecos * tamanoNatural * ESPACIADO_MAXIMO_REL)));
          const anchoAEscala = ancho * (tamano / tamanoNatural);
          espacio = huecos > 0 ? Math.min((anchoObjetivo - anchoAEscala) / huecos, tamano * ESPACIADO_MAXIMO_REL) : 0;
        }
        const anchoFinal = (ancho * (tamano / tamanoNatural)) + huecos * espacio;
        textoEl.setAttribute('font-size', tamano.toFixed(2));
        textoEl.setAttribute('letter-spacing', espacio.toFixed(3));
        if (anchoFinal < anchoObjetivo - 0.5) {
          // Sobra ancho: se centra bajo "Sumar" (ancla al inicio, desplazada)
          textoEl.setAttribute('x', (TEXTO_X_PRINCIPAL + (anchoObjetivo - anchoFinal) / 2).toFixed(2));
        }
        return;
      }

      if (ancho > anchoObjetivo && letras > 1) {
        // Más ancho que el objetivo: se comprime con espaciado negativo, hasta un tope (si no,
        // las letras llegarían a solaparse y se volvería ilegible)
        const ESPACIADO_MINIMO_REL = -0.12;
        const espacioMinimo = tamanoNatural * ESPACIADO_MINIMO_REL;
        const espacioNecesario = (anchoObjetivo - ancho) / (letras - 1);
        textoEl.setAttribute('letter-spacing', Math.max(espacioNecesario, espacioMinimo).toFixed(3));
        ancho = textoEl.getComputedTextLength();
      }

      if (ancho > anchoObjetivo) {
        // Nombre muy largo: ni comprimido al máximo cabe, así que ahora sí se reduce el tamaño
        const tamanoActual = Number(textoEl.getAttribute('font-size'));
        const nuevoTamano = tamanoActual * (anchoObjetivo / ancho);
        textoEl.setAttribute('font-size', nuevoTamano.toFixed(2));
        const anchoFinal = textoEl.getComputedTextLength();
        if (anchoFinal > anchoObjetivo) {
          textoEl.setAttribute('font-size', (nuevoTamano * (anchoObjetivo / anchoFinal)).toFixed(2));
        }
      }
    }

    // Plantilla horizontal: a diferencia de la principal, aquí el texto NO tiene que llegar
    // exacto a ningún borde — usa su tamaño natural (calibrado a la altura real del
    // "ANDALUCÍA" horizontal) con un poco de aire entre letras, y solo se comprime/encoge si
    // un nombre largo no cabría en el hueco disponible antes del borde del logotipo (antes se
    // cortaba sin más: "Dos Hermanas" se salía del viewBox).
    function ajustaAnchoMaximo(textoEl, altoObjetivo, anchoMaximo) {
      const tamanoNatural = tamanoNaturalParaAltura(textoEl, altoObjetivo);
      const ESPACIO_HOLGADO_REL = 0.06; // aire discreto entre letras, como en el original
      textoEl.setAttribute('font-size', tamanoNatural.toFixed(2));
      textoEl.setAttribute('letter-spacing', (tamanoNatural * ESPACIO_HOLGADO_REL).toFixed(3));
      let ancho = textoEl.getComputedTextLength();
      if (ancho <= anchoMaximo) return;

      const letras = [...(textoEl.textContent || '')].length;
      if (letras > 1) {
        // Se queda sin aire extra y, si hace falta, comprime con espaciado negativo
        textoEl.removeAttribute('letter-spacing');
        ancho = textoEl.getComputedTextLength();
        if (ancho > anchoMaximo) {
          const ESPACIADO_MINIMO_REL = -0.1;
          const espacioMinimo = tamanoNatural * ESPACIADO_MINIMO_REL;
          const espacioNecesario = (anchoMaximo - ancho) / (letras - 1);
          textoEl.setAttribute('letter-spacing', Math.max(espacioNecesario, espacioMinimo).toFixed(3));
          ancho = textoEl.getComputedTextLength();
        }
      }

      if (ancho > anchoMaximo) {
        // Todavía no cabe ni comprimido al máximo: último recurso, reduce el tamaño de letra
        const tamanoActual = Number(textoEl.getAttribute('font-size'));
        const nuevoTamano = tamanoActual * (anchoMaximo / ancho);
        textoEl.setAttribute('font-size', nuevoTamano.toFixed(2));
        const anchoFinal = textoEl.getComputedTextLength();
        if (anchoFinal > anchoMaximo) {
          textoEl.setAttribute('font-size', (nuevoTamano * (anchoMaximo / anchoFinal)).toFixed(2));
        }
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
        const escala = 6;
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
        const canvasJ = document.createElement('canvas');
        canvasJ.width = canvas.width;
        canvasJ.height = canvas.height;
        const ctxJ = canvasJ.getContext('2d');
        ctxJ.fillStyle = '#FAFAFA';
        ctxJ.fillRect(0, 0, canvasJ.width, canvasJ.height);
        ctxJ.drawImage(imgJ, 0, 0, canvasJ.width, canvasJ.height);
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
    if (inputTamano) {
      inputTamano.addEventListener('input', () => {
        estado.escalaTexto = Number(inputTamano.value) / 100;
        if (tamanoValor) tamanoValor.textContent = `${inputTamano.value}%`;
        dibuja();
        programaDescargas();
      });
    }
    botonesPlantilla.forEach((b) => b.addEventListener('click', programaDescargas));
    gruposColor.forEach((grupo) => grupo.querySelectorAll('button').forEach((b) => b.addEventListener('click', programaDescargas)));
  }

  document.addEventListener('astro:page-load', init);
  document.addEventListener('DOMContentLoaded', () => setTimeout(() => { if (!document.documentElement.dataset.bmGenInit && document.querySelector('[data-bm-gen]')) { document.documentElement.dataset.bmGenInit = '1'; init(); } }, 0));
})();
