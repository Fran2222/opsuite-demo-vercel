import React, { useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import {
  Activity, ArrowRight, BarChart3, Bell, Boxes, Building2, CheckCircle2, ChevronRight,
  ClipboardList, CreditCard, FileText, Gauge, Grid3X3, HelpCircle, Home, LineChart,
  PackageCheck, Play, Plus, Receipt, RefreshCcw, ShieldCheck, ShoppingCart, Sparkles,
  Users, WalletCards, X, Zap
} from 'lucide-react'
import './styles.css'

const modules = [
  { key: 'crm', name: 'CRM', icon: Users, desc: 'Track leads, opportunities, follow-ups, and client handoff.', stat: '18 active leads', tone: 'blue' },
  { key: 'projects', name: 'Projects', icon: ClipboardList, desc: 'Monitor project stages, tasks, deadlines, and progress.', stat: '9 ongoing', tone: 'violet' },
  { key: 'inventory', name: 'Inventory', icon: Boxes, desc: 'See stock levels, alerts, transfers, and warehouse movement.', stat: '24 low-stock', tone: 'cyan' },
  { key: 'purchasing', name: 'Purchasing', icon: PackageCheck, desc: 'Review requests, purchase orders, receiving, and bills.', stat: '7 pending PO', tone: 'green' },
  { key: 'sales', name: 'Sales / POS', icon: ShoppingCart, desc: 'Preview POS flow, invoices, receipts, and collections.', stat: '₱84.5K today', tone: 'pink' },
  { key: 'accounting', name: 'Accounting', icon: WalletCards, desc: 'View expenses, journal entries, reports, and cash movement.', stat: '₱312K balance', tone: 'amber' },
  { key: 'hr', name: 'HR & Payroll', icon: Building2, desc: 'Manage people, attendance, leave, payroll, and evaluations.', stat: '42 employees', tone: 'orange' },
  { key: 'reports', name: 'Reports', icon: BarChart3, desc: 'Executive snapshots and operational performance insights.', stat: '12 dashboards', tone: 'teal' }
]

const seed = {
  leads: [
    { id: 1, client: 'Northline Trading', value: '₱180K', stage: 'Qualified', priority: 'High' },
    { id: 2, client: 'UrbanCare Clinic', value: '₱95K', stage: 'Proposal', priority: 'Medium' },
    { id: 3, client: 'Metro Services Group', value: '₱240K', stage: 'Negotiation', priority: 'High' },
  ],
  projects: [
    { name: 'Inventory Automation', progress: 72, due: '7 days', status: 'On track' },
    { name: 'Queue System Rollout', progress: 88, due: '2 days', status: 'Review' },
    { name: 'HR Workflow Setup', progress: 43, due: '12 days', status: 'Active' },
  ],
  stock: [
    { sku: 'ITM-1042', name: 'Network Cable Box', qty: 9, min: 15 },
    { sku: 'ITM-2031', name: 'Access Point Unit', qty: 4, min: 8 },
    { sku: 'ITM-8870', name: 'Printer Paper Roll', qty: 12, min: 30 },
  ],
  approvals: [
    { type: 'Purchase Request', ref: 'PR-2026-018', owner: 'Operations', amount: '₱32,400' },
    { type: 'Expense Claim', ref: 'EX-2026-044', owner: 'Project Team', amount: '₱8,950' },
    { type: 'Leave Request', ref: 'LV-2026-102', owner: 'HR', amount: '2 days' },
  ]
}

const activitiesBase = [
  'Lead moved to Proposal stage.',
  'Low-stock alert generated for warehouse item.',
  'Purchase request routed for approval.',
  'Project task marked complete.',
  'Sales receipt posted to accounting.',
]

function getInitialState() {
  try {
    const saved = localStorage.getItem('opsuite-demo-state')
    if (saved) return JSON.parse(saved)
  } catch {}
  return {
    activeModule: 'command',
    sales: 84500,
    cash: 312000,
    tasksDone: 38,
    approvalsOpen: 7,
    activities: activitiesBase.map((text, i) => ({ id: i + 1, text, time: `${9 + i}:1${i} AM` }))
  }
}

function App() {
  const [state, setState] = useState(getInitialState)
  const [tutorial, setTutorial] = useState(null)
  const path = window.location.pathname
  const page = path.includes('/demo/') ? path.split('/').pop() : path === '/demo' ? 'demo' : 'home'

  function update(next) {
    const value = typeof next === 'function' ? next(state) : next
    setState(value)
    try { localStorage.setItem('opsuite-demo-state', JSON.stringify(value)) } catch {}
  }

  function addActivity(text) {
    update(prev => ({ ...prev, activities: [{ id: Date.now(), text, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }, ...prev.activities].slice(0, 8) }))
  }

  function navigate(to) {
    window.history.pushState({}, '', to)
    window.dispatchEvent(new PopStateEvent('popstate'))
  }

  React.useEffect(() => {
    const onPop = () => setState(s => ({ ...s }))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const ctx = { state, update, addActivity, navigate, tutorial, setTutorial }

  return (
    <div className="app-shell">
      <div className="noise" />
      <div className="orb orb-a" />
      <div className="orb orb-b" />
      <Nav navigate={navigate} />
      {page === 'home' && <HomePage {...ctx} />}
      {page === 'demo' && <DemoPortal {...ctx} />}
      {page === 'command-center' && <CommandCenter {...ctx} />}
      {['crm','projects','inventory','purchasing','sales','accounting','hr','reports'].includes(page) && <ModulePage moduleKey={page} {...ctx} />}
      <FloatingHelp setTutorial={setTutorial} />
      {tutorial && <TutorialOverlay tutorial={tutorial} setTutorial={setTutorial} />}
    </div>
  )
}

function Nav({ navigate }) {
  return <header className="nav-wrap">
    <button className="brand" onClick={() => navigate('/')}> <span className="logo"><Sparkles size={20}/></span><span><b>Opsuite</b><small>Interactive demo</small></span></button>
    <nav className="nav-scroll">
      <button onClick={() => navigate('/')}>Overview</button>
      <button onClick={() => navigate('/demo')}>Demo Portal</button>
      <button onClick={() => navigate('/demo/command-center')}>Command Center</button>
      <button onClick={() => navigate('/demo/crm')}>CRM</button>
      <button onClick={() => navigate('/demo/inventory')}>Inventory</button>
      <button onClick={() => navigate('/demo/reports')}>Reports</button>
    </nav>
    <button className="launch" onClick={() => navigate('/demo/command-center')}>Launch Demo <ArrowRight size={16}/></button>
  </header>
}

function HomePage({ navigate }) {
  return <main className="container hero-grid">
    <section className="hero-copy">
      <div className="eyebrow"><Zap size={16}/> Front-end product preview</div>
      <h1>Modern business automation demo for operations, sales, HR, and finance.</h1>
      <p>A neutral, animated product preview that helps clients visualize how an integrated business system can connect CRM, projects, inventory, purchasing, sales, accounting, and HR workflows.</p>
      <div className="hero-actions"><button className="primary" onClick={() => navigate('/demo/command-center')}>Open Command Center <ChevronRight size={18}/></button><button className="secondary" onClick={() => navigate('/demo')}>Choose a Module</button></div>
      <div className="trust-row"><span><ShieldCheck size={15}/>Frontend only</span><span><ShieldCheck size={15}/>No database</span><span><ShieldCheck size={15}/>Neutral branding</span><span><ShieldCheck size={15}/>Vercel ready</span></div>
    </section>
    <section className="hero-device">
      <div className="device-top"><span/><span/><span/><b>Live command preview</b></div>
      <div className="mini-dashboard">
        <Kpi icon={Gauge} label="Automation Health" value="92%" />
        <Kpi icon={Users} label="Active Leads" value="18" />
        <Kpi icon={Boxes} label="Stock Alerts" value="24" />
        <Kpi icon={Receipt} label="Collections" value="₱84.5K" />
      </div>
      <div className="flow-line"><span>Lead</span><i/><span>Project</span><i/><span>Invoice</span><i/><span>Report</span></div>
    </section>
  </main>
}

function DemoPortal({ navigate }) {
  return <main className="container page-stack">
    <section className="page-head"><div><div className="eyebrow"><Grid3X3 size={16}/> Demo views</div><h1>Choose an interactive workspace.</h1><p>Open the all-in-one command center or inspect specific modules individually.</p></div></section>
    <div className="portal-grid">
      <button className="portal-card featured" onClick={() => navigate('/demo/command-center')}><span className="portal-icon"><Gauge/></span><h3>All-in-One Command Center</h3><p>Executive dashboard with all major modules visible on one screen.</p><b>Open workspace <ArrowRight size={16}/></b></button>
      {modules.map(m => <button key={m.key} className="portal-card" onClick={() => navigate(`/demo/${m.key}`)}><span className="portal-icon"><m.icon/></span><h3>{m.name}</h3><p>{m.desc}</p><b>{m.stat}</b></button>)}
    </div>
  </main>
}

function CommandCenter({ state, addActivity, update, setTutorial, navigate }) {
  const selected = modules.find(m => m.key === state.activeModule) || modules[0]
  const metrics = useMemo(() => [
    { icon: Users, label: 'Active Leads', value: '18', caption: '+4 this week' },
    { icon: LineChart, label: 'Sales Today', value: `₱${(state.sales/1000).toFixed(1)}K`, caption: 'POS + collections' },
    { icon: Boxes, label: 'Inventory Alerts', value: '24', caption: 'Needs restock' },
    { icon: CheckCircle2, label: 'Approvals Open', value: state.approvalsOpen, caption: 'Waiting action' },
  ], [state])

  return <main className="container page-stack command-page">
    <section className="command-hero module-frame intro-zone" data-label="EXECUTIVE VIEW">
      <div><div className="eyebrow"><Activity size={16}/> One-page vision board</div><h1>Operations command center.</h1><p>All major workflows in one place: lead tracking, project movement, inventory alerts, approvals, sales, accounting, HR signals, and reports.</p></div>
      <div className="tutorial-card"><b>New here?</b><span>Use tutorial mode to understand the flow.</span><button onClick={() => setTutorial(0)}>Start Tutorial <Play size={15}/></button></div>
    </section>

    <section className="workflow module-frame" data-label="WORKFLOW GUIDE">
      {['Lead captured','Project created','Stock checked','Purchase approved','Sale recorded','Reports updated'].map((s, i) => <div className="workflow-step" key={s}><span>{i+1}</span><b>{s}</b></div>)}
    </section>

    <section className="kpi-grid">{metrics.map(m => <Kpi key={m.label} {...m}/>)}</section>

    <section className="command-grid">
      <div className="module-frame command-map" data-label="MODULE MAP">
        <PanelTitle icon={Grid3X3} title="Business Modules" desc="Click a module to preview its role in the system." />
        <div className="module-buttons">{modules.map(m => <button className={`module-pill ${state.activeModule === m.key ? 'active' : ''}`} key={m.key} onClick={() => { update({...state, activeModule: m.key}); addActivity(`${m.name} workspace opened.`) }}><m.icon size={18}/><span>{m.name}</span><small>{m.stat}</small></button>)}</div>
      </div>
      <div className="module-frame module-preview" data-label="ACTIVE WORKSPACE">
        <PanelTitle icon={selected.icon} title={selected.name} desc={selected.desc} />
        <WorkspacePreview active={selected.key} addActivity={addActivity} state={state} update={update} />
      </div>
      <div className="module-frame approval-panel" data-label="APPROVAL QUEUE">
        <PanelTitle icon={Bell} title="Pending Approvals" desc="Sample routing of requests that need action." />
        {seed.approvals.map(a => <div className="approval" key={a.ref}><span><b>{a.type}</b><small>{a.ref} • {a.owner}</small></span><strong>{a.amount}</strong></div>)}
        <button className="wide-action" onClick={() => { update({...state, approvalsOpen: Math.max(0, state.approvalsOpen - 1)}); addActivity('One approval was processed.') }}>Approve One Request</button>
      </div>
      <div className="module-frame activity-feed" data-label="AUDIT TRAIL">
        <PanelTitle icon={Activity} title="Live Activity Feed" desc="Local demo actions appear here." />
        {state.activities.map(a => <div className="feed-item" key={a.id}><small>{a.time}</small><span>{a.text}</span></div>)}
      </div>
    </section>
  </main>
}

function ModulePage({ moduleKey, navigate, addActivity, state, update }) {
  const mod = modules.find(m => m.key === moduleKey)
  return <main className="container page-stack">
    <section className="page-head module-frame" data-label="MODULE PREVIEW"><div><div className="eyebrow"><mod.icon size={16}/> {mod.name}</div><h1>{mod.name} workspace.</h1><p>{mod.desc}</p></div><button className="secondary" onClick={() => navigate('/demo/command-center')}>Back to Command Center</button></section>
    <div className="single-module"><WorkspacePreview active={moduleKey} addActivity={addActivity} state={state} update={update}/></div>
  </main>
}

function WorkspacePreview({ active, addActivity, state, update }) {
  if (active === 'crm') return <div className="preview-stack"><div className="pipeline">{['New','Qualified','Proposal'].map((s, i) => <div className="stage" key={s}><b>{s}</b>{seed.leads.filter((_,ix)=>ix===i).map(l => <article key={l.id}><strong>{l.client}</strong><span>{l.value} • {l.priority}</span></article>)}</div>)}</div><button className="wide-action" onClick={() => addActivity('New demo lead captured from web inquiry.')}>Add Demo Lead</button></div>
  if (active === 'projects') return <div className="preview-stack">{seed.projects.map(p => <div className="project-row" key={p.name}><span><b>{p.name}</b><small>{p.status} • due in {p.due}</small></span><div className="bar"><i style={{width:`${p.progress}%`}} /></div><strong>{p.progress}%</strong></div>)}</div>
  if (active === 'inventory') return <div className="preview-stack">{seed.stock.map(s => <div className="stock-row" key={s.sku}><span><b>{s.name}</b><small>{s.sku} • minimum {s.min}</small></span><strong className={s.qty < s.min ? 'danger' : ''}>{s.qty} left</strong></div>)}<button className="wide-action" onClick={() => addActivity('Restock request generated for low inventory item.')}>Create Restock Request</button></div>
  if (active === 'purchasing') return <div className="preview-stack"><FlowCards items={['Request','Quotation','Purchase Order','Receiving','Bill']} /><button className="wide-action" onClick={() => addActivity('Purchase order moved to receiving stage.')}>Advance PO Flow</button></div>
  if (active === 'sales') return <div className="preview-stack"><div className="receipt-card"><Receipt/><h3>POS Transaction</h3><p>Sample receipt posted to sales and accounting.</p><b>₱4,250.00</b></div><button className="wide-action" onClick={() => { update({...state, sales: state.sales + 4250}); addActivity('Sample POS sale posted.') }}>Post Demo Sale</button></div>
  if (active === 'accounting') return <div className="preview-stack"><div className="ledger-grid"><Kpi icon={WalletCards} label="Cash Position" value={`₱${Math.round(state.cash/1000)}K`} /><Kpi icon={FileText} label="Journal Entries" value="128" /><Kpi icon={CreditCard} label="Expenses" value="₱42K" /></div><button className="wide-action" onClick={() => addActivity('Accounting report refreshed.')}>Refresh Financial Snapshot</button></div>
  if (active === 'hr') return <div className="preview-stack"><FlowCards items={['Employee 201','Attendance','Leave','Payroll','Evaluation']} /><button className="wide-action" onClick={() => addActivity('HR attendance summary recalculated.')}>Run HR Summary</button></div>
  return <div className="preview-stack"><div className="chart-mock"><span/><span/><span/><span/><span/></div><button className="wide-action" onClick={() => addActivity('Executive report exported in demo mode.')}>Generate Report Preview</button></div>
}

function FlowCards({ items }) { return <div className="flow-cards">{items.map((it,i)=><div className="flow-card" key={it}><span>{i+1}</span><b>{it}</b><ChevronRight size={16}/></div>)}</div> }
function PanelTitle({ icon: Icon, title, desc }) { return <div className="panel-title"><Icon size={18}/><span><b>{title}</b><small>{desc}</small></span></div> }
function Kpi({ icon: Icon, label, value, caption }) { return <div className="kpi"><Icon size={18}/><strong>{value}</strong><span>{label}</span>{caption && <small>{caption}</small>}</div> }
function FloatingHelp({ setTutorial }) { return <button className="float-help" onClick={() => setTutorial(0)}><HelpCircle size={18}/> Tutorial</button> }

const tutorialSteps = [
  { title: 'Executive Overview', text: 'This top area explains the purpose of the one-page ERP command center.', selector: '.intro-zone' },
  { title: 'Workflow Guide', text: 'This shows the usual business flow from lead capture to reports.', selector: '.workflow' },
  { title: 'Business Modules', text: 'Click any module to change the active workspace preview.', selector: '.command-map' },
  { title: 'Active Workspace', text: 'This panel shows the selected module with sample interactions.', selector: '.module-preview' },
  { title: 'Approvals', text: 'Approvals represent request routing across departments.', selector: '.approval-panel' },
  { title: 'Activity Feed', text: 'Every demo action is logged here so the client sees system movement.', selector: '.activity-feed' }
]
function TutorialOverlay({ tutorial, setTutorial }) {
  const step = tutorialSteps[tutorial]
  React.useEffect(() => {
    document.querySelectorAll('.tutorial-focus').forEach(el => el.classList.remove('tutorial-focus'))
    const el = document.querySelector(step.selector)
    if (el) { el.classList.add('tutorial-focus'); el.scrollIntoView({ behavior: 'smooth', block: 'center' }) }
    return () => document.querySelectorAll('.tutorial-focus').forEach(el => el.classList.remove('tutorial-focus'))
  }, [tutorial])
  return <><div className="tutorial-backdrop"/><aside className="tutorial-pop"><button className="x" onClick={() => setTutorial(null)}><X size={18}/></button><small>Workflow • {tutorial+1} of {tutorialSteps.length}</small><h3>{step.title}</h3><p>{step.text}</p><div className="progress">{tutorialSteps.map((_,i)=><span key={i} className={i===tutorial?'on':''}/>)}</div><div className="tutorial-actions"><button className="secondary" onClick={() => setTutorial(Math.max(0,tutorial-1))}>Back</button><button className="primary" onClick={() => tutorial === tutorialSteps.length - 1 ? setTutorial(null) : setTutorial(tutorial+1)}>{tutorial === tutorialSteps.length - 1 ? 'Done' : 'Next'} <ArrowRight size={16}/></button></div></aside></>
}

createRoot(document.getElementById('root')).render(<><App/><Analytics /></>)
