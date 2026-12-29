/* E-Procurement — prototype UI shell & router (static, dummy data) */
(() => {
  'use strict';

  // Module registry. `detailed:true` loads modules/<key>.html; others render a feature placeholder.
  const MODULES = [
    { key:'dashboard', no:'01', title:'Dashboard', icon:'speedometer2', group:'Utama', detailed:true,
      desc:'Ringkasan nilai pengadaan, realisasi anggaran, status, dan statistik vendor.' },
    { key:'procurement-planning', no:'02', title:'Procurement Planning', icon:'calendar3', group:'Perencanaan',
      desc:'Rencana pengadaan tahunan & per divisi beserta kontrol anggaran.',
      features:['Rencana pengadaan tahunan dan per divisi','Kategori barang dan jasa','Estimasi nilai','Sumber anggaran','Jadwal pengadaan','Monitoring realisasi','Kontrol alokasi anggaran'] },
    { key:'purchase-requisition', no:'03', title:'Purchase Requisition', icon:'file-earmark-plus', group:'Perencanaan', detailed:true,
      desc:'Pengajuan kebutuhan barang & jasa per unit kerja.' },
    { key:'approval', no:'04', title:'Approval Management', icon:'check2-circle', group:'Perencanaan', detailed:true,
      desc:'Persetujuan berjenjang berdasarkan nominal dan divisi.' },
    { key:'vendor-management', no:'05', title:'Vendor Management', icon:'buildings', group:'Vendor',
      desc:'Database vendor, legalitas, AVL, dan blacklist.',
      features:['Database dan profil vendor','Klasifikasi bidang usaha','Dokumen legalitas','Verifikasi dan validasi','Approved Vendor List (AVL)','Monitoring masa berlaku dokumen','Status aktif/nonaktif','Blacklist','Riwayat transaksi'] },
    { key:'vendor-portal', no:'06', title:'Vendor Portal', icon:'box-arrow-in-right', group:'Vendor',
      desc:'Portal mandiri vendor: registrasi, penawaran, invoice.',
      features:['Registrasi dan login mandiri','Pembaruan profil','Upload legalitas','Informasi peluang pengadaan dan undangan tender','Pengiriman harga dan dokumen penawaran','Monitoring status tender','Informasi PO dan kontrak','Pengajuan invoice','Notifikasi'] },
    { key:'rfq', no:'07', title:'E-Sourcing & RFQ', icon:'send', group:'Sourcing',
      desc:'Permintaan penawaran, perbandingan harga, dan penetapan vendor.',
      features:['Pembuatan permintaan penawaran','Pemilihan vendor berdasarkan kategori','Undangan vendor','Batas waktu penawaran','Pengiriman penawaran online','Perbandingan harga','Klarifikasi dan negosiasi','Penetapan vendor','Riwayat penawaran'] },
    { key:'tender', no:'08', title:'E-Tendering', icon:'megaphone', group:'Sourcing',
      desc:'Tender terbuka/terbatas: dari publikasi sampai pengumuman pemenang.',
      features:['Pembuatan paket tender','Tender terbuka dan terbatas','Jadwal dan publikasi','Undangan peserta','Dokumen tender','Pendaftaran','Aanwijzing','Penyampaian penawaran elektronik','Penguncian penawaran hingga batas waktu','Pembukaan penawaran','Klarifikasi dan negosiasi','Penetapan pemenang','Pengumuman hasil','Berita acara'] },
    { key:'bid-evaluation', no:'09', title:'Bid Evaluation', icon:'clipboard-data', group:'Sourcing',
      desc:'Evaluasi administrasi, teknis, dan harga dengan scoring berbobot.',
      features:['Evaluasi administrasi, teknis dan harga','Pengaturan bobot','Scoring peserta','Perbandingan penawaran','Peringkat peserta','Rekomendasi pemenang','Persetujuan hasil','Berita acara evaluasi'] },
    { key:'purchase-order', no:'10', title:'Purchase Order', icon:'receipt', group:'Eksekusi', detailed:true,
      desc:'Pembuatan PO dari hasil RFQ/tender sampai pengiriman.' },
    { key:'contract', no:'11', title:'Contract Management', icon:'file-earmark-text', group:'Eksekusi',
      desc:'Registrasi kontrak, termin, addendum, dan notifikasi jatuh tempo.',
      features:['Database dan registrasi kontrak','Upload dokumen','Nilai dan periode kontrak','Termin pembayaran','Monitoring progres','Addendum','Notifikasi jatuh tempo','Monitoring kewajiban vendor','Perpanjangan dan penghentian','Riwayat kontrak'] },
    { key:'goods-receipt', no:'12', title:'Goods & Service Receipt', icon:'truck', group:'Eksekusi', detailed:true,
      desc:'Penerimaan barang/jasa, pemeriksaan, retur, dan BAST.' },
    { key:'invoice', no:'13', title:'Invoice Management', icon:'cash-stack', group:'Pembayaran', detailed:true,
      desc:'Registrasi tagihan, three-way matching, dan status pembayaran.' },
    { key:'vendor-performance', no:'14', title:'Vendor Performance', icon:'star', group:'Pembayaran',
      desc:'Scorecard & peringkat kinerja vendor.',
      features:['Penilaian kualitas, ketepatan waktu, kesesuaian harga, kepatuhan kontrak dan pelayanan','Pengaturan bobot','Vendor scorecard','Peringkat kinerja','Riwayat evaluasi','Rekomendasi kelanjutan kerja sama'] },
    { key:'reporting', no:'15', title:'Reporting & Analytics', icon:'bar-chart', group:'Lainnya',
      desc:'Laporan pengadaan, realisasi anggaran, dan efisiensi; ekspor Excel/PDF.',
      features:['Laporan harian, bulanan dan tahunan','Laporan per divisi dan kategori','Realisasi anggaran','PR dan PO','Tender','Kontrak','Transaksi dan kinerja vendor','Efisiensi pengadaan','Ekspor Excel dan PDF'] },
    { key:'system-admin', no:'16', title:'System Administration', icon:'gear', group:'Lainnya',
      desc:'User, RBAC, struktur organisasi, master data, audit trail, REST API.',
      features:['User management','Role-based access control','Struktur organisasi dan divisi','Master barang, jasa dan kategori','Workflow approval','Template dokumen','Notifikasi email dan aplikasi','Audit trail','Activity log','Backup dan restore','REST API'] },
  ];

  const ROLES = ['Super Administrator','Requester','Procurement Officer','Procurement Manager',
    'Tender Committee','Finance','Warehouse / Receiving','Legal','Management','Auditor','Vendor'];

  const byKey = Object.fromEntries(MODULES.map(m => [m.key, m]));
  const view = document.getElementById('view');
  const nav = document.getElementById('nav');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('backdrop');

  /* ---- build sidebar nav (grouped) ---- */
  const groups = [];
  MODULES.forEach(m => {
    let g = groups.find(x => x.name === m.group);
    if (!g) { g = { name:m.group, items:[] }; groups.push(g); }
    g.items.push(m);
  });
  nav.innerHTML = groups.map(g => `
    <div class="nav-group-label">${g.name}</div>
    ${g.items.map(m => `
      <button class="nav-link" data-key="${m.key}">
        <i class="bi bi-${m.icon}"></i><span>${m.title}</span><span class="n-no">${m.no}</span>
      </button>`).join('')}
  `).join('');

  /* ---- role select ---- */
  const roleSel = document.getElementById('roleSelect');
  roleSel.innerHTML = ROLES.map(r => `<option${r==='Super Administrator'?' selected':''}>${r}</option>`).join('');

  /* ---- helpers ---- */
  const esc = s => String(s).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

  function placeholderHTML(m){
    const feats = (m.features || []).map(f =>
      `<div class="f"><i class="bi bi-check2"></i><span>${esc(f)}</span></div>`).join('');
    return `
      <div class="placeholder-wrap">
        <div class="ph-hero">
          <div class="ph-ic"><i class="bi bi-${m.icon}"></i></div>
          <div>
            <h2>${esc(m.title)} <span class="pill p-amber" style="vertical-align:middle;font-size:10px;">Segera</span></h2>
            <p>${esc(m.desc || '')}</p>
          </div>
        </div>
        <div class="section-title"><i class="bi bi-list-check"></i> Fitur yang direncanakan</div>
        <div class="feature-grid">${feats || '<div class="f">Detail fitur menyusul.</div>'}</div>
        <p class="help" style="margin-top:16px;">Modul ini masih tahap prototipe. Tampilan detail & interaksinya dibuat bertahap sesuai urutan pengerjaan.</p>
      </div>`;
  }

  let chart1, chart2;
  function destroyCharts(){ [chart1,chart2].forEach(c => c && c.destroy()); chart1 = chart2 = null; }

  async function render(key){
    key = byKey[key] ? key : 'dashboard';
    const m = byKey[key];
    destroyCharts();

    // active state + title
    document.querySelectorAll('.nav-link').forEach(b => b.classList.toggle('active', b.dataset.key === key));
    document.getElementById('pageTitle').textContent = m.title;
    document.getElementById('crumb').textContent = 'Modul ' + m.no;
    if (location.hash !== '#' + key) history.replaceState(null, '', '#' + key);
    view.scrollTo?.(0,0); window.scrollTo(0,0);

    if (m.detailed){
      view.innerHTML = '<div class="loading"><div class="spinner-border text-secondary" role="status"></div></div>';
      try {
        const res = await fetch('modules/' + key + '.html', { cache:'no-cache' });
        if (!res.ok) throw new Error(res.status);
        view.innerHTML = await res.text();
        if (key === 'dashboard') initDashboardCharts();
      } catch (e) {
        view.innerHTML = placeholderHTML(m);
      }
    } else {
      view.innerHTML = placeholderHTML(m);
    }
    closeSidebar();
  }

  function initDashboardCharts(){
    const c1 = document.getElementById('chartValue');
    const c2 = document.getElementById('chartStatus');
    if (c1 && window.Chart){
      chart1 = new Chart(c1, {
        type:'bar',
        data:{ labels:['Jul','Agu','Sep','Okt','Nov','Des'],
          datasets:[{ label:'Nilai pengadaan (Rp jt)', data:[820,940,760,1120,1340,1180],
            backgroundColor:'#24497c', borderRadius:6, maxBarThickness:34 }] },
        options:{ plugins:{legend:{display:false}}, scales:{ y:{ grid:{color:'#eef1f6'}, ticks:{color:'#6b7a90'} },
          x:{ grid:{display:false}, ticks:{color:'#6b7a90'} } }, maintainAspectRatio:false }
      });
    }
    if (c2 && window.Chart){
      chart2 = new Chart(c2, {
        type:'doughnut',
        data:{ labels:['Selesai','Proses','Menunggu persetujuan','Tender'],
          datasets:[{ data:[46,28,18,8], backgroundColor:['#1f9d6b','#2b6fd6','#ea6a1e','#c9871a'], borderWidth:0 }] },
        options:{ cutout:'66%', plugins:{legend:{position:'bottom',labels:{boxWidth:10,font:{size:11},color:'#6b7a90'}}}, maintainAspectRatio:false }
      });
    }
  }

  /* ---- sidebar (mobile) ---- */
  function openSidebar(){ sidebar.classList.add('open'); backdrop.classList.add('show'); }
  function closeSidebar(){ sidebar.classList.remove('open'); backdrop.classList.remove('show'); }
  document.getElementById('menuBtn').addEventListener('click', openSidebar);
  backdrop.addEventListener('click', closeSidebar);

  /* ---- routing ---- */
  nav.addEventListener('click', e => {
    const btn = e.target.closest('.nav-link'); if (!btn) return;
    render(btn.dataset.key);
  });
  window.addEventListener('hashchange', () => render(location.hash.slice(1)));

  render(location.hash.slice(1) || 'dashboard');
})();
