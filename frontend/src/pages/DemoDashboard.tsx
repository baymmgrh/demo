import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
    ChartBarIcon, CogIcon, ShieldCheckIcon, UsersIcon, BuildingStorefrontIcon,
    SparklesIcon, ArrowLeftIcon, BanknotesIcon, ShoppingCartIcon,
    ExclamationTriangleIcon, CheckCircleIcon, ClockIcon, ArrowTrendingUpIcon,
    ArrowTrendingDownIcon, CubeIcon, WrenchScrewdriverIcon, TruckIcon,
    CalculatorIcon, BeakerIcon, ClipboardDocumentCheckIcon, StarIcon,
    DocumentTextIcon, DocumentChartBarIcon, TrashIcon, ClipboardDocumentListIcon,
    ChatBubbleLeftRightIcon, PaperAirplaneIcon, ArrowPathIcon,
    ArchiveBoxIcon, ArrowUturnLeftIcon, TvIcon, BellIcon, Cog6ToothIcon,
    InboxStackIcon, SwatchIcon, MapPinIcon,
    CalendarDaysIcon, FingerPrintIcon, ScissorsIcon, SignalIcon,
    BookOpenIcon, CurrencyDollarIcon, PresentationChartBarIcon,
    ArrowRightCircleIcon, ClipboardDocumentIcon, TableCellsIcon
} from '@heroicons/react/24/outline'
import {
    AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, LineChart, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadialBarChart, RadialBar
} from 'recharts'

const COLORS = ['#6366f1', '#14b8a6', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4', '#ec4899', '#10b981']
const tabs = [
    { id: 'dashboard', name: 'Dashboard', icon: ChartBarIcon },
    { id: 'production', name: 'Produksi', icon: CogIcon },
    { id: 'sales', name: 'Sales', icon: ShoppingCartIcon },
    { id: 'quality', name: 'Quality', icon: ShieldCheckIcon },
    { id: 'inventory', name: 'Warehouse', icon: BuildingStorefrontIcon },
    { id: 'purchasing', name: 'Purchasing', icon: ClipboardDocumentCheckIcon },
    { id: 'hr', name: 'HR', icon: UsersIcon },
    { id: 'finance', name: 'Finance', icon: BanknotesIcon },
    { id: 'mrp', name: 'MRP', icon: CalculatorIcon },
    { id: 'maintenance', name: 'Maintenance', icon: WrenchScrewdriverIcon },
    { id: 'shipping', name: 'Shipping', icon: TruckIcon },
    { id: 'rnd', name: 'R&D', icon: BeakerIcon },
    { id: 'bom', name: 'BOM', icon: ClipboardDocumentListIcon },
    { id: 'oee', name: 'OEE', icon: ChartBarIcon },
    { id: 'waste', name: 'Waste', icon: TrashIcon },
    { id: 'packing', name: 'Packing', icon: CubeIcon },
    { id: 'approval', name: 'Approval', icon: CheckCircleIcon },
    { id: 'documents', name: 'Dokumen', icon: DocumentTextIcon },
    { id: 'reports', name: 'Reports', icon: DocumentChartBarIcon },
    { id: 'products', name: 'Products', icon: SwatchIcon },
    { id: 'materials', name: 'Materials', icon: ArchiveBoxIcon },
    { id: 'returns', name: 'Returns', icon: ArrowUturnLeftIcon },
    { id: 'tv', name: 'TV Display', icon: TvIcon },
    { id: 'notifications', name: 'Notifikasi', icon: BellIcon },
    { id: 'settings', name: 'Settings', icon: Cog6ToothIcon },
    { id: 'attendance', name: 'Absensi', icon: FingerPrintIcon },
    { id: 'work-roster', name: 'Roster', icon: CalendarDaysIcon },
    { id: 'production-planning', name: 'Planning', icon: TableCellsIcon },
    { id: 'stock-opname', name: 'Opname', icon: ClipboardDocumentIcon },
    { id: 'material-issue', name: 'Mat. Issue', icon: ArrowRightCircleIcon },
    { id: 'payroll', name: 'Payroll', icon: CurrencyDollarIcon },
    { id: 'kpi', name: 'KPI', icon: PresentationChartBarIcon },
    { id: 'converting', name: 'Converting', icon: ScissorsIcon },
    { id: 'live-monitoring', name: 'Live Mon.', icon: SignalIcon },
    { id: 'user-manual', name: 'Manual', icon: BookOpenIcon },
    { id: 'ai', name: 'AI Chat', icon: SparklesIcon },
]

function KpiCard({ title, value, unit, trend, trendUp, icon: Icon, color }: any) {
    return (
        <div className="stat-card group rounded-2xl">
            <div className="relative z-10 flex items-start justify-between">
                <div>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-wider mb-1">{title}</p>
                    <p className="text-2xl sm:text-3xl font-black text-white">{value}<span className="text-base font-medium text-slate-500 ml-1">{unit}</span></p>
                    {trend && (
                        <div className={`flex items-center gap-1 mt-2 text-xs font-medium ${trendUp ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {trendUp ? <ArrowTrendingUpIcon className="w-3.5 h-3.5" /> : <ArrowTrendingDownIcon className="w-3.5 h-3.5" />}
                            {trend}
                        </div>
                    )}
                </div>
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
            </div>
        </div>
    )
}

function StatusBadge({ status }: { status: string }) {
    const styles: Record<string, string> = {
        running: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        idle: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        maintenance: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        in_production: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        pending: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
        completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        in_progress: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        Pass: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        Fail: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        ok: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        low: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        shortage: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        sufficient: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        scheduled: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        overdue: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        high: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        preparing: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        shipped: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        in_transit: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
        draft: 'bg-slate-500/10 text-slate-400 border-slate-500/20',
        approved: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        ordered: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        received: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        on_track: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        delayed: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        ahead: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
        active: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
        under_review: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
        rejected: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
        generating: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
    }
    return (
        <span className={`inline-flex px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded-full border ${styles[status] || 'bg-slate-500/10 text-slate-400'}`}>
            {status.replace('_', ' ')}
        </span>
    )
}

// Tab-to-API endpoint mapping
const TAB_ENDPOINTS: Record<string, string> = {
    dashboard: '/api/demo/dashboard',
    sales: '/api/demo/sales',
    production: '/api/demo/production',
    inventory: '/api/demo/inventory',
    hr: '/api/demo/hr',
    finance: '/api/demo/finance',
    quality: '/api/demo/quality',
    mrp: '/api/demo/mrp',
    maintenance: '/api/demo/maintenance',
    shipping: '/api/demo/shipping',
    purchasing: '/api/demo/purchasing',
    rnd: '/api/demo/rnd',
    bom: '/api/demo/bom',
    oee: '/api/demo/oee',
    waste: '/api/demo/waste',
    reports: '/api/demo/reports',
    documents: '/api/demo/documents',
    approval: '/api/demo/approval',
    packing: '/api/demo/packing',
    products: '/api/demo/products',
    materials: '/api/demo/materials',
    returns: '/api/demo/returns',
    tv: '/api/demo/tv-display',
    notifications: '/api/demo/notifications',
    settings: '/api/demo/settings',
    attendance: '/api/demo/attendance',
    'work-roster': '/api/demo/work-roster',
    'production-planning': '/api/demo/production-planning',
    'stock-opname': '/api/demo/stock-opname',
    'material-issue': '/api/demo/material-issue',
    payroll: '/api/demo/payroll',
    kpi: '/api/demo/kpi-targets',
    converting: '/api/demo/converting',
    'live-monitoring': '/api/demo/live-monitoring',
    'user-manual': '/api/demo/user-manual',
}

// TypeScript interfaces for module data
interface ModuleData {
    [key: string]: any
}

interface AiMessage {
    role: 'user' | 'assistant'
    content: string
}

export default function DemoDashboard() {
    const [activeTab, setActiveTab] = useState('dashboard')
    // Lazy-loaded data cache — only fetched when tab is first opened
    const [tabData, setTabData] = useState<Record<string, ModuleData | null>>({})
    const [loadingTabs, setLoadingTabs] = useState<Record<string, boolean>>({})
    const [fetchError, setFetchError] = useState<string | null>(null)
    const [aiMessages, setAiMessages] = useState<AiMessage[]>([{ role: 'assistant', content: 'Halo! Saya AI Assistant ERP. Tanyakan apa saja tentang data produksi, sales, quality, inventory, atau modul lainnya. 🤖' }])
    const [aiInput, setAiInput] = useState('')
    const [aiLoading, setAiLoading] = useState(false)
    const [initialLoad, setInitialLoad] = useState(true)

    // Fetch data for a specific tab (lazy load)
    const fetchTabData = async (tabId: string) => {
        const endpoint = TAB_ENDPOINTS[tabId]
        if (!endpoint || tabData[tabId] !== undefined) return // Already loaded or no endpoint

        setLoadingTabs(prev => ({ ...prev, [tabId]: true }))
        try {
            const res = await fetch(endpoint)
            if (!res.ok) throw new Error(`HTTP ${res.status}`)
            const json = await res.json()
            setTabData(prev => ({ ...prev, [tabId]: json.data }))
            setFetchError(null)
        } catch (err) {
            setTabData(prev => ({ ...prev, [tabId]: null }))
            setFetchError(`Gagal memuat data ${tabId}: ${err instanceof Error ? err.message : 'Unknown error'}`)
        } finally {
            setLoadingTabs(prev => ({ ...prev, [tabId]: false }))
        }
    }

    // Load dashboard on mount
    useEffect(() => {
        fetchTabData('dashboard').finally(() => setInitialLoad(false))
    }, [])

    // Lazy-load when tab changes
    useEffect(() => {
        if (activeTab !== 'ai') {
            fetchTabData(activeTab)
        }
    }, [activeTab])

    // Helper to get typed data for a tab
    const getData = (tabId: string): ModuleData | null => tabData[tabId] ?? null
    const isTabLoading = (tabId: string): boolean => loadingTabs[tabId] ?? false

    // Convenience getters for backward compatibility
    const dashData = getData('dashboard')
    const salesData = getData('sales')
    const prodData = getData('production')
    const invData = getData('inventory')
    const hrData = getData('hr')
    const finData = getData('finance')
    const qualData = getData('quality')
    const mrpData = getData('mrp')
    const maintData = getData('maintenance')
    const shipData = getData('shipping')
    const purchData = getData('purchasing')
    const rndData = getData('rnd')
    const bomData = getData('bom')
    const oeeData = getData('oee')
    const wasteData = getData('waste')
    const reportData = getData('reports')
    const docData = getData('documents')
    const approvalData = getData('approval')
    const packData = getData('packing')
    const prodMasterData = getData('products')
    const matData = getData('materials')
    const returnData = getData('returns')
    const tvData = getData('tv')
    const notifData = getData('notifications')
    const settingsData = getData('settings')
    const attendanceData = getData('attendance')
    const rosterData = getData('work-roster')
    const planningData = getData('production-planning')
    const opnameData = getData('stock-opname')
    const matIssueData = getData('material-issue')
    const payrollData = getData('payroll')
    const kpiData = getData('kpi')
    const convertData = getData('converting')
    const liveData = getData('live-monitoring')
    const manualData = getData('user-manual')

    const sendAiMessage = () => {
        if (!aiInput.trim()) return
        const userMsg = aiInput.trim()
        setAiMessages(prev => [...prev, { role: 'user', content: userMsg }])
        setAiInput('')
        setAiLoading(true)
        fetch('/api/demo/ai-chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ message: userMsg }) })
            .then(r => r.json())
            .then(data => {
                setAiMessages(prev => [...prev, { role: 'assistant', content: data.data.response }])
                setAiLoading(false)
            })
            .catch(() => {
                setAiMessages(prev => [...prev, { role: 'assistant', content: 'Maaf, terjadi error. Silakan coba lagi.' }])
                setAiLoading(false)
            })
    }

    // Tab-level loading spinner
    const TabLoadingSpinner = () => (
        <div className="flex items-center justify-center py-20">
            <div className="text-center">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-3 animate-pulse">
                    <SparklesIcon className="w-5 h-5 text-white" />
                </div>
                <p className="text-slate-400 text-sm">Memuat data...</p>
            </div>
        </div>
    )

    if (initialLoad) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center">
                <div className="text-center">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center mx-auto mb-4 animate-pulse">
                        <SparklesIcon className="w-6 h-6 text-white" />
                    </div>
                    <p className="text-slate-400 text-sm">Memuat data demo...</p>
                </div>
            </div>
        )
    }

    const kpis = dashData?.kpis || {}

    return (
        <div className="min-h-screen bg-slate-950">
            {/* Top Bar */}
            <div className="fixed top-0 w-full z-50 bg-slate-950/80 backdrop-blur-2xl border-b border-white/[0.06]">
                <div className="max-w-[1600px] mx-auto px-4 flex items-center justify-between h-14">
                    <div className="flex items-center gap-3">
                        <Link to="/" className="p-1.5 rounded-lg hover:bg-white/[0.06] transition-colors">
                            <ArrowLeftIcon className="w-4 h-4 text-slate-400" />
                        </Link>
                        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                            <SparklesIcon className="w-4 h-4 text-white" />
                        </div>
                        <span className="text-sm font-bold text-white">GRATIA ERP</span>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-semibold">DEMO MODE</span>
                    </div>
                    <div className="text-xs text-slate-500">
                        {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                    </div>
                </div>
            </div>

            <div className="pt-14 flex">
                {/* Sidebar */}
                <aside className="fixed left-0 top-14 bottom-0 w-16 lg:w-52 bg-slate-950/50 border-r border-white/[0.06] flex flex-col py-4 px-2 lg:px-3 z-40">
                    {tabs.map(tab => (
                        <button key={tab.id} onClick={() => setActiveTab(tab.id)}
                            className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium mb-1 transition-all duration-300
                ${activeTab === tab.id ? 'bg-primary-500/10 text-primary-400 shadow-lg shadow-primary-500/5' : 'text-slate-500 hover:text-slate-300 hover:bg-white/[0.04]'}`}
                        >
                            <tab.icon className="w-5 h-5 flex-shrink-0" />
                            <span className="hidden lg:block">{tab.name}</span>
                        </button>
                    ))}
                </aside>

                {/* Main Content */}
                <main className="ml-16 lg:ml-52 flex-1 p-4 lg:p-6 min-h-screen">
                    {/* Error Banner */}
                    {fetchError && (
                        <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-center gap-3 animate-fade-in">
                            <ExclamationTriangleIcon className="w-5 h-5 text-rose-400 flex-shrink-0" />
                            <p className="text-sm text-rose-300 flex-1">{fetchError}</p>
                            <button onClick={() => setFetchError(null)} className="text-rose-400 hover:text-rose-300 text-xs font-medium">Tutup</button>
                        </div>
                    )}

                    {/* Tab Loading Spinner */}
                    {activeTab !== 'ai' && isTabLoading(activeTab) && <TabLoadingSpinner />}

                    {/* ==================== DASHBOARD ==================== */}
                    {activeTab === 'dashboard' && dashData && !isTabLoading('dashboard') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Executive Dashboard</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Output Harian" value={kpis.daily_output} unit="ton" trend="+12% vs kemarin" trendUp icon={CogIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="OEE Rata-rata" value={kpis.oee_avg} unit="%" trend="+3.2% vs bulan lalu" trendUp icon={ChartBarIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Quality Rate" value={kpis.quality_rate} unit="%" trend="Stabil" trendUp icon={ShieldCheckIcon} color="from-violet-500 to-purple-600" />
                                <KpiCard title="On-Time Delivery" value={kpis.on_time_delivery} unit="%" trend="+5.1%" trendUp icon={ClockIcon} color="from-amber-500 to-orange-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📊 Trend Produksi 12 Bulan</h3>
                                    <ResponsiveContainer width="100%" height={280}>
                                        <AreaChart data={dashData.production_trend}>
                                            <defs>
                                                <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                            <XAxis dataKey="month_short" stroke="#475569" tick={{ fontSize: 11 }} />
                                            <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                            <Area type="monotone" dataKey="output_tons" stroke="#6366f1" fill="url(#g1)" strokeWidth={2} name="Output (ton)" />
                                            <Area type="monotone" dataKey="target_tons" stroke="#14b8a6" fill="none" strokeWidth={2} strokeDasharray="5 5" name="Target (ton)" />
                                        </AreaChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">🏭 Status Mesin</h3>
                                    <div className="space-y-3">
                                        {dashData.machines?.map((m: any) => (
                                            <div key={m.code} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
                                                <div className="flex items-center gap-3">
                                                    <div className={`w-2 h-2 rounded-full ${m.status === 'running' ? 'bg-emerald-400 animate-pulse' : m.status === 'idle' ? 'bg-amber-400' : 'bg-rose-400'}`} />
                                                    <div>
                                                        <p className="text-sm font-medium text-white">{m.code} - {m.name}</p>
                                                        <p className="text-[10px] text-slate-500">WO: {m.current_wo} • Output: {m.output_today} ton</p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="text-sm font-bold text-primary-400">{m.oee}%</p>
                                                    <p className="text-[10px] text-slate-500">OEE</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== PRODUCTION ==================== */}
                    {activeTab === 'production' && prodData && !isTabLoading('production') && (() => {
                        const [prodSubTab, setProdSubTab] = React.useState('overview')
                        const [expandedWO, setExpandedWO] = React.useState<string | null>(null)
                        const subTabs = [
                            { id: 'overview', label: '📊 Overview' },
                            { id: 'work-orders', label: '📋 Work Orders' },
                            { id: 'shift-prod', label: '🔄 Shift Production' },
                            { id: 'machines', label: '⚙️ Machine Status' },
                            { id: 'downtime', label: '⏱️ Downtime' },
                            { id: 'changeover', label: '🔀 Changeover' },
                            { id: 'efficiency', label: '📈 Efficiency' },
                            { id: 'traceability', label: '🔍 Traceability' },
                        ]
                        return (
                            <div className="space-y-6 animate-fade-in">
                                <h2 className="text-2xl font-bold text-white">🏭 Modul Produksi</h2>

                                {/* Production Sub-Tabs */}
                                <div className="flex flex-wrap gap-2">
                                    {subTabs.map(st => (
                                        <button key={st.id} onClick={() => setProdSubTab(st.id)}
                                            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${prodSubTab === st.id ? 'bg-primary-500/20 text-primary-300 border border-primary-500/30' : 'text-slate-400 hover:text-white hover:bg-white/[0.04]'}`}>
                                            {st.label}
                                        </button>
                                    ))}
                                </div>

                                {/* === OVERVIEW === */}
                                {prodSubTab === 'overview' && (<>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                        <KpiCard title="Output Hari Ini" value={prodData.summary?.output_today_ton} unit="Ton" icon={CubeIcon} color="from-blue-500 to-indigo-600" />
                                        <KpiCard title="Active WO" value={prodData.summary?.active_work_orders} unit={`/ ${prodData.work_orders?.length || 0}`} icon={CogIcon} color="from-emerald-500 to-teal-600" />
                                        <KpiCard title="Mesin Running" value={prodData.summary?.machines_running} unit={`/ ${prodData.summary?.machines_total}`} icon={CogIcon} color="from-violet-500 to-purple-600" />
                                        <KpiCard title="OEE Avg" value={prodData.summary?.avg_oee} unit="%" icon={ChartBarIcon} color="from-amber-500 to-orange-600" />
                                    </div>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                        {[
                                            { t: 'Quality Rate', v: `${prodData.summary?.avg_quality_rate}%`, c: 'emerald' },
                                            { t: 'Yield Avg', v: `${prodData.summary?.yield_avg}%`, c: 'blue' },
                                            { t: 'Downtime (Hari Ini)', v: `${prodData.summary?.total_downtime_today_hours}h`, c: 'rose' },
                                            { t: 'Rolls Hari Ini', v: prodData.summary?.total_rolls_today, c: 'violet' },
                                        ].map((s, i) => (<div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className={`text-xl font-bold text-${s.c}-400`}>{s.v}</p></div>))}
                                    </div>
                                    <div className="glass-card p-6 rounded-2xl">
                                        <h3 className="text-sm font-semibold text-white mb-4">📈 Production Trend (12 Bulan)</h3>
                                        <ResponsiveContainer width="100%" height={300}>
                                            <AreaChart data={prodData.production_trend}>
                                                <defs><linearGradient id="gradOutput" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                                <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 11 }} />
                                                <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                                <Area type="monotone" dataKey="output_tons" stroke="#6366f1" fill="url(#gradOutput)" name="Output (Ton)" />
                                                <Line type="monotone" dataKey="target" stroke="#ef4444" strokeDasharray="5 5" name="Target" dot={false} />
                                            </AreaChart>
                                        </ResponsiveContainer>
                                    </div>
                                    {/* Daily Production Records */}
                                    <div className="glass-card p-6 rounded-2xl">
                                        <h3 className="text-sm font-semibold text-white mb-4">📅 Rekap Produksi Harian (14 Hari)</h3>
                                        <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]">
                                            {['Tanggal', 'Output (Ton)', 'Target', 'Rolls', 'OEE', 'Quality', 'Waste', 'Downtime', 'WO Done'].map(h => <th key={h} className="text-left py-2 px-3 text-xs text-slate-500 font-medium">{h}</th>)}
                                        </tr></thead><tbody>{prodData.production_records?.map((r: any, i: number) => (
                                            <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                <td className="py-2 px-3 text-white text-xs">{r.date}</td>
                                                <td className={`py-2 px-3 font-bold ${r.total_output_ton >= r.target_ton ? 'text-emerald-400' : 'text-amber-400'}`}>{r.total_output_ton}</td>
                                                <td className="py-2 px-3 text-slate-400">{r.target_ton}</td>
                                                <td className="py-2 px-3 text-slate-300">{r.total_rolls}</td>
                                                <td className={`py-2 px-3 font-medium ${r.avg_oee >= 85 ? 'text-emerald-400' : 'text-amber-400'}`}>{r.avg_oee}%</td>
                                                <td className="py-2 px-3 text-slate-300">{r.avg_quality_rate}%</td>
                                                <td className="py-2 px-3 text-rose-400">{r.waste_ton} T</td>
                                                <td className="py-2 px-3 text-slate-400">{r.total_downtime_hours}h</td>
                                                <td className="py-2 px-3 text-slate-300">{r.wo_completed}</td>
                                            </tr>
                                        ))}</tbody></table></div>
                                    </div>
                                </>)}

                                {/* === WORK ORDERS === */}
                                {prodSubTab === 'work-orders' && (<>
                                    <div className="grid grid-cols-2 lg:grid-cols-5 gap-3">
                                        {[{ t: 'Total', v: prodData.work_orders?.length }, { t: 'In Progress', v: prodData.summary?.active_work_orders, c: 'blue' }, { t: 'Completed', v: prodData.summary?.completed_work_orders, c: 'emerald' }, { t: 'Pending', v: prodData.summary?.pending_work_orders, c: 'amber' }, { t: 'On Hold', v: prodData.summary?.on_hold_work_orders, c: 'rose' }].map((s, i) => (<div key={i} className="glass-card p-3 rounded-xl"><p className="text-[10px] text-slate-500 uppercase">{s.t}</p><p className={`text-xl font-bold text-${s.c || 'white'}-400`}>{s.v}</p></div>))}
                                    </div>
                                    <div className="glass-card rounded-2xl overflow-hidden">
                                        <table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]">
                                            {['WO ID', 'Product', 'Machine', 'Target', 'Actual', 'Progress', 'Priority', 'Status', ''].map(h => <th key={h} className="text-left py-3 px-3 text-xs text-slate-500 font-medium uppercase">{h}</th>)}
                                        </tr></thead><tbody>{prodData.work_orders?.map((wo: any) => (
                                            <React.Fragment key={wo.id}>
                                                <tr className="border-b border-white/[0.03] hover:bg-white/[0.02] cursor-pointer" onClick={() => setExpandedWO(expandedWO === wo.id ? null : wo.id)}>
                                                    <td className="py-3 px-3 font-mono text-primary-400 text-xs">{wo.id}</td>
                                                    <td className="py-3 px-3"><span className="text-white">{wo.product}</span><br /><span className="text-[10px] text-slate-500">{wo.customer} · {wo.so_number}</span></td>
                                                    <td className="py-3 px-3 text-slate-400 font-mono">{wo.machine}</td>
                                                    <td className="py-3 px-3 text-slate-300">{wo.target_kg?.toLocaleString()} kg</td>
                                                    <td className="py-3 px-3 text-white font-medium">{wo.actual_kg?.toLocaleString()} kg</td>
                                                    <td className="py-3 px-3"><div className="flex items-center gap-2"><div className="flex-1 bg-slate-800 rounded-full h-1.5 w-16"><div className="h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{ width: `${wo.progress}%` }} /></div><span className="text-xs text-slate-400 w-8">{wo.progress}%</span></div></td>
                                                    <td className="py-3 px-3"><StatusBadge status={wo.priority} /></td>
                                                    <td className="py-3 px-3"><StatusBadge status={wo.status} /></td>
                                                    <td className="py-3 px-3 text-slate-500 text-xs">{expandedWO === wo.id ? '▲' : '▼'}</td>
                                                </tr>
                                                {expandedWO === wo.id && (
                                                    <tr><td colSpan={9} className="p-0">
                                                        <div className="bg-white/[0.02] p-5 border-b border-white/[0.06] space-y-4">
                                                            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 text-xs">
                                                                <div><span className="text-slate-500">GSM</span><p className="text-white font-bold">{wo.gsm} g/m²</p></div>
                                                                <div><span className="text-slate-500">Width</span><p className="text-white font-bold">{wo.width_m}m</p></div>
                                                                <div><span className="text-slate-500">Speed</span><p className="text-white font-bold">{wo.speed_mpm} / {wo.target_speed_mpm} m/min</p></div>
                                                                <div><span className="text-slate-500">Yield</span><p className={`font-bold ${wo.yield_pct >= 95 ? 'text-emerald-400' : 'text-amber-400'}`}>{wo.yield_pct}%</p></div>
                                                                <div><span className="text-slate-500">Defect Rate</span><p className={`font-bold ${wo.defect_rate < 2 ? 'text-emerald-400' : 'text-rose-400'}`}>{wo.defect_rate}%</p></div>
                                                                <div><span className="text-slate-500">Supervisor</span><p className="text-white font-bold">{wo.supervisor}</p></div>
                                                                <div><span className="text-slate-500">Start</span><p className="text-white">{wo.start_date}</p></div>
                                                                <div><span className="text-slate-500">Due</span><p className="text-white">{wo.due_date}</p></div>
                                                                <div><span className="text-slate-500">Shift</span><p className="text-white">{wo.shift_assignment}</p></div>
                                                                <div><span className="text-slate-500">Operators</span><p className="text-white">{wo.operator_count} orang</p></div>
                                                                {wo.notes && <div className="col-span-2"><span className="text-slate-500">Notes</span><p className="text-amber-300 italic">{wo.notes}</p></div>}
                                                            </div>
                                                            {/* BOM */}
                                                            <div>
                                                                <h4 className="text-xs font-semibold text-slate-400 mb-2">📦 Bill of Materials</h4>
                                                                <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                                                                    {wo.bom_items?.map((b: any, bi: number) => (
                                                                        <div key={bi} className="bg-white/[0.03] rounded-lg p-2 text-xs flex justify-between items-center">
                                                                            <div><p className="text-white">{b.material}</p><p className="text-slate-500">Req: {b.required_kg?.toLocaleString()} kg</p></div>
                                                                            <div className="text-right"><p className="text-slate-300">{b.issued_kg?.toLocaleString()} kg</p><StatusBadge status={b.status} /></div>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                            {/* Timeline */}
                                                            <div>
                                                                <h4 className="text-xs font-semibold text-slate-400 mb-2">📍 Timeline</h4>
                                                                <div className="flex flex-wrap gap-3">
                                                                    {wo.timeline?.map((t: any, ti: number) => (
                                                                        <div key={ti} className="flex items-center gap-2 bg-white/[0.03] rounded-lg px-3 py-1.5 text-xs">
                                                                            <span className="w-1.5 h-1.5 bg-primary-400 rounded-full" />
                                                                            <span className="text-white">{t.event}</span>
                                                                            <span className="text-slate-500">{t.date}</span>
                                                                            <span className="text-slate-400">({t.by})</span>
                                                                        </div>
                                                                    ))}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </td></tr>
                                                )}
                                            </React.Fragment>
                                        ))}</tbody></table>
                                    </div>
                                </>)}

                                {/* === SHIFT PRODUCTION === */}
                                {prodSubTab === 'shift-prod' && (
                                    <div className="glass-card rounded-2xl overflow-hidden">
                                        <div className="p-4 border-b border-white/[0.06]"><h3 className="text-sm font-semibold text-white">🔄 Shift Production (7 Hari Terakhir × 3 Shift)</h3></div>
                                        <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]">
                                            {['Tanggal', 'Shift', 'Mesin', 'Product', 'Target', 'Actual', '%', 'OEE', 'Quality', 'Waste', 'Speed', 'Rolls', 'Operator'].map(h => <th key={h} className="text-left py-2 px-2 text-[10px] text-slate-500 font-medium uppercase whitespace-nowrap">{h}</th>)}
                                        </tr></thead><tbody>{prodData.shift_production?.map((sp: any, i: number) => (
                                            <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                <td className="py-2 px-2 text-white text-xs">{sp.date}</td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{sp.shift.split(' ')[0]} {sp.shift.split(' ')[1]}</td>
                                                <td className="py-2 px-2 text-slate-400 font-mono text-xs">{sp.machine}</td>
                                                <td className="py-2 px-2 text-slate-400 text-xs">{sp.product}</td>
                                                <td className="py-2 px-2 text-slate-400 text-xs">{sp.target_kg?.toLocaleString()}</td>
                                                <td className="py-2 px-2 text-white text-xs font-medium">{sp.actual_kg?.toLocaleString()}</td>
                                                <td className={`py-2 px-2 text-xs font-bold ${sp.achievement_pct >= 90 ? 'text-emerald-400' : sp.achievement_pct >= 70 ? 'text-amber-400' : 'text-rose-400'}`}>{sp.achievement_pct}%</td>
                                                <td className={`py-2 px-2 text-xs font-bold ${sp.oee >= 85 ? 'text-emerald-400' : 'text-amber-400'}`}>{sp.oee}%</td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{sp.quality_rate}%</td>
                                                <td className="py-2 px-2 text-rose-400 text-xs">{sp.waste_kg}kg</td>
                                                <td className="py-2 px-2 text-slate-400 text-xs">{sp.speed_avg_mpm}m/m</td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{sp.rolls_produced}</td>
                                                <td className="py-2 px-2 text-slate-400 text-xs">{sp.operator}</td>
                                            </tr>
                                        ))}</tbody></table></div>
                                    </div>
                                )}

                                {/* === MACHINE STATUS === */}
                                {prodSubTab === 'machines' && (<>
                                    <div className="glass-card p-6 rounded-2xl">
                                        <h3 className="text-sm font-semibold text-white mb-4">📈 OEE per Mesin (A × P × Q)</h3>
                                        <ResponsiveContainer width="100%" height={300}>
                                            <BarChart data={prodData.machines}>
                                                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                                <XAxis dataKey="code" stroke="#475569" tick={{ fontSize: 11 }} />
                                                <YAxis stroke="#475569" tick={{ fontSize: 11 }} domain={[0, 100]} />
                                                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                                <Bar dataKey="availability" fill="#6366f1" name="Availability" radius={[2, 2, 0, 0]} />
                                                <Bar dataKey="performance" fill="#14b8a6" name="Performance" radius={[2, 2, 0, 0]} />
                                                <Bar dataKey="quality" fill="#f59e0b" name="Quality" radius={[2, 2, 0, 0]} />
                                            </BarChart>
                                        </ResponsiveContainer>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                                        {prodData.machines?.map((mc: any, i: number) => (
                                            <div key={i} className={`glass-card p-5 rounded-2xl border-l-4 ${mc.status === 'running' ? 'border-emerald-500' : mc.status === 'idle' ? 'border-amber-500' : 'border-rose-500'}`}>
                                                <div className="flex justify-between items-start mb-3"><div><p className="text-white font-bold text-lg">{mc.code}</p><p className="text-xs text-slate-500">{mc.name}</p></div><StatusBadge status={mc.status} /></div>
                                                <div className="grid grid-cols-3 gap-3 text-center">
                                                    <div><p className="text-[10px] text-slate-500">Avail</p><p className="text-lg font-bold text-primary-400">{mc.availability}%</p></div>
                                                    <div><p className="text-[10px] text-slate-500">Perf</p><p className="text-lg font-bold text-accent-400">{mc.performance}%</p></div>
                                                    <div><p className="text-[10px] text-slate-500">Quality</p><p className="text-lg font-bold text-amber-400">{mc.quality}%</p></div>
                                                </div>
                                                <div className="mt-3 pt-3 border-t border-white/[0.06]">
                                                    <div className="flex justify-between text-xs"><span className="text-slate-500">OEE</span><span className={`font-bold ${mc.oee >= 85 ? 'text-emerald-400' : mc.oee >= 70 ? 'text-amber-400' : 'text-rose-400'}`}>{mc.oee}%</span></div>
                                                    <div className="w-full bg-slate-800 rounded-full h-2 mt-1"><div className={`h-2 rounded-full ${mc.oee >= 85 ? 'bg-emerald-500' : mc.oee >= 70 ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${mc.oee}%` }} /></div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </>)}

                                {/* === DOWNTIME === */}
                                {prodSubTab === 'downtime' && (<>
                                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                        <div className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">Total Incidents</p><p className="text-2xl font-bold text-rose-400">{prodData.downtime_summary?.total_incidents}</p></div>
                                        <div className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">Total Hours</p><p className="text-2xl font-bold text-amber-400">{prodData.downtime_summary?.total_hours}h</p></div>
                                        <div className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">Top Reason</p><p className="text-sm font-bold text-white">{prodData.downtime_summary?.top_reason}</p></div>
                                        <div className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">By Category</p><div className="space-y-1 mt-1">{Object.entries(prodData.downtime_summary?.by_category || {}).map(([cat, data]: any) => (<div key={cat} className="flex justify-between text-xs"><span className="text-slate-400">{cat}</span><span className="text-white">{data.count}x ({data.hours}h)</span></div>))}</div></div>
                                    </div>
                                    <div className="glass-card rounded-2xl overflow-hidden">
                                        <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]">
                                            {['#', 'Date', 'Start', 'End', 'Duration', 'Machine', 'Reason', 'Category', 'Action', 'Status'].map(h => <th key={h} className="text-left py-2 px-2 text-[10px] text-slate-500 font-medium uppercase">{h}</th>)}
                                        </tr></thead><tbody>{prodData.downtime_log?.map((d: any) => (
                                            <tr key={d.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                <td className="py-2 px-2 text-slate-500 text-xs">{d.id}</td>
                                                <td className="py-2 px-2 text-white text-xs">{d.date}</td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{d.start_time}</td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{d.end_time}</td>
                                                <td className={`py-2 px-2 text-xs font-bold ${d.duration_min > 60 ? 'text-rose-400' : 'text-amber-400'}`}>{d.duration_min} min</td>
                                                <td className="py-2 px-2 text-slate-400 font-mono text-xs">{d.machine}</td>
                                                <td className="py-2 px-2 text-white text-xs">{d.reason}</td>
                                                <td className="py-2 px-2"><span className={`text-[10px] px-2 py-0.5 rounded-full ${d.category === 'Mechanical' ? 'bg-rose-500/10 text-rose-400' : d.category === 'Planned' ? 'bg-blue-500/10 text-blue-400' : d.category === 'Electrical' ? 'bg-amber-500/10 text-amber-400' : 'bg-violet-500/10 text-violet-400'}`}>{d.category}</span></td>
                                                <td className="py-2 px-2 text-slate-400 text-xs">{d.action_taken}</td>
                                                <td className="py-2 px-2"><StatusBadge status={d.status} /></td>
                                            </tr>
                                        ))}</tbody></table></div>
                                    </div>
                                </>)}

                                {/* === CHANGEOVER === */}
                                {prodSubTab === 'changeover' && (
                                    <div className="glass-card rounded-2xl overflow-hidden">
                                        <div className="p-4 border-b border-white/[0.06]"><h3 className="text-sm font-semibold text-white">🔀 Product Changeover Log</h3></div>
                                        <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]">
                                            {['#', 'Date', 'Machine', 'From', 'To', 'Type', 'Duration', 'Planned', 'Waste (Kg)', 'Operator', 'Status'].map(h => <th key={h} className="text-left py-2 px-2 text-[10px] text-slate-500 font-medium uppercase">{h}</th>)}
                                        </tr></thead><tbody>{prodData.changeover_log?.map((c: any) => (
                                            <tr key={c.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                <td className="py-2 px-2 text-slate-500 text-xs">{c.id}</td>
                                                <td className="py-2 px-2 text-white text-xs">{c.date}</td>
                                                <td className="py-2 px-2 text-slate-400 font-mono text-xs">{c.machine}</td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{c.from_product} ({c.from_gsm}gsm)</td>
                                                <td className="py-2 px-2 text-white text-xs font-medium">{c.to_product} ({c.to_gsm}gsm)</td>
                                                <td className="py-2 px-2"><span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/10 text-violet-400">{c.changeover_type}</span></td>
                                                <td className={`py-2 px-2 text-xs font-bold ${c.duration_min > c.planned_min ? 'text-rose-400' : 'text-emerald-400'}`}>{c.duration_min} min</td>
                                                <td className="py-2 px-2 text-slate-400 text-xs">{c.planned_min} min</td>
                                                <td className="py-2 px-2 text-amber-400 text-xs">{c.waste_kg}</td>
                                                <td className="py-2 px-2 text-slate-400 text-xs">{c.operator}</td>
                                                <td className="py-2 px-2"><StatusBadge status={c.status} /></td>
                                            </tr>
                                        ))}</tbody></table></div>
                                    </div>
                                )}

                                {/* === EFFICIENCY === */}
                                {prodSubTab === 'efficiency' && (
                                    <div className="glass-card rounded-2xl overflow-hidden">
                                        <div className="p-4 border-b border-white/[0.06]"><h3 className="text-sm font-semibold text-white">📈 Efficiency Analysis per Mesin (Bulan Ini)</h3></div>
                                        <div className="overflow-x-auto"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]">
                                            {['Machine', 'Planned (h)', 'Actual (h)', 'DT (h)', 'CO (h)', 'Output (T)', 'Target (T)', 'OEE', 'Avail', 'Perf', 'Quality', 'MTBF', 'MTTR', 'Rolls'].map(h => <th key={h} className="text-left py-2 px-2 text-[10px] text-slate-500 font-medium uppercase whitespace-nowrap">{h}</th>)}
                                        </tr></thead><tbody>{prodData.efficiency_by_machine?.map((ef: any, i: number) => (
                                            <tr key={i} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                <td className="py-2 px-2"><span className="text-white font-bold">{ef.machine}</span><br /><span className="text-[10px] text-slate-500">{ef.name}</span></td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{ef.planned_hours}h</td>
                                                <td className="py-2 px-2 text-white text-xs">{ef.actual_hours}h</td>
                                                <td className="py-2 px-2 text-rose-400 text-xs">{ef.downtime_hours}h</td>
                                                <td className="py-2 px-2 text-amber-400 text-xs">{ef.changeover_hours}h</td>
                                                <td className={`py-2 px-2 text-xs font-bold ${ef.output_ton >= ef.target_ton ? 'text-emerald-400' : 'text-amber-400'}`}>{ef.output_ton} T</td>
                                                <td className="py-2 px-2 text-slate-400 text-xs">{ef.target_ton} T</td>
                                                <td className={`py-2 px-2 text-xs font-bold ${ef.oee >= 85 ? 'text-emerald-400' : ef.oee >= 70 ? 'text-amber-400' : 'text-rose-400'}`}>{ef.oee}%</td>
                                                <td className="py-2 px-2 text-primary-400 text-xs">{ef.availability}%</td>
                                                <td className="py-2 px-2 text-accent-400 text-xs">{ef.performance}%</td>
                                                <td className="py-2 px-2 text-amber-400 text-xs">{ef.quality_rate}%</td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{ef.mtbf_hours}h</td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{ef.mttr_hours}h</td>
                                                <td className="py-2 px-2 text-slate-300 text-xs">{ef.total_rolls}</td>
                                            </tr>
                                        ))}</tbody></table></div>
                                    </div>
                                )}

                                {/* === TRACEABILITY === */}
                                {prodSubTab === 'traceability' && (
                                    <div className="space-y-4">
                                        <h3 className="text-sm font-semibold text-white">🔍 Production Traceability (10 Batch Terakhir)</h3>
                                        {prodData.traceability?.map((batch: any, i: number) => (
                                            <div key={i} className="glass-card p-5 rounded-2xl space-y-3">
                                                <div className="flex flex-wrap justify-between items-start gap-2">
                                                    <div><p className="text-white font-bold">{batch.batch_id}</p><p className="text-xs text-slate-500">{batch.wo_number} · {batch.product} · {batch.machine} · {batch.date} · {batch.shift}</p></div>
                                                    <div className="text-xs text-slate-400">Operator: <span className="text-white">{batch.operator}</span> · QC: <span className="text-white">{batch.qc_inspector}</span></div>
                                                </div>
                                                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
                                                    {batch.rolls?.map((r: any, ri: number) => (
                                                        <div key={ri} className={`rounded-lg p-2 text-xs ${r.qc_status === 'Pass' ? 'bg-emerald-500/5 border border-emerald-500/10' : 'bg-rose-500/5 border border-rose-500/10'}`}>
                                                            <p className="font-mono text-white">{r.roll_id}</p>
                                                            <p className="text-slate-400">{r.length_m}m × {r.width_m}m · {r.weight_kg}kg</p>
                                                            <p className="text-slate-400">GSM: {r.gsm_actual}</p>
                                                            <StatusBadge status={r.qc_status} />
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="flex gap-2 text-xs text-slate-500">
                                                    <span>Raw Materials:</span>
                                                    {batch.raw_materials?.map((rm: any, rmi: number) => (
                                                        <span key={rmi} className="bg-white/[0.04] px-2 py-0.5 rounded text-slate-300">{rm.material} ({rm.lot}) — {rm.qty_kg}kg</span>
                                                    ))}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        )
                    })()}

                    {/* ==================== SALES ==================== */}
                    {activeTab === 'sales' && salesData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Sales & CRM</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Orders" value={salesData.summary?.total_orders} unit="" icon={ShoppingCartIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Revenue" value={(salesData.summary?.total_revenue / 1e9).toFixed(1)} unit="M" icon={BanknotesIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Delivered" value={salesData.summary?.delivered} unit="" icon={CheckCircleIcon} color="from-violet-500 to-purple-600" />
                                <KpiCard title="Pending" value={salesData.summary?.pending} unit="" icon={ClockIcon} color="from-amber-500 to-orange-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">📦 Sales Orders Terbaru</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead><tr className="border-b border-white/[0.06]">
                                            {['Order ID', 'Tanggal', 'Customer', 'Product', 'Qty', 'Total', 'Status'].map(h => <th key={h} className="text-left py-3 px-3 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                        </tr></thead>
                                        <tbody>
                                            {salesData.orders?.slice(0, 10).map((o: any) => (
                                                <tr key={o.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                    <td className="py-3 px-3 font-mono text-primary-400 text-xs">{o.id}</td>
                                                    <td className="py-3 px-3 text-slate-400 text-xs">{o.date}</td>
                                                    <td className="py-3 px-3 text-white">{o.customer}</td>
                                                    <td className="py-3 px-3 text-slate-300">{o.product}</td>
                                                    <td className="py-3 px-3 text-white">{o.quantity_tons} ton</td>
                                                    <td className="py-3 px-3 text-white font-medium">Rp {(o.total / 1e6).toFixed(0)}jt</td>
                                                    <td className="py-3 px-3"><StatusBadge status={o.status} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== QUALITY ==================== */}
                    {activeTab === 'quality' && qualData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Quality Control</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Inspeksi Hari Ini" value={qualData.inspections_today} unit="" icon={ShieldCheckIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Pass Rate" value={qualData.pass_rate} unit="%" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Open CAPA" value={qualData.open_capa} unit="" icon={ExclamationTriangleIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Defect Types" value={qualData.defect_categories?.length} unit="" icon={ClockIcon} color="from-rose-500 to-pink-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">🔍 Defect Categories</h3>
                                    <ResponsiveContainer width="100%" height={250}>
                                        <PieChart>
                                            <Pie data={qualData.defect_categories} dataKey="count" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4}>
                                                {qualData.defect_categories?.map((_: any, i: number) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                                            </Pie>
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {qualData.defect_categories?.map((d: any, i: number) => (
                                            <span key={i} className="flex items-center gap-1.5 text-[10px] text-slate-400"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />{d.name} ({d.count})</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📋 Inspeksi Terakhir</h3>
                                    <div className="space-y-3">
                                        {qualData.recent_inspections?.map((insp: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/[0.02]">
                                                <div><p className="text-sm text-white font-medium">{insp.product}</p><p className="text-[10px] text-slate-500">{insp.id} • {insp.date}</p></div>
                                                <StatusBadge status={insp.result} />
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== INVENTORY ==================== */}
                    {activeTab === 'inventory' && invData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Warehouse & Inventory</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Items" value={invData.summary?.total_items} unit="" icon={CubeIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Low Stock" value={invData.summary?.low_stock} unit="items" icon={ExclamationTriangleIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="Total Value" value={(invData.summary?.total_value / 1e6).toFixed(0)} unit="jt" icon={BanknotesIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Lokasi" value={3} unit="gudang" icon={BuildingStorefrontIcon} color="from-amber-500 to-orange-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">📦 Inventory Stock</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead><tr className="border-b border-white/[0.06]">
                                            {['Item', 'Category', 'Stock', 'Min Stock', 'Location', 'Status'].map(h => <th key={h} className="text-left py-3 px-3 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                        </tr></thead>
                                        <tbody>
                                            {invData.items?.map((item: any) => (
                                                <tr key={item.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                    <td className="py-3 px-3 text-white font-medium">{item.name}</td>
                                                    <td className="py-3 px-3 text-slate-400 text-xs">{item.category}</td>
                                                    <td className="py-3 px-3 text-white">{item.stock.toLocaleString()} {item.uom}</td>
                                                    <td className="py-3 px-3 text-slate-400">{item.min_stock.toLocaleString()}</td>
                                                    <td className="py-3 px-3 text-slate-400">{item.location}</td>
                                                    <td className="py-3 px-3"><StatusBadge status={item.status} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== HR ==================== */}
                    {activeTab === 'hr' && hrData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">HR & Payroll</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Karyawan" value={hrData.total_employees} unit="" icon={UsersIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Hadir Hari Ini" value={hrData.attendance_today?.present} unit="" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Tidak Hadir" value={hrData.attendance_today?.absent} unit="" icon={ExclamationTriangleIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="Cuti" value={hrData.attendance_today?.leave} unit="" icon={ClockIcon} color="from-amber-500 to-orange-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">👥 Distribusi Departemen</h3>
                                    <ResponsiveContainer width="100%" height={280}>
                                        <PieChart>
                                            <Pie data={hrData.departments} dataKey="count" nameKey="name" cx="50%" cy="50%" outerRadius={100} paddingAngle={2}>
                                                {hrData.departments?.map((d: any, i: number) => <Cell key={i} fill={d.color} />)}
                                            </Pie>
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">🕐 Shift Hari Ini</h3>
                                    <div className="space-y-4">
                                        {hrData.shifts?.map((s: any, i: number) => (
                                            <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-white font-semibold">{s.name}</span>
                                                    <span className="text-xs text-slate-400">{s.time}</span>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <div className="flex-1 bg-slate-800 rounded-full h-2"><div className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{ width: `${(s.workers / 70) * 100}%` }} /></div>
                                                    <span className="text-sm font-bold text-white">{s.workers}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== FINANCE ==================== */}
                    {activeTab === 'finance' && finData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Finance & Accounting</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Revenue YTD" value={finData.summary?.total_revenue} unit="B" icon={BanknotesIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Net Profit" value={finData.summary?.total_profit} unit="B" icon={ArrowTrendingUpIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Margin" value={finData.summary?.avg_margin} unit="%" icon={ChartBarIcon} color="from-violet-500 to-purple-600" />
                                <KpiCard title="AR Outstanding" value={finData.summary?.ar_outstanding} unit="B" icon={ClockIcon} color="from-amber-500 to-orange-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">💰 Revenue vs Profit (Miliar Rp)</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <BarChart data={finData.monthly}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                        <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 11 }} />
                                        <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                        <Bar dataKey="revenue" fill="#6366f1" name="Revenue" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="gross_profit" fill="#14b8a6" name="Gross Profit" radius={[4, 4, 0, 0]} />
                                        <Bar dataKey="net_profit" fill="#f59e0b" name="Net Profit" radius={[4, 4, 0, 0]} />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    {/* ==================== PURCHASING ==================== */}
                    {activeTab === 'purchasing' && purchData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Purchasing</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total PO" value={purchData.summary?.total_po} unit="" icon={ClipboardDocumentCheckIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Total Spend" value={(purchData.summary?.total_amount / 1e6).toFixed(0)} unit="jt" icon={BanknotesIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Pending" value={purchData.summary?.pending_approval} unit="" icon={ClockIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Received" value={purchData.summary?.received} unit="" icon={CheckCircleIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📋 Purchase Orders</h3>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead><tr className="border-b border-white/[0.06]">
                                                {['PO ID', 'Supplier', 'Category', 'Amount', 'Status'].map(h => <th key={h} className="text-left py-3 px-3 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                            </tr></thead>
                                            <tbody>
                                                {purchData.purchase_orders?.map((po: any) => (
                                                    <tr key={po.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                        <td className="py-3 px-3 font-mono text-primary-400 text-xs">{po.id}</td>
                                                        <td className="py-3 px-3 text-white">{po.supplier}</td>
                                                        <td className="py-3 px-3 text-slate-400 text-xs">{po.category}</td>
                                                        <td className="py-3 px-3 text-white">Rp {(po.total_amount / 1e6).toFixed(0)}jt</td>
                                                        <td className="py-3 px-3"><StatusBadge status={po.status} /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">💰 Spend by Category</h3>
                                    <ResponsiveContainer width="100%" height={250}>
                                        <PieChart>
                                            <Pie data={purchData.spend_by_category} dataKey="amount" nameKey="category" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4}>
                                                {purchData.spend_by_category?.map((s: any, i: number) => <Cell key={i} fill={s.color} />)}
                                            </Pie>
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} formatter={(v: any) => `Rp ${(v / 1e6).toFixed(0)}jt`} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="mt-4 space-y-2">
                                        {purchData.top_suppliers?.map((s: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-white/[0.02]">
                                                <span className="text-sm text-white">{s.name}</span>
                                                <div className="flex items-center gap-2">
                                                    <div className="flex items-center gap-0.5">
                                                        <StarIcon className="w-3 h-3 text-amber-400" />
                                                        <span className="text-xs text-amber-400">{s.rating}</span>
                                                    </div>
                                                    <span className="text-xs text-slate-400">{s.orders} PO</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== MRP ==================== */}
                    {activeTab === 'mrp' && mrpData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Material Requirements Planning</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Materials" value={mrpData.summary?.total_materials} unit="" icon={CalculatorIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Shortages" value={mrpData.summary?.shortages} unit="items" icon={ExclamationTriangleIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="Sufficient" value={mrpData.summary?.sufficient} unit="items" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="PO Needed" value={mrpData.summary?.total_po_needed} unit="" icon={ClipboardDocumentCheckIcon} color="from-amber-500 to-orange-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                                <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📊 Material Requirements</h3>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead><tr className="border-b border-white/[0.06]">
                                                {['Material', 'Required', 'On Hand', 'On Order', 'Shortage', 'Action', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                            </tr></thead>
                                            <tbody>
                                                {mrpData.requirements?.map((r: any) => (
                                                    <tr key={r.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                        <td className="py-3 px-2 text-white text-xs">{r.material}</td>
                                                        <td className="py-3 px-2 text-white">{r.required_qty.toLocaleString()}</td>
                                                        <td className="py-3 px-2 text-slate-400">{r.on_hand.toLocaleString()}</td>
                                                        <td className="py-3 px-2 text-slate-400">{r.on_order.toLocaleString()}</td>
                                                        <td className={`py-3 px-2 font-medium ${r.shortage > 0 ? 'text-rose-400' : 'text-emerald-400'}`}>{r.shortage.toLocaleString()}</td>
                                                        <td className="py-3 px-2 text-xs text-primary-400">{r.suggested_action}</td>
                                                        <td className="py-3 px-2"><StatusBadge status={r.status} /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📈 Demand Forecast (ton)</h3>
                                    <ResponsiveContainer width="100%" height={280}>
                                        <BarChart data={mrpData.demand_forecast}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                            <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 11 }} />
                                            <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                            <Bar dataKey="demand" fill="#6366f1" name="Demand" radius={[4, 4, 0, 0]} />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== MAINTENANCE ==================== */}
                    {activeTab === 'maintenance' && maintData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Asset Maintenance</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Scheduled" value={maintData.summary?.total_scheduled} unit="" icon={WrenchScrewdriverIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Completed" value={maintData.summary?.completed} unit="" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Overdue" value={maintData.summary?.overdue} unit="" icon={ExclamationTriangleIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="PM Compliance" value={maintData.summary?.pm_compliance} unit="%" icon={ShieldCheckIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">🔧 Maintenance Schedule</h3>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead><tr className="border-b border-white/[0.06]">
                                                {['ID', 'Machine', 'Type', 'Date', 'Priority', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                            </tr></thead>
                                            <tbody>
                                                {maintData.schedules?.map((s: any) => (
                                                    <tr key={s.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                        <td className="py-3 px-2 font-mono text-primary-400 text-xs">{s.id}</td>
                                                        <td className="py-3 px-2 text-white">{s.machine}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{s.type}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{s.scheduled_date}</td>
                                                        <td className="py-3 px-2"><StatusBadge status={s.priority} /></td>
                                                        <td className="py-3 px-2"><StatusBadge status={s.status} /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">💰 Maintenance Cost (juta Rp)</h3>
                                    <ResponsiveContainer width="100%" height={280}>
                                        <BarChart data={maintData.cost_monthly}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                            <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 11 }} />
                                            <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                            <Bar dataKey="preventive" fill="#6366f1" name="Preventive" radius={[2, 2, 0, 0]} stackId="a" />
                                            <Bar dataKey="corrective" fill="#ef4444" name="Corrective" radius={[2, 2, 0, 0]} stackId="a" />
                                            <Bar dataKey="spare_parts" fill="#f59e0b" name="Spare Parts" radius={[2, 2, 0, 0]} stackId="a" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                    <div className="grid grid-cols-3 gap-3 mt-4">
                                        <div className="p-3 rounded-xl bg-white/[0.02] text-center">
                                            <p className="text-lg font-bold text-white">{maintData.summary?.mtbf_hours}</p>
                                            <p className="text-[10px] text-slate-500 uppercase">MTBF (hrs)</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-white/[0.02] text-center">
                                            <p className="text-lg font-bold text-white">{maintData.summary?.mttr_hours}</p>
                                            <p className="text-[10px] text-slate-500 uppercase">MTTR (hrs)</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-white/[0.02] text-center">
                                            <p className="text-lg font-bold text-white">{maintData.summary?.in_progress}</p>
                                            <p className="text-[10px] text-slate-500 uppercase">In Progress</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== SHIPPING ==================== */}
                    {activeTab === 'shipping' && shipData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Shipping & Logistics</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Shipments" value={shipData.summary?.total_shipments} unit="" icon={TruckIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Delivered" value={shipData.summary?.delivered} unit="" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="In Transit" value={shipData.summary?.in_transit} unit="" icon={ClockIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="On-Time Rate" value={shipData.summary?.on_time_rate} unit="%" icon={ArrowTrendingUpIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                                <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">🚚 Delivery Orders</h3>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead><tr className="border-b border-white/[0.06]">
                                                {['DO ID', 'Customer', 'Destination', 'Carrier', 'Weight', 'ETA', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                            </tr></thead>
                                            <tbody>
                                                {shipData.deliveries?.slice(0, 10).map((d: any) => (
                                                    <tr key={d.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                        <td className="py-3 px-2 font-mono text-primary-400 text-xs">{d.id}</td>
                                                        <td className="py-3 px-2 text-white text-xs">{d.customer}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{d.destination}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{d.carrier}</td>
                                                        <td className="py-3 px-2 text-white">{d.weight_kg.toLocaleString()} kg</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{d.eta}</td>
                                                        <td className="py-3 px-2"><StatusBadge status={d.status} /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📍 Shipments by Destination</h3>
                                    <div className="space-y-3">
                                        {shipData.by_destination?.map((d: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between">
                                                <span className="text-sm text-white">{d.city}</span>
                                                <div className="flex items-center gap-2 flex-1 ml-4">
                                                    <div className="flex-1 bg-slate-800 rounded-full h-2">
                                                        <div className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{ width: `${(d.count / 30) * 100}%` }} />
                                                    </div>
                                                    <span className="text-xs text-slate-400 w-8 text-right">{d.count}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="mt-6 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                                        <p className="text-xs text-slate-500 mb-1">Avg Delivery Time</p>
                                        <p className="text-2xl font-bold text-white">{shipData.summary?.avg_delivery_days} <span className="text-sm text-slate-500">hari</span></p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== R&D ==================== */}
                    {activeTab === 'rnd' && rndData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Research & Development</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Projects" value={rndData.summary?.total_projects} unit="" icon={BeakerIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="On Track" value={rndData.summary?.on_track} unit="" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Delayed" value={rndData.summary?.delayed} unit="" icon={ExclamationTriangleIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="Experiments" value={rndData.summary?.total_experiments} unit="" icon={BeakerIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">🔬 R&D Projects</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead><tr className="border-b border-white/[0.06]">
                                            {['ID', 'Project', 'Category', 'Phase', 'Lead', 'Progress', 'Budget', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                        </tr></thead>
                                        <tbody>
                                            {rndData.projects?.map((p: any) => (
                                                <tr key={p.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                    <td className="py-3 px-2 font-mono text-primary-400 text-xs">{p.id}</td>
                                                    <td className="py-3 px-2 text-white text-xs">{p.name}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{p.category}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{p.phase}</td>
                                                    <td className="py-3 px-2 text-slate-300 text-xs">{p.lead}</td>
                                                    <td className="py-3 px-2"><div className="flex items-center gap-2"><div className="flex-1 bg-slate-800 rounded-full h-1.5"><div className="h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{ width: `${p.progress}%` }} /></div><span className="text-xs text-slate-400">{p.progress}%</span></div></td>
                                                    <td className="py-3 px-2 text-white text-xs">Rp {(p.budget / 1e6).toFixed(0)}jt</td>
                                                    <td className="py-3 px-2"><StatusBadge status={p.status} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📊 Projects by Phase</h3>
                                    <ResponsiveContainer width="100%" height={250}>
                                        <PieChart>
                                            <Pie data={rndData.by_phase} dataKey="count" nameKey="phase" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4}>
                                                {rndData.by_phase?.map((p: any, i: number) => <Cell key={i} fill={p.color} />)}
                                            </Pie>
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {rndData.by_phase?.map((p: any, i: number) => (
                                            <span key={i} className="flex items-center gap-1.5 text-[10px] text-slate-400"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />{p.phase} ({p.count})</span>
                                        ))}
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">💡 Budget Summary</h3>
                                    <div className="space-y-4">
                                        <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                                            <p className="text-xs text-slate-500 mb-1">Total Budget Allocated</p>
                                            <p className="text-2xl font-bold text-white">Rp {((rndData.summary?.total_budget || 0) / 1e6).toFixed(0)} <span className="text-sm text-slate-500">juta</span></p>
                                        </div>
                                        {rndData.projects?.slice(0, 4).map((p: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between">
                                                <span className="text-xs text-white truncate flex-1">{p.name}</span>
                                                <div className="flex items-center gap-2 ml-2">
                                                    <div className="w-20 bg-slate-800 rounded-full h-1.5">
                                                        <div className="h-1.5 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{ width: `${(p.spent / p.budget) * 100}%` }} />
                                                    </div>
                                                    <span className="text-[10px] text-slate-400 w-8 text-right">{((p.spent / p.budget) * 100).toFixed(0)}%</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== BOM ==================== */}
                    {activeTab === 'bom' && bomData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Bill of Materials</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total BOM" value={bomData.summary?.total_bom} unit="" icon={ClipboardDocumentListIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Active" value={bomData.summary?.active} unit="" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Avg Cost/Ton" value={`Rp ${((bomData.summary?.avg_cost_per_ton || 0) / 1000).toFixed(0)}K`} unit="" icon={BanknotesIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Materials Used" value={bomData.summary?.total_materials_used} unit="" icon={CubeIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">📋 BOM List</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead><tr className="border-b border-white/[0.06]">
                                            {['BOM ID', 'Product', 'Code', 'Revision', 'Materials', 'Cost/Ton', 'Updated', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                        </tr></thead>
                                        <tbody>
                                            {bomData.bom_list?.map((b: any) => (
                                                <tr key={b.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                    <td className="py-3 px-2 font-mono text-primary-400 text-xs">{b.id}</td>
                                                    <td className="py-3 px-2 text-white text-xs">{b.product}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{b.code}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{b.revision}</td>
                                                    <td className="py-3 px-2 text-white">{b.total_material_count}</td>
                                                    <td className="py-3 px-2 text-white">Rp {b.total_cost_per_ton?.toLocaleString()}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{b.last_updated}</td>
                                                    <td className="py-3 px-2"><StatusBadge status={b.status} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== OEE ==================== */}
                    {activeTab === 'oee' && oeeData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">OEE Monitoring</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Overall OEE" value={oeeData.overall_oee} unit="%" icon={ChartBarIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Total Downtime" value={oeeData.total_downtime_minutes} unit="min" icon={ClockIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="Machines" value={oeeData.machines?.length} unit="" icon={CogIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Target OEE" value={85} unit="%" icon={ArrowTrendingUpIcon} color="from-amber-500 to-orange-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">📈 OEE Trend (30 Hari)</h3>
                                <ResponsiveContainer width="100%" height={300}>
                                    <AreaChart data={oeeData.oee_trend}>
                                        <defs>
                                            <linearGradient id="oeeGrad" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                        <XAxis dataKey="date" stroke="#475569" tick={{ fontSize: 10 }} interval={2} />
                                        <YAxis stroke="#475569" tick={{ fontSize: 11 }} domain={[60, 100]} />
                                        <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                        <Area type="monotone" dataKey="oee" stroke="#6366f1" fill="url(#oeeGrad)" strokeWidth={2} name="OEE %" />
                                        <Line type="monotone" dataKey="target" stroke="#ef4444" strokeWidth={1} strokeDasharray="5 5" name="Target" dot={false} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">⏱️ Downtime Reasons</h3>
                                    <div className="space-y-3">
                                        {oeeData.downtime_reasons?.map((d: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between">
                                                <span className="text-sm text-white flex-1">{d.reason}</span>
                                                <div className="flex items-center gap-2 flex-1">
                                                    <div className="flex-1 bg-slate-800 rounded-full h-2">
                                                        <div className="h-2 rounded-full bg-gradient-to-r from-rose-500 to-amber-500" style={{ width: `${(d.minutes / 240) * 100}%` }} />
                                                    </div>
                                                    <span className="text-xs text-slate-400 w-16 text-right">{d.minutes} min</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">🔄 OEE per Shift</h3>
                                    <div className="space-y-4">
                                        {oeeData.shift_comparison?.map((s: any, i: number) => (
                                            <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-white font-medium">{s.shift}</span>
                                                    <span className={`text-lg font-bold ${s.oee >= 85 ? 'text-emerald-400' : 'text-amber-400'}`}>{s.oee}%</span>
                                                </div>
                                                <div className="bg-slate-800 rounded-full h-2">
                                                    <div className={`h-2 rounded-full ${s.oee >= 85 ? 'bg-emerald-500' : 'bg-amber-500'}`} style={{ width: `${s.oee}%` }} />
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== WASTE ==================== */}
                    {activeTab === 'waste' && wasteData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Waste Management</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Waste" value={wasteData.summary?.total_waste} unit="ton" icon={TrashIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="Waste Rate" value={wasteData.summary?.waste_rate} unit="%" trend={`Target: ${wasteData.summary?.target_rate}%`} trendUp={wasteData.summary?.waste_rate <= wasteData.summary?.target_rate} icon={ChartBarIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Recycled" value={wasteData.summary?.recycled_pct} unit="%" icon={ArrowPathIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Recovery Value" value={`Rp ${((wasteData.summary?.recovery_value || 0) / 1e6).toFixed(0)}`} unit="jt" icon={BanknotesIcon} color="from-blue-500 to-indigo-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">♻️ Waste Records</h3>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead><tr className="border-b border-white/[0.06]">
                                                {['Type', 'Category', 'Qty (ton)', 'Disposal', 'Recovery'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                            </tr></thead>
                                            <tbody>
                                                {wasteData.records?.map((r: any) => (
                                                    <tr key={r.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                        <td className="py-3 px-2 text-white text-xs">{r.type}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{r.category}</td>
                                                        <td className="py-3 px-2 text-white">{r.qty_tons}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{r.disposal_method}</td>
                                                        <td className="py-3 px-2 text-emerald-400">{r.value_recovery > 0 ? `Rp ${(r.value_recovery / 1e6).toFixed(0)}jt` : '-'}</td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📊 Waste Trend (6 Bulan)</h3>
                                    <ResponsiveContainer width="100%" height={280}>
                                        <BarChart data={wasteData.monthly}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                                            <XAxis dataKey="month" stroke="#475569" tick={{ fontSize: 11 }} />
                                            <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                            <Bar dataKey="recycled" fill="#10b981" name="Recycled" radius={[2, 2, 0, 0]} stackId="a" />
                                            <Bar dataKey="disposed" fill="#ef4444" name="Disposed" radius={[2, 2, 0, 0]} stackId="a" />
                                        </BarChart>
                                    </ResponsiveContainer>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== PACKING ==================== */}
                    {activeTab === 'packing' && packData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Packing List & WIP</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Packing Lists" value={packData.summary?.total_packing_lists} unit="" icon={CubeIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Rolls Today" value={packData.summary?.total_rolls_today} unit="" icon={ClipboardDocumentListIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="WIP Items" value={packData.summary?.wip_count} unit="" icon={CogIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="WIP Weight" value={packData.summary?.total_wip_kg?.toLocaleString()} unit="kg" icon={ChartBarIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">📦 Packing Lists</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead><tr className="border-b border-white/[0.06]">
                                            {['PL ID', 'WO', 'Product', 'Machine', 'Rolls', 'Weight', 'Shift', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                        </tr></thead>
                                        <tbody>
                                            {packData.packing_lists?.map((pl: any) => (
                                                <tr key={pl.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                    <td className="py-3 px-2 font-mono text-primary-400 text-xs">{pl.id}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{pl.work_order}</td>
                                                    <td className="py-3 px-2 text-white text-xs">{pl.product}</td>
                                                    <td className="py-3 px-2 text-slate-400">{pl.machine}</td>
                                                    <td className="py-3 px-2 text-white">{pl.total_rolls}</td>
                                                    <td className="py-3 px-2 text-white">{pl.total_weight_kg?.toLocaleString()} kg</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{pl.shift}</td>
                                                    <td className="py-3 px-2"><StatusBadge status={pl.status} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">🔄 Work In Progress (WIP)</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                    {packData.wip_items?.map((w: any, i: number) => (
                                        <div key={i} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                                            <div className="flex justify-between items-center mb-2">
                                                <span className="text-sm font-bold text-white">{w.machine}</span>
                                                <span className="text-xs text-slate-400">Start: {w.start_time}</span>
                                            </div>
                                            <p className="text-xs text-slate-400 mb-2">{w.product} • {w.qty_kg} kg</p>
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 bg-slate-800 rounded-full h-2">
                                                    <div className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{ width: `${w.completion_pct}%` }} />
                                                </div>
                                                <span className="text-xs font-bold text-white">{w.completion_pct}%</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== APPROVAL ==================== */}
                    {activeTab === 'approval' && approvalData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Approval Workflow</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total" value={approvalData.summary?.total} unit="" icon={CheckCircleIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Pending" value={approvalData.summary?.pending} unit="" icon={ClockIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Approved" value={approvalData.summary?.approved_today} unit="" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Avg Time" value={approvalData.summary?.avg_approval_time} unit="" icon={ClockIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">✅ Approval Queue</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead><tr className="border-b border-white/[0.06]">
                                            {['ID', 'Type', 'Requestor', 'Description', 'Approver', 'Priority', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                        </tr></thead>
                                        <tbody>
                                            {approvalData.workflows?.map((w: any) => (
                                                <tr key={w.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                    <td className="py-3 px-2 font-mono text-primary-400 text-xs">{w.id}</td>
                                                    <td className="py-3 px-2 text-white text-xs">{w.type}</td>
                                                    <td className="py-3 px-2 text-slate-300 text-xs">{w.requestor}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{w.description}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{w.current_approver}</td>
                                                    <td className="py-3 px-2"><StatusBadge status={w.priority} /></td>
                                                    <td className="py-3 px-2"><StatusBadge status={w.status} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== DOCUMENTS ==================== */}
                    {activeTab === 'documents' && docData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Document Management</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Documents" value={docData.summary?.total_documents} unit="" icon={DocumentTextIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Active" value={docData.summary?.active} unit="" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Under Review" value={docData.summary?.under_review} unit="" icon={ClockIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="SOP Count" value={docData.summary?.by_type?.SOP} unit="" icon={DocumentTextIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">📄 Controlled Documents</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead><tr className="border-b border-white/[0.06]">
                                            {['Doc ID', 'Name', 'Type', 'Department', 'Version', 'Approved By', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                        </tr></thead>
                                        <tbody>
                                            {docData.documents?.map((d: any) => (
                                                <tr key={d.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                    <td className="py-3 px-2 font-mono text-primary-400 text-xs">{d.id}</td>
                                                    <td className="py-3 px-2 text-white text-xs">{d.name}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{d.type}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{d.department}</td>
                                                    <td className="py-3 px-2 text-white">{d.version}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{d.approved_by}</td>
                                                    <td className="py-3 px-2"><StatusBadge status={d.status} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== REPORTS ==================== */}
                    {activeTab === 'reports' && reportData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Reports & Analytics</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Reports" value={reportData.summary?.total_reports} unit="" icon={DocumentChartBarIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Categories" value={reportData.summary?.categories} unit="" icon={ChartBarIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Generated Today" value={reportData.summary?.generated_today} unit="" icon={CheckCircleIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Scheduled" value={reportData.summary?.scheduled} unit="" icon={ClockIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                                <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📊 Available Reports</h3>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead><tr className="border-b border-white/[0.06]">
                                                {['Report', 'Category', 'Frequency', 'Last Generated', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                            </tr></thead>
                                            <tbody>
                                                {reportData.reports?.map((r: any) => (
                                                    <tr key={r.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                        <td className="py-3 px-2 text-white text-xs">{r.name}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{r.category}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{r.frequency}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{r.last_generated}</td>
                                                        <td className="py-3 px-2"><StatusBadge status={r.status === 'ready' ? 'completed' : 'in_progress'} /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📥 Recent Exports</h3>
                                    <div className="space-y-3">
                                        {reportData.recent_exports?.map((e: any, i: number) => (
                                            <div key={i} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                                                <p className="text-xs text-white font-medium truncate">{e.name}</p>
                                                <div className="flex justify-between mt-1">
                                                    <span className="text-[10px] text-slate-500">{e.size} • {e.user}</span>
                                                    <span className="text-[10px] text-slate-500">{e.date}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== AI CHAT ==================== */}
                    {activeTab === 'ai' && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">🤖 AI Assistant</h2>
                            <div className="glass-card rounded-2xl overflow-hidden" style={{ height: 'calc(100vh - 180px)' }}>
                                <div className="flex flex-col h-full">
                                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                                        {aiMessages.map((msg, i) => (
                                            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                                <div className={`max-w-[80%] p-4 rounded-2xl ${msg.role === 'user'
                                                    ? 'bg-primary-500/20 border border-primary-500/30 text-white'
                                                    : 'bg-white/[0.04] border border-white/[0.08] text-slate-300'
                                                    }`}>
                                                    {msg.role === 'assistant' && <div className="flex items-center gap-2 mb-2"><SparklesIcon className="w-4 h-4 text-primary-400" /><span className="text-xs font-semibold text-primary-400">AI Assistant</span></div>}
                                                    <p className="text-sm leading-relaxed">{msg.content}</p>
                                                </div>
                                            </div>
                                        ))}
                                        {aiLoading && (
                                            <div className="flex justify-start">
                                                <div className="bg-white/[0.04] border border-white/[0.08] p-4 rounded-2xl">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" />
                                                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
                                                        <div className="w-2 h-2 bg-primary-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                    <div className="border-t border-white/[0.06] p-4">
                                        <div className="flex gap-2">
                                            <input
                                                type="text"
                                                value={aiInput}
                                                onChange={e => setAiInput(e.target.value)}
                                                onKeyDown={e => e.key === 'Enter' && sendAiMessage()}
                                                placeholder="Tanyakan sesuatu tentang ERP..."
                                                className="flex-1 bg-white/[0.04] border border-white/[0.08] rounded-xl px-4 py-3 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary-500/50 transition-colors"
                                            />
                                            <button onClick={sendAiMessage} className="px-4 py-3 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white hover:opacity-90 transition-opacity">
                                                <PaperAirplaneIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                        <div className="flex flex-wrap gap-2 mt-3">
                                            {['Laporan OEE', 'Revenue bulan ini', 'Material reorder', 'Jadwal maintenance', 'Analisis quality'].map(s => (
                                                <button key={s} onClick={() => { setAiInput(s); }} className="text-[10px] px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors">{s}</button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== PRODUCTS ==================== */}
                    {activeTab === 'products' && prodMasterData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Product Master Data</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Products" value={prodMasterData.summary?.total_products} unit="" icon={SwatchIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Active" value={prodMasterData.summary?.active} unit="" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Categories" value={prodMasterData.summary?.categories} unit="" icon={CubeIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Total Stock" value={`${(prodMasterData.summary?.total_stock_kg / 1000).toFixed(0)}`} unit="ton" icon={ArchiveBoxIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <h3 className="text-sm font-semibold text-white mb-4">🏭 Product Catalog</h3>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-sm">
                                        <thead><tr className="border-b border-white/[0.06]">
                                            {['Code', 'Product Name', 'Category', 'GSM', 'Width', 'Color', 'Price/Kg', 'Stock', 'Lead Time', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                        </tr></thead>
                                        <tbody>
                                            {prodMasterData.products?.map((p: any) => (
                                                <tr key={p.code} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                    <td className="py-3 px-2 font-mono text-primary-400 text-xs">{p.code}</td>
                                                    <td className="py-3 px-2 text-white text-xs">{p.name}</td>
                                                    <td className="py-3 px-2 text-slate-400 text-xs">{p.category}</td>
                                                    <td className="py-3 px-2 text-white">{p.gsm}</td>
                                                    <td className="py-3 px-2 text-slate-400">{p.width_cm} cm</td>
                                                    <td className="py-3 px-2 text-slate-400">{p.color}</td>
                                                    <td className="py-3 px-2 text-white">Rp {p.price_per_kg?.toLocaleString()}</td>
                                                    <td className="py-3 px-2 text-white">{p.stock_kg?.toLocaleString()} kg</td>
                                                    <td className="py-3 px-2 text-slate-400">{p.lead_time_days}d</td>
                                                    <td className="py-3 px-2"><StatusBadge status={p.status} /></td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== MATERIALS ==================== */}
                    {activeTab === 'materials' && matData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Raw Material Stock</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Materials" value={matData.summary?.total_materials} unit="" icon={ArchiveBoxIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Low Stock" value={matData.summary?.low_stock} unit="items" icon={ExclamationTriangleIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="Categories" value={matData.summary?.categories} unit="" icon={CubeIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Total Value" value={`Rp ${((matData.summary?.total_value || 0) / 1e9).toFixed(1)}`} unit="M" icon={BanknotesIcon} color="from-amber-500 to-orange-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                                <div className="lg:col-span-3 glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📦 Material Inventory</h3>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead><tr className="border-b border-white/[0.06]">
                                                {['Code', 'Material', 'Category', 'Stock', 'Min', 'UOM', 'Location', 'Supplier', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                            </tr></thead>
                                            <tbody>
                                                {matData.materials?.map((m: any) => (
                                                    <tr key={m.code} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                        <td className="py-3 px-2 font-mono text-primary-400 text-xs">{m.code}</td>
                                                        <td className="py-3 px-2 text-white text-xs">{m.name}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{m.category}</td>
                                                        <td className="py-3 px-2 text-white">{m.stock_qty?.toLocaleString()}</td>
                                                        <td className="py-3 px-2 text-slate-400">{m.min_stock?.toLocaleString()}</td>
                                                        <td className="py-3 px-2 text-slate-400">{m.uom}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{m.location}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{m.supplier}</td>
                                                        <td className="py-3 px-2"><StatusBadge status={m.status} /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📊 By Category</h3>
                                    <ResponsiveContainer width="100%" height={200}>
                                        <PieChart>
                                            <Pie data={matData.by_category} dataKey="count" nameKey="category" cx="50%" cy="50%" innerRadius={50} outerRadius={75} paddingAngle={4}>
                                                {matData.by_category?.map((c: any, i: number) => <Cell key={i} fill={c.color} />)}
                                            </Pie>
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="space-y-2 mt-2">
                                        {matData.by_category?.map((c: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between text-xs">
                                                <span className="flex items-center gap-1.5 text-slate-400"><span className="w-2 h-2 rounded-full" style={{ backgroundColor: c.color }} />{c.category}</span>
                                                <span className="text-white font-medium">{c.count}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== RETURNS ==================== */}
                    {activeTab === 'returns' && returnData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">Customer Returns & Claims</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total Returns" value={returnData.summary?.total_returns} unit="" icon={ArrowUturnLeftIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="Pending" value={returnData.summary?.pending} unit="" icon={ClockIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Completed" value={returnData.summary?.completed} unit="" icon={CheckCircleIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Total Value" value={`Rp ${((returnData.summary?.total_value || 0) / 1e6).toFixed(0)}`} unit="jt" icon={BanknotesIcon} color="from-blue-500 to-indigo-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                                <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">🔄 Return Orders</h3>
                                    <div className="overflow-x-auto">
                                        <table className="w-full text-sm">
                                            <thead><tr className="border-b border-white/[0.06]">
                                                {['RET ID', 'Customer', 'Product', 'Qty (kg)', 'Reason', 'Resolution', 'Status'].map(h => <th key={h} className="text-left py-3 px-2 text-xs text-slate-500 font-medium uppercase tracking-wider">{h}</th>)}
                                            </tr></thead>
                                            <tbody>
                                                {returnData.returns?.map((r: any) => (
                                                    <tr key={r.id} className="border-b border-white/[0.03] hover:bg-white/[0.02]">
                                                        <td className="py-3 px-2 font-mono text-primary-400 text-xs">{r.id}</td>
                                                        <td className="py-3 px-2 text-white text-xs">{r.customer}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{r.product}</td>
                                                        <td className="py-3 px-2 text-white">{r.qty_kg?.toLocaleString()}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{r.reason}</td>
                                                        <td className="py-3 px-2 text-slate-400 text-xs">{r.resolution}</td>
                                                        <td className="py-3 px-2"><StatusBadge status={r.status} /></td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">📊 Return Reasons</h3>
                                    <ResponsiveContainer width="100%" height={220}>
                                        <PieChart>
                                            <Pie data={returnData.by_reason} dataKey="count" nameKey="reason" cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4}>
                                                {returnData.by_reason?.map((r: any, i: number) => <Cell key={i} fill={r.color} />)}
                                            </Pie>
                                            <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '12px', fontSize: 12 }} />
                                        </PieChart>
                                    </ResponsiveContainer>
                                    <div className="mt-4 p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                                        <p className="text-xs text-slate-500 mb-1">Top Return Reason</p>
                                        <p className="text-sm font-bold text-white">{returnData.summary?.top_reason}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== TV DISPLAY ==================== */}
                    {activeTab === 'tv' && tvData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">📺 Production TV Display</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Overall OEE" value={tvData.overall_oee} unit="%" icon={ChartBarIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Running" value={`${tvData.running_count}/${tvData.total_machines}`} unit="" icon={CogIcon} color="from-emerald-500 to-teal-600" />
                                <KpiCard title="Today Target" value={tvData.production_today?.target_tons} unit="ton" icon={ArrowTrendingUpIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Today Actual" value={tvData.production_today?.actual_tons} unit="ton" icon={ChartBarIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                                <div className="lg:col-span-2 glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">⚙️ Machine Status</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        {tvData.machines?.map((m: any, i: number) => (
                                            <div key={i} className={`p-4 rounded-xl border ${m.status === 'running' ? 'bg-emerald-500/5 border-emerald-500/20' : m.status === 'maintenance' ? 'bg-rose-500/5 border-rose-500/20' : 'bg-amber-500/5 border-amber-500/20'}`}>
                                                <div className="flex justify-between items-center mb-2">
                                                    <span className="text-white font-bold">{m.name}</span>
                                                    <StatusBadge status={m.status} />
                                                </div>
                                                <p className="text-xs text-slate-400 mb-2">{m.product || '-'}</p>
                                                <div className="flex justify-between text-xs">
                                                    <span className="text-slate-500">OEE: <span className={`font-bold ${m.oee >= 85 ? 'text-emerald-400' : 'text-amber-400'}`}>{m.oee}%</span></span>
                                                    <span className="text-slate-500">Speed: <span className="text-white">{m.speed} m/min</span></span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <div className="glass-card p-6 rounded-2xl">
                                        <h3 className="text-sm font-semibold text-white mb-3">📅 Shift Info</h3>
                                        <div className="space-y-2">
                                            <div className="flex justify-between"><span className="text-xs text-slate-500">Current</span><span className="text-sm text-white font-bold">{tvData.shift_info?.current_shift}</span></div>
                                            <div className="flex justify-between"><span className="text-xs text-slate-500">Supervisor</span><span className="text-sm text-white">{tvData.shift_info?.supervisor}</span></div>
                                            <div className="flex justify-between"><span className="text-xs text-slate-500">Start</span><span className="text-sm text-white">{tvData.shift_info?.start_time}</span></div>
                                        </div>
                                    </div>
                                    <div className="glass-card p-6 rounded-2xl">
                                        <h3 className="text-sm font-semibold text-white mb-3">⚠️ Live Alerts</h3>
                                        <div className="space-y-2">
                                            {tvData.alerts?.map((a: any, i: number) => (
                                                <div key={i} className={`p-3 rounded-lg text-xs ${a.type === 'warning' ? 'bg-amber-500/10 text-amber-300' : a.type === 'success' ? 'bg-emerald-500/10 text-emerald-300' : 'bg-blue-500/10 text-blue-300'}`}>
                                                    <p>{a.message}</p>
                                                    <p className="text-[10px] opacity-60 mt-1">{a.time}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== NOTIFICATIONS ==================== */}
                    {activeTab === 'notifications' && notifData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">🔔 Notifications</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                <KpiCard title="Total" value={notifData.summary?.total} unit="" icon={BellIcon} color="from-blue-500 to-indigo-600" />
                                <KpiCard title="Unread" value={notifData.summary?.unread} unit="" icon={InboxStackIcon} color="from-rose-500 to-pink-600" />
                                <KpiCard title="Alerts" value={notifData.summary?.alerts} unit="" icon={ExclamationTriangleIcon} color="from-amber-500 to-orange-600" />
                                <KpiCard title="Warnings" value={notifData.summary?.warnings} unit="" icon={ExclamationTriangleIcon} color="from-violet-500 to-purple-600" />
                            </div>
                            <div className="glass-card p-6 rounded-2xl">
                                <div className="space-y-3">
                                    {notifData.notifications?.map((n: any) => (
                                        <div key={n.id} className={`p-4 rounded-xl border transition-colors ${!n.read ? 'bg-white/[0.03] border-primary-500/20' : 'bg-white/[0.01] border-white/[0.04]'}`}>
                                            <div className="flex items-start gap-3">
                                                <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${n.type === 'alert' ? 'bg-rose-500' : n.type === 'warning' ? 'bg-amber-500' : n.type === 'success' ? 'bg-emerald-500' : 'bg-blue-500'}`} />
                                                <div className="flex-1">
                                                    <div className="flex justify-between items-start">
                                                        <h4 className="text-sm font-semibold text-white">{n.title}</h4>
                                                        <div className="flex items-center gap-2">
                                                            <span className="text-[10px] text-slate-500 uppercase px-2 py-0.5 bg-white/[0.04] rounded">{n.module}</span>
                                                            {!n.read && <span className="w-2 h-2 rounded-full bg-primary-400" />}
                                                        </div>
                                                    </div>
                                                    <p className="text-xs text-slate-400 mt-1">{n.message}</p>
                                                    <p className="text-[10px] text-slate-600 mt-1">{n.timestamp}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== SETTINGS ==================== */}
                    {activeTab === 'settings' && settingsData && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">⚙️ System Settings</h2>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">🏢 Company Info</h3>
                                    <div className="space-y-3">
                                        {Object.entries(settingsData.company || {}).map(([key, val]) => (
                                            <div key={key} className="flex justify-between items-center py-2 border-b border-white/[0.04]">
                                                <span className="text-xs text-slate-500 uppercase">{key.replace('_', ' ')}</span>
                                                <span className="text-sm text-white text-right max-w-[60%]">{val as string}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">💻 System Info</h3>
                                    <div className="space-y-3">
                                        {Object.entries(settingsData.system || {}).map(([key, val]) => (
                                            <div key={key} className="flex justify-between items-center py-2 border-b border-white/[0.04]">
                                                <span className="text-xs text-slate-500 uppercase">{key.replace(/_/g, ' ')}</span>
                                                <span className="text-sm text-white">{val as string}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">👥 Users ({settingsData.users?.total_users})</h3>
                                    <div className="space-y-3">
                                        {settingsData.users?.roles?.map((r: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between">
                                                <span className="text-sm text-white">{r.role}</span>
                                                <div className="flex items-center gap-2">
                                                    <div className="w-24 bg-slate-800 rounded-full h-2">
                                                        <div className="h-2 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" style={{ width: `${(r.count / settingsData.users.total_users) * 100}%` }} />
                                                    </div>
                                                    <span className="text-xs text-slate-400 w-6 text-right">{r.count}</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="glass-card p-6 rounded-2xl">
                                    <h3 className="text-sm font-semibold text-white mb-4">🔗 Integrations</h3>
                                    <div className="space-y-3">
                                        {settingsData.integrations?.map((integ: any, i: number) => (
                                            <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-white/[0.02]">
                                                <div>
                                                    <p className="text-sm text-white">{integ.name}</p>
                                                    <p className="text-[10px] text-slate-500">{integ.provider}</p>
                                                </div>
                                                <span className={`text-[10px] font-semibold uppercase px-2 py-0.5 rounded-full ${integ.status === 'connected' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>{integ.status}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ==================== ATTENDANCE ==================== */}
                    {activeTab === 'attendance' && attendanceData && !isTabLoading('attendance') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">📋 Attendance / Absensi</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[{ t: 'Hadir', v: attendanceData.summary?.present, c: 'emerald' }, { t: 'Terlambat', v: attendanceData.summary?.late, c: 'amber' }, { t: 'Absen', v: attendanceData.summary?.absent, c: 'rose' }, { t: 'Rate', v: `${attendanceData.summary?.attendance_rate}%`, c: 'primary' }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className={`text-2xl font-bold text-${s.c}-400`}>{s.v}</p></div>
                                ))}
                            </div>
                            <div className="glass-card rounded-2xl overflow-hidden"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]"><th className="text-left p-3 text-slate-400 font-medium">NIK</th><th className="text-left p-3 text-slate-400">Nama</th><th className="text-left p-3 text-slate-400">Dept</th><th className="text-left p-3 text-slate-400">Shift</th><th className="text-left p-3 text-slate-400">Clock In</th><th className="text-left p-3 text-slate-400">Status</th><th className="text-left p-3 text-slate-400">Metode</th></tr></thead><tbody>{attendanceData.employees?.map((e: any, i: number) => (<tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02]"><td className="p-3 text-slate-300 font-mono text-xs">{e.nik}</td><td className="p-3 text-white font-medium">{e.name}</td><td className="p-3 text-slate-400">{e.department}</td><td className="p-3 text-slate-400">{e.shift}</td><td className="p-3 text-slate-300">{e.clock_in || '-'}</td><td className="p-3"><StatusBadge status={e.status} /></td><td className="p-3 text-slate-400 text-xs">{e.method}</td></tr>))}</tbody></table></div>
                        </div>
                    )}

                    {/* ==================== WORK ROSTER ==================== */}
                    {activeTab === 'work-roster' && rosterData && !isTabLoading('work-roster') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">📅 Work Roster — {rosterData.week}</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[{ t: 'Total Shift', v: rosterData.summary?.total_shifts }, { t: 'Operator/Minggu', v: rosterData.summary?.total_operators_week }, { t: 'Avg/Shift', v: rosterData.summary?.avg_per_shift }, { t: 'Confirmed', v: `${rosterData.summary?.confirmed_pct}%` }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className="text-2xl font-bold text-white">{s.v}</p></div>
                                ))}
                            </div>
                            <div className="glass-card rounded-2xl overflow-hidden"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]"><th className="text-left p-3 text-slate-400">Hari</th><th className="text-left p-3 text-slate-400">Shift</th><th className="text-left p-3 text-slate-400">Operator</th><th className="text-left p-3 text-slate-400">Supervisor</th><th className="text-left p-3 text-slate-400">Mesin</th><th className="text-left p-3 text-slate-400">Status</th></tr></thead><tbody>{rosterData.roster?.map((r: any, i: number) => (<tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02]"><td className="p-3 text-white font-medium">{r.day}</td><td className="p-3 text-slate-300">{r.shift}</td><td className="p-3 text-slate-300">{r.operators}</td><td className="p-3 text-slate-400">{r.supervisor}</td><td className="p-3 text-slate-400">{r.machines_assigned}</td><td className="p-3"><StatusBadge status={r.status} /></td></tr>))}</tbody></table></div>
                            <div className="glass-card p-5 rounded-2xl"><h3 className="text-sm font-semibold text-white mb-3">📋 Shift Rules</h3><div className="space-y-2">{rosterData.shift_rules?.map((r: any, i: number) => (<div key={i} className="flex items-center gap-2 text-sm"><CheckCircleIcon className="w-4 h-4 text-emerald-400" /><span className="text-slate-300">{r.rule}</span></div>))}</div></div>
                        </div>
                    )}

                    {/* ==================== PRODUCTION PLANNING ==================== */}
                    {activeTab === 'production-planning' && planningData && !isTabLoading('production-planning') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">🗓️ Production Planning — {planningData.period}</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
                                {[{ t: 'Planned', v: planningData.summary?.total_planned }, { t: 'Target (Kg)', v: planningData.summary?.total_target_kg?.toLocaleString() }, { t: 'Mesin', v: planningData.summary?.machines_utilized }, { t: 'High Priority', v: planningData.summary?.high_priority }, { t: 'Utilization', v: `${planningData.summary?.capacity_utilization}%` }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className="text-xl font-bold text-white">{s.v}</p></div>
                                ))}
                            </div>
                            <div className="glass-card rounded-2xl overflow-hidden"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]"><th className="text-left p-3 text-slate-400">Mesin</th><th className="text-left p-3 text-slate-400">Tanggal</th><th className="text-left p-3 text-slate-400">Produk</th><th className="text-left p-3 text-slate-400">WO</th><th className="text-right p-3 text-slate-400">Target (Kg)</th><th className="text-left p-3 text-slate-400">Priority</th><th className="text-left p-3 text-slate-400">Status</th></tr></thead><tbody>{planningData.schedule?.slice(0, 20).map((s: any, i: number) => (<tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02]"><td className="p-3 text-white font-mono">{s.machine}</td><td className="p-3 text-slate-300">{s.date}</td><td className="p-3 text-slate-300">{s.product}</td><td className="p-3 text-slate-400 font-mono text-xs">{s.wo_number}</td><td className="p-3 text-right text-slate-300">{s.target_kg.toLocaleString()}</td><td className="p-3"><StatusBadge status={s.priority} /></td><td className="p-3"><StatusBadge status={s.status} /></td></tr>))}</tbody></table></div>
                        </div>
                    )}

                    {/* ==================== STOCK OPNAME ==================== */}
                    {activeTab === 'stock-opname' && opnameData && !isTabLoading('stock-opname') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">📦 Stock Opname — {opnameData.opname_number}</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[{ t: 'Total Items', v: opnameData.summary?.total_items }, { t: 'Match', v: opnameData.summary?.matched, c: 'emerald' }, { t: 'Short', v: opnameData.summary?.short, c: 'rose' }, { t: 'Accuracy', v: `${opnameData.summary?.accuracy_rate}%`, c: 'primary' }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className={`text-2xl font-bold text-${s.c || 'white'}-400`}>{s.v}</p></div>
                                ))}
                            </div>
                            <div className="glass-card rounded-2xl overflow-hidden"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]"><th className="text-left p-3 text-slate-400">Kode</th><th className="text-left p-3 text-slate-400">Material</th><th className="text-left p-3 text-slate-400">Kategori</th><th className="text-right p-3 text-slate-400">Sistem</th><th className="text-right p-3 text-slate-400">Fisik</th><th className="text-right p-3 text-slate-400">Variance</th><th className="text-left p-3 text-slate-400">Status</th></tr></thead><tbody>{opnameData.items?.map((item: any, i: number) => (<tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02]"><td className="p-3 text-slate-300 font-mono text-xs">{item.code}</td><td className="p-3 text-white">{item.name}</td><td className="p-3 text-slate-400">{item.category}</td><td className="p-3 text-right text-slate-300">{item.system_qty.toLocaleString()} {item.uom}</td><td className="p-3 text-right text-slate-300">{item.physical_qty.toLocaleString()} {item.uom}</td><td className={`p-3 text-right font-medium ${item.variance > 0 ? 'text-emerald-400' : item.variance < 0 ? 'text-rose-400' : 'text-slate-400'}`}>{item.variance > 0 ? '+' : ''}{item.variance} ({item.variance_pct}%)</td><td className="p-3"><StatusBadge status={item.status} /></td></tr>))}</tbody></table></div>
                        </div>
                    )}

                    {/* ==================== MATERIAL ISSUE ==================== */}
                    {activeTab === 'material-issue' && matIssueData && !isTabLoading('material-issue') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">📤 Material Issue / Pengeluaran Bahan</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[{ t: 'Total Issues', v: matIssueData.summary?.total_issues }, { t: 'Issued', v: matIssueData.summary?.issued, c: 'emerald' }, { t: 'Pending', v: matIssueData.summary?.pending, c: 'amber' }, { t: 'Fulfillment', v: `${matIssueData.summary?.avg_fulfillment_rate}%` }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className={`text-2xl font-bold text-${s.c || 'white'}-400`}>{s.v}</p></div>
                                ))}
                            </div>
                            <div className="glass-card rounded-2xl overflow-hidden"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]"><th className="text-left p-3 text-slate-400">No. Issue</th><th className="text-left p-3 text-slate-400">Material</th><th className="text-left p-3 text-slate-400">WO</th><th className="text-right p-3 text-slate-400">Req</th><th className="text-right p-3 text-slate-400">Issued</th><th className="text-left p-3 text-slate-400">Mesin</th><th className="text-left p-3 text-slate-400">Status</th></tr></thead><tbody>{matIssueData.issues?.map((m: any, i: number) => (<tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02]"><td className="p-3 text-slate-300 font-mono text-xs">{m.issue_number}</td><td className="p-3 text-white">{m.material}</td><td className="p-3 text-slate-400 font-mono text-xs">{m.wo_number}</td><td className="p-3 text-right text-slate-300">{m.qty_requested.toLocaleString()} {m.uom}</td><td className="p-3 text-right text-slate-300">{m.qty_issued.toLocaleString()} {m.uom}</td><td className="p-3 text-slate-400">{m.machine}</td><td className="p-3"><StatusBadge status={m.status} /></td></tr>))}</tbody></table></div>
                        </div>
                    )}

                    {/* ==================== PAYROLL ==================== */}
                    {activeTab === 'payroll' && payrollData && !isTabLoading('payroll') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">💰 Payroll — {payrollData.period}</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[{ t: 'Total Gaji Pokok', v: `Rp ${(payrollData.summary?.total_basic / 1000000).toFixed(1)}Jt` }, { t: 'Total Tunjangan', v: `Rp ${(payrollData.summary?.total_allowances / 1000000).toFixed(1)}Jt` }, { t: 'Total Lembur', v: `Rp ${(payrollData.summary?.total_overtime / 1000000).toFixed(1)}Jt` }, { t: 'Total Net', v: `Rp ${(payrollData.summary?.total_net / 1000000).toFixed(1)}Jt`, c: 'emerald' }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className={`text-xl font-bold text-${s.c || 'white'}-400`}>{s.v}</p></div>
                                ))}
                            </div>
                            <div className="glass-card rounded-2xl overflow-hidden"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]"><th className="text-left p-3 text-slate-400">NIK</th><th className="text-left p-3 text-slate-400">Nama</th><th className="text-left p-3 text-slate-400">Jabatan</th><th className="text-right p-3 text-slate-400">Gaji Pokok</th><th className="text-right p-3 text-slate-400">Tunjangan</th><th className="text-right p-3 text-slate-400">Lembur</th><th className="text-right p-3 text-slate-400">Potongan</th><th className="text-right p-3 text-slate-400">Net Salary</th><th className="text-left p-3 text-slate-400">Status</th></tr></thead><tbody>{payrollData.employees?.map((e: any, i: number) => (<tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02]"><td className="p-3 text-slate-300 font-mono text-xs">{e.nik}</td><td className="p-3 text-white font-medium">{e.name}</td><td className="p-3 text-slate-400">{e.position}</td><td className="p-3 text-right text-slate-300">{(e.basic_salary / 1000000).toFixed(1)}Jt</td><td className="p-3 text-right text-emerald-400">{(e.allowances / 1000000).toFixed(1)}Jt</td><td className="p-3 text-right text-blue-400">{(e.overtime_pay / 1000000).toFixed(1)}Jt</td><td className="p-3 text-right text-rose-400">{((e.deductions + e.bpjs_tk + e.bpjs_kes + e.pph21) / 1000000).toFixed(1)}Jt</td><td className="p-3 text-right text-white font-bold">{(e.net_salary / 1000000).toFixed(1)}Jt</td><td className="p-3"><StatusBadge status={e.status} /></td></tr>))}</tbody></table></div>
                        </div>
                    )}

                    {/* ==================== KPI TARGETS ==================== */}
                    {activeTab === 'kpi' && kpiData && !isTabLoading('kpi') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">🎯 KPI Targets — {kpiData.period}</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[{ t: 'Total KPIs', v: kpiData.summary?.total_kpis }, { t: 'On Track', v: kpiData.summary?.on_track, c: 'emerald' }, { t: 'At Risk', v: kpiData.summary?.at_risk, c: 'amber' }, { t: 'Overall Score', v: `${kpiData.summary?.overall_score}%`, c: 'primary' }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className={`text-2xl font-bold text-${s.c || 'white'}-400`}>{s.v}</p></div>
                                ))}
                            </div>
                            <div className="glass-card rounded-2xl overflow-hidden"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]"><th className="text-left p-3 text-slate-400">Kategori</th><th className="text-left p-3 text-slate-400">KPI</th><th className="text-right p-3 text-slate-400">Target</th><th className="text-right p-3 text-slate-400">Actual</th><th className="text-right p-3 text-slate-400">Achievement</th><th className="text-left p-3 text-slate-400">Status</th></tr></thead><tbody>{kpiData.kpis?.map((k: any, i: number) => (<tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02]"><td className="p-3 text-slate-400">{k.category}</td><td className="p-3 text-white font-medium">{k.kpi}</td><td className="p-3 text-right text-slate-300">{k.target} {k.uom}</td><td className="p-3 text-right text-white font-bold">{k.actual} {k.uom}</td><td className={`p-3 text-right font-bold ${k.achievement >= 95 ? 'text-emerald-400' : k.achievement >= 80 ? 'text-amber-400' : 'text-rose-400'}`}>{k.achievement}%</td><td className="p-3"><StatusBadge status={k.status} /></td></tr>))}</tbody></table></div>
                        </div>
                    )}

                    {/* ==================== CONVERTING ==================== */}
                    {activeTab === 'converting' && convertData && !isTabLoading('converting') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">✂️ Converting Process</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[{ t: 'Total Jobs', v: convertData.summary?.total_jobs }, { t: 'Running', v: convertData.summary?.running, c: 'emerald' }, { t: 'Avg Yield', v: `${convertData.summary?.avg_yield}%` }, { t: 'Total Waste', v: `${convertData.summary?.total_waste_kg} Kg`, c: 'amber' }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className={`text-2xl font-bold text-${s.c || 'white'}-400`}>{s.v}</p></div>
                                ))}
                            </div>
                            <div className="glass-card rounded-2xl overflow-hidden"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]"><th className="text-left p-3 text-slate-400">Job No</th><th className="text-left p-3 text-slate-400">Source</th><th className="text-left p-3 text-slate-400">Target</th><th className="text-left p-3 text-slate-400">Process</th><th className="text-right p-3 text-slate-400">Input (Kg)</th><th className="text-right p-3 text-slate-400">Output (Kg)</th><th className="text-right p-3 text-slate-400">Yield</th><th className="text-left p-3 text-slate-400">Status</th></tr></thead><tbody>{convertData.jobs?.map((j: any, i: number) => (<tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02]"><td className="p-3 text-slate-300 font-mono text-xs">{j.job_number}</td><td className="p-3 text-slate-300 text-xs">{j.source_product}</td><td className="p-3 text-white text-xs">{j.target_product}</td><td className="p-3 text-slate-400">{j.process}</td><td className="p-3 text-right text-slate-300">{j.input_kg.toLocaleString()}</td><td className="p-3 text-right text-slate-300">{j.output_kg.toLocaleString()}</td><td className={`p-3 text-right font-bold ${j.yield_pct >= 95 ? 'text-emerald-400' : 'text-amber-400'}`}>{j.yield_pct}%</td><td className="p-3"><StatusBadge status={j.status} /></td></tr>))}</tbody></table></div>
                        </div>
                    )}

                    {/* ==================== LIVE MONITORING ==================== */}
                    {activeTab === 'live-monitoring' && liveData && !isTabLoading('live-monitoring') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">📡 Live Production Monitoring</h2>
                            <div className="glass-card p-4 rounded-xl flex items-center gap-4 text-sm"><span className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" /><span className="text-slate-300">Last update: {liveData.timestamp}</span><span className="text-slate-500">|</span><span className="text-slate-300">{liveData.active_shift?.name} ({liveData.active_shift?.time})</span><span className="text-slate-500">|</span><span className="text-slate-300">Supervisor: {liveData.active_shift?.supervisor}</span></div>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[{ t: 'Running', v: liveData.summary?.running, c: 'emerald' }, { t: 'Idle', v: liveData.summary?.idle, c: 'amber' }, { t: 'Maintenance', v: liveData.summary?.maintenance, c: 'rose' }, { t: 'Avg OEE', v: `${liveData.summary?.avg_oee}%`, c: 'primary' }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className={`text-2xl font-bold text-${s.c}-400`}>{s.v}</p></div>
                                ))}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">{liveData.machines?.map((mc: any, i: number) => (<div key={i} className={`glass-card p-5 rounded-2xl border-l-4 ${mc.status === 'running' ? 'border-emerald-500' : mc.status === 'idle' ? 'border-amber-500' : 'border-rose-500'}`}><div className="flex justify-between items-start mb-3"><div><p className="text-white font-bold">{mc.id} — {mc.name}</p><p className="text-xs text-slate-500">{mc.type}</p></div><StatusBadge status={mc.status} /></div>{mc.status === 'running' && (<div className="space-y-2"><div className="flex justify-between text-xs"><span className="text-slate-400">Product</span><span className="text-white">{mc.current_product}</span></div><div className="flex justify-between text-xs"><span className="text-slate-400">Speed</span><span className="text-white">{mc.current_speed_mpm} / {mc.target_speed_mpm} m/min</span></div><div className="flex justify-between text-xs"><span className="text-slate-400">Output</span><span className="text-white">{mc.current_output_kg.toLocaleString()} / {mc.target_output_kg.toLocaleString()} Kg</span></div><div className="flex justify-between text-xs"><span className="text-slate-400">OEE</span><span className={`font-bold ${mc.oee_realtime >= 85 ? 'text-emerald-400' : 'text-amber-400'}`}>{mc.oee_realtime}%</span></div><div className="flex justify-between text-xs"><span className="text-slate-400">Operator</span><span className="text-white">{mc.current_operator}</span></div></div>)}{mc.alerts?.length > 0 && (<div className="mt-2 space-y-1">{mc.alerts.map((a: any, j: number) => (<div key={j} className={`text-xs p-1.5 rounded ${a.type === 'error' ? 'bg-rose-500/10 text-rose-400' : 'bg-amber-500/10 text-amber-400'}`}>⚠ {a.msg}</div>))}</div>)}</div>))}</div>
                        </div>
                    )}

                    {/* ==================== USER MANUAL ==================== */}
                    {activeTab === 'user-manual' && manualData && !isTabLoading('user-manual') && (
                        <div className="space-y-6 animate-fade-in">
                            <h2 className="text-2xl font-bold text-white">📖 User Manual / Help Center</h2>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[{ t: 'Total Manual', v: manualData.summary?.total_manuals }, { t: 'Total Halaman', v: manualData.summary?.total_pages }, { t: 'Total Views', v: manualData.summary?.total_views }, { t: 'Kategori', v: manualData.summary?.categories?.length }].map((s, i) => (
                                    <div key={i} className="glass-card p-4 rounded-xl"><p className="text-xs text-slate-500 uppercase">{s.t}</p><p className="text-2xl font-bold text-white">{s.v}</p></div>
                                ))}
                            </div>
                            <div className="glass-card rounded-2xl overflow-hidden"><table className="w-full text-sm"><thead><tr className="border-b border-white/[0.06]"><th className="text-left p-3 text-slate-400">Modul</th><th className="text-left p-3 text-slate-400">Judul</th><th className="text-left p-3 text-slate-400">Kategori</th><th className="text-left p-3 text-slate-400">Format</th><th className="text-right p-3 text-slate-400">Pages</th><th className="text-left p-3 text-slate-400">Versi</th><th className="text-right p-3 text-slate-400">Views</th></tr></thead><tbody>{manualData.manuals?.map((m: any, i: number) => (<tr key={i} className="border-b border-white/[0.04] hover:bg-white/[0.02]"><td className="p-3 text-slate-400">{m.module}</td><td className="p-3 text-white font-medium">{m.title}</td><td className="p-3 text-slate-400">{m.category}</td><td className="p-3"><span className={`text-xs px-2 py-0.5 rounded-full ${m.format === 'PDF' ? 'bg-rose-500/10 text-rose-400' : m.format === 'Video' ? 'bg-violet-500/10 text-violet-400' : 'bg-blue-500/10 text-blue-400'}`}>{m.format}</span></td><td className="p-3 text-right text-slate-300">{m.pages}</td><td className="p-3 text-slate-400">{m.version}</td><td className="p-3 text-right text-slate-300">{m.views}</td></tr>))}</tbody></table></div>
                        </div>
                    )}

                </main>
            </div>
        </div>
    )
}
