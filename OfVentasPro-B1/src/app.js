// ================= DATOS DE PRUEBA DEL SECTOR TEXTIL =================
const BUSINESS_PARTNERS = [
  { cardCode: 'C900451201', cardName: 'Confecciones El Telar S.A.S.', contact: 'Claudia Marcela Restrepo' },
  { cardCode: 'C890912340', cardName: 'Moda Urbana de Antioquia Ltda.', contact: 'Andrés Felipe Gómez' },
  { cardCode: 'C901122883', cardName: 'Textiles & Dotaciones del Valle S.A.', contact: 'Lina María Ocampo' },
  { cardCode: 'C800334519', cardName: 'Denim Factory Colombia S.A.S.', contact: 'Jorge Iván Saldarriaga' },
  { cardCode: 'C900778891', cardName: 'Boutique Exportaciones Caribe S.A.', contact: 'Valeria Mendoza' }
];

const SALES_EMPLOYEES = [
  { code: 12, name: 'Carlos Eduardo Mejía' },
  { code: 15, name: 'Sandra Milena Ospina' },
  { code: 18, name: 'Mauricio Londoño' },
  { code: 21, name: 'Paula Andrea Castro' }
];

const TEXTILE_CATALOG = [
  {
    itemCode: 'TEX-DRIL-280',
    description: 'Tela Dril Algodón 100% 280g/m² Ancho 1.50m',
    altName: 'Dril Algodón 100% Azul Rey',
    currency: 'COP',
    priceFullPack: 18500,
    priceRepack: 20400,
    obsRepack: 'Corte mínimo 10 metros, empaque en bolsa sellada',
    obsInternal: 'Stock disponible en Bodega Medellín - Rollo 50m'
  },
  {
    itemCode: 'TEX-POPE-120',
    description: 'Popelina Estampada 65/35 120g/m²',
    altName: 'Popelina Blanca Óptica Camisera',
    currency: 'COP',
    priceFullPack: 11200,
    priceRepack: 12600,
    obsRepack: 'Empaque en tubo de cartón reforzado',
    obsInternal: 'Lote nuevo importado - validar tono antes de despacho'
  },
  {
    itemCode: 'TEX-DEN-14OZ',
    description: 'Denim Índigo 14 oz Stretch 1.55m',
    altName: 'Denim Indigo Oscuro Rígido 14oz',
    currency: 'USD',
    priceFullPack: 4.85,
    priceRepack: 5.40,
    obsRepack: 'Reempaque por cortes de 25 yardas',
    obsInternal: 'Precio sujeto a TRM del día de facturación'
  },
  {
    itemCode: 'TEX-PIMA-180',
    description: 'Algodón Pima Peruano 180g/m² Peinado',
    altName: 'Jersey Pima Premium Negro Azabache',
    currency: 'USD',
    priceFullPack: 6.20,
    priceRepack: 6.95,
    obsRepack: 'Doblez plano con papel seda anti-humedad',
    obsInternal: 'Alta rotación - reservar con 48h de anticipación'
  },
  {
    itemCode: 'TEX-JER-160',
    description: 'Jersey Peinado 100% Algodón 160g/m²',
    altName: 'Jersey Gris Jaspeado Deportivo',
    currency: 'COP',
    priceFullPack: 14900,
    priceRepack: 16200,
    obsRepack: 'Rollo fraccionado con etiqueta de metraje',
    obsInternal: 'Ideal para confección de camisetas promocionales'
  },
  {
    itemCode: 'TEX-ANTF-140',
    description: 'Tela Antifluido Poliéster 140g/m²',
    altName: 'Antifluido Quirúrgico Verde Cali',
    currency: 'COP',
    priceFullPack: 13800,
    priceRepack: 15100,
    obsRepack: 'Sellado termoencogible por unidad',
    obsInternal: 'Incluye ficha técnica de repelencia'
  },
  {
    itemCode: 'TEX-LINO-210',
    description: 'Lino Mezcla Algodón 210g/m² Natural',
    altName: 'Lino Crudo Italiano Premium',
    currency: 'EUR',
    priceFullPack: 7.40,
    priceRepack: 8.15,
    obsRepack: 'Enrollado sin tensión para evitar arrugas',
    obsInternal: 'Producto de línea exportación temporada'
  },
  {
    itemCode: 'TEX-FRAN-300',
    description: 'Franela Perchada Algodón/Poliéster 300g',
    altName: 'Franela Perchada Vinotinto Buzo',
    currency: 'COP',
    priceFullPack: 21500,
    priceRepack: 23200,
    obsRepack: 'Embalaje en lona protectora',
    obsInternal: 'Confirmar disponibilidad de rib compañero'
  }
];

// Ofertas iniciales simuladas
let quotations = [
  {
    docNum: 20451,
    prefix: 'OFT-',
    cardCode: 'C900451201',
    cardName: 'Confecciones El Telar S.A.S.',
    contactPerson: 'Claudia Marcela Restrepo',
    salesEmployee: 'Carlos Eduardo Mejía',
    salesEmployeeCode: 12,
    userCreator: 'd.martinez',
    date: '2026-12-18',
    currency: 'COP',
    total: 37000,
    status: 'Sincronizado SAP',
    lines: [
      {
        itemCode: 'TEX-DRIL-280',
        description: 'Tela Dril Algodón 100% 280g/m² Ancho 1.50m',
        altName: 'Dril Algodón 100% Azul Rey',
        currency: 'COP',
        priceFullPack: 18500,
        priceRepack: 20400,
        obsRepack: 'Corte mínimo 10m',
        obsInternal: 'Bodega Medellín'
      },
      {
        itemCode: 'TEX-DRIL-280',
        description: 'Tela Dril Algodón 100% 280g/m² Ancho 1.50m',
        altName: 'Dril Algodón 100% Kaki',
        currency: 'COP',
        priceFullPack: 18500,
        priceRepack: 20400,
        obsRepack: 'Empaque estándar',
        obsInternal: 'Despacho prioritario'
      }
    ]
  },
  {
    docNum: 20450,
    prefix: 'EXP-',
    cardCode: 'C900778891',
    cardName: 'Boutique Exportaciones Caribe S.A.',
    contactPerson: 'Valeria Mendoza',
    salesEmployee: 'Sandra Milena Ospina',
    salesEmployeeCode: 15,
    userCreator: 's.ospina',
    date: '2026-12-18',
    currency: 'USD',
    total: 11.05,
    status: 'Sincronizado SAP',
    lines: [
      {
        itemCode: 'TEX-DEN-14OZ',
        description: 'Denim Índigo 14 oz Stretch 1.55m',
        altName: 'Denim Indigo Oscuro Rígido 14oz',
        currency: 'USD',
        priceFullPack: 4.85,
        priceRepack: 5.40,
        obsRepack: 'Cortes de 25 yardas',
        obsInternal: 'Exportación Cartagena'
      },
      {
        itemCode: 'TEX-PIMA-180',
        description: 'Algodón Pima Peruano 180g/m² Peinado',
        altName: 'Jersey Pima Premium Negro Azabache',
        currency: 'USD',
        priceFullPack: 6.20,
        priceRepack: 6.95,
        obsRepack: 'Papel seda anti-humedad',
        obsInternal: 'Certificado de origen requerido'
      }
    ]
  },
  {
    docNum: 20449,
    prefix: 'COT-',
    cardCode: 'C890912340',
    cardName: 'Moda Urbana de Antioquia Ltda.',
    contactPerson: 'Andrés Felipe Gómez',
    salesEmployee: 'Mauricio Londoño',
    salesEmployeeCode: 18,
    userCreator: 'm.londono',
    date: '2026-12-18',
    currency: 'COP',
    total: 26100,
    status: 'Sincronizado SAP',
    lines: [
      {
        itemCode: 'TEX-POPE-120',
        description: 'Popelina Estampada 65/35 120g/m²',
        altName: 'Popelina Blanca Óptica Camisera',
        currency: 'COP',
        priceFullPack: 11200,
        priceRepack: 12600,
        obsRepack: 'Tubo reforzado',
        obsInternal: 'Validar tono'
      },
      {
        itemCode: 'TEX-JER-160',
        description: 'Jersey Peinado 100% Algodón 160g/m²',
        altName: 'Jersey Gris Jaspeado Deportivo',
        currency: 'COP',
        priceFullPack: 14900,
        priceRepack: 16200,
        obsRepack: 'Etiqueta de metraje',
        obsInternal: 'Muestra aprobada por cliente'
      }
    ]
  },
  {
    docNum: 20448,
    prefix: 'OFT-',
    cardCode: 'C901122883',
    cardName: 'Textiles & Dotaciones del Valle S.A.',
    contactPerson: 'Lina María Ocampo',
    salesEmployee: 'Paula Andrea Castro',
    salesEmployeeCode: 21,
    userCreator: 'd.martinez',
    date: '2026-12-17',
    currency: 'COP',
    total: 35300,
    status: 'Borrador',
    lines: [
      {
        itemCode: 'TEX-ANTF-140',
        description: 'Tela Antifluido Poliéster 140g/m²',
        altName: 'Antifluido Quirúrgico Verde Cali',
        currency: 'COP',
        priceFullPack: 13800,
        priceRepack: 15100,
        obsRepack: 'Termoencogible',
        obsInternal: 'Adjuntar ficha técnica'
      },
      {
        itemCode: 'TEX-FRAN-300',
        description: 'Franela Perchada Algodón/Poliéster 300g',
        altName: 'Franela Perchada Vinotinto Buzo',
        currency: 'COP',
        priceFullPack: 21500,
        priceRepack: 23200,
        obsRepack: 'Lona protectora',
        obsInternal: 'Pendiente confirmación de rib'
      }
    ]
  },
  {
    docNum: 20447,
    prefix: 'EXP-',
    cardCode: 'C800334519',
    cardName: 'Denim Factory Colombia S.A.S.',
    contactPerson: 'Jorge Iván Saldarriaga',
    salesEmployee: 'Carlos Eduardo Mejía',
    salesEmployeeCode: 12,
    userCreator: 'c.mejia',
    date: '2026-12-17',
    currency: 'EUR',
    total: 7.40,
    status: 'Sincronizado SAP',
    lines: [
      {
        itemCode: 'TEX-LINO-210',
        description: 'Lino Mezcla Algodón 210g/m² Natural',
        altName: 'Lino Crudo Italiano Premium',
        currency: 'EUR',
        priceFullPack: 7.40,
        priceRepack: 8.15,
        obsRepack: 'Enrollado sin tensión',
        obsInternal: 'Despacho vía aérea'
      }
    ]
  }
];

let lineCounter = 0;
let lastSentPayload = null;

// ================= INICIALIZACIÓN =================
document.addEventListener('DOMContentLoaded', () => {
  populateHeaderSelects();
  document.getElementById('kpi-catalog').textContent = TEXTILE_CATALOG.length;
  lastSentPayload = buildServiceLayerPayloadFromRecord(quotations[0]);
  renderDashboardTable();
  updateKPIs();
  addLine(); // Línea inicial vacía en el formulario
});

function populateHeaderSelects() {
  const bpSelect = document.getElementById('cardCode');
  BUSINESS_PARTNERS.forEach(bp => {
    const opt = document.createElement('option');
    opt.value = bp.cardCode;
    opt.textContent = `${bp.cardCode} — ${bp.cardName}`;
    bpSelect.appendChild(opt);
  });

  const empSelect = document.getElementById('salesEmployee');
  SALES_EMPLOYEES.forEach(emp => {
    const opt = document.createElement('option');
    opt.value = emp.code;
    opt.textContent = emp.name;
    empSelect.appendChild(opt);
  });
}

// ================= NAVEGACIÓN DE VISTAS =================
function switchView(view) {
  const dashboard = document.getElementById('view-dashboard');
  const form = document.getElementById('view-form');
  const navDash = document.getElementById('nav-dashboard');
  const navForm = document.getElementById('nav-form');

  if (view === 'dashboard') {
    dashboard.classList.remove('hidden');
    form.classList.add('hidden');
    navDash.className = 'px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all bg-indigo-600 text-white shadow-sm';
    navForm.className = 'px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all text-slate-300 hover:text-white hover:bg-slate-700/60';
    renderDashboardTable();
    updateKPIs();
  } else {
    dashboard.classList.add('hidden');
    form.classList.remove('hidden');
    navForm.className = 'px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all bg-indigo-600 text-white shadow-sm';
    navDash.className = 'px-3 py-1.5 rounded-md text-xs sm:text-sm font-medium transition-all text-slate-300 hover:text-white hover:bg-slate-700/60';
  }
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function prepareNewOffer() {
  switchView('form');
}

// ================= DASHBOARD & KPIs =================
function updateKPIs() {
  document.getElementById('kpi-count').textContent = quotations.length;

  let totalCOP = 0, totalUSD = 0, totalEUR = 0;
  quotations.forEach(q => {
    if (q.currency === 'COP') totalCOP += Number(q.total || 0);
    else if (q.currency === 'USD') totalUSD += Number(q.total || 0);
    else if (q.currency === 'EUR') totalEUR += Number(q.total || 0);
  });

  document.getElementById('kpi-total-cop').textContent = formatMoney(totalCOP, 'COP');
  document.getElementById('kpi-total-usd').textContent = `USD: ${formatMoney(totalUSD, 'USD')} • EUR: ${formatMoney(totalEUR, 'EUR')}`;
}

function renderDashboardTable() {
  const search = (document.getElementById('dashboard-search').value || '').toLowerCase().trim();
  const tbody = document.getElementById('dashboard-table-body');
  const empty = document.getElementById('dashboard-empty');
  tbody.innerHTML = '';

  const filtered = quotations.filter(q => {
    const lineText = (q.lines || []).map(l => `${l.itemCode} ${l.description} ${l.altName}`).join(' ').toLowerCase();
    return (
      String(q.docNum).includes(search) ||
      q.prefix.toLowerCase().includes(search) ||
      q.cardCode.toLowerCase().includes(search) ||
      q.cardName.toLowerCase().includes(search) ||
      q.salesEmployee.toLowerCase().includes(search) ||
      lineText.includes(search)
    );
  });

  if (filtered.length === 0) {
    empty.classList.remove('hidden');
    return;
  }
  empty.classList.add('hidden');

  filtered.forEach(q => {
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-slate-50/90 transition-colors';
    const isSynced = q.status === 'Sincronizado SAP';
    const badgeClass = isSynced
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : 'bg-amber-50 text-amber-700 border-amber-200';

    tr.innerHTML = `
      <td class="py-3.5 px-4 font-mono font-semibold text-indigo-700">${q.docNum}</td>
      <td class="py-3.5 px-3 font-mono text-xs text-slate-600">${q.prefix}</td>
      <td class="py-3.5 px-3 font-mono text-xs text-slate-700">${q.cardCode}</td>
      <td class="py-3.5 px-3 font-medium text-slate-900">${q.cardName}</td>
      <td class="py-3.5 px-3 text-slate-600">${q.salesEmployee}</td>
      <td class="py-3.5 px-3 text-slate-500 text-xs">${q.date}</td>
      <td class="py-3.5 px-3"><span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 text-xs font-semibold">${q.currency}</span></td>
      <td class="py-3.5 px-3 text-right font-semibold text-slate-900">${formatMoney(q.total, q.currency)}</td>
      <td class="py-3.5 px-3 text-center">
        <span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border ${badgeClass}">
          <span class="w-1.5 h-1.5 rounded-full ${isSynced ? 'bg-emerald-500' : 'bg-amber-500'}"></span>
          ${q.status}
        </span>
      </td>
      <td class="py-3.5 px-4 text-right">
        <button onclick="inspectQuotation(${q.docNum})" class="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-indigo-100 text-slate-700 hover:text-indigo-700 text-xs font-semibold transition-colors">
          JSON
        </button>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

// ================= FORMULARIO: CABECERA Y DETALLE =================
function onBusinessPartnerChange() {
  const code = document.getElementById('cardCode').value;
  const bp = BUSINESS_PARTNERS.find(b => b.cardCode === code);
  if (bp) {
    document.getElementById('cardName').value = bp.cardName;
    document.getElementById('contactPerson').value = bp.contact;
  } else {
    document.getElementById('cardName').value = '';
    document.getElementById('contactPerson').value = '';
  }
}

function addLine(preset = null) {
  lineCounter++;
  const rowId = `line-${lineCounter}`;
  const tbody = document.getElementById('lines-tbody');
  const tr = document.createElement('tr');
  tr.id = rowId;
  tr.className = 'hover:bg-slate-50/70 transition-colors';

  const optionsHtml = TEXTILE_CATALOG.map(item =>
    `<option value="${item.itemCode}" ${preset && preset.itemCode === item.itemCode ? 'selected' : ''}>${item.itemCode}</option>`
  ).join('');

  tr.innerHTML = `
    <td class="p-2.5">
      <select data-field="itemCode" onchange="onItemChange('${rowId}', this.value)" class="w-full px-2.5 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
        <option value="">-- Elegir --</option>
        ${optionsHtml}
      </select>
    </td>
    <td class="p-2.5">
      <input data-field="description" type="text" value="${preset ? escapeHtml(preset.description) : ''}" placeholder="Descripción de la tela..." class="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
    </td>
    <td class="p-2.5">
      <input data-field="altName" type="text" value="${preset ? escapeHtml(preset.altName) : ''}" placeholder="Ej. Dril Algodón 100% Azul" class="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
    </td>
    <td class="p-2.5">
      <select data-field="currency" onchange="updateFormTotals()" class="w-full px-2 py-2 text-xs font-semibold bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
        <option value="COP" ${preset && preset.currency === 'COP' ? 'selected' : ''}>COP</option>
        <option value="USD" ${preset && preset.currency === 'USD' ? 'selected' : ''}>USD</option>
        <option value="EUR" ${preset && preset.currency === 'EUR' ? 'selected' : ''}>EUR</option>
      </select>
    </td>
    <td class="p-2.5">
      <input data-field="priceFullPack" type="number" step="0.01" min="0" value="${preset ? preset.priceFullPack : ''}" oninput="updateFormTotals()" placeholder="0.00" class="w-full px-2.5 py-2 text-xs text-right font-semibold bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
    </td>
    <td class="p-2.5">
      <input data-field="priceRepack" type="number" step="0.01" min="0" value="${preset ? preset.priceRepack : ''}" oninput="updateFormTotals()" placeholder="0.00" class="w-full px-2.5 py-2 text-xs text-right bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
    </td>
    <td class="p-2.5">
      <input data-field="obsRepack" type="text" value="${preset ? escapeHtml(preset.obsRepack) : ''}" placeholder="Obs. reempaque..." class="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
    </td>
    <td class="p-2.5">
      <input data-field="obsInternal" type="text" value="${preset ? escapeHtml(preset.obsInternal) : ''}" placeholder="Obs. internas..." class="w-full px-2.5 py-2 text-xs bg-slate-50 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500" />
    </td>
    <td class="p-2.5 text-center">
      <button type="button" onclick="removeLine('${rowId}')" class="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors" title="Eliminar línea">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"/>
        </svg>
      </button>
    </td>
  `;

  tbody.appendChild(tr);
  updateFormTotals();
}

function onItemChange(rowId, itemCode) {
  const tr = document.getElementById(rowId);
  if (!tr) return;
  const item = TEXTILE_CATALOG.find(i => i.itemCode === itemCode);
  if (!item) return;

  tr.querySelector('[data-field="description"]').value = item.description;
  tr.querySelector('[data-field="altName"]').value = item.altName;
  tr.querySelector('[data-field="currency"]').value = item.currency;
  tr.querySelector('[data-field="priceFullPack"]').value = item.priceFullPack;
  tr.querySelector('[data-field="priceRepack"]').value = item.priceRepack;
  tr.querySelector('[data-field="obsRepack"]').value = item.obsRepack;
  tr.querySelector('[data-field="obsInternal"]').value = item.obsInternal;
  updateFormTotals();
}

function removeLine(rowId) {
  const tbody = document.getElementById('lines-tbody');
  if (tbody.children.length <= 1) {
    showToast('La oferta debe tener al menos una línea de artículo.', 'warning');
    return;
  }
  const tr = document.getElementById(rowId);
  if (tr) tr.remove();
  updateFormTotals();
}

function getFormLines() {
  const rows = Array.from(document.querySelectorAll('#lines-tbody tr'));
  return rows.map(tr => ({
    itemCode: tr.querySelector('[data-field="itemCode"]').value.trim(),
    description: tr.querySelector('[data-field="description"]').value.trim(),
    altName: tr.querySelector('[data-field="altName"]').value.trim(),
    currency: tr.querySelector('[data-field="currency"]').value,
    priceFullPack: parseFloat(tr.querySelector('[data-field="priceFullPack"]').value) || 0,
    priceRepack: parseFloat(tr.querySelector('[data-field="priceRepack"]').value) || 0,
    obsRepack: tr.querySelector('[data-field="obsRepack"]').value.trim(),
    obsInternal: tr.querySelector('[data-field="obsInternal"]').value.trim()
  }));
}

function updateFormTotals() {
  const lines = getFormLines();
  const count = lines.length;
  let sumEmp = 0;
  let sumReemp = 0;
  lines.forEach(l => {
    sumEmp += l.priceFullPack;
    sumReemp += l.priceRepack;
  });
  const currency = lines[0]?.currency || 'COP';
  document.getElementById('lines-count-badge').textContent = `${count} ${count === 1 ? 'línea' : 'líneas'}`;
  document.getElementById('summary-lines').textContent = count;
  document.getElementById('summary-emp-total').textContent = formatMoney(sumEmp, currency);
  document.getElementById('summary-reemp-total').textContent = formatMoney(sumReemp, currency);
}

function resetForm() {
  document.getElementById('cardCode').value = '';
  document.getElementById('cardName').value = '';
  document.getElementById('contactPerson').value = '';
  document.getElementById('salesEmployee').value = '';
  document.getElementById('userCreator').value = 'd.martinez';
  document.getElementById('docPrefix').value = 'OFT-';
  document.getElementById('lines-tbody').innerHTML = '';
  addLine();
  showToast('Formulario reiniciado.', 'info');
}

function loadSampleOffer() {
  document.getElementById('cardCode').value = 'C900451201';
  onBusinessPartnerChange();
  document.getElementById('salesEmployee').value = '12';
  document.getElementById('docPrefix').value = 'OFT-';
  document.getElementById('lines-tbody').innerHTML = '';
  addLine(TEXTILE_CATALOG[0]);
  addLine(TEXTILE_CATALOG[4]);
  showToast('Datos de ejemplo textiles cargados.', 'info');
}

// ================= PAYLOAD SAP SERVICE LAYER =================
function buildServiceLayerPayloadFromForm() {
  const cardCode = document.getElementById('cardCode').value;
  const cardName = document.getElementById('cardName').value.trim();
  const contactPerson = document.getElementById('contactPerson').value.trim();
  const salesEmployeeCode = Number(document.getElementById('salesEmployee').value) || null;
  const userCreator = document.getElementById('userCreator').value.trim();
  const prefix = document.getElementById('docPrefix').value;
  const lines = getFormLines();
  const today = new Date().toISOString().split('T')[0];

  return {
    CardCode: cardCode || 'C900451201',
    CardName: cardName || 'Socio de Negocio',
    ContactPersonCode: contactPerson || null,
    SalesPersonCode: salesEmployeeCode,
    DocDate: today,
    DocDueDate: today,
    Series: prefix === 'EXP-' ? 84 : (prefix === 'COT-' ? 82 : 80),
    U_Prefijo: prefix,
    U_UsuarioCreador: userCreator,
    Comments: `Creado desde OfVentasPro B1 Web App (${prefix})`,
    DocumentLines: lines.map((l, idx) => ({
      LineNum: idx,
      ItemCode: l.itemCode,
      ItemDescription: l.description,
      U_NombreAlt: l.altName,
      Currency: l.currency,
      Quantity: 1,
      UnitPrice: l.priceFullPack,
      U_PrecioEmpCompleto: l.priceFullPack,
      U_PrecioReempaque: l.priceRepack,
      U_ObsReempaque: l.obsRepack,
      U_ObsInternas: l.obsInternal
    }))
  };
}

function buildServiceLayerPayloadFromRecord(q) {
  return {
    DocNum: q.docNum,
    CardCode: q.cardCode,
    CardName: q.cardName,
    ContactPersonCode: q.contactPerson,
    SalesPersonCode: q.salesEmployeeCode,
    DocDate: q.date,
    U_Prefijo: q.prefix,
    U_UsuarioCreador: q.userCreator,
    DocCurrency: q.currency,
    DocTotal: q.total,
    DocumentLines: (q.lines || []).map((l, idx) => ({
      LineNum: idx,
      ItemCode: l.itemCode,
      ItemDescription: l.description,
      U_NombreAlt: l.altName,
      Currency: l.currency,
      UnitPrice: l.priceFullPack,
      U_PrecioEmpCompleto: l.priceFullPack,
      U_PrecioReempaque: l.priceRepack,
      U_ObsReempaque: l.obsRepack,
      U_ObsInternas: l.obsInternal
    }))
  };
}

// ================= ENVÍO SIMULADO POST =================
function submitQuotationToSAP() {
  const cardCode = document.getElementById('cardCode').value;
  const cardName = document.getElementById('cardName').value.trim();
  const salesEmpCode = document.getElementById('salesEmployee').value;
  const lines = getFormLines();

  if (!cardCode || !cardName) {
    showToast('Selecciona un Código SN y verifica el Nombre SN.', 'error');
    return;
  }
  if (!salesEmpCode) {
    showToast('Selecciona un Empleado de Ventas.', 'error');
    return;
  }
  if (lines.some(l => !l.itemCode)) {
    showToast('Todas las líneas deben tener un Número Art (ItemCode).', 'error');
    return;
  }

  const btn = document.getElementById('btn-submit-sap');
  const originalHtml = btn.innerHTML;
  btn.disabled = true;
  btn.classList.add('opacity-80', 'cursor-wait');
  btn.innerHTML = `
    <svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
      <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
      <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z"></path>
    </svg>
    <span>Enviando a SAP B1...</span>
  `;

  const payload = buildServiceLayerPayloadFromForm();

  setTimeout(() => {
    const nextDocNum = Math.max(...quotations.map(q => q.docNum)) + 1;
    const empObj = SALES_EMPLOYEES.find(e => String(e.code) === String(salesEmpCode));
    const mainCurrency = lines[0]?.currency || 'COP';
    const total = lines.reduce((acc, l) => acc + l.priceFullPack, 0);

    const newRecord = {
      docNum: nextDocNum,
      prefix: payload.U_Prefijo,
      cardCode: payload.CardCode,
      cardName: payload.CardName,
      contactPerson: payload.ContactPersonCode || '',
      salesEmployee: empObj ? empObj.name : 'Vendedor',
      salesEmployeeCode: Number(salesEmpCode),
      userCreator: payload.U_UsuarioCreador || 'd.martinez',
      date: payload.DocDate,
      currency: mainCurrency,
      total,
      status: 'Sincronizado SAP',
      lines
    };

    quotations.unshift(newRecord);
    lastSentPayload = { ...payload, DocNum: nextDocNum };

    btn.disabled = false;
    btn.classList.remove('opacity-80', 'cursor-wait');
    btn.innerHTML = originalHtml;

    showToast(`¡Oferta ${newRecord.prefix}${nextDocNum} creada en SAP B1 Service Layer!`, 'success');
    resetForm();
    switchView('dashboard');
  }, 1100);
}

// ================= MODALES & CONEXIÓN =================
function openFormJsonModal() {
  const payload = buildServiceLayerPayloadFromForm();
  showJsonModal('Payload JSON • Vista Previa', 'POST /b1s/v1/Quotations', payload);
}

function openLastJsonModal() {
  showJsonModal('Último Payload Enviado a SAP B1', 'POST /b1s/v1/Quotations (201 Created)', lastSentPayload || {});
}

function inspectQuotation(docNum) {
  const q = quotations.find(item => item.docNum === docNum);
  if (!q) return;
  const payload = buildServiceLayerPayloadFromRecord(q);
  showJsonModal(`Oferta ${q.prefix}${q.docNum} • Detalle Service Layer`, `GET /b1s/v1/Quotations(${q.docNum})`, payload);
}

function showJsonModal(title, subtitle, jsonObj) {
  document.getElementById('modal-title').textContent = title;
  document.getElementById('modal-subtitle').textContent = subtitle;
  document.getElementById('modal-json-content').textContent = JSON.stringify(jsonObj, null, 2);
  const modal = document.getElementById('json-modal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeJsonModal() {
  const modal = document.getElementById('json-modal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function copyModalJson() {
  const text = document.getElementById('modal-json-content').textContent;
  navigator.clipboard.writeText(text).then(() => {
    showToast('JSON copiado al portapapeles.', 'success');
  }).catch(() => {
    showToast('No se pudo copiar el JSON.', 'warning');
  });
}

function simulateReconnect() {
  const dot = document.getElementById('conn-dot');
  const text = document.getElementById('conn-text');
  const latency = document.getElementById('kpi-latency');
  const session = document.getElementById('kpi-session');

  dot.className = 'w-2 h-2 rounded-full bg-amber-400 animate-ping';
  text.textContent = 'Reconectando /Login...';

  setTimeout(() => {
    const ms = Math.floor(85 + Math.random() * 90);
    const token = Math.random().toString(16).substring(2, 6) + '-' + Math.random().toString(16).substring(2, 6) + '-' + Math.random().toString(16).substring(2, 6);
    dot.className = 'w-2 h-2 rounded-full bg-emerald-400 animate-pulse';
    text.textContent = 'Conectado • SBO_BD_PROD';
    latency.textContent = `${ms} ms`;
    session.textContent = `B1SESSION: ${token}`;
    showToast(`Sesión renovada en SAP B1 (${ms} ms).`, 'success');
  }, 850);
}

// ================= UTILIDADES =================
function formatMoney(value, currency) {
  const num = Number(value || 0);
  try {
    return new Intl.NumberFormat(currency === 'COP' ? 'es-CO' : 'en-US', {
      style: 'currency',
      currency: currency || 'COP',
      minimumFractionDigits: currency === 'COP' ? 0 : 2,
      maximumFractionDigits: currency === 'COP' ? 0 : 2
    }).format(num);
  } catch {
    return `${num.toFixed(2)} ${currency}`;
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  const toast = document.createElement('div');
  const styles = {
    success: 'bg-emerald-900 border-emerald-700 text-emerald-50',
    error: 'bg-rose-900 border-rose-700 text-rose-50',
    warning: 'bg-amber-900 border-amber-700 text-amber-50',
    info: 'bg-slate-900 border-slate-700 text-slate-50'
  };
  toast.className = `pointer-events-auto flex items-center gap-2.5 px-4 py-3 rounded-xl border shadow-lg text-xs sm:text-sm font-medium animate-toast ${styles[type] || styles.info}`;
  toast.innerHTML = `<span class="flex-1">${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 3400);
}
