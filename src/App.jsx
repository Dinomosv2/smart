import React, { useState } from "react";
import {
  User, Lock, Clock, Bell, Activity, Image as ImageIcon,
  ChevronRight, ArrowLeft, Mail, Phone, ScanFace, 
  LogOut, Menu, Check, Calendar, ShieldCheck, Box, BatteryLow, Megaphone
} from "lucide-react";

/* ===================== 🛠️ UI CONFIG 🛠️ ===================== */
const CONFIG = {
  pageBg: "bg-[#0B1B2B] md:bg-gray-200", 
  cardBg: "bg-[#0B1B2B] md:bg-white",
  textMain: "text-white md:text-slate-800",
  textSub: "text-gray-400 md:text-slate-500",
};

/* ===================== COMPONENTS ===================== */

// 1. หน้าเข้าสู่ระบบ (Login)
const LoginScreen = ({ onLogin }) => (
  <div className="min-h-screen h-screen w-full flex flex-col md:flex-row md:items-center md:justify-center bg-white md:bg-gray-100 font-sans overflow-hidden">
    <div className="w-full h-full md:h-auto md:max-w-4xl md:flex md:shadow-2xl md:rounded-[30px] md:overflow-hidden flex flex-col md:flex-row bg-white">
      <div className="h-[40%] md:h-[600px] md:w-1/2 bg-white flex flex-col items-center justify-center p-8 relative z-0">
        <div className="mb-2">
          <img src="/Capture.PNG" alt="Logo" className="w-48 md:w-64 h-auto object-contain" />
        </div>
        <h2 className="font-bold text-xl tracking-tight text-center text-[#0B1B2B] -mt-2">Smart Parcel Locker</h2>
      </div>
      <div className="flex-1 bg-[#0B1B2B] flex flex-col items-center justify-start md:justify-center px-8 pt-10 md:pt-8 pb-10 rounded-t-[40px] md:rounded-none z-10 shadow-[0_-15px_50px_rgba(0,0,0,0.3)] md:shadow-none">
        <h1 className="text-4xl font-bold mb-8 text-white tracking-tight">เข้าสู่ระบบ</h1>
        <div className="w-full max-w-xs space-y-5 mb-10">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-lg"><User className="text-slate-600" size={24} /></div>
            <div className="flex-1 h-11 bg-white rounded-full overflow-hidden shadow-md"><input className="w-full h-full px-5 bg-transparent outline-none text-slate-800 placeholder:text-slate-400 font-bold text-sm" placeholder="อีเมลหรือเบอร์มือถือ" /></div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center flex-shrink-0 shadow-lg"><Lock className="text-slate-600" size={24} /></div>
            <div className="flex-1 h-11 bg-white rounded-full overflow-hidden shadow-md"><input type="password" className="w-full h-full px-5 bg-transparent outline-none text-slate-800 placeholder:text-slate-400 font-bold text-sm" placeholder="รหัสผ่าน" /></div>
          </div>
        </div>
        <button onClick={onLogin} className="w-full max-w-[200px] h-12 rounded-2xl font-bold text-xl shadow-xl text-white bg-[#1E88E5] hover:bg-[#1976D2] active:scale-95 transition-all">เข้าสู่ระบบ</button>
        <button className="mt-5 font-bold text-sm text-[#FF4D4D] hover:underline transition-colors">ลืมรหัสผ่าน</button>
      </div>
    </div>
  </div>
);

// 2. หน้าควบคุม (Dashboard)
const DashboardScreen = ({ onMenu }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPreActive, setIsPreActive] = useState(false);

  return (
    <div className={`min-h-screen md:flex md:items-center md:justify-center transition-colors duration-500 ${CONFIG.pageBg} md:p-4`}>
      <div className={`flex flex-col w-full min-h-screen md:min-h-0 md:max-w-5xl md:rounded-[40px] shadow-2xl overflow-hidden ${CONFIG.cardBg}`}>
        <div className="p-6 md:p-10 flex flex-col h-full">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className={`text-3xl md:text-4xl font-black ${CONFIG.textMain}`}>ตู้พัสดุ</h1>
              <p className={CONFIG.textSub}>สถานะ: {isOpen ? "ไม่ได้ล็อก" : "ล็อกอยู่"}</p>
            </div>
            <button onClick={onMenu} className={`p-3 rounded-full hover:bg-black/10 transition-all ${CONFIG.textMain}`}><Menu size={32} /></button>
          </div>
          <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-10">
            <div className="lg:col-span-2 rounded-3xl p-4 md:p-6 bg-black/20 md:bg-slate-50 md:border h-full flex flex-col justify-center">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-full">
                    <div className="rounded-2xl overflow-hidden relative aspect-video bg-black">
                      <img src="\นอก.PNG" className="w-full h-full object-cover opacity-80" />
                      <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">LIVE</div>
                    </div>
                    <div className="rounded-2xl overflow-hidden relative aspect-video bg-black">
                      <img src="\กล่อง.PNG" className="w-full h-full object-cover opacity-80" />
                      <div className="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">LIVE</div>
                    </div>
                </div>
            </div>
            <div className="lg:col-span-1 rounded-3xl p-8 flex flex-col items-center justify-center gap-8 bg-black/20 md:bg-slate-50 md:border">
              <button onClick={() => setIsOpen(!isOpen)} className={`w-40 h-40 rounded-full text-white text-3xl font-black shadow-lg hover:scale-105 active:scale-95 transition-all flex flex-col items-center justify-center gap-2 ${isOpen ? "bg-[#48BB78]" : "bg-[#E53E3E]"}`}>
                <Lock size={40}/> {isOpen ? "เปิด" : "ปิด"}
              </button>
              <div onClick={() => setIsPreActive(!isPreActive)} className={`flex items-center gap-3 px-6 py-3 rounded-xl cursor-pointer select-none ${CONFIG.textMain}`}>
                <div className={`w-6 h-6 border-2 rounded flex items-center justify-center ${isPreActive ? 'bg-green-500 border-green-500 text-white' : 'border-current'}`}>
                  {isPreActive && <Check size={16} />}
                </div>
                <span className="font-bold text-sm">เปิด-ปิดล่วงหน้าอัตโนมัติ</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


// 3. หน้าเมนูหลักและหน้าย่อย (Menu & Sub-screens)
const MenuScreen = ({ onBack, onLogout }) => {
  const [activeTab, setActiveTab] = useState("personal");
  const [mobilePage, setMobilePage] = useState("menu");
  
  // States สำหรับหน้าย่อย
  const [isEditingTime, setIsEditingTime] = useState(false);
  const [timerSettings, setTimerSettings] = useState({ openIn: "5", closeIn: "5" });
  
  // States สำหรับการแจ้งเตือน (Radio Buttons)
  const [notifConfig, setNotifConfig] = useState({
    unlock: "เปิด",
    open: "เปิด",
    detect: "เปิด",
    alarm: "ปิด"
  });

  const menuItems = [
    { id: "personal", icon: User, label: "ข้อมูลส่วนตัว" },
    { id: "timer", icon: Clock, label: "ตั้งค่าเวลาการเปิด-ปิด" },
    { id: "notification", icon: Bell, label: "ตั้งค่าการแจ้งเตือน" },
    { id: "activity", icon: Activity, label: "กิจกรรมของตู้นิรภัย" },
    { id: "history", icon: ImageIcon, label: "รูปภาพย้อนหลัง" },
  ];

  const renderContent = (tabId) => {
    const Wrapper = ({ children }) => <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">{children}</div>;

    switch (tabId) {
      case "personal":
        return (
          <Wrapper>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-6">
              {[
                { label: 'อีเมล', val: '66021498@gmaill.com', icon: Mail },
                { label: 'เบอร์โทร', val: '999-999-9999', icon: Phone },
                { label: 'ข้อมูลใบหน้า', val: 'บันทึกแล้ว', icon: ScanFace },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-3 border-b border-slate-50 last:border-0">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center"><item.icon size={20} className="text-slate-600" /></div>
                    <div><p className="text-xs text-slate-500 font-bold">{item.label}</p><p className="font-bold text-slate-800">{item.val}</p></div>
                  </div>
                  <button className="text-red-500 text-sm font-bold hover:underline">แก้ไข</button>
                </div>
              ))}
            </div>
          </Wrapper>
        );

      case "timer":
        return (
          <Wrapper>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-slate-100 space-y-8">
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">เวลาเปิดในอีก(นาที):</label>
                  <input disabled={!isEditingTime} value={timerSettings.openIn} type="number" className={`w-full h-12 px-5 rounded-2xl border-2 font-bold outline-none ${isEditingTime ? "border-blue-500" : "border-slate-800 bg-slate-50"}`} onChange={e=>setTimerSettings({...timerSettings, openIn:e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">เวลาปิดในอีก(นาที):</label>
                  <input disabled={!isEditingTime} value={timerSettings.closeIn} type="number" className={`w-full h-12 px-5 rounded-2xl border-2 font-bold outline-none ${isEditingTime ? "border-blue-500" : "border-slate-800 bg-slate-50"}`} onChange={e=>setTimerSettings({...timerSettings, closeIn:e.target.value})} />
                </div>
              </div>
              <div className="flex justify-center gap-4">
                {!isEditingTime ? (
                  <button onClick={()=>setIsEditingTime(true)} className="w-32 py-2.5 bg-[#FF4D4D] text-white rounded-full font-bold shadow-lg">แก้ไข</button>
                ) : (
                  <>
                    <button onClick={()=>setIsEditingTime(false)} className="w-28 py-2.5 bg-[#FF4D4D] text-white rounded-full font-bold">ยกเลิก</button>
                    <button onClick={() => { setIsEditingTime(false); alert("บันทึกเวลาเรียบร้อยแล้ว"); }} className="w-28 py-2.5 bg-[#48BB78] text-white rounded-full font-bold">ยืนยัน</button>
                  </>
                )}
              </div>
            </div>
          </Wrapper>
        );

      case "notification": // หน้าแจ้งเตือนตามภาพ fc439d
        const notifItems = [
          { id: 'unlock', label: 'แจ้งเตือนการปลดล็อก-ล็อกตู้' },
          { id: 'open', label: 'แจ้งเตือนการเปิด-ปิดตู้' },
          { id: 'detect', label: 'แจ้งเตือนการตรวจพบพัสดุ' },
          { id: 'alarm', label: 'แจ้งเตือนสัญญาณกันขโมย' },
        ];
        return (
          <Wrapper>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-6">
              {notifItems.map((item) => (
                <div key={item.id} className="space-y-3 pb-4 border-b border-slate-50 last:border-0">
                  <p className="font-bold text-slate-800 text-sm">{item.label}</p>
                  <div className="flex flex-col gap-2 ml-4">
                    {['ปิด', 'เปิด'].map((status) => (
                      <label key={status} className="flex items-center gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center">
                          <input 
                            type="radio" 
                            name={item.id} 
                            checked={notifConfig[item.id] === status}
                            onChange={() => setNotifConfig({...notifConfig, [item.id]: status})}
                            className="peer appearance-none w-5 h-5 border-2 border-slate-800 rounded-full checked:border-slate-800 transition-all"
                          />
                          <div className="absolute w-2.5 h-2.5 bg-slate-800 rounded-full scale-0 peer-checked:scale-100 transition-transform" />
                        </div>
                        <span className="text-sm font-bold text-slate-700 group-hover:text-black">{status}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </Wrapper>
        );

      case "activity":
        return (
          <Wrapper>
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100">
              {[
                { label: "การเปิด-ปิดตู้", icon: Lock },
                { label: "ยืนยันตัวด้วยใบหน้า", icon: ShieldCheck },
                { label: "ตรวจพบพัสดุภายในตู้", icon: Box },
                { label: "เวลาแบตเตอรี่ต่ำ", icon: BatteryLow },
                { label: "เวลาเตือนสัญญาณกันขโมย", icon: Megaphone },
              ].map((item, i) => (
                <button key={i} className="w-full flex items-center justify-between p-5 border-b border-slate-50 last:border-0 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center"><item.icon size={20} className="text-slate-600" /></div>
                    <span className="font-bold text-slate-800">{item.label}</span>
                  </div>
                  <ChevronRight size={18} className="text-slate-400" />
                </button>
              ))}
            </div>
          </Wrapper>
        );

      case "history":
        return (
          <Wrapper>
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-6 flex flex-col items-center">
              <div className="w-full relative">
                <select className="w-full h-10 px-4 rounded-full border-2 border-slate-800 font-bold text-slate-800 appearance-none bg-white outline-none">
                  <option>17/11/2569 20:00</option>
                  <option>17/11/2569 18:30</option>
                </select>
                <div className="absolute right-4 top-2 pointer-events-none"><ChevronRight className="rotate-90 text-slate-800" size={20} /></div>
              </div>
              <div className="w-full rounded-2xl border-[3px] border-slate-800 overflow-hidden">
                <img src="\นอก.PNG" className="w-full aspect-[4/3] object-cover" />
              </div>
              <p className="text-[10px] text-slate-400 font-bold italic">รูปภาพที่บันทึกโดยกล้องภายในตู้</p>
            </div>
          </Wrapper>
        );

      default:
        return null;
    }
  };

  /* --- Navigation Logic (คงเดิมตามโค้ดของคุณ) --- */
  if (mobilePage !== "menu" && window.innerWidth < 768) {
    return (
      <div className="min-h-screen flex flex-col bg-slate-50">
        <div className="p-5 flex items-center bg-white shadow-sm border-b">
          <button onClick={() => setMobilePage("menu")} className="p-2 -ml-2"><ArrowLeft /></button>
          <h2 className="flex-1 text-center font-bold text-slate-800 pr-8">{menuItems.find(m => m.id === mobilePage)?.label}</h2>
        </div>
        <div className="p-6 flex-1">{renderContent(mobilePage)}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen md:flex md:items-center md:justify-center bg-gray-200 md:p-6">
      <div className="w-full md:max-w-5xl h-screen md:h-[700px] flex flex-col md:flex-row bg-white md:rounded-[40px] shadow-2xl overflow-hidden">
        <div className="w-full md:w-80 bg-slate-50 border-r border-slate-100 flex flex-col">
          <div className="p-8 border-b flex items-center gap-4">
            <button onClick={onBack} className="p-2 hover:bg-slate-200 rounded-full transition-colors"><ArrowLeft /></button>
            <h2 className="text-xl font-bold text-slate-800">การตั้งค่า</h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-1">
            {menuItems.map(item => (
              <button key={item.id} onClick={() => window.innerWidth < 768 ? setMobilePage(item.id) : setActiveTab(item.id)} className={`w-full flex items-center gap-4 p-4 rounded-2xl font-bold transition-all ${activeTab === item.id && window.innerWidth >= 768 ? 'bg-[#0B1B2B] text-white shadow-lg' : 'text-slate-600 hover:bg-slate-200'}`}>
                <item.icon size={22} /><span className="flex-1 text-left">{item.label}</span><ChevronRight size={16} className="opacity-50" />
              </button>
            ))}
          </div>
          <div className="p-8 border-t"><button onClick={onLogout} className="flex items-center gap-3 text-red-500 font-bold w-full p-4 rounded-2xl hover:bg-red-50 transition-colors"><LogOut size={20} /> ออกจากระบบ</button></div>
        </div>
        <div className="hidden md:flex flex-1 flex-col bg-slate-50/30">
          <div className="p-8 border-b bg-white"><h2 className="text-2xl font-black text-slate-800">{menuItems.find(m => m.id === activeTab)?.label}</h2></div>
          <div className="p-10 overflow-y-auto flex-1">{renderContent(activeTab)}</div>
        </div>
      </div>
    </div>
  );
};

/* ===================== MAIN APP ===================== */
export default function App() {
  const [page, setPage] = useState("login");
  return (
    <div className="font-sans">
      {page === "login" && <LoginScreen onLogin={() => setPage("dashboard")} />}
      {page === "dashboard" && <DashboardScreen onMenu={() => setPage("menu")} />}
      {page === "menu" && <MenuScreen onBack={() => setPage("dashboard")} onLogout={() => setPage("login")} />}
    </div>
  );
}