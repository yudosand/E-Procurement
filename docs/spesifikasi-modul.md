# E-Procurement — Spesifikasi Modul

> Integrated Procurement Management System. Dokumen ini acuan kebutuhan, disalin dari proposal **E-ProcurementRevisi (1)**. Status implementasi diisi seiring pengerjaan.

## 01 / Ringkasan modul

| No. | Modul | Status |
|----|-------|--------|
| 01 | Dashboard Management | ⬜ Belum |
| 02 | Procurement Planning | ⬜ Belum |
| 03 | Purchase Requisition (PR) | ⬜ Belum |
| 04 | Approval Management | ⬜ Belum |
| 05 | Vendor Management | ⬜ Belum |
| 06 | Vendor Portal | ⬜ Belum |
| 07 | E-Sourcing & RFQ | ⬜ Belum |
| 08 | E-Tendering | ⬜ Belum |
| 09 | Bid Evaluation | ⬜ Belum |
| 10 | Purchase Order (PO) | ⬜ Belum |
| 11 | Contract Management | ⬜ Belum |
| 12 | Goods & Service Receipt | ⬜ Belum |
| 13 | Invoice Management | ⬜ Belum |
| 14 | Vendor Performance Management | ⬜ Belum |
| 15 | Reporting & Analytics | ⬜ Belum |
| 16 | System Administration | ⬜ Belum |

## 02 / Detail fitur

### 01. Dashboard Management
Total nilai pengadaan · Realisasi anggaran · Monitoring status pengadaan · Pengajuan dan persetujuan · Tender aktif · Purchase order · Kontrak aktif dan jatuh tempo · Statistik vendor · Grafik bulanan dan tahunan

### 02. Procurement Planning
Rencana pengadaan tahunan dan per divisi · Kategori barang dan jasa · Estimasi nilai · Sumber anggaran · Jadwal pengadaan · Monitoring realisasi · Kontrol alokasi anggaran

### 03. Purchase Requisition (PR)
Pengajuan barang dan jasa per unit kerja · Spesifikasi dan kuantitas · Estimasi harga · Prioritas · Upload dokumen pendukung · Penomoran otomatis · Monitoring status · Riwayat pengajuan

### 04. Approval Management
Persetujuan berjenjang berdasarkan nominal dan divisi · Persetujuan, penolakan dan revisi · Catatan persetujuan · Delegasi · Notifikasi · Riwayat dan audit persetujuan

### 05. Vendor Management
Database dan profil vendor · Klasifikasi bidang usaha · Dokumen legalitas · Verifikasi dan validasi · Approved Vendor List (AVL) · Monitoring masa berlaku dokumen · Status aktif/nonaktif · Blacklist · Riwayat transaksi

### 06. Vendor Portal
Registrasi dan login mandiri · Pembaruan profil · Upload legalitas · Informasi peluang pengadaan dan undangan tender · Pengiriman harga dan dokumen penawaran · Monitoring status tender · Informasi PO dan kontrak · Pengajuan invoice · Notifikasi

### 07. E-Sourcing & RFQ
Pembuatan permintaan penawaran · Pemilihan vendor berdasarkan kategori · Undangan vendor · Batas waktu penawaran · Pengiriman penawaran online · Perbandingan harga · Klarifikasi dan negosiasi · Penetapan vendor · Riwayat penawaran

### 08. E-Tendering
Pembuatan paket tender · Tender terbuka dan terbatas · Jadwal dan publikasi · Undangan peserta · Dokumen tender · Pendaftaran · Aanwijzing · Penyampaian penawaran elektronik · Penguncian penawaran hingga batas waktu · Pembukaan penawaran · Klarifikasi dan negosiasi · Penetapan pemenang · Pengumuman hasil · Berita acara

### 09. Bid Evaluation
Evaluasi administrasi, teknis dan harga · Pengaturan bobot · Scoring peserta · Perbandingan penawaran · Peringkat peserta · Rekomendasi pemenang · Persetujuan hasil · Berita acara evaluasi

### 10. Purchase Order (PO)
Pembuatan PO · Konversi hasil RFQ atau tender · Penomoran otomatis · Detail barang dan jasa · Harga, pajak dan diskon · Ketentuan pembayaran · Jadwal pengiriman · Persetujuan · Pengiriman PO · Revisi dan pembatalan · Monitoring status · Cetak dan ekspor PO

### 11. Contract Management
Database dan registrasi kontrak · Upload dokumen · Nilai dan periode kontrak · Termin pembayaran · Monitoring progres · Addendum · Notifikasi jatuh tempo · Monitoring kewajiban vendor · Perpanjangan dan penghentian · Riwayat kontrak

### 12. Goods & Service Receipt
Pencatatan penerimaan barang dan penyelesaian jasa · Verifikasi PO · Pemeriksaan kuantitas dan kualitas · Penerimaan sebagian atau keseluruhan · Pencatatan ketidaksesuaian · Retur · BAST · Upload dokumentasi · Monitoring pengiriman

### 13. Invoice Management
Pengajuan invoice vendor · Registrasi tagihan · Verifikasi dokumen · Three-way matching (PO, penerimaan dan invoice) · Persetujuan tagihan · Monitoring jatuh tempo · Status pembayaran · Upload bukti pembayaran · Riwayat invoice

### 14. Vendor Performance Management
Penilaian kualitas, ketepatan waktu, kesesuaian harga, kepatuhan kontrak dan pelayanan · Pengaturan bobot · Vendor scorecard · Peringkat kinerja · Riwayat evaluasi · Rekomendasi kelanjutan kerja sama

### 15. Reporting & Analytics
Laporan harian, bulanan dan tahunan · Laporan per divisi dan kategori · Realisasi anggaran · PR dan PO · Tender · Kontrak · Transaksi dan kinerja vendor · Efisiensi pengadaan · Ekspor Excel dan PDF

### 16. System Administration
User management · Role-based access control · Struktur organisasi dan divisi · Master barang, jasa dan kategori · Workflow approval · Template dokumen · Notifikasi email dan aplikasi · Audit trail · Activity log · Backup dan restore · REST API

## 03 / Alur kerja pengadaan

1. Procurement Planning
2. Purchase Requisition
3. Approval Management
4. RFQ / E-Sourcing atau E-Tendering
5. Bid Evaluation & Vendor Selection
6. Purchase Order / Contract
7. Goods & Service Receipt
8. Invoice Verification & Payment Status
9. Vendor Performance Evaluation

## 04 / Hak akses pengguna

| Pengguna | Hak akses |
|----------|-----------|
| Super Administrator | Konfigurasi sistem |
| Requester | Pengajuan kebutuhan |
| Procurement Officer | Proses pengadaan |
| Procurement Manager | Pengawasan dan persetujuan |
| Tender Committee | Pelaksanaan dan evaluasi tender |
| Finance | Anggaran, invoice dan pembayaran |
| Warehouse / Receiving | Penerimaan barang |
| Legal | Pengelolaan kontrak |
| Management | Dashboard dan persetujuan |
| Auditor | Monitoring dan audit |
| Vendor | Vendor portal |
