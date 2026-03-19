/* ============================================================
   EXPEDIENTE RRHH — UTC  |  Demo App completa
   Vistas: login → tablero → catálogos → reportes → perfil
   ============================================================ */

/* ── CURSOR ─────────────────────────────────────────────── */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = -100, my = -100, rx = -100, ry = -100;
document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
(function animCursor() {
  if (cursor) cursor.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
  rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
  if (cursorRing) cursorRing.style.transform = `translate(${rx - 18}px, ${ry - 18}px)`;
  requestAnimationFrame(animCursor);
})();
document.querySelectorAll('a, button, input, select, [data-view]').forEach(el => {
  el.addEventListener('mouseenter', () => {
    if (cursor) { cursor.style.background = 'var(--brown-400)'; cursor.style.transform += ' scale(1.8)'; }
    if (cursorRing) { cursorRing.style.width='52px'; cursorRing.style.height='52px'; cursorRing.style.borderColor='var(--green-400)'; cursorRing.style.opacity='0.85'; }
  });
  el.addEventListener('mouseleave', () => {
    if (cursor) cursor.style.background = 'var(--green-600)';
    if (cursorRing) { cursorRing.style.width='36px'; cursorRing.style.height='36px'; cursorRing.style.borderColor='var(--brown-400)'; cursorRing.style.opacity='0.6'; }
  });
});

/* ── NAVBAR SCROLL ───────────────────────────────────────── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (navbar) navbar.style.boxShadow = window.scrollY > 40
    ? '0 4px 24px rgba(30,22,0,.1)' : '0 1px 0 var(--gray-100)';
}, { passive: true });

/* ── NAV ACTIVE ──────────────────────────────────────────── */
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('section[id]');
if (sections.length) {
  new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        navLinks.forEach(a => a.classList.remove('active'));
        const l = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
        if (l) l.classList.add('active');
      }
    });
  }, { threshold: 0.35 }).observe = (() => {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('active'));
          const l = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
          if (l) l.classList.add('active');
        }
      });
    }, { threshold: 0.35 });
    sections.forEach(s => io.observe(s));
  })();
}

/* ── SCROLL REVEAL ───────────────────────────────────────── */
const revealObs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
      }, i * 55);
      revealObs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.card, .mvg-card, .team-card, .tech-chip').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity .55s ease, transform .55s ease';
  revealObs.observe(el);
});

/* ── STAT COUNTER ────────────────────────────────────────── */
document.querySelectorAll('.stat-num[data-val]').forEach(el => {
  new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    let c = 0, target = +el.dataset.val;
    const iv = setInterval(() => {
      c = Math.min(c + Math.ceil(target / 40), target);
      el.textContent = c;
      if (c >= target) clearInterval(iv);
    }, 30);
    e.target._obs && e.target._obs.unobserve(e.target);
  }, { threshold: 0.8 }).observe(el);
});

/* ── TOAST ───────────────────────────────────────────────── */
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  clearTimeout(toastTimer);
  if (!toastEl) return;
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 3200);
}

/* ══════════════════════════════════════════════════════════
   DEMO APP STATE
══════════════════════════════════════════════════════════ */
let appView = 'login';   // login | dashboard | catalogos | reportes | perfil | empleado-detalle
let selectedEmp = null;
let filterText = '';

let employees = [
  { id: 1, clave: '#342132', nombre: 'Cristian Avendaño del Solar',  depto: 'Sistemas',          puesto: 'Técnico de Soporte',      correo: 'cristian@utc.edu.mx',   status: 'activo'   },
  { id: 2, clave: '#833333', nombre: 'Brandon Arreola Cortés',       depto: 'Recursos Humanos',   puesto: 'Analista de Talento',     correo: 'brandon@utc.edu.mx',    status: 'incompleto' },
  { id: 3, clave: '#121321', nombre: 'Emmanuel Arreola del Solar',   depto: 'Recursos Humanos',   puesto: 'Analista de Talento',     correo: 'emmanuel@utc.edu.mx',   status: 'activo'   },
  { id: 4, clave: '#100177', nombre: 'Osler René Castillo Estrada',  depto: 'Sistemas',           puesto: 'Líder de Proyecto',       correo: 'osler@utc.edu.mx',      status: 'activo'   },
  { id: 5, clave: '#100045', nombre: 'Alondra Saucedo Jiménez',      depto: 'Administración',     puesto: 'Coordinadora RH',         correo: 'alondra@utc.edu.mx',    status: 'activo'   },
  { id: 6, clave: '#100088', nombre: 'Alejandro Candia Hernández',   depto: 'Sistemas',           puesto: 'Desarrollador Backend',   correo: 'alejandro@utc.edu.mx',  status: 'activo'   },
];

const departamentos = ['Sistemas', 'Recursos Humanos', 'Docencia', 'Administración', 'Dirección TI'];
const puestosMap = {
  'Sistemas':          ['Desarrollador Backend', 'Desarrollador Frontend', 'Técnico de Soporte', 'Líder de Proyecto'],
  'Recursos Humanos':  ['Coordinadora RH', 'Analista de Talento', 'Director RH'],
  'Docencia':          ['Profesor', 'Maestra en Ciencias', 'Tutor Académico'],
  'Administración':    ['Auxiliar Administrativo', 'Coordinador Administrativo'],
  'Dirección TI':      ['Director TI', 'Coordinador TI'],
};

/* ── MODAL ───────────────────────────────────────────────── */
function openModal(type, emp = null) {
  const overlay = document.getElementById('modalOverlay');
  const modal   = document.getElementById('modalContent');
  if (!overlay || !modal) return;

  if (type === 'add') {
    modal.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.5rem">
        <h3 style="font-family:var(--font-display);font-size:1.25rem;font-weight:700;color:var(--gray-900)">Registrar Nuevo Empleado</h3>
        <button onclick="closeModal()" style="border:none;background:var(--gray-100);width:32px;height:32px;border-radius:8px;cursor:none;font-size:1rem;color:var(--gray-600)">✕</button>
      </div>
      <form id="empForm">
        <div style="margin-bottom:1rem">
          <label style="display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gray-400);margin-bottom:6px;font-family:var(--font-mono)">Nombre Completo</label>
          <input id="fNombre" type="text" placeholder="Ej: Juan Pérez García" required
            style="width:100%;border:1.5px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;font-family:var(--font-body);outline:none;color:var(--gray-800)">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
          <div>
            <label style="display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gray-400);margin-bottom:6px;font-family:var(--font-mono)">Departamento</label>
            <select id="fDepto" onchange="updatePuestosModal()"
              style="width:100%;border:1.5px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;font-family:var(--font-body);outline:none;background:var(--white);cursor:none">
              ${departamentos.map(d => `<option>${d}</option>`).join('')}
            </select>
          </div>
          <div>
            <label style="display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gray-400);margin-bottom:6px;font-family:var(--font-mono)">Puesto</label>
            <select id="fPuesto" style="width:100%;border:1.5px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;font-family:var(--font-body);outline:none;background:var(--white);cursor:none"></select>
          </div>
        </div>
        <div style="margin-bottom:1.5rem">
          <label style="display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gray-400);margin-bottom:6px;font-family:var(--font-mono)">Correo Institucional</label>
          <input id="fCorreo" type="email" placeholder="usuario@utc.edu.mx"
            style="width:100%;border:1.5px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;font-family:var(--font-body);outline:none;color:var(--gray-800)">
        </div>
        <div style="display:flex;gap:.75rem;justify-content:flex-end">
          <button type="button" onclick="closeModal()" style="padding:10px 22px;border:1.5px solid var(--gray-200);background:var(--white);border-radius:8px;font-size:13px;font-weight:600;cursor:none;color:var(--gray-600)">Cancelar</button>
          <button type="submit" style="padding:10px 22px;background:var(--green-700);color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:600;cursor:none">Registrar</button>
        </div>
      </form>`;
    updatePuestosModal();
    document.getElementById('empForm').onsubmit = e => {
      e.preventDefault();
      const nombre = document.getElementById('fNombre').value.trim();
      if (!nombre) return;
      employees.push({
        id: Date.now(), clave: '#' + Math.floor(100000 + Math.random() * 900000),
        nombre, depto: document.getElementById('fDepto').value,
        puesto: document.getElementById('fPuesto').value,
        correo: document.getElementById('fCorreo').value || nombre.split(' ')[0].toLowerCase() + '@utc.edu.mx',
        status: 'activo',
      });
      closeModal(); renderApp();
      showToast('✅ Empleado registrado exitosamente');
    };
  }

  if (type === 'edit' && emp) {
    modal.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:1.5rem">
        <h3 style="font-family:var(--font-display);font-size:1.25rem;font-weight:700;color:var(--gray-900)">Editar Expediente</h3>
        <button onclick="closeModal()" style="border:none;background:var(--gray-100);width:32px;height:32px;border-radius:8px;cursor:none;font-size:1rem;color:var(--gray-600)">✕</button>
      </div>
      <form id="empForm">
        <div style="margin-bottom:1rem">
          <label style="display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gray-400);margin-bottom:6px;font-family:var(--font-mono)">Nombre Completo</label>
          <input id="fNombre" type="text" value="${emp.nombre}" required
            style="width:100%;border:1.5px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;font-family:var(--font-body);outline:none;color:var(--gray-800)">
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1rem">
          <div>
            <label style="display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gray-400);margin-bottom:6px;font-family:var(--font-mono)">Departamento</label>
            <select id="fDepto" onchange="updatePuestosModal('${emp.puesto}')"
              style="width:100%;border:1.5px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;font-family:var(--font-body);outline:none;background:var(--white);cursor:none">
              ${departamentos.map(d => `<option ${d===emp.depto?'selected':''}>${d}</option>`).join('')}
            </select>
          </div>
          <div>
            <label style="display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gray-400);margin-bottom:6px;font-family:var(--font-mono)">Puesto</label>
            <select id="fPuesto" style="width:100%;border:1.5px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;font-family:var(--font-body);outline:none;background:var(--white);cursor:none"></select>
          </div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-bottom:1.5rem">
          <div>
            <label style="display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gray-400);margin-bottom:6px;font-family:var(--font-mono)">Correo</label>
            <input id="fCorreo" type="email" value="${emp.correo}"
              style="width:100%;border:1.5px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;font-family:var(--font-body);outline:none;color:var(--gray-800)">
          </div>
          <div>
            <label style="display:block;font-size:11px;font-weight:600;letter-spacing:.12em;text-transform:uppercase;color:var(--gray-400);margin-bottom:6px;font-family:var(--font-mono)">Estatus</label>
            <select id="fStatus" style="width:100%;border:1.5px solid var(--gray-200);border-radius:8px;padding:10px 12px;font-size:14px;font-family:var(--font-body);outline:none;background:var(--white);cursor:none">
              <option value="activo"      ${emp.status==='activo'?'selected':''}>Activo</option>
              <option value="inactivo"    ${emp.status==='inactivo'?'selected':''}>Inactivo</option>
              <option value="incompleto"  ${emp.status==='incompleto'?'selected':''}>Incompleto</option>
            </select>
          </div>
        </div>
        <div style="display:flex;gap:.75rem;justify-content:flex-end">
          <button type="button" onclick="closeModal()" style="padding:10px 22px;border:1.5px solid var(--gray-200);background:var(--white);border-radius:8px;font-size:13px;font-weight:600;cursor:none;color:var(--gray-600)">Cancelar</button>
          <button type="submit" style="padding:10px 22px;background:var(--green-700);color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:600;cursor:none">Guardar Cambios</button>
        </div>
      </form>`;
    updatePuestosModal(emp.puesto);
    document.getElementById('empForm').onsubmit = e => {
      e.preventDefault();
      const idx = employees.findIndex(x => x.id === emp.id);
      if (idx !== -1) {
        employees[idx] = { ...employees[idx],
          nombre:  document.getElementById('fNombre').value.trim(),
          depto:   document.getElementById('fDepto').value,
          puesto:  document.getElementById('fPuesto').value,
          correo:  document.getElementById('fCorreo').value,
          status:  document.getElementById('fStatus').value,
        };
      }
      closeModal(); renderApp();
      showToast('✏️ Expediente actualizado');
    };
  }

  if (type === 'delete' && emp) {
    modal.innerHTML = `
      <div style="text-align:center;padding:.5rem 0 1rem">
        <div style="font-size:3rem;margin-bottom:1rem">🗑️</div>
        <h3 style="font-family:var(--font-display);font-size:1.2rem;font-weight:700;color:var(--gray-900);margin-bottom:.75rem">Eliminar Registro</h3>
        <p style="font-size:14px;color:var(--gray-600);line-height:1.6;margin-bottom:.5rem">¿Confirmar eliminación del expediente de<br><strong style="color:var(--gray-900)">${emp.nombre}</strong>?</p>
        <p style="font-size:13px;color:var(--brown-400);margin-bottom:2rem">Esta acción no se puede deshacer.</p>
        <div style="display:flex;gap:.75rem;justify-content:center">
          <button onclick="closeModal()" style="padding:10px 22px;border:1.5px solid var(--gray-200);background:var(--white);border-radius:8px;font-size:13px;font-weight:600;cursor:none;color:var(--gray-600)">Cancelar</button>
          <button onclick="doDelete(${emp.id})" style="padding:10px 22px;background:#dc2626;color:#fff;border:none;border-radius:8px;font-size:13px;font-weight:600;cursor:none">Eliminar</button>
        </div>
      </div>`;
  }

  overlay.classList.add('open');
}

function closeModal() {
  document.getElementById('modalOverlay').classList.remove('open');
}

function doDelete(id) {
  employees = employees.filter(x => x.id !== id);
  if (appView === 'empleado-detalle') appView = 'dashboard';
  closeModal(); renderApp();
  showToast('🗑️ Registro eliminado');
}

function updatePuestosModal(selected = null) {
  const depto = document.getElementById('fDepto');
  const puestoSel = document.getElementById('fPuesto');
  if (!depto || !puestoSel) return;
  const ps = puestosMap[depto.value] || [];
  puestoSel.innerHTML = ps.map(p => `<option ${p===selected?'selected':''}>${p}</option>`).join('');
}

document.getElementById('modalOverlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modalOverlay')) closeModal();
});

/* ══════════════════════════════════════════════════════════
   RENDER ENGINE
══════════════════════════════════════════════════════════ */
const appContainer = document.getElementById('app');

function renderApp() {
  if (!appContainer) return;
  const views = {
    login:            renderLogin,
    dashboard:        renderDashboard,
    catalogos:        renderCatalogos,
    reportes:         renderReportes,
    perfil:           renderPerfil,
    'empleado-detalle': renderEmpDetalle,
  };
  (views[appView] || renderDashboard)();
}

/* ══════════════════════════════════════════════════════════
   VIEW: LOGIN
══════════════════════════════════════════════════════════ */
function renderLogin() {
  appContainer.innerHTML = `
    <div class="demo-login">
      <!-- Panel izquierdo verde -->
      <div class="login-left">
        <img src="assets/logo.png" alt="UTC" class="login-logo">
        <h2 class="login-brand">Gestión Digital de<br>Expedientes</h2>
        <p class="login-brand-sub">Plataforma integral para la Universidad Tecnológica de Coahuila.</p>
      </div>

      <!-- Panel derecho blanco -->
      <div class="login-right">
        <div class="login-form-box">
          <h3 class="login-title">Identificación</h3>
          <p class="login-subtitle">Accede con tus credenciales de administrador de RRHH.</p>

          <div class="lf-group">
            <label class="lf-label">CORREO INSTITUCIONAL O NÓMINA</label>
            <div class="lf-input-wrap">
              <svg class="lf-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
              <input id="loginUser" type="text" class="lf-input" value="24040087@utc.edu.mx" placeholder="usuario@utc.edu.mx">
            </div>
          </div>

          <div class="lf-group">
            <label class="lf-label">CONTRASEÑA</label>
            <div class="lf-input-wrap">
              <svg class="lf-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <input id="loginPass" type="password" class="lf-input" value="12345678" placeholder="••••••••">
            </div>
          </div>

          <button class="login-btn" onclick="doLogin()">Entrar al Sistema</button>
        </div>
      </div>
    </div>`;
}

function doLogin() {
  const user = document.getElementById('loginUser').value.trim();
  const pass = document.getElementById('loginPass').value.trim();
  if (!user || !pass) { showToast('⚠️ Completa los campos'); return; }
  showToast('✅ Bienvenido, Osler René Castillo');
  appView = 'dashboard';
  renderApp();
}

/* ══════════════════════════════════════════════════════════
   SHELL: NAVBAR + CONTENIDO
══════════════════════════════════════════════════════════ */
function getShell(activeNav, content) {
  return `
    <div class="demo-shell">
      <!-- Navbar institucional -->
      <nav class="demo-nav">
        <div class="demo-nav-brand">
          <img src="assets/logo.png" alt="UTC" class="demo-nav-logo">
          <span class="demo-nav-title">EXPEDIENTES RRHH</span>
        </div>
        <div class="demo-nav-links">
          <a class="demo-nav-a ${activeNav==='dashboard'?'dn-active':''}" onclick="navTo('dashboard')">Tablero</a>
          <a class="demo-nav-a ${activeNav==='catalogos'?'dn-active':''}" onclick="navTo('catalogos')">Catálogos</a>
          <a class="demo-nav-a ${activeNav==='reportes'?'dn-active':''}" onclick="navTo('reportes')">Reportes</a>
        </div>
        <div class="demo-nav-user" onclick="navTo('perfil')">
          <span class="demo-nav-dot"></span>
          Osler René Castillo
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="6 9 12 15 18 9"/></svg>
        </div>
      </nav>

      <!-- Contenido de página -->
      <div class="demo-page">
        ${content}
      </div>

      <!-- Footer institucional -->
      <footer class="demo-footer">
        <div class="df-col">
          <div class="df-heading">SOBRE EL SISTEMA</div>
          <a class="df-link">Acerca de Recursos Humanos</a>
          <a class="df-link">Normativa Institucional</a>
          <a class="df-link">Directorio Universitario</a>
          <a class="df-link">Seguridad de la Información</a>
        </div>
        <div class="df-col">
          <div class="df-heading">SOPORTE Y AYUDA</div>
          <a class="df-link">Mesa de Ayuda (Sistemas)</a>
          <a class="df-link">Manual del Usuario</a>
          <a class="df-link">Preguntas Frecuentes</a>
          <a class="df-link">Contacto RRHH</a>
        </div>
        <div class="df-col">
          <div class="df-heading">OTROS ACCESOS</div>
          <a class="df-link">Intranet UTC</a>
          <a class="df-link">Portal Alumnos</a>
          <a class="df-link">Portal Docentes</a>
          <a class="df-link">Bolsa de Trabajo</a>
        </div>
      </footer>
    </div>`;
}

function navTo(view) {
  appView = view;
  filterText = '';
  renderApp();
}

/* ══════════════════════════════════════════════════════════
   VIEW: DASHBOARD  (Panel de Control General)
══════════════════════════════════════════════════════════ */
function renderDashboard() {
  const total    = employees.length;
  const incompletos = employees.filter(e => e.status === 'incompleto').length;
  const deptos   = [...new Set(employees.map(e => e.depto))].length;

  const filtered = employees.filter(e =>
    e.nombre.toLowerCase().includes(filterText) ||
    e.depto.toLowerCase().includes(filterText) ||
    e.puesto.toLowerCase().includes(filterText) ||
    e.clave.toLowerCase().includes(filterText)
  );

  const content = `
    <!-- Page header -->
    <div class="dp-header">
      <div>
        <h1 class="dp-title">Panel de Control General</h1>
        <p class="dp-sub">Gestión del personal.</p>
      </div>
      <button class="dp-btn-new" onclick="openModal('add')">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>
        Nuevo Empleado
      </button>
    </div>

    <!-- KPIs -->
    <div class="dp-kpis">
      <div class="dp-kpi dp-kpi-green">
        <div class="dp-kpi-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" stroke-width="1.8"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4"/><circle cx="17" cy="17" r="4"/><line x1="17" y1="14" x2="17" y2="17"/><line x1="17" y1="17" x2="20" y2="17"/></svg>
        </div>
        <div class="dp-kpi-val">${total}</div>
        <div class="dp-kpi-label">TOTAL EMPLEADOS</div>
      </div>
      <div class="dp-kpi dp-kpi-gold">
        <div class="dp-kpi-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#C9922A" stroke-width="1.8"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>
        </div>
        <div class="dp-kpi-val" style="color:var(--gold)">${incompletos}</div>
        <div class="dp-kpi-label">EXPEDIENTES INCOMPLETOS</div>
      </div>
      <div class="dp-kpi dp-kpi-teal">
        <div class="dp-kpi-icon">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="var(--green-600)" stroke-width="1.8"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/><line x1="12" y1="12" x2="12" y2="16"/><line x1="10" y1="14" x2="14" y2="14"/></svg>
        </div>
        <div class="dp-kpi-val">${deptos}</div>
        <div class="dp-kpi-label">DEPARTAMENTOS ACTIVOS</div>
      </div>
    </div>

    <!-- Directorio -->
    <div class="dp-card">
      <div class="dp-card-header">
        <div class="dp-card-title">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>
          Directorio Institucional
        </div>
        <div class="dp-search-row">
          <div class="dp-search-wrap">
            <svg class="dp-search-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
            <input class="dp-search-input" type="text" placeholder="Buscar por nombre, correo o puesto..."
              value="${filterText}" oninput="onDpSearch(this.value)">
          </div>
          <select class="dp-select" onchange="onDpFilter(this.value)">
            <option value="">Todos los departamentos</option>
            ${departamentos.map(d => `<option>${d}</option>`).join('')}
          </select>
        </div>
      </div>

      <table class="dp-table">
        <thead>
          <tr>
            <th>NO. NÓMINA</th>
            <th>NOMBRE COMPLETO</th>
            <th>DEPARTAMENTO</th>
            <th>PUESTO</th>
            <th>CONTACTO</th>
            <th>ACCIONES</th>
          </tr>
        </thead>
        <tbody>
          ${filtered.length === 0 ? `
            <tr><td colspan="6" style="text-align:center;padding:2.5rem;color:var(--gray-400);font-size:14px">Sin resultados para "<em>${filterText}</em>"</td></tr>
          ` : filtered.map(e => `
            <tr class="dp-tr ${e.status==='incompleto'?'dp-tr-warn':''}">
              <td class="dp-td-mono">${e.clave}</td>
              <td class="dp-td-name">
                ${e.nombre}
                ${e.status==='incompleto'?'<span class="dp-warn-icon" title="Expediente incompleto">⚠️</span>':''}
              </td>
              <td><span class="dp-dept-badge">${e.depto}</span></td>
              <td style="color:var(--gray-600);font-size:13.5px">${e.puesto}</td>
              <td class="dp-contact">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--gray-400)" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
                ${e.correo}
              </td>
              <td>
                <div style="display:flex;gap:6px">
                  <button class="dp-action dp-action-view" onclick="viewEmpDetalle(${e.id})" title="Ver">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>
                  </button>
                  <button class="dp-action dp-action-edit" onclick="openModal('edit',employees.find(x=>x.id===${e.id}))" title="Editar">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
                  </button>
                  <button class="dp-action dp-action-del" onclick="openModal('delete',employees.find(x=>x.id===${e.id}))" title="Eliminar">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>
                  </button>
                </div>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>
    </div>`;

  appContainer.innerHTML = getShell('dashboard', content);
}

function onDpSearch(val) {
  filterText = val.toLowerCase();
  renderApp();
}
function onDpFilter(val) {
  filterText = val.toLowerCase();
  renderApp();
}
function viewEmpDetalle(id) {
  selectedEmp = employees.find(e => e.id === id);
  appView = 'empleado-detalle';
  renderApp();
}

/* ══════════════════════════════════════════════════════════
   VIEW: DETALLE EMPLEADO
══════════════════════════════════════════════════════════ */
function renderEmpDetalle() {
  const e = selectedEmp;
  if (!e) { appView = 'dashboard'; renderApp(); return; }

  const content = `
    <button class="dp-back" onclick="navTo('dashboard')">← Regresar</button>
    <div class="detail-card">
      <div class="detail-avatar-block">
        <div class="detail-avatar">${e.nombre.split(' ').map(w=>w[0]).slice(0,2).join('').toUpperCase()}</div>
        <div class="detail-name">${e.nombre}</div>
        <div class="detail-role">${e.puesto} — ${e.depto}</div>
        <span class="detail-status-pill ${e.status==='activo'?'dsp-active':e.status==='incompleto'?'dsp-warn':'dsp-off'}">${e.status}</span>
        <div style="display:flex;gap:.6rem;margin-top:1.25rem;flex-wrap:wrap;justify-content:center">
          <button class="dp-btn-sm dp-btn-edit" onclick="openModal('edit',employees.find(x=>x.id===${e.id}))">✏️ Editar</button>
          <button class="dp-btn-sm dp-btn-del"  onclick="openModal('delete',employees.find(x=>x.id===${e.id}))">🗑️ Eliminar</button>
        </div>
      </div>
      <div class="detail-info-block">
        <div class="detail-info-title">DATOS DEL EXPEDIENTE</div>
        ${[
          ['Clave / Nómina', e.clave, true],
          ['Nombre completo', e.nombre, false],
          ['Departamento', e.depto, false],
          ['Puesto', e.puesto, false],
          ['Correo institucional', e.correo, false],
          ['Estatus', e.status, false],
          ['Institución', 'Universidad Tecnológica de Coahuila', false],
        ].map(([k,v,mono]) => `
          <div class="detail-row">
            <span class="detail-key">${k}</span>
            <span class="detail-val ${mono?'detail-val-mono':''}">${v}</span>
          </div>`).join('')}
      </div>
    </div>`;

  appContainer.innerHTML = getShell('dashboard', content);
}

/* ══════════════════════════════════════════════════════════
   VIEW: CATÁLOGOS
══════════════════════════════════════════════════════════ */
function renderCatalogos() {
  const byDepto = {};
  employees.forEach(e => { byDepto[e.depto] = (byDepto[e.depto]||0)+1; });
  const allPuestos = [...new Set(employees.map(e => e.puesto))];

  const content = `
    <div class="dp-header">
      <div>
        <h1 class="dp-title">Catálogos del Sistema</h1>
        <p class="dp-sub">Gestión de departamentos y puestos registrados.</p>
      </div>
    </div>

    <div class="cat-grid">
      <div class="dp-card" style="padding:0">
        <div class="cat-card-hdr">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
          Departamentos
          <button class="cat-add" onclick="showToast('➕ Función disponible en la versión completa')">+ Agregar</button>
        </div>
        ${departamentos.map(d => `
          <div class="cat-row">
            <div style="display:flex;align-items:center;gap:10px">
              <span style="font-size:1.1rem">📁</span>
              <span style="font-size:14px;color:var(--gray-800)">${d}</span>
            </div>
            <span class="cat-badge-green">${byDepto[d]||0} emp.</span>
          </div>`).join('')}
      </div>

      <div class="dp-card" style="padding:0">
        <div class="cat-card-hdr">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--green-700)" stroke-width="2"><rect x="2" y="7" width="20" height="15" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>
          Puestos Registrados
          <button class="cat-add" onclick="showToast('➕ Función disponible en la versión completa')">+ Agregar</button>
        </div>
        ${allPuestos.map(p => `
          <div class="cat-row">
            <div style="display:flex;align-items:center;gap:10px">
              <span style="font-size:1.1rem">💼</span>
              <span style="font-size:14px;color:var(--gray-800)">${p}</span>
            </div>
          </div>`).join('')}
      </div>
    </div>`;

  appContainer.innerHTML = getShell('catalogos', content);
}

/* ══════════════════════════════════════════════════════════
   VIEW: REPORTES  (Centro de Reportes)
══════════════════════════════════════════════════════════ */
function renderReportes() {
  const content = `
    <button class="dp-back" onclick="navTo('dashboard')">← Regresar</button>
    <div class="dp-header" style="margin-top:0">
      <div>
        <h1 class="dp-title">Centro de Reportes</h1>
        <p class="dp-sub">Genere y descargue la documentación oficial del personal.</p>
      </div>
    </div>

    <div class="rep-grid">
      <div class="rep-card rep-card-green">
        <div class="rep-icon-box rep-icon-green">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--green-600)" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/><path d="M12 13h5M12 16h3"/></svg>
        </div>
        <div class="rep-name">Reporte General</div>
        <div class="rep-desc">Listado completo de empleados activos en formato Excel.</div>
        <button class="rep-btn rep-btn-green" onclick="showToast('📥 Generando reporte XLSX…')">Descargar XLSX</button>
      </div>

      <div class="rep-card rep-card-orange">
        <div class="rep-icon-box rep-icon-orange">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#dc2626" stroke-width="1.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="9" y1="13" x2="15" y2="13"/><line x1="9" y1="17" x2="15" y2="17"/></svg>
        </div>
        <div class="rep-name">Estadísticas por Área</div>
        <div class="rep-desc">Documento PDF con gráficas de distribución departamental.</div>
        <button class="rep-btn rep-btn-red" onclick="showToast('📄 Generando PDF estadístico…')">Descargar PDF</button>
      </div>
    </div>`;

  appContainer.innerHTML = getShell('reportes', content);
}

/* ══════════════════════════════════════════════════════════
   VIEW: PERFIL
══════════════════════════════════════════════════════════ */
function renderPerfil() {
  const content = `
    <button class="dp-back" onclick="navTo('dashboard')">← Regresar</button>
    <div class="perfil-card">
      <div class="perfil-avatar-wrap">
        <div class="perfil-shield">
          <svg width="36" height="36" viewBox="0 0 24 24" fill="#2563eb" stroke="none"><path d="M12 2L4 6v6c0 5.5 3.5 10.7 8 12 4.5-1.3 8-6.5 8-12V6L12 2z"/><path d="M12 8a2 2 0 0 0-2 2v2h4v-2a2 2 0 0 0-2-2z" fill="white" stroke="none"/><rect x="10" y="12" width="4" height="3" rx="1" fill="white"/></svg>
        </div>
      </div>
      <div class="perfil-name">Osler René Castillo</div>
      <div class="perfil-role">Administrador UTC | RRHH</div>

      <div class="perfil-section">
        <div class="perfil-field-label">CORREO ELECTRÓNICO</div>
        <div class="perfil-field-val">admin.rrhh@utc.edu.mx</div>
      </div>

      <div style="display:grid;grid-template-columns:1fr 1fr;gap:1rem;margin-top:1rem">
        <div class="perfil-section">
          <div class="perfil-field-label">NIVEL DE ACCESO</div>
          <span class="perfil-badge">Administrador</span>
        </div>
        <div class="perfil-section" style="display:flex;align-items:center;justify-content:flex-end">
          <button class="perfil-sec-btn" onclick="showToast('🔐 Configuración de seguridad')">Configurar Seguridad</button>
        </div>
      </div>

      <div style="text-align:center;margin-top:2rem">
        <button onclick="appView='login';renderApp();showToast('👋 Sesión cerrada')"
          style="padding:10px 28px;background:transparent;border:1.5px solid var(--gray-200);border-radius:8px;font-size:13px;font-weight:600;color:var(--gray-500,var(--gray-400));cursor:none">
          Cerrar Sesión
        </button>
      </div>
    </div>`;

  appContainer.innerHTML = getShell('perfil', content);
}

/* ── INIT ────────────────────────────────────────────────── */
window.openModal      = openModal;
window.closeModal     = closeModal;
window.doDelete       = doDelete;
window.doLogin        = doLogin;
window.navTo          = navTo;
window.viewEmpDetalle = viewEmpDetalle;
window.onDpSearch     = onDpSearch;
window.onDpFilter     = onDpFilter;
window.updatePuestosModal = updatePuestosModal;
window.employees      = employees;
window.showToast      = showToast;
window.renderApp      = renderApp;

document.addEventListener('DOMContentLoaded', () => renderApp());