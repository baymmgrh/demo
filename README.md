# 🏭 Demo ERP — PT. Gratia Makmur Sentosa

> **Interactive Demo** untuk Sistem ERP Manufaktur Nonwoven Terintegrasi  
> **26 modul** · **27 API endpoints** · **400+ data points** · **1 AI Assistant**

Demo ini menampilkan fitur-fitur utama Sistem ERP PT. Gratia Makmur Sentosa dalam mode interaktif. Dibangun dengan Flask (backend) + React/TypeScript (frontend), menampilkan data mock realistis yang konsisten, lazy-loaded per modul, dengan AI Assistant berbasis keyword matching.

[![Python](https://img.shields.io/badge/Python-3.10+-3776ab?logo=python&logoColor=white)]()
[![Flask](https://img.shields.io/badge/Flask-3.0-000000?logo=flask&logoColor=white)]()
[![React](https://img.shields.io/badge/React-18.2-61dafb?logo=react&logoColor=black)]()
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178c6?logo=typescript&logoColor=white)]()
[![Vite](https://img.shields.io/badge/Vite-5.0-646cff?logo=vite&logoColor=white)]()
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.3-06b6d4?logo=tailwindcss&logoColor=white)]()

---

## 📑 Daftar Isi

- [Tech Stack](#-tech-stack)
- [Quick Start](#-quick-start)
- [Struktur Project](#-struktur-project)
- [Halaman & Komponen](#-halaman--komponen)
- [26 Modul Dashboard](#-26-modul-dashboard)
- [API Endpoints](#-api-endpoints-backend)
- [Arsitektur & Optimasi](#️-arsitektur--optimasi)
- [Design System](#-design-system)
- [CSS Custom Classes](#-css-custom-classes)
- [Konfigurasi](#-konfigurasi)
- [Data Mock Summary](#-data-mock-summary)
- [Scripts & Commands](#-scripts--commands)
- [Demo vs Production](#-demo-vs-production)
- [Catatan Penting](#-catatan-penting)

---

## 📋 Tech Stack

### Backend

| Package | Versi | Fungsi |
|---------|-------|--------|
| **Flask** | 3.0.0 | REST API micro-framework |
| **Flask-CORS** | 4.0.0 | Cross-Origin Resource Sharing |
| **Gunicorn** | 21.2.0 | WSGI HTTP server (production) |
| **python-dotenv** | 1.0.0 | Environment variable loader |

### Frontend

| Package | Versi | Tipe | Fungsi |
|---------|-------|------|--------|
| **React** | ^18.2.0 | dep | UI component library |
| **React DOM** | ^18.2.0 | dep | DOM renderer |
| **React Router DOM** | ^6.20.0 | dep | Client-side routing (`/` dan `/demo`) |
| **Recharts** | ^2.15.4 | dep | Chart library (Area, Bar, Pie, Line, RadialBar) |
| **Heroicons** | ^2.1.1 | dep | 24px outline icons (40+ icons digunakan) |
| **Framer Motion** | ^10.16.16 | dep | UI animations & transitions |
| **Lucide React** | ^0.546.0 | dep | Additional icon set |
| **Vite** | ^5.0.8 | devDep | Build tool & dev server |
| **@vitejs/plugin-react** | ^4.2.1 | devDep | React Fast Refresh & JSX transform |
| **TypeScript** | ^5.2.2 | devDep | Static type checking |
| **Tailwind CSS** | ^3.3.6 | devDep | Utility-first CSS framework |
| **PostCSS** | ^8.4.32 | devDep | CSS transformation pipeline |
| **Autoprefixer** | ^10.4.16 | devDep | CSS vendor prefix automation |

---

## 🚀 Quick Start

### Prerequisites

```
Python  ≥ 3.10
Node.js ≥ 18.0
npm     ≥ 9.0
```

### Opsi 1: Start Sekaligus (Recommended)

```bash
cd demo
chmod +x start_demo.sh
./start_demo.sh
```

Script ini otomatis:
1. Cek & buat Python virtual environment (`venv/`)
2. Activate venv & install `requirements.txt`
3. Start Flask backend → `http://localhost:5001`
4. Cek & install `node_modules/` jika belum ada
5. Start Vite dev server → `http://localhost:4000`
6. Handle `Ctrl+C` → graceful shutdown kedua server
7. Cleanup background processes via `trap SIGINT SIGTERM`

### Opsi 2: Start Manual (Terpisah)

**Terminal 1 — Backend:**
```bash
cd demo/backend
python3 -m venv venv
source venv/bin/activate          # Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
# Output: 🏭 ERP DEMO SERVER running on http://localhost:5001
```

**Terminal 2 — Frontend:**
```bash
cd demo/frontend
npm install
npm run dev
# Output: VITE ready at http://localhost:4000
```

### Akses Demo

| URL | Halaman |
|-----|---------|
| `http://localhost:4000/` | Landing Page |
| `http://localhost:4000/demo` | Dashboard Interaktif (26 modul) |
| `http://localhost:5001/api/demo/overview` | API Overview (raw JSON) |

---

## 📁 Struktur Project

```
demo/                                    # Root project
├── .gitignore                           # node_modules, venv, dist, .env, IDE files
│
├── backend/                             # Python Flask API
│   ├── app.py                           # 1,259 lines — Server + 8 generators + 27 endpoints
│   └── requirements.txt                 # 4 packages (flask, flask-cors, gunicorn, python-dotenv)
│
├── frontend/                            # React + TypeScript + Vite
│   ├── index.html                       # 17 lines — Entry HTML, Google Fonts (Inter), meta SEO
│   ├── package.json                     # 7 deps + 8 devDeps, scripts: dev/build/preview
│   ├── vite.config.ts                   # 22 lines — React plugin, @/ alias, proxy /api → :5001
│   ├── tailwind.config.js               # 65 lines — Custom colors, fonts, 8 animations, 6 keyframes
│   ├── postcss.config.js                # 6 lines — Tailwind + Autoprefixer
│   ├── tsconfig.json                    # TypeScript strict mode config
│   ├── tsconfig.node.json               # Node TypeScript config
│   └── src/
│       ├── main.tsx                      # 13 lines — ReactDOM.createRoot, BrowserRouter, StrictMode
│       ├── App.tsx                       # 14 lines — 2 routes: / → LandingPage, /demo → DemoDashboard
│       ├── index.css                     # 81 lines — Tailwind directives, 7 custom classes, scrollbar
│       ├── vite-env.d.ts                 # Vite client type reference
│       └── pages/
│           ├── LandingPage.tsx           # 307 lines — 5 sections, animated counters, module grid
│           └── DemoDashboard.tsx         # 1,608 lines — 26 tab panels, lazy loading, AI chat
│
├── start_demo.sh                        # 41 lines — Bash script untuk start kedua server
└── README.md                            # 401 lines — Dokumentasi ini
```

**Total: 19 source files · 3,890 lines of code**

---

## 🖥️ Halaman & Komponen

### Landing Page (`/`) — `LandingPage.tsx`

| Section | Konten | Interaksi |
|---------|--------|-----------|
| **Navbar** | Logo GRATIA ERP + 2 CTA buttons | Fixed top, backdrop-blur |
| **Hero** | Judul gradient, subtitle, 2 CTA | Fade-in animation on load |
| **Stats Counter** | 4 animated KPIs (Modul, API, Karyawan, Uptime) | `IntersectionObserver` + counter animation |
| **Workflow** | 7 step business flow dengan icons | Hover scale effect |
| **Module Grid** | 12 module cards (dari API `/overview`) | Auto-highlight rotation 3s, hover reveal "Lihat Demo" |
| **Features** | 3 highlight cards (Analytics, Workflow, AI) | Hover lift -2px |
| **CTA** | Full-width glassmorphism card | Glow effect |
| **Footer** | Logo + copyright 2024-2026 | — |

**Komponen Internal:**
- `AnimatedCounter({ end, duration, suffix })` — Counter animation dengan `IntersectionObserver`
- `FloatingOrb({ className })` — Decorative blur orb backgrounds

### Demo Dashboard (`/demo`) — `DemoDashboard.tsx`

| Element | Detail |
|---------|--------|
| **Top Bar** | Fixed, GRATIA ERP logo, "DEMO MODE" badge, tanggal hari ini (id-ID locale) |
| **Sidebar** | 26 tab buttons + icons, collapsible (52px mobile / 208px desktop) |
| **Main Content** | Dynamic tab panels, lazy-loaded data |
| **Error Banner** | Dismissible rose banner jika fetch gagal |
| **Tab Spinner** | Per-tab loading indicator saat data di-fetch |

**Komponen Internal:**
- `KpiCard({ title, value, unit, trend, trendUp, icon, color })` — KPI stat card dengan gradient & group hover
- `StatusBadge({ status })` — Dynamic badge dengan 7 color variants
- `TabLoadingSpinner()` — Per-tab loading state

---

## 🎯 26 Modul Dashboard

### Core Operations (Tab 1-6)

| # | Tab ID | Nama | Icon | Fitur Utama |
|---|--------|------|------|-------------|
| 1 | `dashboard` | Executive Dashboard | `ChartBarIcon` | 4 KPI cards (output, OEE, quality, delivery), production trend area chart 12 bulan, 7 machine status cards real-time |
| 2 | `production` | Produksi | `CogIcon` | 8 work orders table (progress bars), OEE per mesin grouped bar chart |
| 3 | `sales` | Sales & CRM | `ShoppingCartIcon` | 20 sales orders table, revenue summary, 10 customer tracking, 6 status badges |
| 4 | `quality` | Quality Control | `ShieldCheckIcon` | 5 defect categories donut chart, 4 inspeksi terakhir, pass rate %, open CAPA count |
| 5 | `inventory` | Warehouse | `BuildingStorefrontIcon` | 10 inventory items table, low stock alerts, 4 category breakdown, 3 lokasi gudang |
| 6 | `purchasing` | Purchasing | `ClipboardDocumentCheckIcon` | 12 PO table, spend by category donut chart, 4 top supplier ratings (5-star) |

### People & Finance (Tab 7-8)

| # | Tab ID | Nama | Icon | Fitur Utama |
|---|--------|------|------|-------------|
| 7 | `hr` | HR & Payroll | `UsersIcon` | 9 department distribution pie chart, 3 shift overview + progress bars, attendance % |
| 8 | `finance` | Finance | `BanknotesIcon` | Revenue vs Profit 12 bulan grouped bar chart, margin analysis, AR/AP outstanding |

### Planning & Maintenance (Tab 9-11)

| # | Tab ID | Nama | Icon | Fitur Utama |
|---|--------|------|------|-------------|
| 9 | `mrp` | MRP | `CalculatorIcon` | 9 material requirements table, 6 month demand forecast bar chart, shortage alerts |
| 10 | `maintenance` | Maintenance | `WrenchScrewdriverIcon` | 12 maintenance schedules, cost stacked bar chart 6 bulan, MTBF/MTTR metrics |
| 11 | `shipping` | Shipping | `TruckIcon` | 15 delivery orders table, 5 destination bar chart, avg delivery days, on-time rate |

### R&D & Manufacturing (Tab 12-16)

| # | Tab ID | Nama | Icon | Fitur Utama |
|---|--------|------|------|-------------|
| 12 | `rnd` | R&D | `BeakerIcon` | 6 R&D projects + progress bars, 5-phase pie chart, budget summary + spent tracking |
| 13 | `bom` | BOM | `ClipboardDocumentListIcon` | 5 bill of materials, cost per ton, revision tracking, material count per BOM |
| 14 | `oee` | OEE Monitoring | `ChartBarIcon` | 30-day OEE trend area chart + 85% target line, 6 downtime reasons bar, 3 shift comparison |
| 15 | `waste` | Waste Management | `TrashIcon` | 6 waste records table, recycled vs disposed stacked bar 6 bulan, recovery value Rp |
| 16 | `packing` | Packing & WIP | `CubeIcon` | 8 packing lists table, 5 WIP cards with real-time progress bars |

### Administration (Tab 17-19)

| # | Tab ID | Nama | Icon | Fitur Utama |
|---|--------|------|------|-------------|
| 17 | `approval` | Approval Workflow | `CheckCircleIcon` | 10 approval queue, pending/approved/rejected status, priority badges, avg approval time |
| 18 | `documents` | Document Management | `DocumentTextIcon` | 10 controlled documents (SOP, WI, Policy, Form, Manual), version control, revision dates |
| 19 | `reports` | Reports & Analytics | `DocumentChartBarIcon` | 10 available reports, 3 recent exports, generation status (completed/generating) |

### Extended Modules (Tab 20-25)

| # | Tab ID | Nama | Icon | Fitur Utama |
|---|--------|------|------|-------------|
| 20 | `products` | Products | `SwatchIcon` | 10 product catalog table (GSM 30-300, width, color, price/kg, stock ton, lead time days) |
| 21 | `materials` | Materials | `ArchiveBoxIcon` | 14 raw materials table, 4 category pie chart (Resin/Additive/Packaging/Spare Part) |
| 22 | `returns` | Returns | `ArrowUturnLeftIcon` | 8 customer returns table, 6 return reasons donut chart, top reason, resolution status |
| 23 | `tv` | TV Display | `TvIcon` | 7 machine status cards (color-coded: running/idle/maintenance), shift info, 3 live alerts |
| 24 | `notifications` | Notifikasi | `BellIcon` | 10 notification feed, unread indicators, module tags, 4 types (alert/warning/info/success) |
| 25 | `settings` | Settings | `Cog6ToothIcon` | Company info, system info, 5 user roles + stacked bar chart, 6 integrations status |

### AI Module (Tab 26)

| # | Tab ID | Nama | Icon | Fitur Utama |
|---|--------|------|------|-------------|
| 26 | `ai` | AI Chat | `SparklesIcon` | Interactive chatbot, 9 kategori keyword matching, contextual response + emoji, dynamic suggestion buttons |

---

## 🔌 API Endpoints (Backend)

**Total: 27 endpoints** (26 `GET` + 1 `POST`)  
**Base URL:** `http://localhost:5001`  
**Response format:** `{ "success": true, "data": { ... } }`

### Data Endpoints (GET)

| # | Endpoint | Handler | Deskripsi | Data Generator |
|---|----------|---------|-----------|----------------|
| 1 | `/api/demo/overview` | `overview()` | Landing page data: company info, 26 module list, stats | Inline |
| 2 | `/api/demo/dashboard` | `dashboard()` | KPIs, production trend 12 bulan, machine status | `generate_production_data()`, `generate_machine_data()` |
| 3 | `/api/demo/sales` | `sales()` | 20 sales orders, revenue, top customers | `generate_sales_data()` |
| 4 | `/api/demo/production` | `production()` | 8 work orders, 7 machines, OEE | `generate_machine_data()` |
| 5 | `/api/demo/inventory` | `inventory()` | 10 inventory items, stock levels, alerts | `generate_inventory_data()` |
| 6 | `/api/demo/hr` | `hr()` | 187 karyawan, 9 departemen, 3 shift, attendance | `generate_hr_data()` |
| 7 | `/api/demo/finance` | `finance()` | 12 bulan revenue/profit/margin | `generate_finance_summary()` |
| 8 | `/api/demo/quality` | `quality()` | 5 defect types, 4 inspeksi, pass rate, CAPA | `generate_quality_data()` |
| 9 | `/api/demo/purchasing` | `purchasing()` | 12 PO, 6 suppliers, 5 spend categories | Inline |
| 10 | `/api/demo/mrp` | `mrp()` | 9 materials, 6 month demand forecast | Inline |
| 11 | `/api/demo/maintenance` | `maintenance()` | 12 schedules, 6 month costs, MTBF/MTTR | Inline |
| 12 | `/api/demo/shipping` | `shipping()` | 15 deliveries, 5 destination cities | Inline |
| 13 | `/api/demo/rnd` | `rnd()` | 6 projects, 5 phases, budget tracking | Inline |
| 14 | `/api/demo/bom` | `bom()` | 5 BOMs, 5 materials per BOM, cost/ton | Inline |
| 15 | `/api/demo/oee` | `oee_detail()` | 30 days trend, 6 downtime reasons, 3 shifts | Inline |
| 16 | `/api/demo/waste` | `waste()` | 6 waste types, 6 month stacked trend | Inline |
| 17 | `/api/demo/reports` | `reports()` | 10 report templates, 3 recent exports | Inline |
| 18 | `/api/demo/documents` | `documents()` | 10 docs (SOP, WI, Policy, Form, Manual) | Inline |
| 19 | `/api/demo/approval` | `approval()` | 10 workflows, 6 request types | Inline |
| 20 | `/api/demo/packing` | `packing()` | 8 packing lists, 5 WIP items | Inline |
| 21 | `/api/demo/products` | `products()` | 10 products, 6 categories | Inline |
| 22 | `/api/demo/materials` | `materials()` | 14 raw materials, 4 categories | Inline |
| 23 | `/api/demo/returns` | `returns()` | 8 returns, 6 reasons | Inline |
| 24 | `/api/demo/tv-display` | `tv_display()` | 7 machines, shift info, 3 alerts | Inline |
| 25 | `/api/demo/notifications` | `notifications()` | 10 notifications, 4 types | Inline |
| 26 | `/api/demo/settings` | `settings()` | Company, system, 5 roles, 6 integrations | Inline |

### AI Endpoint (POST)

| Endpoint | Handler | Input | Output |
|----------|---------|-------|--------|
| `/api/demo/ai-chat` | `ai_chat()` | `{ "message": "string" }` | `{ "response": "string", "suggestions": ["string"] }` |

### Mock Data Generators (8 functions)

| Function | Lines | Output |
|----------|-------|--------|
| `generate_production_data()` | 36-53 | 12 months: output_tons, target, efficiency, oee, defect_rate |
| `generate_sales_data()` | 56-84 | 20 orders: customer, product, qty, price, total, status, dates |
| `generate_machine_data()` | 87-111 | 7 machines: name, status, oee, availability, performance, quality |
| `generate_inventory_data()` | 114-142 | 10 items: material, category, qty, unit, min_stock, status, location |
| `generate_hr_data()` | 145-166 | 9 departments, 3 shifts, attendance_rate, total_employees |
| `generate_finance_summary()` | 169-193 | 12 months: revenue, cogs, gross_profit, net_profit, margin |
| `generate_quality_data()` | 196-215 | 5 defect categories, 4 inspections, quality_rate, open_capa |
| `cached_response(f)` | 22-30 | Decorator: cache first response per endpoint |

---

## 🏗️ Arsitektur & Optimasi

### 1. Data Consistency — `random.seed(42)` + `@cached_response`

```python
# app.py line 12
random.seed(42)    # Seed RNG at import time → deterministic data

# app.py line 22-30 — Decorator applied to all 26 GET endpoints
def cached_response(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        cache_key = f.__name__
        if cache_key not in _data_cache:
            _data_cache[cache_key] = f(*args, **kwargs)   # Store Flask Response obj
        return _data_cache[cache_key]
    return decorated

# Usage — every GET endpoint:
@app.route("/api/demo/dashboard", methods=["GET"])
@cached_response
def dashboard(): ...
```

**Hasil:**
- ✅ Data **tidak berubah** tiap refresh browser (cached in-memory)
- ✅ Data **konsisten antar restart** server (deterministic seed)
- ✅ Response time: ~1ms (cached) vs ~5-10ms (generated)

### 2. Lazy Loading — Fetch per Tab

```typescript
// DemoDashboard.tsx — Endpoint mapping
const TAB_ENDPOINTS: Record<string, string> = {
    dashboard: '/api/demo/dashboard',
    sales: '/api/demo/sales',
    // ... 23 more
}

// State: single Record instead of 25 separate useState
const [tabData, setTabData] = useState<Record<string, ModuleData | null>>({})

// Fetch on-demand
const fetchTabData = async (tabId: string) => {
    if (tabData[tabId] !== undefined) return   // ← Skip if cached
    setLoadingTabs(prev => ({ ...prev, [tabId]: true }))
    const res = await fetch(TAB_ENDPOINTS[tabId])
    setTabData(prev => ({ ...prev, [tabId]: json.data }))
}

// Trigger: mount → dashboard only, tab change → lazy fetch
useEffect(() => { fetchTabData('dashboard') }, [])
useEffect(() => { fetchTabData(activeTab) }, [activeTab])
```

**Hasil:**
- ✅ Initial load: **1 request** (dashboard saja) — dulu 25 parallel
- ✅ Tab lain: fetch **sekali** saat pertama dibuka, then cached
- ✅ Worst case: 26 request total (jika semua tab dikunjungi)

### 3. TypeScript Interfaces

```typescript
interface ModuleData { [key: string]: any }     // Generic module data
interface AiMessage {                            // AI chat messages
    role: 'user' | 'assistant'
    content: string
}

// Typed state (replacing 25x useState<any>)
const [tabData, setTabData] = useState<Record<string, ModuleData | null>>({})
const [loadingTabs, setLoadingTabs] = useState<Record<string, boolean>>({})
const [fetchError, setFetchError] = useState<string | null>(null)
const [aiMessages, setAiMessages] = useState<AiMessage[]>([...])
```

### 4. Error Handling

```
┌──────────────────────────────────────────────────┐
│ ⚠ Gagal memuat data shipping: HTTP 500    [Tutup]│  ← Error Banner (rose)
├──────────────────────────────────────────────────┤
│ [Sidebar]  │  ┌─────────────────────────────┐    │
│ Dashboard  │  │    ⟳ Memuat data...         │    │  ← Tab Loading Spinner
│ ►Shipping  │  │                             │    │
│ Sales      │  └─────────────────────────────┘    │
│ ...        │                                     │
└──────────────────────────────────────────────────┘
```

- ❌ `fetchError` state → dismissible banner merah di atas content
- 🔄 `loadingTabs` → per-tab spinner (bukan full-page loading)
- ✅ **Graceful failure**: tab yang gagal tidak memblokir tab lain
- ✅ AI Chat: error response inline (`"Maaf, terjadi error..."`)

### 5. AI Chat — Keyword Matching Engine

```python
# 9 topic categories, each with keywords + response + suggestions
keyword_responses = [
    {
        "keywords": ["oee", "availability", "performance", "efisiensi", "mesin"],
        "response": "📊 **Analisis OEE Bulan Ini:** ...",
        "suggestions": ["Detail OEE per mesin", "Downtime analysis MC-03", ...]
    },
    # ... 8 more categories
]

# Scoring: count keyword matches → highest score wins
score = sum(1 for kw in entry["keywords"] if kw in message.lower())
```

| # | Keywords | Topik | Response Length |
|---|----------|-------|----------------|
| 1 | `oee`, `availability`, `performance`, `efisiensi`, `mesin` | OEE & Mesin | ~200 chars |
| 2 | `revenue`, `sales`, `penjualan`, `omzet`, `pendapatan`, `customer`, `pelanggan` | Sales & Revenue | ~250 chars |
| 3 | `material`, `bahan`, `reorder`, `stok`, `stock`, `inventory`, `gudang`, `warehouse` | Inventory & Material | ~300 chars |
| 4 | `maintenance`, `perawatan`, `mesin`, `jadwal`, `preventive`, `pm` | Maintenance | ~280 chars |
| 5 | `quality`, `kualitas`, `qc`, `defect`, `reject`, `inspeksi`, `capa` | Quality Control | ~320 chars |
| 6 | `produksi`, `production`, `output`, `wo`, `work order` | Produksi | ~260 chars |
| 7 | `hr`, `karyawan`, `employee`, `absensi`, `shift`, `gaji`, `payroll` | HR & Payroll | ~240 chars |
| 8 | `finance`, `keuangan`, `profit`, `margin`, `biaya`, `cost`, `hutang`, `piutang` | Keuangan | ~280 chars |
| 9 | `shipping`, `kirim`, `delivery`, `pengiriman`, `ekspedisi` | Pengiriman | ~200 chars |
| — | *(no match)* | Default guide | ~350 chars — lists all 9 topics |

---

## 🎨 Design System

### Theme

| Property | Value |
|----------|-------|
| **Mode** | Dark mode (forced via `class="dark"` on `<html>`) |
| **Base BG** | `slate-950` (`#020617`) |
| **UI Style** | Glassmorphism — `bg-white/[0.04] backdrop-blur-xl border-white/[0.08]` |
| **Font** | [Inter](https://fonts.google.com/specimen/Inter) — weights 300-900 |
| **Font Features** | `cv02`, `cv03`, `cv04`, `cv11` (OpenType alternates) |

### Colors

```javascript
// tailwind.config.js → theme.extend.colors
primary: {
    50: '#eef2ff',  100: '#e0e7ff',  200: '#c7d2fe',  300: '#a5b4fc',
    400: '#818cf8',  500: '#6366f1',  600: '#4f46e5',  700: '#4338ca',
    800: '#3730a3',  900: '#312e81',
}
accent: {
    50: '#f0fdfa',  100: '#ccfbf1',  200: '#99f6e4',  300: '#5eead4',
    400: '#2dd4bf',  500: '#14b8a6',  600: '#0d9488',  700: '#0f766e',
    800: '#115e59',  900: '#134e4a',
}
```

### Chart Colors

```typescript
const COLORS = ['#6366f1', '#14b8a6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#10b981']
//               indigo     teal       amber      red        violet     cyan       pink       emerald
```

### Animations (8 custom)

| Name | Duration | Easing | Effect |
|------|----------|--------|--------|
| `float` | 6s | ease-in-out | translateY(0 → -20px → 0) ∞ |
| `float-delayed` | 6s + 2s delay | ease-in-out | Same, staggered |
| `pulse-slow` | 4s | cubic-bezier | Opacity pulse (Tailwind) |
| `shimmer` | 2s | linear | backgroundPosition -200% → 200% |
| `slide-up` | 0.6s | ease-out | translateY(30px) + fade |
| `slide-in-right` | 0.5s | ease-out | translateX(30px) + fade |
| `fade-in` | 0.8s | ease-out | opacity 0 → 1 |
| `gradient` | 8s | ease | backgroundPosition 0% → 100% → 0% |

### Status Badge Colors (17 statuses)

| Status Values | Color | Tailwind Classes |
|---------------|-------|------------------|
| `running`, `completed`, `delivered`, `active`, `ok`, `on_track`, `Pass` | 🟢 Emerald | `bg-emerald-500/10 text-emerald-400 border-emerald-500/20` |
| `in_production`, `idle`, `medium`, `preparing`, `ordered`, `under_review` | 🟡 Amber | `bg-amber-500/10 text-amber-400 border-amber-500/20` |
| `maintenance`, `overdue`, `high`, `shortage`, `low`, `Fail`, `rejected`, `delayed` | 🔴 Rose | `bg-rose-500/10 text-rose-400 border-rose-500/20` |
| `confirmed`, `in_progress`, `scheduled`, `approved`, `shipped` | 🔵 Blue | `bg-blue-500/10 text-blue-400 border-blue-500/20` |
| `pending`, `draft` | ⚪ Slate | `bg-slate-500/10 text-slate-400 border-slate-500/20` |
| `in_transit`, `generating` | 🔵 Cyan | `bg-cyan-500/10 text-cyan-400 border-cyan-500/20` |
| `ahead` | 🔵 Blue | Same as blue |

---

## 🎭 CSS Custom Classes

Defined in `frontend/src/index.css`:

| Class | Layer | CSS Properties |
|-------|-------|----------------|
| `.glass-card` | `@layer components` | `bg-white/[0.04] backdrop-blur-xl border border-white/[0.08] rounded-2xl` |
| `.glass-card-hover` | `@layer components` | Extends `.glass-card` + hover effects (bg, border, shadow) |
| `.gradient-text` | `@layer components` | `bg-gradient-to-r from-primary-400 via-accent-400 to-primary-300 bg-clip-text text-transparent` |
| `.gradient-border` | `@layer components` | Pseudo-element gradient border via `::before` |
| `.glow-primary` | `@layer components` | `box-shadow: 0 0 60px rgba(99,102,241,0.15)` |
| `.glow-accent` | `@layer components` | `box-shadow: 0 0 60px rgba(20,184,166,0.15)` |
| `.stat-card` | `@layer components` | Extends `.glass-card` + `p-6 relative overflow-hidden` + `::before` gradient overlay |
| `.text-balance` | `@layer utilities` | `text-wrap: balance` |

**Scrollbar:** Custom WebKit scrollbar (6px, rounded, slate-700 thumb)

---

## 🔧 Konfigurasi

### Vite Dev Server

```typescript
// vite.config.ts
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: { '@': path.resolve(__dirname, './src') },    // @ → ./src
    },
    server: {
        port: 4000,
        host: '0.0.0.0',           // Accept external connections
        proxy: {
            '/api': {
                target: 'http://localhost:5001',     // Forward to Flask
                changeOrigin: true,
            },
        },
    },
})
```

### Tailwind CSS

```javascript
// tailwind.config.js
export default {
    content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
    darkMode: 'class',                    // class-based dark mode
    theme: {
        extend: {
            colors: { primary: {...}, accent: {...} },
            fontFamily: { sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'] },
            animation: { /* 8 custom animations */ },
            keyframes: { /* 6 custom keyframes */ },
            backgroundSize: { '300%': '300% 300%' },
        },
    },
    plugins: [],
}
```

### Flask Backend

```python
# app.py
app = Flask(__name__)
CORS(app)                          # Allow all origins (demo only)
random.seed(42)                    # Deterministic data generation

# Server startup
app.run(debug=True, port=5001, host="0.0.0.0")
```

### HTML Entry Point

```html
<!-- index.html -->
<html lang="id" class="dark">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="Demo Sistem ERP PT. Gratia Makmur Sentosa - Solusi Manufacturing Nonwoven Terintegrasi" />
    <title>Demo ERP - PT. Gratia Makmur Sentosa</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap" rel="stylesheet">
</head>
```

### Routing

```typescript
// App.tsx
<Routes>
    <Route path="/"     element={<LandingPage />} />
    <Route path="/demo" element={<DemoDashboard />} />
</Routes>
```

---

## 📊 Data Mock Summary

| Kategori | Jumlah | Detail |
|----------|--------|--------|
| Products | 10 produk | GSM 30-300, 6 kategori (Geotextile, Filter, Agrotextile, Roofing, Medical, Construction) |
| Materials | 14 raw materials | 4 kategori: Resin, Additive, Packaging, Spare Part |
| Sales Orders | 20 orders | 10 customers, 8 produk, 6 status (confirmed, in_production, delivered, dll) |
| Work Orders | 8 WO aktif | Progress 0-100%, assigned machine, target output |
| Machines | 7 mesin | MC-01 s/d MC-07 (Spunbond, Meltblown, Needle Punch, Calendar, Lamination, Slitting, Winding) |
| Employees | 187 karyawan | 9 departemen, 3 shift (06-14, 14-22, 22-06) + non-shift |
| Inventory | 10 items | 4 kategori: Raw Material, Finished Good, Packaging, Additive |
| Purchase Orders | 12 PO | 6 suppliers, 5 spend categories |
| Maintenance | 12 schedules | 3 tipe: Preventive, Corrective, Predictive |
| Shipping | 15 deliveries | 5-6 kota tujuan (Jakarta, Surabaya, Semarang, Bandung, Medan) |
| R&D Projects | 6 proyek | 5 fase: Concept → Research → Testing → Pilot → Validation |
| BOM | 5 BOM | 5 materials per BOM, cost/ton tracking |
| Quality | 5 defect types | Berat, Lebar, Visual, Tensile, Elongation + 4 inspeksi |
| Waste | 6 waste types | 3 disposal: Recyclable, Downgrade, Non-recyclable |
| Returns | 8 returns | 6 alasan: Quality, Damage, Wrong Spec, Late, Over Qty, dll |
| Documents | 10 docs | 5 tipe: SOP, WI, Form, Policy, Manual |
| Reports | 10 templates | + 3 recent exports (PDF, Excel) |
| Approval | 10 workflows | 6 tipe request, 3 status (pending, approved, rejected) |
| Notifications | 10 notifs | 4 tipe: alert, warning, info, success |
| Finance | 12 bulan | Revenue, COGS, gross profit, net profit, margin, AR/AP |
| OEE | 30 hari trend | + 6 downtime reasons + 3 shift comparison |
| Settings | 1 config | Company info, 5 user roles, 6 integrations |
| **Total** | **400+ data points** | Distributed across 27 API endpoints |

---

## 📜 Scripts & Commands

### npm scripts (`frontend/package.json`)

| Script | Command | Fungsi |
|--------|---------|--------|
| `dev` | `vite --host 0.0.0.0 --port 4000` | Development server dengan HMR |
| `build` | `vite build` | Production build → `dist/` |
| `preview` | `vite preview --host 0.0.0.0` | Preview production build locally |

### start_demo.sh

```bash
#!/bin/bash
# 1. Start Flask backend (background process)
cd backend && source venv/bin/activate && python app.py &
BACKEND_PID=$!

# 2. Start Vite frontend (background process)
cd frontend && npm run dev &
FRONTEND_PID=$!

# 3. Graceful shutdown on Ctrl+C
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" SIGINT SIGTERM
wait
```

### Useful curl commands

```bash
# Test API overview
curl http://localhost:5001/api/demo/overview | python3 -m json.tool

# Test specific endpoint
curl http://localhost:5001/api/demo/dashboard | python3 -m json.tool

# Test AI chat
curl -X POST http://localhost:5001/api/demo/ai-chat \
  -H "Content-Type: application/json" \
  -d '{"message": "berapa oee hari ini?"}' | python3 -m json.tool

# Test keyword matching (different topics)
curl -X POST http://localhost:5001/api/demo/ai-chat \
  -H "Content-Type: application/json" \
  -d '{"message": "material apa yang perlu reorder?"}' | python3 -m json.tool
```

---

## 🔮 Demo vs Production

| Aspek | Demo | Production |
|-------|------|------------|
| **Data Source** | Mock (seeded `random`, in-memory cache) | PostgreSQL 16 + Redis cache |
| **Authentication** | Tidak ada | Multi-role JWT + session management |
| **Authorization** | Tidak ada | RBAC per modul & per action |
| **API Endpoints** | 27 endpoints (cached) | 400+ endpoints (paginated, filtered) |
| **Database** | Tidak ada | PostgreSQL 16 + migrations (Alembic) |
| **Caching** | `@cached_response` (in-memory dict) | Redis + query cache + CDN |
| **File Storage** | Tidak ada | S3 / MinIO (documents, reports) |
| **Notifications** | UI-only (visual) | Email + WhatsApp + Push + In-app |
| **Reporting** | UI preview only | PDF/Excel export + scheduled reports |
| **AI Assistant** | Keyword matching (9 topics) | LLM integration (contextual, RAG) |
| **Audit Trail** | Tidak ada | Full audit logging (who, what, when) |
| **Backup** | Tidak ada | Daily automated backup + point-in-time recovery |
| **Deployment** | `python app.py` dev mode | Gunicorn + Nginx + Docker + CI/CD |
| **Monitoring** | Console logs | Prometheus + Grafana + Sentry |
| **Load Time** | ~100ms (Vite HMR) | ~200ms (optimized bundle + CDN) |

---

## 📝 Catatan Penting

- ⚠️ Data yang ditampilkan adalah **mock data** — bukan data production
- 🔒 Data **konsisten** selama server berjalan — `random.seed(42)` + `@cached_response`
- 🔄 Data hanya berubah jika server di-restart (seed ulang)
- 🚀 Frontend menggunakan **lazy loading** — 1 request saat load, tab lain on-demand
- ❌ Error handling: banner error muncul jika fetch gagal, tab lain tetap berfungsi
- 🔗 Frontend proxy ke backend via Vite config (`/api/*` → `localhost:5001`)
- 📦 Lint warnings "Unknown at rule @tailwind" di IDE → normal, diproses oleh PostCSS
- 🖥️ Optimal viewing: Chromium/Firefox, resolusi ≥ 1280×720
- 📱 Responsive: sidebar collapses ke 52px icon-only mode di bawah `lg` breakpoint
- 🌐 Accessible: `lang="id"`, semantic HTML, keyboard-navigable tabs

---

## 📋 Git History

| Commit | Message |
|--------|---------|
| `57e12dc` | 🏭 Initial commit: ERP Demo - 26 modules, 27 API endpoints |
| `59c5c69` | 🔧 Fix 6 UX/DX issues (data consistency, lazy load, TS, error handling, AI) |
| `06a6186` | 📝 Update README: document architecture, optimizations & AI improvements |

---

## 👨‍💻 Author

**Bayu Adhie** — Solo Developer  
PT. Gratia Makmur Sentosa

---

<p align="center">
  <em>Demo ini dibuat untuk menampilkan kemampuan Sistem ERP Nonwoven secara interaktif</em><br>
  <strong>26 modul · 27 API endpoints · 400+ data points · 1 AI Assistant · 3,890 lines of code</strong>
</p>
