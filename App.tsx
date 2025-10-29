import React, { useState, useMemo, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, NavLink, useLocation } from 'react-router-dom';
import { Home, ClipboardList, Droplet, Archive, Shield, BarChart2, Sun, Moon, Users, BookOpen, Settings, Globe } from 'lucide-react';
import Dashboard from './components/Dashboard';
import DailyLog from './components/DailyLog';
import FlockManagement from './components/FlockManagement';
import Inventory from './components/Inventory';
import Health from './components/Health';
import Reports from './components/Reports';
import Planner from './components/Planner';
import AppSettings from './components/Settings'; // Renamed to avoid conflict
import type { DailyLogEntry, Flock, InventoryItem, HealthLog, PlannerData } from './types';
import { initialFlocks, initialInventory, initialHealthLogs, initialPlannerData } from './constants';
import AiAssistant from './components/AiAssistant';
import { useTranslation } from './contexts/LanguageContext';

const AppLogo: React.FC = () => (
    <svg
      className="w-8 h-8 mr-2"
      viewBox="0 0 64 64"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Egg */}
      <path
        d="M32 60 C12 60 12 35 32 12 C52 35 52 60 32 60 Z"
        className="fill-current text-orange-200 dark:text-orange-900/50"
      />
      {/* Chicken Head and Comb */}
      <g className="fill-current text-orange-500">
        <path d="M32,16 C40,16 42,26 32,26 C22,26 24,16 32,16 Z" />
        <path d="M28 18 L28 14 C28 12, 30 12, 30 14 L30 16 Z" />
        <path d="M32 16 L32 10 C32 8, 34 8, 34 10 L34 14 Z" />
        <path d="M36 18 L36 14 C36 12, 38 12, 38 14 L38 16 Z" />
        {/* Eye */}
        <circle cx="36" cy="22" r="1.5" className="fill-current text-gray-800 dark:text-white" />
      </g>
    </svg>
  );

const App: React.FC = () => {
    const { t, language, setLanguage } = useTranslation();
    const [isLangDropdownOpen, setIsLangDropdownOpen] = useState(false);
    const langDropdownRef = useRef<HTMLDivElement>(null);

    const [dailyLogs, setDailyLogs] = useState<DailyLogEntry[]>(() => {
        const saved = localStorage.getItem('dailyLogs');
        return saved ? JSON.parse(saved) : [];
    });
    
    const [flocks, setFlocks] = useState<Flock[]>(() => {
        const saved = localStorage.getItem('flocks');
        return saved ? JSON.parse(saved) : initialFlocks;
    });

    const [inventory, setInventory] = useState<InventoryItem[]>(() => {
        const saved = localStorage.getItem('inventory');
        return saved ? JSON.parse(saved) : initialInventory;
    });

    const [healthLogs, setHealthLogs] = useState<HealthLog[]>(() => {
        const saved = localStorage.getItem('healthLogs');
        return saved ? JSON.parse(saved) : initialHealthLogs;
    });

    const [plannerData, setPlannerData] = useState<PlannerData>(() => {
        const saved = localStorage.getItem('plannerData');
        return saved ? JSON.parse(saved) : initialPlannerData;
    });

    const [isDarkMode, setIsDarkMode] = useState(() => {
        const saved = localStorage.getItem('isDarkMode');
        return saved ? JSON.parse(saved) : false;
    });

    useEffect(() => { localStorage.setItem('dailyLogs', JSON.stringify(dailyLogs)); }, [dailyLogs]);
    useEffect(() => { localStorage.setItem('flocks', JSON.stringify(flocks)); }, [flocks]);
    useEffect(() => { localStorage.setItem('inventory', JSON.stringify(inventory)); }, [inventory]);
    useEffect(() => { localStorage.setItem('healthLogs', JSON.stringify(healthLogs)); }, [healthLogs]);
    useEffect(() => { localStorage.setItem('plannerData', JSON.stringify(plannerData)); }, [plannerData]);
    useEffect(() => { localStorage.setItem('isDarkMode', JSON.stringify(isDarkMode)); }, [isDarkMode]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (langDropdownRef.current && !langDropdownRef.current.contains(event.target as Node)) {
                setIsLangDropdownOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const handleLanguageChange = (lang: string) => {
        setLanguage(lang);
        setIsLangDropdownOpen(false);
    };

    const addDailyLog = (log: Omit<DailyLogEntry, 'id' | 'date'>) => {
        const newLog: DailyLogEntry = {
            id: Date.now(),
            date: new Date().toISOString().split('T')[0],
            ...log
        };
        setDailyLogs(prevLogs => [newLog, ...prevLogs]);
    };

    const deleteFlock = (flockId: string) => {
        if (window.confirm(t('flock.deleteConfirmation'))) {
            setFlocks(prev => prev.filter(f => f.id !== flockId));
            setDailyLogs(prev => prev.filter(log => log.flockId !== flockId));
            setHealthLogs(prev => prev.filter(log => log.flockId !== flockId));
        }
    };

    const toggleTheme = () => {
        setIsDarkMode(!isDarkMode);
    };
    
    const hasLowStockAlert = useMemo(() => {
        return inventory.some(item =>
            item.lowStockThreshold != null && item.quantity < item.lowStockThreshold
        );
    }, [inventory]);

    const themeClass = isDarkMode ? 'dark bg-gray-900 text-gray-100' : 'bg-gray-100 text-gray-800';

    return (
        <div className={`${themeClass} min-h-screen flex flex-col md:flex-row transition-colors duration-300`}>
            <HashRouter>
                <aside className="bg-white dark:bg-gray-800 text-gray-800 dark:text-gray-100 w-full md:w-64 flex-shrink-0 shadow-lg md:sticky top-0 h-auto md:h-screen z-20">
                    <div className="p-4 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
                        <div className="flex items-center">
                            <AppLogo />
                            <h1 className="text-2xl font-bold text-orange-500">FarmPro</h1>
                        </div>
                         <div className="flex items-center space-x-2">
                            <div className="relative" ref={langDropdownRef}>
                                <button onClick={() => setIsLangDropdownOpen(prev => !prev)} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition" aria-label="Change language">
                                    <Globe size={20} />
                                </button>
                                <div className={`absolute right-0 mt-2 w-28 bg-white dark:bg-gray-800 border dark:border-gray-700 rounded-md shadow-lg transition-opacity z-10 ${isLangDropdownOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}`}>
                                    <a onClick={() => handleLanguageChange('en')} className={`block px-4 py-2 text-sm cursor-pointer ${language === 'en' ? 'bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>English</a>
                                    <a onClick={() => handleLanguageChange('te')} className={`block px-4 py-2 text-sm cursor-pointer ${language === 'te' ? 'bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>తెలుగు</a>
                                    <a onClick={() => handleLanguageChange('hi')} className={`block px-4 py-2 text-sm cursor-pointer ${language === 'hi' ? 'bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>हिन्दी</a>
                                </div>
                            </div>
                             <button onClick={toggleTheme} className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-700 transition">
                                {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
                            </button>
                        </div>
                    </div>
                    <nav className="mt-4">
                        <NavItem to="/" icon={<Home size={20} />}>{t('nav.dashboard')}</NavItem>
                        <NavItem to="/daily-log" icon={<ClipboardList size={20} />}>{t('nav.dailyLog')}</NavItem>
                        <NavItem to="/flock" icon={<Users size={20} />}>{t('nav.flock')}</NavItem>
                        <NavItem to="/inventory" icon={<Archive size={20} />} hasAlert={hasLowStockAlert}>{t('nav.inventory')}</NavItem>
                        <NavItem to="/health" icon={<Shield size={20} />}>{t('nav.health')}</NavItem>
                        <NavItem to="/reports" icon={<BarChart2 size={20} />}>{t('nav.reports')}</NavItem>
                        <NavItem to="/planner" icon={<BookOpen size={20} />}>{t('nav.planner')}</NavItem>
                        <NavItem to="/settings" icon={<Settings size={20} />}>{t('nav.settings')}</NavItem>
                    </nav>
                </aside>
                <main className="flex-1 p-4 md:p-8 overflow-y-auto">
                    <Routes>
                        <Route path="/" element={<Dashboard dailyLogs={dailyLogs} flocks={flocks} isDarkMode={isDarkMode} plannerData={plannerData} />} />
                        <Route path="/daily-log" element={<DailyLog addDailyLog={addDailyLog} dailyLogs={dailyLogs} setDailyLogs={setDailyLogs} flocks={flocks} />} />
                        <Route path="/flock" element={<FlockManagement flocks={flocks} setFlocks={setFlocks} deleteFlock={deleteFlock} />} />
                        <Route path="/inventory" element={<Inventory inventory={inventory} setInventory={setInventory} />} />
                        <Route path="/health" element={<Health healthLogs={healthLogs} setHealthLogs={setHealthLogs} flocks={flocks}/>} />
                        <Route path="/reports" element={<Reports dailyLogs={dailyLogs} flocks={flocks} isDarkMode={isDarkMode} />} />
                        <Route path="/planner" element={<Planner plannerData={plannerData} setPlannerData={setPlannerData} />} />
                        <Route path="/settings" element={<AppSettings 
                            appData={{ dailyLogs, flocks, inventory, healthLogs, plannerData }}
                            setDailyLogs={setDailyLogs}
                            setFlocks={setFlocks}
                            setInventory={setInventory}
                            setHealthLogs={setHealthLogs}
                            setPlannerData={setPlannerData}
                        />} />
                    </Routes>
                </main>
                <AiAssistant dailyLogs={dailyLogs} flocks={flocks} inventory={inventory} healthLogs={healthLogs} />
            </HashRouter>
        </div>
    );
};

interface NavItemProps {
    to: string;
    icon: React.ReactNode;
    children: React.ReactNode;
    hasAlert?: boolean;
}

const NavItem: React.FC<NavItemProps> = ({ to, icon, children, hasAlert }) => {
    const location = useLocation();
    const isActive = location.pathname === to;

    const activeClasses = 'bg-orange-100 dark:bg-orange-900/50 text-orange-600 dark:text-orange-400 border-r-4 border-orange-500';
    const inactiveClasses = 'hover:bg-gray-100 dark:hover:bg-gray-700';

    return (
        <NavLink
            to={to}
            className={`flex items-center justify-between px-4 py-3 text-sm font-medium transition-colors ${isActive ? activeClasses : inactiveClasses}`}
        >
            <div className="flex items-center space-x-3">
                 {icon}
                <span>{children}</span>
            </div>
            {hasAlert && <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-pulse"></span>}
        </NavLink>
    );
};


export default App;