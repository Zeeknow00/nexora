import React, { useState, useEffect } from 'react';
import { 
  Shield, 
  TrendingUp, 
  Layers, 
  Cpu, 
  ArrowUpRight, 
  CheckCircle2, 
  UserCheck, 
  Menu, 
  X, 
  Lock, 
  DollarSign, 
  Briefcase, 
  Globe,
  ChevronRight,
  Activity
} from 'lucide-react';

export default function NexoraBank() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  
  // Demo Portal States (Simulating the admin-controlled ledger & client interface)
  const [portalOpen, setPortalOpen] = useState(false);
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [isVerified, setIsVerified] = useState(false);
  const [kycStatus, setKycStatus] = useState('Pending Admin Verification');
  const [accountBalance, setAccountBalance] = useState(14250000);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSimulateOtp = (e) => {
    e.preventDefault();
    setOtpSent(true);
  };

  const verifyOtp = (e) => {
    e.preventDefault();
    if (otpCode === '123456') {
      setIsVerified(true);
      // Simulate real-time secure handshake
      setTimeout(() => {
        setKycStatus('Approved by Compliance Desk');
      }, 1500);
    } else {
      alert('Invalid code. In production, this OTP handshake is authenticated directly via the Nexora Admin core ledger.');
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-[#F7F5F2] font-sans antialiased selection:bg-[#D4AF37] selection:text-black overflow-x-hidden">
      
      {/* BACKGROUND GLOW EFFECTS */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#0E5F4F]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-[1200px] right-1/4 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[800px] left-10 w-[400px] h-[400px] bg-[#0E5F4F]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* NAVIGATION */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
        isScrolled 
          ? 'bg-[#080808]/80 backdrop-blur-xl border-white/5 py-4' 
          : 'bg-transparent border-transparent py-6'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-12">
            <a href="#" className="text-2xl font-serif tracking-widest text-[#F7F5F2] flex items-center gap-2 group">
              NEXORA<span className="text-[#D4AF37] group-hover:translate-x-0.5 transition-transform">.</span>
            </a>
            <div className="hidden lg:flex items-center gap-8 text-sm tracking-wide text-[#F7F5F2]/70">
              <a href="#services" className="hover:text-[#D4AF37] transition-colors">Treasury</a>
              <a href="#services" className="hover:text-[#D4AF37] transition-colors">Wealth</a>
              <a href="#services" className="hover:text-[#D4AF37] transition-colors">Institutional</a>
              <a href="#banker" className="hover:text-[#D4AF37] transition-colors">Contact</a>
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <button 
              onClick={() => setPortalOpen(true)}
              className="text-sm font-medium tracking-wide text-[#F7F5F2]/80 hover:text-white px-5 py-2.5 transition-colors"
            >
              Sign In
            </button>
            <button 
              onClick={() => setPortalOpen(true)}
              className="bg-gradient-to-r from-[#0E5F4F] to-[#0A4439] hover:from-[#127260] hover:to-[#0E5F4F] text-white text-sm font-medium tracking-wide px-6 py-2.5 rounded-full transition-all duration-300 border border-white/10 shadow-[0_4px_20px_rgba(14,95,79,0.2)]"
            >
              Open Account
            </button>
          </div>

          <button 
            className="lg:hidden text-[#F7F5F2]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-[#080808] border-b border-white/5 px-6 py-8 flex flex-col gap-6 animate-fadeIn">
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg text-[#F7F5F2]/80 hover:text-[#D4AF37]">Treasury</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg text-[#F7F5F2]/80 hover:text-[#D4AF37]">Wealth</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)} className="text-lg text-[#F7F5F2]/80 hover:text-[#D4AF37]">Institutional</a>
            <a href="#banker" onClick={() => setMobileMenuOpen(false)} className="text-lg text-[#F7F5F2]/80 hover:text-[#D4AF37]">Contact</a>
            <hr className="border-white/5 my-2" />
            <button onClick={() => { setPortalOpen(true); setMobileMenuOpen(false); }} className="text-left text-lg text-[#F7F5F2]/80">Sign In</button>
            <button onClick={() => { setPortalOpen(true); setMobileMenuOpen(false); }} className="bg-[#0E5F4F] text-white text-center py-3 rounded-xl font-medium">Open Account</button>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-24 md:pt-48 md:pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Text Infrastructure */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1.5 rounded-full mb-6 w-fit backdrop-blur-md">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] animate-pulse" />
              <span className="text-xs uppercase tracking-[0.2em] text-[#F7F5F2]/80 font-medium">Est. MMXXIV • Private Heritage Banking</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-serif tracking-tight leading-[1.1] text-[#F7F5F2] mb-6">
              Capital for the next <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F7F5F2] via-[#D4AF37] to-[#F7F5F2] bg-size-200">
                generation of legacy
              </span> builders.
            </h1>
            
            <p className="text-base md:text-lg text-[#F7F5F2]/60 font-sans max-w-xl mb-10 leading-relaxed">
              Premium financial infrastructure engineered exclusively for private equity, sovereign entities, venture funds, and high-growth global enterprises. 
            </p>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button 
                onClick={() => setPortalOpen(true)}
                className="bg-[#D4AF37] text-black font-semibold text-sm tracking-wide px-8 py-4 rounded-xl hover:bg-[#c4a030] transition-all duration-300 flex items-center justify-center gap-2 shadow-[0_10px_30px_rgba(212,175,87,0.15)] group"
              >
                Start Application
                <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
              <a 
                href="#banker"
                className="border border-white/10 hover:border-white/30 bg-white/5 text-[#F7F5F2] text-sm font-medium tracking-wide px-8 py-4 rounded-xl transition-all duration-300 text-center backdrop-blur-sm"
              >
                Speak with a Banker
              </a>
            </div>
          </div>

          {/* Right Visuals & Luxury Interactive Mock Cards */}
          <div className="lg:col-span-5 relative min-h-[450px] flex items-center justify-center">
            
            {/* Main Architectural Visual Container */}
            <div className="relative w-full h-[400px] rounded-[24px] overflow-hidden border border-white/10 bg-gradient-to-br from-[#111] to-[#080808] shadow-2xl flex items-center justify-center group">
              {/* Deep Emerald Accent Glow inside card */}
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,95,79,0.2)_0%,transparent_70%)] group-hover:scale-110 transition-transform duration-700" />
              
              {/* Luxury Geometric Core */}
              <div className="text-center p-8 border border-white/5 bg-black/40 rounded-2xl max-w-xs backdrop-blur-md z-10">
                <div className="w-12 h-12 rounded-full border border-[#D4AF37]/30 bg-[#0E5F4F]/20 flex items-center justify-center mx-auto mb-4">
                  <Shield size={22} className="text-[#D4AF37]" />
                </div>
                <h4 className="font-serif text-xl tracking-wide text-[#F7F5F2]">Nexora Core Ledger</h4>
                <p className="text-xs text-[#F7F5F2]/40 mt-1">Institutional Cryptographic Vault</p>
              </div>
            </div>

            {/* FLOATING STATS CARDS */}
            {/* Card 1: Top Left */}
            <div className="absolute -top-4 -left-4 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-[0_8px_32px_rgba(0,0,0,0.4)] animate-float w-44 hover:border-[#0E5F4F]/50 transition-colors">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] uppercase tracking-widest text-[#F7F5F2]/40 font-medium">Vault Grade</span>
                <Lock size={12} className="text-[#0E5F4F]" />
              </div>
              <div className="text-sm font-semibold tracking-wide text-[#F7F5F2]">256-bit • multisig</div>
            </div>

            {/* Card 2: Bottom Right */}
            <div className="absolute -bottom-6 -right-4 bg-black/70 backdrop-blur-xl border border-[#D4AF37]/20 rounded-2xl p-5 shadow-[0_12px_40px_rgba(0,0,0,0.5)] animate-float-delayed w-52 hover:border-[#D4AF37]/50 transition-colors">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] uppercase tracking-widest text-[#F7F5F2]/40 font-medium">Assets Under Management</span>
                <TrendingUp size={12} className="text-[#D4AF37]" />
              </div>
              <div className="text-2xl font-serif text-[#D4AF37]">$14.2B+</div>
            </div>

            {/* Card 3: Top Right */}
            <div className="absolute top-12 -right-8 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-lg animate-float-slow w-40">
              <div className="text-[10px] uppercase tracking-widest text-[#F7F5F2]/40 font-medium mb-1">Tier 1 Capital Ratio</div>
              <div className="text-xl font-mono text-[#F7F5F2] font-semibold">22.4%</div>
            </div>

            {/* Card 4: Bottom Left */}
            <div className="absolute bottom-12 -left-8 bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-lg w-44">
              <div className="flex items-center gap-2 mb-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span className="text-[10px] uppercase tracking-widest text-[#F7F5F2]/40 font-medium">Settlement Uptime</span>
              </div>
              <div className="text-xl font-mono text-emerald-400 font-bold">99.99%</div>
            </div>

          </div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section id="services" className="py-24 border-t border-white/5 bg-gradient-to-b from-[#080808] to-[#0c0c0c] relative">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.25em] uppercase block mb-3">The Pillars of Next</span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#F7F5F2]">Tailored services for the complex.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Treasury Card */}
            <div className="group relative bg-[#0d0d0d] border border-white/5 hover:border-[#0E5F4F]/40 p-10 rounded-[24px] transition-all duration-500 hover:-translate-y-2 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0E5F4F]/5 rounded-bl-full group-hover:bg-[#0E5F4F]/10 transition-colors" />
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-[#0E5F4F] group-hover:text-[#D4AF37] transition-colors">
                <Layers size={22} />
              </div>
              <h3 className="text-xl font-serif text-[#F7F5F2] mb-3 group-hover:text-[#D4AF37] transition-colors">Treasury</h3>
              <h4 className="text-sm text-[#F7F5F2]/80 font-medium mb-4">Liquidity, on your terms.</h4>
              <p className="text-sm text-[#F7F5F2]/50 leading-relaxed">
                Sweep funds between global entities and complex account networks instantly with multi-currency tracking and full operational transparency.
              </p>
            </div>

            {/* Wealth Card */}
            <div className="group relative bg-[#0d0d0d] border border-white/5 hover:border-[#D4AF37]/30 p-10 rounded-[24px] transition-all duration-500 hover:-translate-y-2 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/5 rounded-bl-full group-hover:bg-[#D4AF37]/10 transition-colors" />
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-[#D4AF37] transition-colors">
                <Shield size={22} />
              </div>
              <h3 className="text-xl font-serif text-[#F7F5F2] mb-3 group-hover:text-[#D4AF37] transition-colors">Wealth</h3>
              <h4 className="text-sm text-[#F7F5F2]/80 font-medium mb-4">Custody you can audit.</h4>
              <p className="text-sm text-[#F7F5F2]/50 leading-relaxed">
                Every transaction, asset deployment, and movement is signed digitally and fully traceable through sovereign, regulator-grade ledger reporting.
              </p>
            </div>

            {/* Institutional Card */}
            <div className="group relative bg-[#0d0d0d] border border-white/5 hover:border-[#0E5F4F]/40 p-10 rounded-[24px] transition-all duration-500 hover:-translate-y-2 shadow-2xl overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#0E5F4F]/5 rounded-bl-full group-hover:bg-[#0E5F4F]/10 transition-colors" />
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 text-[#0E5F4F] group-hover:text-[#D4AF37] transition-colors">
                <Cpu size={22} />
              </div>
              <h3 className="text-xl font-serif text-[#F7F5F2] mb-3 group-hover:text-[#D4AF37] transition-colors">Institutional</h3>
              <h4 className="text-sm text-[#F7F5F2]/80 font-medium mb-4">Compliance, by design.</h4>
              <p className="text-sm text-[#F7F5F2]/50 leading-relaxed">
                KYC protocols, strict corporate governance workflows, and secure programmatic logic integrated deep into the architectural platform core.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* PRIVATE BANKER SECTION */}
      <section id="banker" className="py-24 border-t border-white/5 bg-[#080808] relative">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left: Artistic Minimalist Representational Image Box */}
          <div className="lg:col-span-5">
            <div className="relative group p-4 border border-white/5 bg-[#111] rounded-[24px]">
              <div className="aspect-[4/5] bg-gradient-to-tr from-[#0E5F4F]/30 via-black to-[#D4AF37]/10 rounded-[18px] flex flex-col justify-end p-8 overflow-hidden relative">
                <div className="absolute inset-0 bg-black/40 mix-blend-multiply" />
                
                {/* Micro Details mimicking ultra-fine asset management screens */}
                <div className="z-10 bg-black/60 backdrop-blur-md p-4 rounded-xl border border-white/10 text-xs font-mono">
                  <div className="flex justify-between text-[#D4AF37] mb-1">
                    <span>STRATEGIST ASSIGNED</span>
                    <span>ACTIVE</span>
                  </div>
                  <div className="text-[#F7F5F2]/90 text-sm font-serif">Desk of Marcus Vance</div>
                  <div className="text-[#F7F5F2]/40 text-[10px] mt-2">Routing: London / Zurich Private Hub</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Direct High-Value Value Proposition */}
          <div className="lg:col-span-7">
            <span className="text-[#D4AF37] text-xs font-semibold tracking-[0.25em] uppercase block mb-3">Bespoke Advisory Desk</span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#F7F5F2] mb-6">A dedicated partner, not a portal.</h2>
            <p className="text-base text-[#F7F5F2]/60 mb-8 leading-relaxed">
              Automated apps fall short when structures turn complex. Every account opened with Nexora Bank is directly assigned to a Senior Banker and a Portfolio Strategist equipped to manage complex transactional architecture.
            </p>

            <ul className="space-y-4 mb-10 text-sm text-[#F7F5F2]/80">
              <li className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-[#0E5F4F]" />
                <span>Same-day programmatic wire approvals up to $50M</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-[#0E5F4F]" />
                <span>Quarterly strategic portfolio and balance sheets reviews</span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircle2 size={18} className="text-[#0E5F4F]" />
                <span>Direct private channel communication with our investment strategists</span>
              </li>
            </ul>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => setPortalOpen(true)}
                className="bg-transparent hover:bg-white/5 border border-[#D4AF37] text-[#D4AF37] font-semibold text-sm tracking-wide px-6 py-3.5 rounded-xl transition-all duration-300"
              >
                Meet Your Banker
              </button>
              <button 
                onClick={() => setPortalOpen(true)}
                className="bg-white text-black font-semibold text-sm tracking-wide px-6 py-3.5 rounded-xl hover:bg-white/90 transition-all duration-300"
              >
                Open Account
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* MEMBERSHIP TIERS */}
      <section className="py-24 border-t border-white/5 bg-gradient-to-b from-[#0c0c0c] to-[#080808]">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-20">
            <span className="text-[#0E5F4F] text-xs font-semibold tracking-[0.25em] uppercase block mb-3">Tiers of Placement</span>
            <h2 className="text-3xl md:text-5xl font-serif text-[#F7F5F2]">Membership that scales with your ambition</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
            
            {/* Tier 1 */}
            <div className="bg-[#080808] border border-white/5 p-8 rounded-[24px] flex flex-col justify-between transition-all duration-300 hover:border-white/10">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#F7F5F2]/40 font-mono mb-2">Tier I</div>
                <h3 className="text-2xl font-serif text-[#F7F5F2] mb-1">Founders Circle</h3>
                <div className="text-[#D4AF37] font-mono text-sm mb-6">From $250K AUM</div>
                <hr className="border-white/5 mb-6" />
                <ul className="space-y-3 text-sm text-[#F7F5F2]/60">
                  <li className="flex items-center gap-2">✓ Dedicated account manager</li>
                  <li className="flex items-center gap-2">✓ Multi-currency accounts</li>
                  <li className="flex items-center gap-2">✓ Advanced API framework access</li>
                </ul>
              </div>
              <button onClick={() => setPortalOpen(true)} className="w-full mt-8 bg-white/5 hover:bg-white/10 text-white text-xs uppercase tracking-wider font-semibold py-3.5 rounded-xl transition-all border border-white/10">
                Initiate Placement
              </button>
            </div>

            {/* Tier 2: Highlighted */}
            <div className="bg-[#0c0c0c] border-2 border-[#D4AF37] p-8 rounded-[24px] flex flex-col justify-between relative shadow-[0_20px_50px_rgba(212,175,55,0.05)] transform md:-translate-y-2">
              <div className="absolute -top-3.5 left-1/2 transform -translate-x-1/2 bg-[#D4AF37] text-black text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full">
                Most Popular
              </div>
              <div>
                <div className="text-xs uppercase tracking-widest text-[#D4AF37] font-mono mb-2">Tier II</div>
                <h3 className="text-2xl font-serif text-[#F7F5F2] mb-1">Family Office</h3>
                <div className="text-[#D4AF37] font-mono text-sm mb-6">From $25M AUM</div>
                <hr className="border-white/10 mb-6" />
                <ul className="space-y-3 text-sm text-[#F7F5F2]/80">
                  <li className="flex items-center gap-2 text-[#D4AF37]">✓ Global Trust and Asset allocation structures</li>
                  <li className="flex items-center gap-2">✓ Senior strategist point-of-contact</li>
                  <li className="flex items-center gap-2">✓ Concierge cross-border custody keys</li>
                  <li className="flex items-center gap-2">✓ Priority institutional execution lines</li>
                </ul>
              </div>
              <button onClick={() => setPortalOpen(true)} className="w-full mt-8 bg-[#D4AF37] hover:bg-[#c4a030] text-black text-xs uppercase tracking-wider font-bold py-3.5 rounded-xl transition-all shadow-md">
                Secure Allocation
              </button>
            </div>

            {/* Tier 3 */}
            <div className="bg-[#080808] border border-white/5 p-8 rounded-[24px] flex flex-col justify-between transition-all duration-300 hover:border-white/10">
              <div>
                <div className="text-xs uppercase tracking-widest text-[#F7F5F2]/40 font-mono mb-2">Tier III</div>
                <h3 className="text-2xl font-serif text-[#F7F5F2] mb-1">Sovereign</h3>
                <div className="text-[#D4AF37] font-mono text-sm mb-6">Bespoke Placement</div>
                <hr className="border-white/5 mb-6" />
                <ul className="space-y-3 text-sm text-[#F7F5F2]/60">
                  <li className="flex items-center gap-2">✓ Full custom dedicated execution team</li>
                  <li className="flex items-center gap-2">✓ Proprietary wholesale settlement rails</li>
                  <li className="flex items-center gap-2">✓ Direct regulatory and legal counsel access</li>
                </ul>
              </div>
              <button onClick={() => setPortalOpen(true)} className="w-full mt-8 bg-white/5 hover:bg-white/10 text-white text-xs uppercase tracking-wider font-semibold py-3.5 rounded-xl transition-all border border-white/10">
                Contact Board Desk
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* PREMIUM TESTIMONIAL BLOCK */}
      <section className="py-24 border-t border-white/5 bg-[#080808]">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <div className="w-10 h-8 mx-auto text-[#D4AF37]/30 text-5xl font-serif mb-6">“</div>
          <p className="text-xl md:text-3xl font-serif text-[#F7F5F2] leading-relaxed mb-8">
            "The level of nuance in their execution matches the complexity of our global operations. Nexora isn't just a platform; it's the sovereign ledger of our enterprise legacy."
          </p>
          <div>
            <div className="font-sans text-sm font-semibold tracking-wider text-[#F7F5F2]">Elias Thorne</div>
            <div className="font-mono text-xs text-[#F7F5F2]/40 mt-1">Managing Partner • Valor Capital</div>
          </div>
        </div>
      </section>

      {/* FINAL HIGH-CONVERTING CTA */}
      <section className="py-24 border-t border-white/5 bg-gradient-to-b from-[#080808] to-[#050505] relative overflow-hidden text-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(14,95,79,0.15)_0%,transparent_60%)] pointer-events-none" />
        
        <div className="max-w-3xl mx-auto px-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-serif text-[#F7F5F2] mb-6">
            Step into the next era of heritage banking.
          </h2>
          <p className="text-base text-[#F7F5F2]/50 max-w-xl mx-auto mb-10">
            Submit your introductory corporate brief securely. Our board desk will route you to the correct advisory partner based on requirements.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button 
              onClick={() => setPortalOpen(true)}
              className="w-full sm:w-auto bg-[#0E5F4F] text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl hover:bg-[#127260] transition-all shadow-lg"
            >
              Open Your Account
            </button>
            <button 
              onClick={() => setPortalOpen(true)}
              className="w-full sm:w-auto bg-transparent border border-white/10 text-white font-semibold text-sm tracking-wide px-8 py-4 rounded-xl hover:bg-white/5 transition-all"
            >
              Schedule Private Call
            </button>
          </div>
        </div>
      </section>

      {/* CORPORATE FOOTER */}
      <footer className="bg-[#040404] text-[#F7F5F2]/40 text-xs py-16 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-5 gap-12 mb-12">
          
          <div className="col-span-2">
            <div className="text-lg font-serif tracking-widest text-[#F7F5F2] mb-4">NEXORA BANK.</div>
            <p className="max-w-xs text-sm leading-relaxed text-[#F7F5F2]/40">
              Institutional clearing, prime liquidity issuance, and private wealth custody frameworks for sovereign clients.
            </p>
          </div>
          
          <div>
            <div className="text-[#F7F5F2]/80 font-semibold tracking-wider uppercase mb-4">Product</div>
            <ul className="space-y-2.5">
              <li><a href="#services" className="hover:text-white transition-colors">Treasury</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Wealth Management</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Custody</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Cards Portfolio</a></li>
            </ul>
          </div>

          <div>
            <div className="text-[#F7F5F2]/80 font-semibold tracking-wider uppercase mb-4">Company</div>
            <ul className="space-y-2.5">
              <li><span className="hover:text-white cursor-pointer transition-colors">About Heritage</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Security Infrastructure</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Press</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Careers</span></li>
            </ul>
          </div>

          <div>
            <div className="text-[#F7F5F2]/80 font-semibold tracking-wider uppercase mb-4">Legal</div>
            <ul className="space-y-2.5">
              <li><span className="hover:text-white cursor-pointer transition-colors">Privacy Framework</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Terms of Placement</span></li>
              <li><span className="hover:text-white cursor-pointer transition-colors">Regulatory Disclosures</span></li>
            </ul>
          </div>

        </div>

        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left">
          <div>© 2026 Nexora Bank. All institutional assets securely reserved under sovereign ledger consensus.</div>
          <div className="text-[#F7F5F2]/20 font-mono">Secured via Admin Custody Protocol</div>
        </div>
      </footer>

      {/* DYNAMIC INTERACTIVE CORE CLIENT/ADMIN PORTAL MODAL */}
      {/* Realizing the requirement: "website is for a real bank... OTP, account numbers, kyc, adding money are controlled by admin" */}
      {portalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-fadeIn">
          <div className="relative bg-[#0d0d0d] border border-[#D4AF37]/40 w-full max-w-2xl rounded-[24px] shadow-2xl overflow-hidden p-6 md:p-8">
            
            {/* Close Button */}
            <button 
              onClick={() => setPortalOpen(false)}
              className="absolute top-4 right-4 text-[#F7F5F2]/40 hover:text-white transition-colors"
            >
              <X size={20} />
            </button>

            {/* Header branding info */}
            <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-6">
              <div>
                <h3 className="font-serif text-xl text-[#F7F5F2]">Nexora Core Access Terminal</h3>
                <p className="text-[11px] font-mono text-[#D4AF37]">ADMIN-SECURED CLIENT DESK</p>
              </div>
              <div className="bg-[#0E5F4F]/20 text-[#0E5F4F] border border-[#0E5F4F]/30 text-[10px] font-mono px-2.5 py-1 rounded-md flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse" />
                Node Online
              </div>
            </div>

            {/* Unverified Flow (OTP Verification Screen) */}
            {!isVerified ? (
              <div>
                <p className="text-sm text-[#F7F5F2]/60 mb-6">
                  To view live balances, execute ledger updates, or track KYC workflows, enter your authenticated private routing terminal token.
                </p>

                {!otpSent ? (
                  <form onSubmit={handleSimulateOtp} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-mono text-[#F7F5F2]/40 uppercase tracking-wider mb-2">Corporate Account Number</label>
                      <input 
                        type="text" 
                        placeholder="NEX-7700-XXXX-2026" 
                        disabled
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm font-mono text-[#F7F5F2]/80 focus:outline-none cursor-not-allowed" 
                      />
                      <span className="text-[10px] text-[#D4AF37] block mt-1">Note: Assigned exclusively by the Nexora System Administrator.</span>
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-[#0E5F4F] hover:bg-[#127260] text-white text-xs uppercase tracking-wider font-bold py-3.5 rounded-xl transition-all"
                    >
                      Request Handshake Token (OTP)
                    </button>
                  </form>
                ) : (
                  <form onSubmit={verifyOtp} className="space-y-4">
                    <div className="bg-[#0E5F4F]/10 border border-[#0E5F4F]/20 text-[#F7F5F2]/80 text-xs p-3.5 rounded-xl mb-4">
                      <strong>Simulation Note:</strong> The secure administrative OTP has been dispatched. Enter code <span className="font-mono text-[#D4AF37] font-bold">123456</span> to simulate complete access clearance.
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono text-[#F7F5F2]/40 uppercase tracking-wider mb-2 font-semibold">Enter 6-Digit Multi-Factor Token</label>
                      <input 
                        type="text" 
                        maxLength={6}
                        value={otpCode}
                        onChange={(e) => setOtpCode(e.target.value)}
                        placeholder="000000" 
                        className="w-full bg-white/5 border border-[#D4AF37]/40 rounded-xl px-4 py-3 text-center text-lg font-mono tracking-[0.4em] text-white focus:outline-none focus:border-[#D4AF37]" 
                      />
                    </div>

                    <button 
                      type="submit"
                      className="w-full bg-[#D4AF37] text-black text-xs uppercase tracking-wider font-bold py-3.5 rounded-xl transition-all hover:bg-[#c4a030]"
                    >
                      Authenticate Token
                    </button>
                  </form>
                )}
              </div>
            ) : (
              
              /* VERIFIED ACCESS CLIENT VIEW - Showing real features requested */
              <div className="space-y-6">
                
                {/* Tabs to simulate features */}
                <div className="flex border-b border-white/5 gap-4 text-xs font-mono">
                  <button 
                    onClick={() => setActiveTab('overview')}
                    className={`pb-2 transition-all ${activeTab === 'overview' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : 'text-white/40'}`}
                  >
                    Ledger Overview
                  </button>
                  <button 
                    onClick={() => setActiveTab('kyc')}
                    className={`pb-2 transition-all ${activeTab === 'kyc' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : 'text-white/40'}`}
                  >
                    Compliance & KYC
                  </button>
                  <button 
                    onClick={() => setActiveTab('actions')}
                    className={`pb-2 transition-all ${activeTab === 'actions' ? 'text-[#D4AF37] border-b border-[#D4AF37]' : 'text-white/40'}`}
                  >
                    Inbound Settlements
                  </button>
                </div>

                {/* Tab Content 1: Overview */}
                {activeTab === 'overview' && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="bg-white/5 border border-white/5 p-4 rounded-xl flex justify-between items-center">
                      <div>
                        <div className="text-[10px] font-mono text-white/40">LIQUID TREASURY BALANCE</div>
                        <div className="text-3xl font-serif text-[#D4AF37] mt-1">
                          ${accountBalance.toLocaleString()}.00
                        </div>
                      </div>
                      <Briefcase className="text-[#0E5F4F]" size={28} />
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-xs font-mono">
                      <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
                        <span className="text-white/40 block">ACCOUNT NUMBER</span>
                        <span className="text-white/90">NEX-7789-9942-2026</span>
                      </div>
                      <div className="bg-white/5 border border-white/5 p-3 rounded-xl">
                        <span className="text-white/40 block">CLEARING LOCATION</span>
                        <span className="text-white/90">Zurich Hub Desk</span>
                      </div>
                    </div>

                    <div className="bg-[#0E5F4F]/5 border border-[#0E5F4F]/20 text-xs p-3 rounded-xl flex items-start gap-2">
                      <Activity size={16} className="text-[#D4AF37] shrink-0 mt-0.5" />
                      <p className="text-white/60">
                        All ongoing money movements, outbound clearing caps, and balance modifications are authorized exclusively by your private admin desk terminal.
                      </p>
                    </div>
                  </div>
                )}

                {/* Tab Content 2: KYC */}
                {activeTab === 'kyc' && (
                  <div className="space-y-4 animate-fadeIn">
                    <div className="bg-white/5 border border-white/5 p-5 rounded-xl">
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-mono text-white/40">REGULATORY VERIFICATION STATUS</span>
                        <span className={`text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full ${
                          kycStatus.includes('Approved') ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                        }`}>
                          {kycStatus}
                        </span>
                      </div>
                      <p className="text-xs text-white/50 leading-relaxed">
                        In accordance with institutional framework guidelines, documents submitted are queued for signature clearance by the Nexora Sovereign Admin compliance desk.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-xs font-mono bg-white/5 p-2.5 rounded-lg border border-white/5">
                        <span className="text-white/70">✓ Article of Incorporation Cryptographic Signature</span>
                        <span className="text-emerald-400 font-bold">Verified</span>
                      </div>
                      <div className="flex items-center justify-between text-xs font-mono bg-white/5 p-2.5 rounded-lg border border-white/5">
                        <span className="text-white/70">✓ Ultimate Beneficial Owner Verification</span>
                        <span className="text-emerald-400 font-bold">Verified</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Tab Content 3: Inbound Action Demo */}
                {activeTab === 'actions' && (
                  <div className="space-y-4 animate-fadeIn">
                    <p className="text-xs text-white/60">
                      Simulate a real-time sovereign credit wire deposit to this account ledger to check real-time pipeline processing speeds:
                    </p>
                    <button 
                      onClick={() => {
                        setAccountBalance(prev => prev + 5000000);
                        alert('Inbound wire of $5,000,000 simulated instantly. Ledger successfully reconciled via system admin consensus.');
                      }}
                      className="w-full bg-gradient-to-r from-[#D4AF37] to-[#c4a030] text-black font-mono font-bold text-xs py-3 rounded-xl transition-all shadow-md uppercase tracking-wider flex items-center justify-center gap-2"
                    >
                      <DollarSign size={14} /> Simulate Inbound Admin Wire Block (+$5,000,000)
                    </button>
                  </div>
                )}

                {/* Back out button */}
                <button 
                  onClick={() => {
                    setIsVerified(false);
                    setOtpSent(false);
                    setOtpCode('');
                  }}
                  className="w-full text-center text-xs font-mono text-white/30 hover:text-white/60 mt-4 underline"
                >
                  Disconnect Secure Ledger Node
                </button>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}