import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { EyeIcon, EyeSlashIcon, LockClosedIcon, UserIcon } from '@heroicons/react/24/outline'

const DEMO_USERS = [
    { username: 'admin', password: 'admin123', name: 'Super Admin', role: 'Administrator', department: 'IT', avatar: '👨‍💼' },
    { username: 'production', password: 'prod123', name: 'Pak Ahmad Sutrisno', role: 'Manager Produksi', department: 'Produksi', avatar: '🏭' },
    { username: 'finance', password: 'fin123', name: 'Irawan Yusuf', role: 'Finance Manager', department: 'Finance', avatar: '💰' },
    { username: 'hr', password: 'hr123', name: 'Fitri Handayani', role: 'HR Manager', department: 'HRD', avatar: '👥' },
    { username: 'warehouse', password: 'wh123', name: 'Gunawan Setiadi', role: 'Warehouse Supervisor', department: 'Warehouse', avatar: '📦' },
    { username: 'qc', password: 'qc123', name: 'Dewi Lestari', role: 'QC Inspector', department: 'Quality Control', avatar: '🔬' },
]

export default function LoginPage() {
    const navigate = useNavigate()
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [selectedUser, setSelectedUser] = useState<typeof DEMO_USERS[0] | null>(null)

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        await new Promise(r => setTimeout(r, 800))

        const user = DEMO_USERS.find(u => u.username === username && u.password === password)
        if (user) {
            localStorage.setItem('demo_user', JSON.stringify(user))
            localStorage.setItem('demo_logged_in', 'true')
            navigate('/demo')
        } else {
            setError('Username atau password salah. Gunakan salah satu akun demo di bawah.')
            setIsLoading(false)
        }
    }

    const quickLogin = (user: typeof DEMO_USERS[0]) => {
        setUsername(user.username)
        setPassword(user.password)
        setSelectedUser(user)
    }

    return (
        <div className="min-h-screen bg-[#060611] flex items-center justify-center p-4 relative overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-[120px] animate-float" />
                <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/5 rounded-full blur-[100px] animate-float" style={{ animationDelay: '3s' }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-500/3 rounded-full blur-[150px]" />
            </div>

            <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                {/* Left – Branding */}
                <div className="hidden lg:block space-y-8 pr-8">
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-2xl">🏭</div>
                            <div>
                                <h1 className="text-2xl font-bold text-white">ERP System</h1>
                                <p className="text-sm text-slate-500">PT. Gratia Makmur Sentosa</p>
                            </div>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            Sistem ERP terintegrasi untuk manufaktur nonwoven. Kelola produksi, inventory, sales, finance,
                            HR, dan 36 modul lainnya dalam satu platform.
                        </p>
                    </div>

                    <div className="space-y-3">
                        <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Fitur Unggulan</p>
                        {[
                            { icon: '📊', text: 'Executive Dashboard & Real-time KPI' },
                            { icon: '🏭', text: '8 Sub-fitur Produksi (WO, OEE, Traceability)' },
                            { icon: '📡', text: 'Live Monitoring 7 Mesin' },
                            { icon: '🤖', text: 'AI Assistant dengan Keyword Matching' },
                            { icon: '📋', text: '36 Modul, 37 API Endpoints' },
                            { icon: '✨', text: 'Glassmorphism UI, Dark Mode' },
                        ].map((f, i) => (
                            <div key={i} className="flex items-center gap-3 text-sm">
                                <span className="text-lg">{f.icon}</span>
                                <span className="text-slate-300">{f.text}</span>
                            </div>
                        ))}
                    </div>

                    <div className="pt-4 border-t border-white/[0.06]">
                        <p className="text-xs text-slate-600">© 2026 PT. Gratia Makmur Sentosa — Demo Version</p>
                    </div>
                </div>

                {/* Right – Login Form */}
                <div className="w-full max-w-md mx-auto">
                    <div className="glass-card p-8 rounded-3xl border border-white/[0.06]">
                        {/* Mobile branding */}
                        <div className="flex items-center gap-3 mb-8 lg:hidden">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-xl">🏭</div>
                            <div><h1 className="text-lg font-bold text-white">ERP System</h1><p className="text-xs text-slate-500">PT. Gratia Makmur Sentosa</p></div>
                        </div>

                        <div className="mb-6">
                            <h2 className="text-xl font-bold text-white">Selamat Datang</h2>
                            <p className="text-sm text-slate-400 mt-1">Masuk ke sistem ERP</p>
                        </div>

                        <form onSubmit={handleLogin} className="space-y-4">
                            <div>
                                <label className="block text-xs text-slate-400 mb-1.5 font-medium">Username</label>
                                <div className="relative">
                                    <UserIcon className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input type="text" value={username} onChange={e => setUsername(e.target.value)}
                                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl py-2.5 pl-10 pr-4 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                                        placeholder="Masukkan username" autoComplete="username" />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs text-slate-400 mb-1.5 font-medium">Password</label>
                                <div className="relative">
                                    <LockClosedIcon className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                                    <input type={showPassword ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)}
                                        className="w-full bg-white/[0.04] border border-white/[0.08] rounded-xl py-2.5 pl-10 pr-10 text-white text-sm placeholder-slate-600 focus:outline-none focus:border-primary-500/50 focus:ring-1 focus:ring-primary-500/20 transition-all"
                                        placeholder="Masukkan password" autoComplete="current-password" />
                                    <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                                        {showPassword ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                                    </button>
                                </div>
                            </div>

                            {error && (
                                <div className="p-3 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs">{error}</div>
                            )}

                            <button type="submit" disabled={isLoading || !username || !password}
                                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 text-white font-semibold text-sm hover:opacity-90 transition-all disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-2">
                                {isLoading ? (<><svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" /><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" /></svg>Memproses...</>) : 'Masuk'}
                            </button>
                        </form>

                        {/* Quick Login */}
                        <div className="mt-6 pt-6 border-t border-white/[0.06]">
                            <p className="text-xs text-slate-500 mb-3 font-medium">⚡ Quick Login (Demo Accounts)</p>
                            <div className="grid grid-cols-2 gap-2">
                                {DEMO_USERS.map(user => (
                                    <button key={user.username} onClick={() => quickLogin(user)}
                                        className={`text-left p-2.5 rounded-xl text-xs transition-all border ${selectedUser?.username === user.username ? 'bg-primary-500/10 border-primary-500/30 text-primary-300' : 'bg-white/[0.02] border-white/[0.04] text-slate-400 hover:bg-white/[0.04] hover:text-white'}`}>
                                        <div className="flex items-center gap-2">
                                            <span className="text-base">{user.avatar}</span>
                                            <div>
                                                <p className="font-medium text-[11px]">{user.role}</p>
                                                <p className="text-[10px] opacity-60">{user.username} / {user.password}</p>
                                            </div>
                                        </div>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <p className="text-center text-xs text-slate-600 mt-4">
                        Demo Mode — Data bersifat simulasi
                    </p>
                </div>
            </div>
        </div>
    )
}
