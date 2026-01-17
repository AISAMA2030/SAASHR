
import React from 'react';
import { LayoutDashboard, Users, Clock, CreditCard, ShieldCheck, BrainCircuit, Settings, HelpCircle, FolderArchive, BarChart3, Target } from 'lucide-react';

export const NAV_ITEMS = [
  { id: 'dashboard', label: 'لوحة التحكم', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
  { id: 'employees', label: 'الموظفون', icon: <Users size={20} />, path: '/employees' },
  { id: 'attendance', label: 'الحضور والانصراف', icon: <Clock size={20} />, path: '/attendance' },
  { id: 'payroll', label: 'مسيرات الرواتب', icon: <CreditCard size={20} />, path: '/payroll' },
  { id: 'performance', label: 'تقييم الأداء', icon: <Target size={20} />, path: '/performance' },
  { id: 'archive', label: 'الأرشفة الإلكترونية', icon: <FolderArchive size={20} />, path: '/archive' },
  { id: 'reports', label: 'التقارير التلقائية', icon: <BarChart3 size={20} />, path: '/reports' },
  { id: 'ai-insights', label: 'تحليلات الذكاء الاصطناعي', icon: <BrainCircuit size={20} />, path: '/ai-insights' },
  { id: 'security', label: 'الأمن والامتثال', icon: <ShieldCheck size={20} />, path: '/security' },
];

export const BOTTOM_NAV = [
  { id: 'settings', label: 'إعدادات المنصة', icon: <Settings size={20} /> },
  { id: 'help', label: 'مركز المساعدة', icon: <HelpCircle size={20} /> },
];
