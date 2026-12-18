/* =========================================================================
   CONTENIDO DIPLOMÁTICO DE PÁGINA 8 Y PÁGINA 9 (Fabio Cruz, FCP 72 - C6)
   ========================================================================= */
const TRANSCRIPTIONS = {
  8: [
    {
      id: "p8-z1",
      top: 6, left: 8, width: 84, height: 20,
      zoom: 2.1,
      html: `<div class="h-full flex flex-col justify-center">
               <div class="doc-sketch-box">
                 <strong>[Esquemas rotados — tinta azul]</strong><br/>
                 Dos estudios de emplazamiento en planta con ejes ortogonales y ángulo de giro.<br/>
                 <span class="not-italic text-[#233B7A] mt-0.5 block">Anotación: «E-1»</span>
               </div>
             </div>`
    },
    {
      id: "p8-z2",
      top: 27, left: 8, width: 84, height: 15,
      zoom: 2.15,
      html: `<div class="h-full flex flex-col justify-center">
               <div class="doc-sketch-box">
                 <strong>[Corte esquemático lateral]</strong><br/>
                 Rampa de acceso y plano horizontal de apoyo en tinta azul.
               </div>
             </div>`
    },
    {
      id: "p8-z3",
      top: 43, left: 8, width: 52, height: 32,
      zoom: 2.1,
      html: `<div class="h-full flex flex-col justify-center">
               <div class="doc-sketch-box">
                 <strong>[Plantas reticuladas]</strong><br/>
                 Módulos cuadrados con subdivisión interior de pilares y vanos.<br/>
                 <span class="not-italic text-[#233B7A] mt-1 block">Cota vertical al margen: <em>34 · 36</em></span>
               </div>
             </div>`
    },
    {
      id: "p8-z4",
      top: 56, left: 61, width: 33, height: 36,
      zoom: 2.2,
      html: `<div class="text-[8px] leading-[1.45] text-[#233B7A] border-l border-[#c8c4bc] pl-2">
               <strong>[Detalles de nudos y apoyos]</strong><br/><br/>
               • Unión doble de pilares<br/>
               • Encuentro de viga<br/>
               • 3 croquis de base y anclaje inferior
             </div>`
    }
  ],
  9: [
    {
      id: "p9-z1",
      top: 19, left: 7, width: 61, height: 41,
      zoom: 2.0,
      html: `<div class="h-full flex flex-col justify-center">
               <div class="doc-sketch-box">
                 <strong>[Gran planta estructural — tinta roja y azul]</strong><br/>
                 Trama de 4 × 2 crujías principales. Vigas longitudinales y transversales trazadas en rojo.<br/>
                 15 pilares / nudos marcados con puntos en tinta azul.<br/>
                 Trama de cielo / cubierta en esquina superior izquierda.
               </div>
             </div>`
    },
    {
      id: "p9-z2",
      top: 10, left: 70, width: 25, height: 32,
      zoom: 2.25,
      html: `<div class="text-[7.8px] leading-[1.42] text-[#233B7A] border-l border-[#d8cfc2] pl-1.5">
               Tablero tendría que tener la estructura alrededor; me interesa más que descansen sobre viga en lado el paso de columnas quedan desplazadas hacia un lado.
               <div class="mt-1.5 text-[7px] italic text-[#B82925]">[3 esquemas lineales de apoyo]</div>
             </div>`
    },
    {
      id: "p9-z3",
      top: 45, left: 68, width: 27, height: 36,
      zoom: 2.2,
      html: `<div class="text-[7.8px] leading-[1.45] text-[#1f1f1f]">
               <div class="doc-sketch-box mb-1.5">
                 <strong>[Módulos de detalle]</strong><br/>
                 Cuadrícula diagonal y núcleo coloreado. Cota: <em>30×40</em>
               </div>
               <div class="text-[7px] font-sans font-semibold text-[#233B7A]">● ESTRUCTURA MAESTRA</div>
               <div class="text-[7px] font-sans font-semibold text-[#B82925]">● ESTRUCTURA SECUNDARIA</div>
             </div>`
    },
    {
      id: "p9-z4",
      top: 72, left: 10, width: 58, height: 24,
      zoom: 2.15,
      html: `<div class="text-[8px] leading-[1.5] text-[#233B7A]">
               <strong>[Corte en perspectiva y cotas]</strong><br/>
               Estructura de cubierta inclinada con arriostramiento en cruz.<br/>
               <span class="font-sans text-[7.5px] text-[#333333]">Cotas numéricas: <strong>205 / 180 / 49</strong></span>
             </div>`
    }
  ]
};

/* =========================================================================
   ESTADO DE LA APLICACIÓN
   ========================================================================= */
const state = {
  activePage: 8,
  panelClosed: false,
  activeZoneId: null,
  zoom: 1,
  tx: 0,
  ty: 0,
  isDragging: false,
  dragStartX: 0,
  dragStartY: 0,
  dragStartTx: 0,
  dragStartTy: 0
};

window.addEventListener("DOMContentLoaded", () => {
  renderTranscription(state.activePage);
  initPanInteractions();
  initHoverSyncInteractions();

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.zoom > 1) {
      resetZoom();
    }
  });

  window.addEventListener("resize", () => {
    if (state.panelClosed && state.activeZoneId) {
      zoomToZone(state.activePage, state.activeZoneId, false);
    } else if (state.zoom > 1) {
      clampTransform();
      applyTransform();
    }
  });
});

/* =========================================================================
   RESALTADO PARALELO AL HACER HOVER (SOLO EN VISTA COMPLETA)
   ========================================================================= */
function initHoverSyncInteractions() {
  document.querySelectorAll(".manuscript-zone").forEach((zone) => {
    zone.addEventListener("mouseenter", () => {
      const pageNum = Number(zone.dataset.page);
      const zoneId = zone.dataset.zone;
      if (state.panelClosed && state.zoom <= 1 && pageNum === state.activePage) {
        const docBlock = document.querySelector(`.doc-block[data-doc-id="${zoneId}"]`);
        if (docBlock) {
          docBlock.classList.add("hover-sync");
        }
      }
    });

    zone.addEventListener("mouseleave", () => {
      clearHoverSync();
    });
  });
}

function clearHoverSync() {
  document.querySelectorAll(".doc-block.hover-sync").forEach((el) => {
    el.classList.remove("hover-sync");
  });
}

/* =========================================================================
   PLEGAR / DESPLEGAR PANEL IZQUIERDO
   ========================================================================= */
function togglePanel(forceClosed) {
  const next = typeof forceClosed === "boolean" ? forceClosed : !state.panelClosed;
  state.panelClosed = next;
  document.body.classList.toggle("transcription-open", next);
  if (!next) {
    clearHoverSync();
  }
}

/* =========================================================================
   SELECCIONAR PÁGINA ACTIVA (8 o 9)
   ========================================================================= */
function selectPage(pageNum) {
  clearHoverSync();

  if (state.activePage !== pageNum) {
    state.activePage = pageNum;
    state.activeZoneId = null;
    resetZoom();
    renderTranscription(pageNum);
  }

  document.getElementById("meta-page-title").textContent = `PÁGINA ${pageNum} DE 81`;
  document.getElementById("meta-carilla").textContent = pageNum === 8 ? "Carilla verso" : "Carilla recto";

  document.getElementById("btn-page-8").classList.toggle("is-active", pageNum === 8);
  document.getElementById("btn-page-9").classList.toggle("is-active", pageNum === 9);

  const tab8 = document.getElementById("tab-trans-8");
  const tab9 = document.getElementById("tab-trans-9");
  tab8.className = pageNum === 8
    ? "px-3 py-1 rounded-[4px] bg-[#111111] text-white font-medium transition-colors"
    : "px-3 py-1 rounded-[4px] bg-[#e5e5e5] text-[#111111] hover:bg-[#d6d6d6] font-medium transition-colors";
  tab9.className = pageNum === 9
    ? "px-3 py-1 rounded-[4px] bg-[#111111] text-white font-medium transition-colors"
    : "px-3 py-1 rounded-[4px] bg-[#e5e5e5] text-[#111111] hover:bg-[#d6d6d6] font-medium transition-colors";
}

/* =========================================================================
   BOTÓN AMPLIAR DEBAJO DE CADA HOJA
   ========================================================================= */
function handleAmpliar(pageNum) {
  selectPage(pageNum);
  if (!state.panelClosed) {
    togglePanel(true);
  }
  resetZoom();
}

/* =========================================================================
   RENDERIZAR HOJA DE TRANSCRIPCIÓN
   ========================================================================= */
function renderTranscription(pageNum) {
  const docSheet = document.getElementById("doc-sheet");
  const blocks = TRANSCRIPTIONS[pageNum] || [];
  docSheet.innerHTML = blocks.map((b) => `
    <div
      class="doc-block ${state.activeZoneId === b.id ? 'doc-focused' : ''}"
      data-doc-id="${b.id}"
      style="top: ${b.top}%; left: ${b.left}%; width: ${b.width}%; height: ${b.height}%;"
      onclick="handleDocBlockClick(event, ${pageNum}, '${b.id}')"
    >
      ${b.html}
    </div>
  `).join("");
}

/* =========================================================================
   CLIC EN SECCIÓN DE LA PÁGINA ORIGINAL
   ========================================================================= */
function handleZoneClick(event, pageNum, zoneId) {
  event.stopPropagation();
  clearHoverSync();

  const wasOpen = !state.panelClosed;

  if (state.panelClosed && state.activePage === pageNum && state.activeZoneId === zoneId && state.zoom > 1) {
    resetZoom();
    return;
  }

  if (state.activePage !== pageNum) {
    selectPage(pageNum);
  }

  if (wasOpen) {
    togglePanel(true);
    setTimeout(() => {
      zoomToZone(pageNum, zoneId, true);
    }, 420);
  } else {
    zoomToZone(pageNum, zoneId, true);
  }
}

function handleSheetClick(event, pageNum) {
  clearHoverSync();
  const sheetEl = document.getElementById(`sheet-${pageNum}`);
  const rect = sheetEl.getBoundingClientRect();
  const xPct = ((event.clientX - rect.left) / rect.width) * 100;
  const yPct = ((event.clientY - rect.top) / rect.height) * 100;
  const wasOpen = !state.panelClosed;

  if (state.activePage !== pageNum) {
    selectPage(pageNum);
  }

  clearHighlights();

  if (wasOpen) {
    togglePanel(true);
    setTimeout(() => {
      zoomToPoint(xPct, yPct, 1.9, true);
    }, 420);
  } else {
    zoomToPoint(xPct, yPct, 1.9, true);
  }
}

function handleDocBlockClick(event, pageNum, zoneId) {
  event.stopPropagation();
  if (state.isDragging) return;
  if (state.activeZoneId === zoneId && state.zoom > 1) {
    resetZoom();
  } else {
    zoomToZone(pageNum, zoneId, true);
  }
}

/* =========================================================================
   PAN & ZOOM DE BORDE A BORDE EN LA TRANSCRIPCIÓN
   ========================================================================= */
function zoomToZone(pageNum, zoneId, animate = true) {
  clearHoverSync();
  const block = (TRANSCRIPTIONS[pageNum] || []).find((b) => b.id === zoneId);
  if (!block) return;

  state.activeZoneId = zoneId;
  highlightZone(zoneId);

  const cx = block.left + block.width / 2;
  const cy = block.top + block.height / 2;
  zoomToPoint(cx, cy, block.zoom || 2.0, animate);
}

function zoomToPoint(cxPct, cyPct, scale, animate = true) {
  clearHoverSync();
  const viewport = document.getElementById("transcription-viewport");
  const frame = document.getElementById("doc-frame");
  const sheet = document.getElementById("doc-sheet");

  viewport.classList.toggle("is-zoomed", scale > 1);

  const W = frame.clientWidth;
  const H = frame.clientHeight;
  if (!W || !H) return;

  const px = (cxPct / 100) * W;
  const py = (cyPct / 100) * H;

  state.zoom = scale;
  state.tx = W / 2 - px * scale;
  state.ty = H / 2 - py * scale;
  clampTransform();

  if (!animate) sheet.classList.add("no-transition");
  applyTransform();
  if (!animate) {
    void sheet.offsetWidth;
    sheet.classList.remove("no-transition");
  }
}

function clampTransform() {
  const frame = document.getElementById("doc-frame");
  const W = frame.clientWidth;
  const H = frame.clientHeight;
  const S = state.zoom;

  if (S <= 1) {
    state.tx = 0;
    state.ty = 0;
    return;
  }

  const minTx = W * (1 - S);
  const minTy = H * (1 - S);
  state.tx = Math.min(0, Math.max(minTx, state.tx));
  state.ty = Math.min(0, Math.max(minTy, state.ty));
}

function applyTransform() {
  const sheet = document.getElementById("doc-sheet");
  const viewport = document.getElementById("transcription-viewport");
  const pctLabel = document.getElementById("zoom-pct-label");

  sheet.style.transform = `translate(${state.tx}px, ${state.ty}px) scale(${state.zoom})`;
  pctLabel.textContent = `${Math.round(state.zoom * 100)}%`;
  viewport.classList.toggle("is-zoomed", state.zoom > 1);
}

function resetZoom() {
  state.zoom = 1;
  state.tx = 0;
  state.ty = 0;
  state.activeZoneId = null;
  clearHighlights();
  applyTransform();
}

function highlightZone(zoneId) {
  clearHighlights();
  const orig = document.querySelector(`.manuscript-zone[data-zone="${zoneId}"]`);
  const doc = document.querySelector(`.doc-block[data-doc-id="${zoneId}"]`);
  if (orig) orig.classList.add("zone-focused");
  if (doc) doc.classList.add("doc-focused");
}

function clearHighlights() {
  document.querySelectorAll(".manuscript-zone.zone-focused").forEach((el) => el.classList.remove("zone-focused"));
  document.querySelectorAll(".doc-block.doc-focused").forEach((el) => el.classList.remove("doc-focused"));
}

/* =========================================================================
   ARRASTRE (PANNING), DOBLE CLIC Y ZOOM CON RUEDA DEL MOUSE
   ========================================================================= */
function initPanInteractions() {
  const viewport = document.getElementById("transcription-viewport");
  const sheet = document.getElementById("doc-sheet");
  let moved = false;

  viewport.addEventListener("dblclick", () => {
    if (state.zoom > 1) {
      resetZoom();
    }
  });

  viewport.addEventListener("wheel", (e) => {
    e.preventDefault();
    clearHoverSync();
    const frame = document.getElementById("doc-frame");

    const delta = e.deltaY < 0 ? 0.2 : -0.2;
    const nextZoom = Math.min(3, Math.max(1, +(state.zoom + delta).toFixed(2)));
    if (nextZoom === state.zoom) return;

    if (nextZoom <= 1) {
      resetZoom();
      return;
    }

    if (state.zoom <= 1) {
      viewport.classList.add("is-zoomed");
    }

    const rect = frame.getBoundingClientRect();
    const cursorX = e.clientX - rect.left;
    const cursorY = e.clientY - rect.top;

    const ratio = nextZoom / state.zoom;
    state.tx = cursorX - (cursorX - state.tx) * ratio;
    state.ty = cursorY - (cursorY - state.ty) * ratio;
    state.zoom = nextZoom;
    clampTransform();
    applyTransform();
  }, { passive: false });

  viewport.addEventListener("mousedown", (e) => {
    if (state.zoom <= 1) return;
    state.isDragging = false;
    moved = false;
    state.dragStartX = e.clientX;
    state.dragStartY = e.clientY;
    state.dragStartTx = state.tx;
    state.dragStartTy = state.ty;

    const onMove = (ev) => {
      const dx = ev.clientX - state.dragStartX;
      const dy = ev.clientY - state.dragStartY;
      if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
        moved = true;
        state.isDragging = true;
        viewport.classList.add("is-dragging");
        sheet.classList.add("no-transition");
      }
      if (moved) {
        state.tx = state.dragStartTx + dx;
        state.ty = state.dragStartTy + dy;
        clampTransform();
        applyTransform();
      }
    };

    const onUp = () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseup", onUp);
      viewport.classList.remove("is-dragging");
      sheet.classList.remove("no-transition");
      if (moved) {
        setTimeout(() => { state.isDragging = false; }, 50);
      }
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onUp);
  });
}