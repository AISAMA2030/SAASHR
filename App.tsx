
import React, { useState, createContext, useContext, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import EmployeeList from './components/EmployeeList';
import DocumentArchive from './components/DocumentArchive';
import PayrollManager from './components/PayrollManager';
import AIInsights from './components/AIInsights';
import AttendanceManager from './components/AttendanceManager';
import SecurityAudit from './components/SecurityAudit';
import ReportingCenter from './components/ReportingCenter';
import PerformanceManager from './components/PerformanceManager';
import SettingsManager from './components/SettingsManager';
import AIChatAssistant from './components/AIChatAssistant';
import LandingPage from './components/LandingPage';
import PlatformOwnerDashboard from './components/PlatformOwnerDashboard';
// Added Building2 and Bug to the imports below to fix the error on line 185
import { Search, Bell, Settings as SettingsIcon, CheckCircle, Info, AlertCircle, Lock, LogOut, ShieldAlert, CreditCard, Building2, Bug } from 'lucide-react';
import { PricingPlan } from './types';

// Global Contexts
const ToastContext = createContext({
  showToast: (msg: string, type?: 'success' | 'info' | 'error') => {}
});

const AuthContext = createContext({
  isAuthenticated: false,
  role: 'user' as 'user' | 'owner',
  login: (role?: 'user' | 'owner') => {},
  logout: () => {}
});

export const useToast = () => useContext(ToastContext);
export const useAuth = () => useContext(AuthContext);

const App: React.FC = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('wisal_auth') === 'true');
  const [role, setRole] = useState<'user' | 'owner'>(() => (localStorage.getItem('wisal_role') as 'user' | 'owner') || 'user');
  const [activeTab, setActiveTab] = useState('dashboard');
  const [toast, setToast] = useState<{ msg: string, type: 'success' | 'info' | 'error' } | null>(null);

  // Dynamic Plans State with Persistence
  const [plans, setPlans] = useState<PricingPlan[]>(() => {
    const saved = localStorage.getItem('wisal_plans');
    return saved ? JSON.parse(saved) : [
      { id: '1', name: 'الأساسية', price: '299', featured: false, features: ['حتى 25 موظف', 'إدارة الحضور والانصراف', 'مسيرات الرواتب الأساسية', 'دعم عبر البريد'] },
      { id: '2', name: 'الاحترافية', price: '599', featured: true, features: ['حتى 100 موظف', 'تحليلات الذكاء الاصطناعي', 'الربط مع قوى ومدد', 'دعم فني 24/7'] },
      { id: '3', name: 'المؤسسية', price: 'مخصص', featured: false, features: ['موظفين غير محدود', 'تخصيص كامل للنظام', 'خادم خاص واستضافة خاصة', 'مدير حساب مخصص'] },
    ];
  });

  useEffect(() => {
    localStorage.setItem('wisal_plans', JSON.stringify(plans));
  }, [plans]);

  const login = (loginRole: 'user' | 'owner' = 'user') => {
    setRole(loginRole);
    setIsAuthenticated(true);
    localStorage.setItem('wisal_auth', 'true');
    localStorage.setItem('wisal_role', loginRole);
    setActiveTab(loginRole === 'owner' ? 'owner-stats' : 'dashboard');
    showToast(`مرحباً بك، تم الدخول كـ ${loginRole === 'owner' ? 'مالك المنصة' : 'مدير المنشأة'}`, 'success');
  };

  const logout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('wisal_auth');
    localStorage.removeItem('wisal_role');
    showToast('تم تسجيل الخروج بأمان', 'info');
  };

  const showToast = (msg: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  if (!isAuthenticated) {
    return (
      <ToastContext.Provider value={{ showToast }}>
        <AuthContext.Provider value={{ isAuthenticated, role, login, logout }}>
          <div dir="rtl" className="font-cairo">
            <LandingPage onLogin={login} plans={plans} />
            {toast && <ToastOverlay toast={toast} />}
          </div>
        </AuthContext.Provider>
      </ToastContext.Provider>
    );
  }

  return (
    <ToastContext.Provider value={{ showToast }}>
      <AuthContext.Provider value={{ isAuthenticated, role, login, logout }}>
        <div className="flex min-h-screen bg-gray-50 font-cairo select-none" dir="rtl">
          {role === 'owner' ? (
             <OwnerSidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={logout} />
          ) : (
             <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} onLogout={logout} />
          )}
          
          <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
            <header className={`h-16 border-b flex items-center justify-between px-8 sticky top-0 z-40 shrink-0 shadow-sm transition-colors duration-500 ${role === 'owner' ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-gray-100 text-gray-800'}`}>
              <div className="flex items-center gap-6">
                 {role === 'owner' ? (
                   <div className="flex items-center gap-2 px-3 py-1.5 bg-accent/20 text-accent rounded-lg border border-accent/20">
                      <ShieldAlert size={16} />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Super Admin Portal</span>
                   </div>
                 ) : (
                   <div className="flex items-center gap-4">
                     <div className="relative w-72 hidden lg:block">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                        <input type="text" placeholder="البحث الذكي في المنصة..." className="w-full pr-4 pl-10 py-2.5 bg-gray-50 border-none rounded-xl text-xs outline-none text-gray-800 focus:ring-2 focus:ring-primary/5 transition-all" />
                     </div>
                     <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 bg-secondary/5 text-secondary rounded-lg border border-secondary/10">
                        <CreditCard size={14} />
                        <span className="text-[10px] font-bold">باقة احترافية نشطة</span>
                     </div>
                   </div>
                 )}
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3 p-1.5 pr-4 rounded-2xl border border-transparent hover:bg-black/5 transition-all group">
                  <div className="text-right hidden sm:block">
                    <p className="text-sm font-bold leading-none mb-1">{role === 'owner' ? 'إدارة المنصة' : 'عبدالرحمن العتيبي'}</p>
                    <p className="text-[10px] opacity-60 tracking-widest uppercase">{role === 'owner' ? 'Wisal Master' : 'Admin ID: 10920'}</p>
                  </div>
                  <img 
                    src={role === 'owner' ? 'https://ui-avatars.com/api/?name=Wisal+Owner&background=1A237E&color=fff' : 'https://picsum.photos/seed/admin2/40/40'} 
                    className="w-10 h-10 rounded-xl shadow-md border-2 border-accent group-hover:scale-110 transition-transform" 
                    alt="Avatar" 
                  />
                </div>
                <div className="h-8 w-px bg-gray-200/50"></div>
                <button onClick={logout} className="p-2.5 text-red-400 hover:bg-red-500/10 rounded-xl transition-all" title="خروج">
                  <LogOut size={20} />
                </button>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto p-8 bg-gray-50/50">
              <div className="max-w-7xl mx-auto pb-12">
                {role === 'owner' ? (
                  <PlatformOwnerDashboard activeTab={activeTab} plans={plans} setPlans={setPlans} />
                ) : (
                  <>
                    {activeTab === 'dashboard' && <Dashboard />}
                    {activeTab === 'employees' && <EmployeeList />}
                    {activeTab === 'attendance' && <AttendanceManager />}
                    {activeTab === 'payroll' && <PayrollManager />}
                    {activeTab === 'performance' && <PerformanceManager />}
                    {activeTab === 'archive' && <DocumentArchive />}
                    {activeTab === 'reports' && <ReportingCenter />}
                    {activeTab === 'ai-insights' && <AIInsights />}
                    {activeTab === 'security' && <SecurityAudit />}
                    {activeTab === 'settings' && <SettingsManager />}
                  </>
                )}
              </div>
            </main>
          </div>
          {toast && <ToastOverlay toast={toast} />}
          {role === 'user' && <AIChatAssistant />}
        </div>
      </AuthContext.Provider>
    </ToastContext.Provider>
  );
};

const OwnerSidebar = ({ activeTab, setActiveTab, onLogout }: any) => (
  <aside className="w-64 h-screen bg-slate-950 text-white flex flex-col sticky top-0 shadow-2xl">
    <div className="p-6 flex items-center gap-3">
      <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center shadow-lg shadow-accent/20">
        <ShieldAlert className="text-primary" />
      </div>
      <div>
        <h1 className="text-xl font-bold tracking-tight text-white">إدارة وصال</h1>
        <p className="text-[9px] text-accent font-black uppercase tracking-widest">SaaS Master Control</p>
      </div>
    </div>
    <nav className="flex-1 mt-6 px-4 space-y-1">
      {[
        { id: 'owner-stats', label: 'لوحة التحكم الكبرى', icon: <Info size={18} /> },
        { id: 'owner-plans', label: 'إدارة الباقات والأسعار', icon: <SettingsIcon size={18} /> },
        { id: 'owner-coupons', label: 'أكواد الخصم والترويج', icon: <Lock size={18} /> },
        { id: 'owner-users', label: 'قاعدة بيانات الشركات', icon: <Building2 size={18} /> },
        { id: 'owner-errors', label: 'سجل الأخطاء والدعم', icon: <Bug size={18} /> },
      ].map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveTab(item.id)}
          className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 ${
            activeTab === item.id ? 'bg-accent text-primary font-black scale-105 shadow-lg' : 'text-slate-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          {item.icon}
          <span className="text-sm">{item.label}</span>
        </button>
      ))}
    </nav>
    <div className="p-6 border-t border-white/5">
       <button onClick={onLogout} className="w-full flex items-center justify-center gap-2 py-3 bg-red-500/10 text-red-400 hover:bg-red-500 text-white rounded-xl font-bold text-sm transition-all group">
         <LogOut size={16} className="group-hover:-translate-x-1 transition-transform" /> خروج المالك
       </button>
    </div>
  </aside>
);

const ToastOverlay = ({ toast }: { toast: any }) => (
  <div className="fixed top-8 left-1/2 -translate-x-1/2 z-[5000] animate-in slide-in-from-top-10">
    <div className={`flex items-center gap-4 px-8 py-4 rounded-[2rem] shadow-2xl border backdrop-blur-md ${
      toast.type === 'success' ? 'bg-green-600/90 border-green-500' : 
      toast.type === 'error' ? 'bg-red-600/90 border-red-500' : 'bg-primary/90 border-blue-400'
    } text-white ring-4 ring-white/10 ring-offset-2`}>
      {toast.type === 'success' && <CheckCircle size={22} />}
      {toast.type === 'error' && <AlertCircle size={22} />}
      {toast.type === 'info' && <Info size={22} />}
      <p className="font-bold text-sm">{toast.msg}</p>
    </div>
  </div>
);

export default App;
