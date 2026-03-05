import React, { useState, useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import {
    ChartBarIcon, CogIcon, ShieldCheckIcon, UsersIcon, BuildingStorefrontIcon,
    SparklesIcon, ArrowRightIcon, ChevronRightIcon, PlayIcon,
    CubeIcon, TruckIcon, WrenchScrewdriverIcon, BeakerIcon,
    BanknotesIcon, ShoppingCartIcon, ClipboardDocumentCheckIcon,
    CalculatorIcon, RocketLaunchIcon, GlobeAltIcon, BoltIcon,
    ServerStackIcon
} from '@heroicons/react/24/outline'

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
    'chart-bar': ChartBarIcon, 'shopping-cart': ShoppingCartIcon, 'cog': CogIcon,
    'shield-check': ShieldCheckIcon, 'building-storefront': BuildingStorefrontIcon,
    'shopping-bag': ClipboardDocumentCheckIcon, 'banknotes': BanknotesIcon,
    'users': UsersIcon, 'wrench': WrenchScrewdriverIcon, 'calculator': CalculatorIcon,
    'truck': TruckIcon, 'beaker': BeakerIcon,
}

const gradients = [
    'from-blue-500 to-indigo-600', 'from-emerald-500 to-teal-600', 'from-violet-500 to-purple-600',
    'from-rose-500 to-pink-600', 'from-amber-500 to-orange-600', 'from-cyan-500 to-blue-600',
    'from-fuchsia-500 to-pink-600', 'from-lime-500 to-green-600', 'from-red-500 to-rose-600',
    'from-sky-500 to-cyan-600', 'from-indigo-500 to-violet-600', 'from-teal-500 to-emerald-600',
]

interface Module { id: string; name: string; icon: string; status: string; description: string }

function AnimatedCounter({ end, duration = 2000, suffix = '' }: { end: number; duration?: number; suffix?: string }) {
    const [count, setCount] = useState(0)
    const ref = useRef<HTMLSpanElement>(null)
    const hasAnimated = useRef(false)

    useEffect(() => {
        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && !hasAnimated.current) {
                hasAnimated.current = true
                const step = end / (duration / 16)
                let current = 0
                const timer = setInterval(() => {
                    current += step
                    if (current >= end) { setCount(end); clearInterval(timer) }
                    else setCount(Math.floor(current))
                }, 16)
            }
        }, { threshold: 0.5 })
        if (ref.current) observer.observe(ref.current)
        return () => observer.disconnect()
    }, [end, duration])

    return <span ref={ref}>{count.toLocaleString('id-ID')}{suffix}</span>
}

function FloatingOrb({ className }: { className: string }) {
    return <div className={`absolute rounded-full mix-blend-screen filter blur-3xl opacity-20 ${className}`} />
}

export default function LandingPage() {
    const [modules, setModules] = useState<Module[]>([])
    const [stats, setStats] = useState<any>({})
    const [isLoaded, setIsLoaded] = useState(false)
    const [activeModule, setActiveModule] = useState(0)

    useEffect(() => {
        fetch('/api/demo/overview')
            .then(r => r.json())
            .then(d => { setModules(d.data.modules); setStats(d.data.stats); setIsLoaded(true) })
            .catch(() => {
                setModules([
                    { id: 'dashboard', name: 'Executive Dashboard', icon: 'chart-bar', status: 'active', description: 'Real-time KPI & Analytics' },
                    { id: 'sales', name: 'Sales & CRM', icon: 'shopping-cart', status: 'active', description: 'Order & Customer Management' },
                    { id: 'production', name: 'Produksi', icon: 'cog', status: 'active', description: 'Work Order & OEE Monitoring' },
                    { id: 'quality', name: 'Quality Control', icon: 'shield-check', status: 'active', description: 'Inspeksi & CAPA' },
                    { id: 'warehouse', name: 'Warehouse', icon: 'building-storefront', status: 'active', description: 'Inventory & Stock' },
                    { id: 'finance', name: 'Finance', icon: 'banknotes', status: 'active', description: 'GL, AP, AR & Costing' },
                    { id: 'hr', name: 'HR & Payroll', icon: 'users', status: 'active', description: 'Karyawan & Absensi' },
                    { id: 'mrp', name: 'MRP', icon: 'calculator', status: 'active', description: 'Material Planning' },
                    { id: 'shipping', name: 'Shipping', icon: 'truck', status: 'active', description: 'Logistics & Delivery' },
                    { id: 'rnd', name: 'R&D', icon: 'beaker', status: 'active', description: 'Research & Development' },
                    { id: 'maintenance', name: 'Maintenance', icon: 'wrench', status: 'active', description: 'Asset Maintenance' },
                    { id: 'purchasing', name: 'Purchasing', icon: 'shopping-bag', status: 'active', description: 'PO & Suppliers' },
                ])
                setStats({ total_modules: 15, api_endpoints: '200+', total_employees: 187, uptime: '99.9%' })
                setIsLoaded(true)
            })
    }, [])

    useEffect(() => {
        if (modules.length === 0) return
        const interval = setInterval(() => setActiveModule(prev => (prev + 1) % modules.length), 3000)
        return () => clearInterval(interval)
    }, [modules.length])

    const workflows = [
        { step: 'Sales Order', icon: ShoppingCartIcon, color: 'from-blue-500 to-blue-600' },
        { step: 'MRP Analysis', icon: CalculatorIcon, color: 'from-violet-500 to-violet-600' },
        { step: 'Produksi', icon: CogIcon, color: 'from-amber-500 to-amber-600' },
        { step: 'Quality Check', icon: ShieldCheckIcon, color: 'from-emerald-500 to-emerald-600' },
        { step: 'Warehouse', icon: BuildingStorefrontIcon, color: 'from-cyan-500 to-cyan-600' },
        { step: 'Shipping', icon: TruckIcon, color: 'from-rose-500 to-rose-600' },
        { step: 'Finance', icon: BanknotesIcon, color: 'from-green-500 to-green-600' },
    ]

    return (
        <div className="min-h-screen bg-slate-950 overflow-hidden relative">
            {/* Background Effects */}
            <FloatingOrb className="w-[600px] h-[600px] bg-primary-500 -top-64 -right-64 animate-float" />
            <FloatingOrb className="w-[500px] h-[500px] bg-accent-500 -bottom-48 -left-48 animate-float-delayed" />
            <FloatingOrb className="w-[400px] h-[400px] bg-violet-500 top-1/2 left-1/3 animate-pulse-slow" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(99,102,241,0.08),transparent_50%)]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(20,184,166,0.06),transparent_50%)]" />

            {/* Navbar */}
            <nav className="fixed top-0 w-full z-50 bg-slate-950/60 backdrop-blur-2xl border-b border-white/[0.06]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center shadow-lg shadow-primary-500/25">
                                <SparklesIcon className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h1 className="text-base font-bold text-white leading-tight">GRATIA ERP</h1>
                                <p className="text-[10px] text-slate-500 font-medium tracking-widest uppercase">Demo System</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-3">
                            <Link to="/login" className="hidden sm:flex items-center gap-2 px-5 py-2 text-sm font-medium text-white bg-white/[0.06] hover:bg-white/[0.12] rounded-xl border border-white/[0.08] transition-all duration-300">
                                <PlayIcon className="w-4 h-4" /> Live Demo
                            </Link>
                            <Link to="/login" className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-xl shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-300 hover:-translate-y-0.5">
                                Mulai Demo <ArrowRightIcon className="w-4 h-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            <div className="relative z-10">
                {/* Hero Section */}
                <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto text-center">
                        <div className={`transition-all duration-1000 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full bg-primary-500/10 border border-primary-500/20 text-primary-300 text-xs font-medium">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                Sistem ERP Manufaktur Nonwoven Terintegrasi
                            </div>

                            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-black mb-6 leading-[1.1] tracking-tight">
                                <span className="text-white">Sistem ERP</span>
                                <br />
                                <span className="gradient-text">PT. Gratia Makmur</span>
                                <br />
                                <span className="text-white">Sentosa</span>
                            </h1>

                            <p className="text-lg sm:text-xl text-slate-400 max-w-3xl mx-auto mb-10 leading-relaxed text-balance">
                                Kelola seluruh proses bisnis manufaktur nonwoven dalam satu platform terintegrasi.
                                Dari <span className="text-white font-medium">Sales</span> →{' '}
                                <span className="text-white font-medium">Produksi</span> →{' '}
                                <span className="text-white font-medium">Quality</span> →{' '}
                                <span className="text-white font-medium">Finance</span>, semua otomatis.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                                <Link to="/login" className="group w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 text-base font-bold text-white bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-2xl shadow-2xl shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-500 hover:-translate-y-1">
                                    <RocketLaunchIcon className="w-5 h-5" />
                                    Lihat Demo Interaktif
                                    <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </Link>
                                <a href="#modules" className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold text-slate-300 hover:text-white bg-white/[0.04] hover:bg-white/[0.08] rounded-2xl border border-white/[0.08] transition-all duration-300">
                                    Jelajahi Fitur
                                </a>
                            </div>
                        </div>

                        {/* Stats */}
                        <div className={`mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto transition-all duration-1000 delay-300 ${isLoaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                            {[
                                { label: 'Modul Aktif', value: 15, suffix: '+', icon: CubeIcon, color: 'text-primary-400' },
                                { label: 'API Endpoints', value: 200, suffix: '+', icon: ServerStackIcon, color: 'text-accent-400' },
                                { label: 'Karyawan', value: 187, suffix: '', icon: UsersIcon, color: 'text-rose-400' },
                                { label: 'Uptime', value: 99.9, suffix: '%', icon: BoltIcon, color: 'text-amber-400' },
                            ].map((stat, i) => (
                                <div key={i} className="stat-card rounded-2xl text-center">
                                    <stat.icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                                    <div className="text-3xl font-black text-white mb-1">
                                        <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                                    </div>
                                    <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Workflow Section */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Alur Bisnis Terintegrasi</h2>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto">End-to-end workflow otomatis dari order hingga keuangan</p>
                        </div>
                        <div className="flex flex-wrap justify-center items-center gap-2 sm:gap-3">
                            {workflows.map((wf, i) => (
                                <React.Fragment key={i}>
                                    <div className="flex flex-col items-center gap-2 group">
                                        <div className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br ${wf.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                                            <wf.icon className="w-7 h-7 sm:w-8 sm:h-8 text-white" />
                                        </div>
                                        <span className="text-[10px] sm:text-xs font-medium text-slate-400 text-center leading-tight">{wf.step}</span>
                                    </div>
                                    {i < workflows.length - 1 && (
                                        <ChevronRightIcon className="w-5 h-5 text-slate-600 flex-shrink-0 hidden sm:block" />
                                    )}
                                </React.Fragment>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Modules Grid */}
                <section id="modules" className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="text-center mb-16">
                            <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Modul ERP Lengkap</h2>
                            <p className="text-slate-400 text-lg max-w-2xl mx-auto">15+ modul bisnis terintegrasi untuk mengelola seluruh operasi perusahaan</p>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                            {modules.map((mod, i) => {
                                const Icon = iconMap[mod.icon] || CubeIcon
                                return (
                                    <Link key={mod.id} to="/login"
                                        className={`glass-card-hover p-6 group cursor-pointer ${i === activeModule ? 'ring-1 ring-primary-500/40 bg-white/[0.06]' : ''}`}
                                        style={{ animationDelay: `${i * 80}ms` }}
                                    >
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${gradients[i % gradients.length]} flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-500 shadow-lg`}>
                                            <Icon className="w-6 h-6 text-white" />
                                        </div>
                                        <h3 className="text-base font-bold text-white mb-1 group-hover:text-primary-300 transition-colors">{mod.name}</h3>
                                        <p className="text-sm text-slate-500 leading-relaxed">{mod.description}</p>
                                        <div className="mt-3 flex items-center gap-1.5 text-primary-400 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            Lihat Demo <ArrowRightIcon className="w-3 h-3" />
                                        </div>
                                    </Link>
                                )
                            })}
                        </div>
                    </div>
                </section>

                {/* Features Highlights */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-7xl mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            {[
                                { title: 'Real-time Analytics', desc: 'Dashboard dengan 20+ metrik bisnis, trend 12 bulan, dan KPI tracking.', icon: ChartBarIcon, gradient: 'from-blue-600 to-indigo-700' },
                                { title: 'Otomasi Workflow', desc: 'Sales → MRP → Produksi → QC → Shipping → Finance, semua terintegrasi otomatis.', icon: BoltIcon, gradient: 'from-violet-600 to-purple-700' },
                                { title: 'AI Assistant', desc: 'Query data ERP dengan bahasa natural Indonesia. Tanya apa saja!', icon: SparklesIcon, gradient: 'from-emerald-600 to-teal-700' },
                            ].map((feat, i) => (
                                <div key={i} className="glass-card p-8 relative overflow-hidden group hover:-translate-y-2 transition-all duration-500">
                                    <div className="absolute -top-20 -right-20 w-40 h-40 rounded-full bg-gradient-to-br opacity-5 group-hover:opacity-10 transition-opacity" />
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feat.gradient} flex items-center justify-center mb-5 shadow-xl`}>
                                        <feat.icon className="w-7 h-7 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{feat.title}</h3>
                                    <p className="text-slate-400 leading-relaxed">{feat.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 px-4 sm:px-6 lg:px-8">
                    <div className="max-w-4xl mx-auto">
                        <div className="glass-card p-12 text-center relative overflow-hidden glow-primary">
                            <div className="absolute inset-0 bg-gradient-to-br from-primary-600/10 via-transparent to-accent-600/10" />
                            <div className="relative z-10">
                                <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">Siap Melihat Aksi?</h2>
                                <p className="text-lg text-slate-400 mb-8 max-w-xl mx-auto">
                                    Jelajahi demo interaktif dengan data real-time dari semua modul ERP.
                                </p>
                                <Link to="/login" className="inline-flex items-center gap-3 px-10 py-4 text-lg font-bold text-white bg-gradient-to-r from-primary-600 to-accent-600 hover:from-primary-500 hover:to-accent-500 rounded-2xl shadow-2xl shadow-primary-500/25 hover:shadow-primary-500/40 transition-all duration-500 hover:-translate-y-1">
                                    <PlayIcon className="w-6 h-6" /> Mulai Demo Sekarang
                                </Link>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="py-8 px-4 border-t border-white/[0.06]">
                    <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center">
                                <SparklesIcon className="w-4 h-4 text-white" />
                            </div>
                            <span className="text-sm font-semibold text-white">GRATIA ERP</span>
                            <span className="text-xs text-slate-600">Demo</span>
                        </div>
                        <p className="text-xs text-slate-600">© 2024-2026 PT. Gratia Makmur Sentosa. All rights reserved.</p>
                    </div>
                </footer>
            </div>
        </div>
    )
}
