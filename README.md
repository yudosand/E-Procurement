# E-Procurement

Integrated Procurement Management System — pengadaan terintegrasi dari perencanaan sampai pembayaran, mencakup **16 modul**, alur kerja 9 tahap, dan 11 role pengguna.

> **Live prototype (UI):** https://yudosand.github.io/E-Procurement/

## Dua jalur pengembangan

Repo ini dikerjakan dalam dua jalur paralel:

1. **Prototype UI (statis)** — di root repo, bisa langsung tayang di **GitHub Pages**. Dibangun dengan HTML + Bootstrap + Chart.js, memakai data contoh (non-fungsional). Berguna untuk demo alur & tampilan modul.
2. **Aplikasi fungsional (Laravel)** — menyusul, dibangun di folder terpisah (`backend/`). Stack: **Laravel + MySQL + Blade/Bootstrap**. GitHub Pages tidak bisa menjalankan Laravel (butuh server PHP + database), jadi app fungsional dideploy ke hosting PHP.

## Status modul (prototype)

| # | Modul | Prototype |
|---|-------|-----------|
| 01 | Dashboard Management | ✅ detail |
| 03 | Purchase Requisition | ✅ detail |
| 04 | Approval Management | ✅ detail |
| 10 | Purchase Order | ✅ detail |
| 12 | Goods & Service Receipt | ✅ detail |
| 13 | Invoice Management | ✅ detail |
| 02, 05–09, 11, 14–16 | Modul lainnya | 🟡 placeholder (daftar fitur) |

Detail kebutuhan tiap modul: [`docs/spesifikasi-modul.md`](docs/spesifikasi-modul.md).

## Struktur

```
index.html          Shell aplikasi (sidebar, topbar, router)
css/app.css         Tema & komponen UI
js/app.js           Registry modul, routing, chart
modules/*.html      Konten per modul (dimuat dinamis)
docs/               Spesifikasi & dokumentasi
backend/            (menyusul) Aplikasi Laravel fungsional
```

## Menjalankan prototype secara lokal

Karena modul dimuat via `fetch`, jalankan lewat HTTP (bukan `file://`):

```bash
cd E-Procurement
python3 -m http.server 8080
# buka http://127.0.0.1:8080
```

## Alur kerja pengadaan

Planning → Purchase Requisition → Approval → RFQ/E-Sourcing atau E-Tendering → Bid Evaluation & Vendor Selection → Purchase Order/Contract → Goods & Service Receipt → Invoice Verification & Payment → Vendor Performance Evaluation.
