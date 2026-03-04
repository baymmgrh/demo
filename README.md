# 🏭 Demo ERP - 
> **Interactive Demo** untuk Sistem ERP Manufaktur Nonwoven Terintegrasi

Demo ini menampilkan fitur-fitur utama Sistem ERP PT. Gratia Makmur Sentosa dalam mode interaktif dengan data mock yang realistis. Mencakup **26 modul** lengkap dengan KPI cards, data tables, interactive charts, dan AI Assistant.

---

## 📋 Tech Stack

| Layer | Teknologi | Versi | Fungsi |
|-------|-----------|-------|--------|
| **Backend** | Python + Flask | 3.0+ | REST API server |
| **Frontend** | React + TypeScript | 18.2+ / 5.2+ | UI Components |
| **Build Tool** | Vite | 5.0+ | Dev server & bundler |
| **Styling** | Tailwind CSS | 3.3+ | Utility-first CSS |
| **Charts** | Recharts | 2.15+ | Data visualization |
| **Animations** | Framer Motion | 10.16+ | UI animations |
| **Icons** | Heroicons | 2.1+ | UI icons (24px outline) |
| **Routing** | React Router DOM | 6.20+ | Client-side routing |
| **CORS** | Flask-CORS | 4.0+ | Cross-origin support |
| **WSGI** | Gunicorn | 21.2+ | Production server |
| **Env** | python-dotenv | 1.0+ | Environment variables |

---

## 🚀 Cara Menjalankan

### Prerequisites

- Python 3.10+
- Node.js 18+
- npm 9+

### 1️⃣ Setup Backend

```bash
cd demo/backend

# Buat virtual environment
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Jalankan server
python app.py
```

Backend jalan di `http://localhost:5001`

### 2️⃣ Setup Frontend

```bash
cd demo/frontend

# Install dependencies
npm install

# Jalankan dev server
npm run dev
```

Frontend jalan di `http://localhost:4000`

### 🔄 Atau Jalankan Sekaligus

```bash
cd demo
chmod +x start_demo.sh
./start_demo.sh
```

Script `start_demo.sh` akan otomatis:
1. Membuat virtual environment (jika belum ada)
2. Install Python dependencies
3. Menjalankan Flask backend di port 5001
4. Install npm dependencies (jika belum ada)
5. Menjalankan Vite dev server di port 4000
6. Menangani `Ctrl+C` untuk mematikan kedua server

---

## 📁 Struktur Project

```
demo/
├── .gitignore                  # Ignore node_modules, venv, build, etc.
├── backend/
│   ├── app.py                  # Flask API server + 27 cached endpoints + AI keyword matching
│   └── requirements.txt        # Python dependencies (4 packages)
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LandingPage.tsx     # Landing page premium (308 lines)
│   │   │   └── DemoDashboard.tsx   # Dashboard interaktif 26 tab, lazy-loaded (1597 lines)
│   │   ├── App.tsx                 # Router configuration (2 routes)
│   │   ├── main.tsx                # React entry point + BrowserRouter
│   │   ├── index.css               # Global styles, glass-card, glow effects
│   │   └── vite-env.d.ts           # Vite type definitions
│   ├── index.html                  # HTML entry point + Google Fonts
│   ├── package.json                # Frontend dependencies (7 deps + 8 devDeps)
│   ├── vite.config.ts              # Vite + proxy config → localhost:5001
│   ├── tailwind.config.js          # Custom theme (primary/accent colors, animations)
│   ├── postcss.config.js           # PostCSS config
│   ├── tsconfig.json               # TypeScript config
│   └── tsconfig.node.json          # TypeScript node config
├── start_demo.sh               # Script start kedua server sekaligus
└── README.md                   # Dokumentasi ini
```

---

## 🎯 Fitur Demo

### 🏠 Landing Page (`/`)

- Hero section dengan animated counters (modul, API, karyawan, uptime)
- Visualisasi workflow bisnis: **Sales → MRP → Produksi → QC → Warehouse → Shipping → Finance**
- Grid 26 modul ERP dengan glassmorphism cards + auto-highlight
- Feature highlights: Real-time Analytics, Otomasi Workflow, AI Assistant
- Floating orb background effects + gradient text
- Responsive design (mobile, tablet, desktop)
- Call-to-action menuju demo interaktif

### 📊 Demo Dashboard (`/demo`)

Dashboard interaktif dengan **26 tab** modul + sidebar navigation:

| # | Tab | Fitur Utama |
|---|-----|-------------|
| 1 | **Executive Dashboard** | 4 KPI cards, production trend 12 bulan (area chart), 7 mesin status real-time |
| 2 | **Produksi** | 8 work orders table + progress bars, OEE per mesin (grouped bar chart) |
| 3 | **Sales & CRM** | 20 sales orders table, revenue summary, customer tracking, status badges |
| 4 | **Quality Control** | Defect categories (donut chart), 4 inspeksi terakhir, pass rate, open CAPA |
| 5 | **Warehouse** | 10 inventory items table, low stock alerts, category breakdown, 3 lokasi gudang |
| 6 | **Purchasing** | 12 purchase orders table, spend by category (donut chart), 4 top supplier ratings |
| 7 | **HR & Payroll** | 9 department distribution (pie chart), 3 shift overview + progress bars, attendance |
| 8 | **Finance** | Revenue vs Profit 12 bulan (grouped bar chart), margin analysis, AR/AP outstanding |
| 9 | **MRP** | 9 material requirements table, 6 month demand forecast (bar chart), shortage alerts |
| 10 | **Maintenance** | 12 maintenance schedules, cost stacked bar chart, MTBF/MTTR metrics, PM compliance |
| 11 | **Shipping** | 15 delivery orders table, 5 destination bar chart, avg delivery days, on-time rate |
| 12 | **R&D** | 6 R&D projects + progress bars, phase pie chart, budget summary + spent tracking |
| 13 | **BOM** | 5 bill of materials, cost per ton, revision tracking, material count |
| 14 | **OEE Monitoring** | 30-day OEE trend (area chart + target line), downtime reasons bar, 3 shift comparison |
| 15 | **Waste Management** | 6 waste records table, recycled vs disposed (stacked bar), recovery value |
| 16 | **Packing & WIP** | 8 packing lists table, 5 WIP cards with real-time progress bars |
| 17 | **Approval Workflow** | 10 approval queue, pending/approved/rejected status, priority badges, avg time |
| 18 | **Document Management** | 10 controlled documents (SOP, WI, Policy, Form, Manual), version control |
| 19 | **Reports & Analytics** | 10 available reports, 3 recent exports, generation status |
| 20 | **Products** | 10 product catalog table (GSM, width, color, price/kg, stock, lead time) |
| 21 | **Materials** | 14 raw materials table, category pie chart (Resin/Additive/Packaging/Spare Part) |
| 22 | **Returns** | 8 customer returns table, return reasons donut chart, top reason, resolution status |
| 23 | **TV Display** | 7 machine status cards (color-coded), shift info, 3 live alerts, OEE & production |
| 24 | **Notifications** | 10 notification feed, unread indicators, module tags, 4 types (alert/warning/info/success) |
| 25 | **Settings** | Company info, system info, 5 user roles + bar chart, 6 integrations status |
| 26 | **AI Chat** | Interactive chatbot, **9 kategori keyword matching**, contextual responses, dynamic suggestions |

---

## 🔌 API Endpoints (Backend)

Total: **27 endpoints** (26 GET + 1 POST)

| # | Endpoint | Method | Deskripsi | Data Points |
|---|----------|--------|-----------|-------------|
| 1 | `/api/demo/overview` | GET | Overview sistem & daftar 26 modul | Company, modules, stats |
| 2 | `/api/demo/dashboard` | GET | KPI, production trend, status mesin | 8 KPIs, 12 months, 7 machines |
| 3 | `/api/demo/sales` | GET | Sales orders, revenue, top customers | 20 orders, 3 top customers |
| 4 | `/api/demo/production` | GET | Work orders, machines, OEE | 8 WOs, 7 machines |
| 5 | `/api/demo/inventory` | GET | Inventory items, stock levels | 10 items, 4 categories |
| 6 | `/api/demo/hr` | GET | Karyawan, departemen, shift, attendance | 187 employees, 9 depts |
| 7 | `/api/demo/finance` | GET | Revenue, profit, margin 12 bulan | 12 months, 5 summary KPIs |
| 8 | `/api/demo/quality` | GET | Inspeksi, defect categories, CAPA | 5 defect types, 4 inspections |
| 9 | `/api/demo/purchasing` | GET | Purchase orders, suppliers, spend | 12 POs, 4 suppliers, 5 categories |
| 10 | `/api/demo/mrp` | GET | Material requirements, demand forecast | 9 materials, 6 month forecast |
| 11 | `/api/demo/maintenance` | GET | Schedules, costs, MTBF/MTTR | 12 schedules, 6 month costs |
| 12 | `/api/demo/shipping` | GET | Delivery orders, destinations | 15 deliveries, 5 cities |
| 13 | `/api/demo/rnd` | GET | R&D projects, phases, budgets | 6 projects, 5 phases |
| 14 | `/api/demo/bom` | GET | Bill of materials, cost breakdown | 5 BOMs, 5 materials each |
| 15 | `/api/demo/oee` | GET | OEE trend, downtime, shift comparison | 30 days, 6 reasons, 3 shifts |
| 16 | `/api/demo/waste` | GET | Waste records, monthly trend | 6 types, 6 months |
| 17 | `/api/demo/reports` | GET | Available reports, exports | 10 reports, 3 exports |
| 18 | `/api/demo/documents` | GET | Controlled documents | 10 docs, 5 types |
| 19 | `/api/demo/approval` | GET | Approval workflows, queue | 10 workflows, 6 types |
| 20 | `/api/demo/packing` | GET | Packing lists, WIP items | 8 packing lists, 5 WIP |
| 21 | `/api/demo/products` | GET | Product master data, catalog | 10 products, 6 categories |
| 22 | `/api/demo/materials` | GET | Raw material stock, categories | 14 materials, 4 categories |
| 23 | `/api/demo/returns` | GET | Customer returns & claims | 8 returns, 6 reasons |
| 24 | `/api/demo/tv-display` | GET | Production monitoring board | 7 machines, shift, alerts |
| 25 | `/api/demo/notifications` | GET | System notifications | 10 notifs, 4 types |
| 26 | `/api/demo/settings` | GET | System configuration | Company, system, users, integrations |
| 27 | `/api/demo/ai-chat` | POST | AI Assistant chat (keyword matching) | 9 topic categories, contextual responses |

---

## 🎨 Design System

| Aspek | Detail |
|-------|--------|
| **Theme** | Dark mode premium (slate-950 base) |
| **UI Style** | Glassmorphism (`bg-white/[0.04] backdrop-blur-xl`) |
| **Primary Color** | Indigo (#6366f1) with full 50-900 scale |
| **Accent Color** | Teal (#14b8a6) with full 50-900 scale |
| **Font** | Inter (Google Fonts) — weights 300-900 |
| **charts** | Area, Bar, Pie, Line, RadialBar (Recharts) |
| **Animations** | `float`, `shimmer`, `fade-in`, `slide-up`, `count-up`, `gradient` |
| **Components** | Glass cards, gradient badges, status indicators, glow effects |
| **Scrollbar** | Custom styled (6px, rounded, slate colors) |
| **Responsive** | Mobile-first, 4 breakpoints (sm, md, lg, xl) |

### Status Badge Colors

| Status | Color |
|--------|-------|
| `running`, `completed`, `delivered`, `active`, `ok`, `on_track`, `Pass` | 🟢 Emerald |
| `in_production`, `idle`, `medium`, `preparing`, `ordered`, `under_review` | 🟡 Amber |
| `maintenance`, `overdue`, `high`, `shortage`, `low`, `Fail`, `rejected`, `delayed` | 🔴 Rose |
| `confirmed`, `in_progress`, `scheduled`, `approved`, `shipped` | 🔵 Blue |
| `pending`, `draft` | ⚪ Slate |
| `in_transit`, `generating` | 🔵 Cyan |
| `ahead` | 🔵 Blue |

---

## 🔧 Konfigurasi

### Vite Proxy (Frontend → Backend)

```typescript
// vite.config.ts
server: {
    port: 4000,
    proxy: {
        '/api': {
            target: 'http://localhost:5001',
            changeOrigin: true,
        },
    },
}
```

### Tailwind Custom Theme

```javascript
// tailwind.config.js
colors: {
    primary: { 400: '#818cf8', 500: '#6366f1', 600: '#4f46e5', ... },
    accent:  { 400: '#2dd4bf', 500: '#14b8a6', 600: '#0d9488', ... },
}
```

### Backend Dependencies

```txt
flask==3.0.0
flask-cors==4.0.0
gunicorn==21.2.0
python-dotenv==1.0.0
```

---

## 🏗️ Arsitektur & Optimasi

### Data Consistency

```python
# Backend: random.seed(42) + @cached_response decorator
random.seed(42)  # Seed saat startup → data konsisten

@cached_response   # Decorator cache → data tidak berubah tiap refresh
@app.route("/api/demo/dashboard")
def dashboard(): ...
```

- Data di-generate **sekali** saat pertama kali endpoint diakses
- `random.seed(42)` memastikan data konsisten antar restart server
- `@cached_response` menyimpan response di memory → tidak regenerate tiap request

### Lazy Loading (Frontend)

```typescript
// Fetch hanya saat tab pertama kali dibuka
const fetchTabData = async (tabId: string) => {
    if (tabData[tabId] !== undefined) return  // Already cached
    const res = await fetch(TAB_ENDPOINTS[tabId])
    setTabData(prev => ({ ...prev, [tabId]: json.data }))
}

// Trigger fetch saat tab berubah
useEffect(() => { fetchTabData(activeTab) }, [activeTab])
```

- Hanya **1 request** saat pertama load (dashboard)
- Tab lain di-fetch **on-demand** saat pertama kali dibuka
- Data di-cache di `Record<string, ModuleData>` → tidak refetch

### TypeScript Interfaces

```typescript
interface ModuleData { [key: string]: any }
interface AiMessage { role: 'user' | 'assistant'; content: string }

// Typed state instead of useState<any>
const [tabData, setTabData] = useState<Record<string, ModuleData | null>>({})
const [aiMessages, setAiMessages] = useState<AiMessage[]>([...])
```

### Error Handling

- ❌ Error banner (dismissible) saat fetch gagal
- 🔄 Per-tab loading spinner (`TabLoadingSpinner`)
- ✅ Graceful failure — tab lain tetap berfungsi meski 1 tab gagal

### AI Chat — Keyword Matching

| Keyword | Topik | Contoh Pertanyaan |
|---------|-------|-------------------|
| `oee`, `mesin`, `availability` | OEE & Mesin | "Berapa OEE hari ini?" |
| `sales`, `revenue`, `customer` | Sales & Revenue | "Siapa top customer?" |
| `material`, `stok`, `gudang` | Inventory | "Material apa yang perlu reorder?" |
| `maintenance`, `jadwal`, `pm` | Maintenance | "Jadwal maintenance minggu ini" |
| `quality`, `defect`, `capa` | Quality Control | "Analisis kualitas produksi" |
| `produksi`, `output`, `wo` | Produksi | "Status produksi hari ini" |
| `karyawan`, `absensi`, `gaji` | HR & Payroll | "Rekap absensi hari ini" |
| `finance`, `profit`, `piutang` | Keuangan | "Berapa profit bulan ini?" |
| `shipping`, `kirim`, `delivery` | Pengiriman | "Tracking pengiriman aktif" |

- Jika tidak ada keyword match → menampilkan guide topik yang tersedia
- Setiap response memiliki **dynamic suggestions** yang relevan

---

## 📊 Data Mock Summary

| Kategori | Jumlah Data Points |
|----------|-------------------|
| Products | 10 produk (GSM 30-300, 6 kategori) |
| Materials | 14 raw materials (Resin, Additive, Packaging, Spare Part) |
| Sales Orders | 20 orders (10 customers, 8 produk) |
| Work Orders | 8 active work orders |
| Machines | 7 mesin (Spunbond, Meltblown, Needle Punch, Calendar, dll) |
| Employees | 187 karyawan (9 departemen, 3 shift) |
| Inventory | 10 items (4 kategori: Raw Material, Finished Good, Packaging, Additive) |
| Purchase Orders | 12 PO (6 suppliers) |
| Maintenance | 12 schedules (Preventive, Corrective, Predictive) |
| Shipping | 15 delivery orders (6 kota tujuan) |
| R&D Projects | 6 proyek (5 fase: Concept→Research→Testing→Pilot→Validation) |
| BOM | 5 BOM (5 materials per BOM) |
| Quality | 5 defect categories + 4 inspeksi |
| Waste | 6 waste types (Recyclable, Downgrade, Non-recyclable) |
| Returns | 8 customer returns (6 alasan) |
| Documents | 10 controlled documents (SOP, WI, Form, Policy, Manual) |
| Reports | 10 report templates + 3 recent exports |
| Approval | 10 approval workflows (6 tipe request) |
| Notifications | 10 system notifications (alert, warning, info, success) |
| Finance | 12 bulan revenue/profit/margin data |
| OEE | 30 hari trend + 6 downtime reasons + 3 shift comparison |
| **Total** | **400+ data points** |

---

## 📝 Catatan Penting

- ⚠️ Data yang ditampilkan adalah **mock data** (bukan data production)
- 🔒 Data **konsisten** selama server berjalan — tidak berubah tiap refresh (`random.seed(42)` + response caching)
- 🔄 Data hanya berubah jika server di-restart
- 🚀 Frontend menggunakan **lazy loading** — hanya 1 request saat pertama load, tab lain on-demand
- ❌ Error handling: banner error muncul jika fetch gagal, tab lain tetap berfungsi
- 🔗 Frontend proxy ke backend via Vite dev server config (`/api` → `localhost:5001`)
- 📦 Lint errors "Cannot find module" akan hilang setelah menjalankan `npm install`
- 🖥️ Optimal viewing: Chrome/Edge/Firefox, resolusi 1280x720+
- 📱 Responsive: sidebar collapses ke icon-only mode di mobile

---

## 🔮 Perbedaan Demo vs Production

| Aspek | Demo | Production |
|-------|------|------------|
| **Data** | Mock (seeded, cached) | Real database (PostgreSQL) |
| **Auth** | Tidak ada | Multi-role + JWT |
| **API** | 27 endpoints (cached) | 400+ endpoints |
| **Database** | Tidak ada | PostgreSQL 16 |
| **Caching** | In-memory (`@cached_response`) | Redis |
| **File Storage** | Tidak ada | S3 / MinIO |
| **Notifications** | UI only | Email + WhatsApp + Push |
| **Reporting** | UI preview | PDF/Excel export |
| **Audit Trail** | Tidak ada | Full audit logging |
| **Backup** | Tidak ada | Daily automated |

---

## 👨‍💻 Author

**Bayu Adhie** — Solo Developer

---

*Demo ini dibuat untuk menampilkan kemampuan Sistem ERP Nonwoven secara interaktif — **26 modul**, **27 API endpoints**, **400+ data points**, **1 AI Assistant**.*
