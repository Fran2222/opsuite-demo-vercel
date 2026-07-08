import React, { useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { Analytics } from '@vercel/analytics/react'
import {
  Activity, BarChart3, Bell, Boxes, BriefcaseBusiness, Building2, CalendarDays,
  CheckCircle2, ChevronDown, ClipboardList, CreditCard, FileText, Gauge, Home,
  Menu, PackageCheck, Plus, RefreshCcw, Search, Settings, ShieldCheck, ShoppingCart,
  Users, WalletCards, X
} from 'lucide-react'
import './styles.css'

const moduleList = [
  { key: 'dashboard', label: 'Dashboard', icon: Home, hint: 'Company overview' },
  { key: 'crm', label: 'CRM', icon: Users, hint: 'Leads and clients' },
  { key: 'projects', label: 'Projects', icon: ClipboardList, hint: 'Tasks and progress' },
  { key: 'inventory', label: 'Inventory', icon: Boxes, hint: 'Stock and warehouse' },
  { key: 'purchasing', label: 'Purchasing', icon: PackageCheck, hint: 'PO and receiving' },
  { key: 'sales', label: 'Sales / POS', icon: ShoppingCart, hint: 'Sales and invoices' },
  { key: 'accounting', label: 'Accounting', icon: WalletCards, hint: 'Cash and reports' },
  { key: 'hr', label: 'HR & Payroll', icon: Building2, hint: 'People operations' },
  { key: 'reports', label: 'Reports', icon: BarChart3, hint: 'Management reports' }
]

const leads = [
  { company: 'Northline Trading', owner: 'Sales Team', stage: 'New Lead', value: '₱180,000', status: 'High' },
  { company: 'UrbanCare Clinic', owner: 'Account Manager', stage: 'Proposal', value: '₱95,000', status: 'Medium' },
  { company: 'Metro Services Group', owner: 'Operations', stage: 'Qualified', value: '₱240,000', status: 'High' },
  { company: 'GreenMart Retail', owner: 'Sales Team', stage: 'Contacted', value: '₱60,000', status: 'Low' }
]

const projects = [
  { name: 'Inventory Automation', client: 'Retail Operations', progress: 72, due: 'Jul 18', status: 'On Track' },
  { name: 'Queue System Rollout', client: 'Service Center', progress: 88, due: 'Jul 12', status: 'For Review' },
  { name: 'HR Workflow Setup', client: 'Corporate Office', progress: 43, due: 'Jul 30', status: 'Active' }
]

const stock = [
  { sku: 'ITM-1042', item: 'Network Cable Box', warehouse: 'Main Stockroom', qty: 9, min: 15 },
  { sku: 'ITM-2031', item: 'Access Point Unit', warehouse: 'Technical Storage', qty: 4, min: 8 },
  { sku: 'ITM-8870', item: 'Printer Paper Roll', warehouse: 'Front Desk', qty: 12, min: 30 }
]

const approvals = [
  { type: 'Purchase Request', ref: 'PR-2026-018', requester: 'Operations', amount: '₱32,400', status: 'For Approval' },
  { type: 'Expense Claim', ref: 'EX-2026-044', requester: 'Project Team', amount: '₱8,950', status: 'Review' },
  { type: 'Leave Request', ref: 'LV-2026-102', requester: 'HR', amount: '2 days', status: 'Pending' }
]

const transactions = [
  { ref: 'INV-2026-031', type: 'Invoice', party: 'Metro Services Group', amount: '₱42,000', status: 'Open' },
  { ref: 'OR-2026-144', type: 'Collection', party: 'Northline Trading', amount: '₱18,500', status: 'Posted' },
  { ref: 'BILL-2026-025', type: 'Supplier Bill', party: 'Generic Supplier', amount: '₱11,200', status: 'Due' }
]

const people = [
  { name: 'Operations Staff', dept: 'Operations', status: 'Present', note: '8:02 AM' },
  { name: 'Sales Associate', dept: 'Sales', status: 'On Leave', note: 'Approved' },
  { name: 'Project Coordinator', dept: 'Projects', status: 'Present', note: '8:15 AM' }
]

function initialState() {
  try {
    const saved = localStorage.getItem('business-suite-demo-state')
    if (saved) return JSON.parse(saved)
  } catch {}
  return {
    route: routeFromPath(),
    sidebarOpen: false,
    notices: 3,
    revenue: 84500,
    completed: 38,
    activity: [
      'Sales receipt posted to accounting.',
      'Lead moved to Proposal stage.',
      'Purchase request submitted for review.',
      'Inventory alert created for low stock item.'
    ]
  }
}

function routeFromPath() {
  const last = window.location.pathname.split('/').filter(Boolean).pop()
  if (!last || last === 'demo') return 'dashboard'
  if (last === 'command-center') return 'dashboard'
  return moduleList.some(m => m.key === last) ? last : 'dashboard'
}

function App() {
  const [state, setState] = useState(initialState)
  const [tour, setTour] = useState(false)

  useEffect(() => {
    const onPop = () => setState(s => ({ ...s, route: routeFromPath() }))
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  function navigate(key) {
    const path = key === 'dashboard' ? '/demo/command-center' : `/demo/${key}`
    window.history.pushState({}, '', path)
    setState(s => ({ ...s, route: key, sidebarOpen: false }))
  }

  function update(patch) {
    setState(prev => {
      const next = typeof patch === 'function' ? patch(prev) : { ...prev, ...patch }
      try { localStorage.setItem('business-suite-demo-state', JSON.stringify(next)) } catch {}
      return next
    })
  }

  function addActivity(text) {
    update(prev => ({ ...prev, activity: [text, ...prev.activity].slice(0, 6) }))
  }

  const active = moduleList.find(m => m.key === state.route) || moduleList[0]
  const ActiveIcon = active.icon

  return (
    <div className="workspace">
      <aside data-tour="sidebar" className={`sidebar ${state.sidebarOpen ? 'show' : ''}`}>
        <div className="side-brand">
          <div className="mark"><BriefcaseBusiness size={22}/></div>
          <div><strong>Business Suite</strong><span>Public demo workspace</span></div>
        </div>
        <div className="side-section">Main Modules</div>
        <nav className="side-nav">
          {moduleList.map(item => {
            const Icon = item.icon
            return <button key={item.key} className={state.route === item.key ? 'active' : ''} onClick={() => navigate(item.key)}>
              <Icon size={18}/><span><b>{item.label}</b><small>{item.hint}</small></span>
            </button>
          })}
        </nav>
        <div className="safe-box" data-tour="safe-preview">
          <ShieldCheck size={18}/>
          <div><b>Safe public preview</b><span>No database, no private data, no original branding.</span></div>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <button className="mobile-menu" onClick={() => update({ sidebarOpen: true })}><Menu size={21}/></button>
          <div className="page-title"><ActiveIcon size={20}/><div><strong>{active.label}</strong><span>{active.hint}</span></div></div>
          <div className="search" data-tour="search"><Search size={17}/><input placeholder="Search records, clients, requests..." /></div>
          <button className="top-pill"><CalendarDays size={16}/> July 2026</button>
          <button className="notification"><Bell size={18}/><i>{state.notices}</i></button>
        </header>

        <main className="content-area">
          <PageHeader active={active} onTour={() => setTour(true)} onReset={() => update(initialState())}/>
          {state.route === 'dashboard' && <Dashboard state={state} addActivity={addActivity} />}
          {state.route === 'crm' && <CrmPage addActivity={addActivity} />}
          {state.route === 'projects' && <ProjectsPage />}
          {state.route === 'inventory' && <InventoryPage />}
          {state.route === 'purchasing' && <PurchasingPage addActivity={addActivity} />}
          {state.route === 'sales' && <SalesPage />}
          {state.route === 'accounting' && <AccountingPage />}
          {state.route === 'hr' && <HrPage />}
          {state.route === 'reports' && <ReportsPage />}
        </main>
      </div>

      {state.sidebarOpen && <button className="overlay" onClick={() => update({ sidebarOpen: false })} />}
      <button className="floating-tour" onClick={() => setTour(true)}><Gauge size={17}/> Guide</button>
      {tour && <Tutorial onClose={() => setTour(false)} navigate={navigate}/>} 
      <Analytics />
    </div>
  )
}

function PageHeader({ active, onTour, onReset }) {
  return <section className="page-header" data-tour="page-header">
    <div>
      <div className="sub-label">Interactive Front-End Demo</div>
      <h1>{active.key === 'dashboard' ? 'Operations command center' : active.label}</h1>
      <p>{active.key === 'dashboard' ? 'A clean admin-style preview of CRM, projects, inventory, sales, accounting, HR, and reporting in one neutral workspace.' : active.hint + ' module preview using sample data only.'}</p>
    </div>
    <div className="header-actions">
      <button onClick={onTour}>Start Guide</button>
      <button onClick={onReset}><RefreshCcw size={16}/> Reset Demo</button>
    </div>
  </section>
}

function Dashboard({ state, addActivity }) {
  return <div className="dashboard-grid">
    <section className="kpi-row full" data-tour="metrics">
      <Metric label="Active Leads" value="18" note="4 new this week" icon={Users}/>
      <Metric label="Sales Today" value={`₱${(state.revenue/1000).toFixed(1)}K`} note="POS + invoices" icon={ShoppingCart}/>
      <Metric label="Inventory Alerts" value="24" note="Needs restock" icon={Boxes}/>
      <Metric label="Open Approvals" value="7" note="Waiting action" icon={CheckCircle2}/>
    </section>

    <Panel title="CRM Pipeline" subtitle="Leads moving across sales stages" className="span-2" tourId="crm-pipeline">
      <div className="pipeline-board">
        {['New', 'Qualified', 'Proposal'].map(stage => <div className="stage" key={stage}><b>{stage}</b>{leads.filter((_, i) => i % 3 === ['New','Qualified','Proposal'].indexOf(stage)).map(lead => <article key={lead.company}><strong>{lead.company}</strong><span>{lead.value} • {lead.status}</span></article>)}</div>)}
      </div>
    </Panel>

    <Panel title="Pending Approvals" subtitle="Requests that need review" tourId="approvals">
      <List rows={approvals} render={a => <><strong>{a.type}</strong><span>{a.ref} • {a.requester}</span><b>{a.amount}</b></>} />
      <button className="primary-action" onClick={() => addActivity('Sample approval reviewed in demo mode.')}>Review Sample Request</button>
    </Panel>

    <Panel title="Project Progress" subtitle="Ongoing delivery status" tourId="project-progress">
      <ProgressList items={projects}/>
    </Panel>

    <Panel title="Inventory Watchlist" subtitle="Items below minimum stock" tourId="inventory-watchlist">
      <List rows={stock} render={s => <><strong>{s.item}</strong><span>{s.sku} • {s.warehouse}</span><b className="danger">{s.qty}/{s.min}</b></>} />
    </Panel>

    <Panel title="Recent Activity" subtitle="Sample audit trail generated by the preview" tourId="activity-feed">
      <div className="activity-list">{state.activity.map((text, i) => <div key={i}><small>{i === 0 ? 'Just now' : `${i + 1} min ago`}</small><span>{text}</span></div>)}</div>
    </Panel>
  </div>
}

function CrmPage({ addActivity }) {
  return <div className="two-column">
    <Panel title="LeadDesk" subtitle="Neutral CRM workspace preview" className="span-2" tourId="module-main"><DataTable headers={['Client', 'Owner', 'Stage', 'Value', 'Priority']} rows={leads.map(l => [l.company, l.owner, l.stage, l.value, l.status])}/></Panel>
    <Panel title="Quick Actions" subtitle="Common CRM actions"><button className="primary-action" onClick={() => addActivity('New sample lead added to CRM.')}>Add Sample Lead</button><button className="soft-action">Create Follow-up</button><button className="soft-action">Generate Proposal</button></Panel>
  </div>
}

function ProjectsPage(){return <div className="two-column"><Panel title="Project Board" subtitle="Delivery overview" className="span-2" tourId="module-main"><ProgressList items={projects}/></Panel><Panel title="Tasks Today" subtitle="Sample task queue"><List rows={[{a:'Prepare quotation',b:'Due today'},{a:'Review documents',b:'2 pending'},{a:'Update milestone',b:'Active'}]} render={r=><><strong>{r.a}</strong><span>{r.b}</span></>}/></Panel></div>}
function InventoryPage(){return <div className="two-column"><Panel title="Inventory List" subtitle="Warehouse and stock movement" className="span-2" tourId="module-main"><DataTable headers={['SKU','Item','Warehouse','Qty','Min']} rows={stock.map(s=>[s.sku,s.item,s.warehouse,s.qty,s.min])}/></Panel><Panel title="Movement Preview" subtitle="Sample transactions"><List rows={[{a:'Stock In',b:'25 units received'},{a:'Transfer',b:'Main → Branch'},{a:'Adjustment',b:'Count verified'}]} render={r=><><strong>{r.a}</strong><span>{r.b}</span></>}/></Panel></div>}
function PurchasingPage({addActivity}){return <div className="two-column"><Panel title="Purchase Requests" subtitle="Approval and procurement queue" className="span-2" tourId="module-main"><DataTable headers={['Type','Reference','Requester','Amount','Status']} rows={approvals.map(a=>[a.type,a.ref,a.requester,a.amount,a.status])}/></Panel><Panel title="Procurement Actions" subtitle="Demo controls"><button className="primary-action" onClick={()=>addActivity('Purchase order generated from sample request.')}>Create Sample PO</button><button className="soft-action">Receive Items</button></Panel></div>}
function SalesPage(){return <div className="two-column"><Panel title="Sales Register" subtitle="POS, invoices, and collections" className="span-2" tourId="module-main"><DataTable headers={['Ref','Type','Customer','Amount','Status']} rows={transactions.map(t=>[t.ref,t.type,t.party,t.amount,t.status])}/></Panel><Panel title="Sales Summary" subtitle="Today"><Metric label="Collections" value="₱84.5K" note="Sample figure" icon={CreditCard}/></Panel></div>}
function AccountingPage(){return <div className="two-column"><Panel title="Accounting Overview" subtitle="Cash movement and open items" className="span-2" tourId="module-main"><DataTable headers={['Ref','Type','Party','Amount','Status']} rows={transactions.map(t=>[t.ref,t.type,t.party,t.amount,t.status])}/></Panel><Panel title="Reports Ready" subtitle="Preview"><button className="soft-action">Trial Balance</button><button className="soft-action">Income Statement</button><button className="soft-action">Balance Sheet</button></Panel></div>}
function HrPage(){return <div className="two-column"><Panel title="People Operations" subtitle="Attendance, leave, and payroll preview" className="span-2" tourId="module-main"><DataTable headers={['Name','Department','Status','Note']} rows={people.map(p=>[p.name,p.dept,p.status,p.note])}/></Panel><Panel title="HR Actions" subtitle="Sample workflow"><button className="soft-action">File Leave</button><button className="soft-action">View Payroll</button><button className="soft-action">Evaluation Center</button></Panel></div>}
function ReportsPage(){return <div className="two-column"><Panel title="Management Reports" subtitle="Business snapshots" tourId="module-main"><div className="report-grid"><Metric label="Revenue" value="₱84.5K" note="Today" icon={BarChart3}/><Metric label="Projects" value="9" note="Ongoing" icon={ClipboardList}/><Metric label="Stock Alerts" value="24" note="Low stock" icon={Boxes}/><Metric label="Employees" value="42" note="Sample count" icon={Users}/></div></Panel><Panel title="Report List" subtitle="Available previews"><List rows={[{a:'Sales Summary',b:'Daily'},{a:'Inventory Valuation',b:'Warehouse'},{a:'HR Attendance',b:'Cutoff'},{a:'Accounting Snapshot',b:'Monthly'}]} render={r=><><strong>{r.a}</strong><span>{r.b}</span></>}/></Panel></div>}

function Panel({ title, subtitle, children, className='', tourId }) { return <section data-tour={tourId || undefined} className={`panel ${className}`}><div className="panel-head"><div><h3>{title}</h3><p>{subtitle}</p></div><button><ChevronDown size={16}/></button></div>{children}</section> }
function Metric({ label, value, note, icon: Icon }) { return <div className="metric"><Icon size={20}/><strong>{value}</strong><span>{label}</span><small>{note}</small></div> }
function List({ rows, render }) { return <div className="list-view">{rows.map((row,i)=><div className="list-row" key={i}>{render(row)}</div>)}</div> }
function ProgressList({ items }) { return <div className="progress-list">{items.map(p=><div className="progress-row" key={p.name}><div><strong>{p.name}</strong><span>{p.client} • Due {p.due}</span></div><b>{p.progress}%</b><i><em style={{width:`${p.progress}%`}} /></i></div>)}</div> }
function DataTable({ headers, rows }) { return <div className="table-wrap"><table><thead><tr>{headers.map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={i}>{r.map((c,j)=><td key={j}>{c}</td>)}</tr>)}</tbody></table></div> }
const guideSteps = [
  { target: 'page-header', route: 'dashboard', title: 'Start here: Command Center', body: 'This is the safe public version of the business system. It keeps the original admin-system idea but uses neutral names and sample records only.' },
  { target: 'sidebar', title: 'Main module navigation', body: 'The left sidebar represents the real system modules: CRM, Projects, Inventory, Purchasing, Sales, Accounting, HR, and Reports.' },
  { target: 'metrics', route: 'dashboard', title: 'Executive KPI cards', body: 'These cards give a quick management snapshot: leads, sales, inventory alerts, and open approvals.' },
  { target: 'crm-pipeline', route: 'dashboard', title: 'CRM pipeline preview', body: 'This area shows how leads move through stages before becoming projects, sales, or follow-up tasks.' },
  { target: 'approvals', route: 'dashboard', title: 'Approval queue', body: 'Requests like purchases, expenses, and leave can be reviewed here before moving to the next workflow step.' },
  { target: 'project-progress', route: 'dashboard', title: 'Project progress board', body: 'This summarizes active implementations, deadlines, and delivery status for operations teams.' },
  { target: 'inventory-watchlist', route: 'dashboard', title: 'Inventory watchlist', body: 'Low-stock and warehouse alerts appear here so teams can act before items run out.' },
  { target: 'module-main', route: 'crm', title: 'CRM module page', body: 'Each sidebar item opens a focused module page. This CRM view shows a table-style workspace close to a real admin system.' },
  { target: 'module-main', route: 'inventory', title: 'Inventory module page', body: 'The Inventory view demonstrates stock lists, warehouse quantities, and sample movement records.' },
  { target: 'module-main', route: 'purchasing', title: 'Purchasing module page', body: 'The Purchasing view shows how requests can become purchase orders and receiving actions.' },
  { target: 'module-main', route: 'reports', title: 'Reports module page', body: 'Reports consolidate operational data into management snapshots for review.' },
  { target: 'safe-preview', title: 'Safe public preview', body: 'This demo has no real database, private data, original branding, or production backend. It is safe to share publicly.' }
]

function Tutorial({ onClose, navigate }) {
  const [step, setStep] = useState(0)
  const [coachStyle, setCoachStyle] = useState({})
  const current = guideSteps[step]

  const clamp = (value, min, max) => Math.max(min, Math.min(value, max))

  function positionCoach(target) {
    if (!target) return setCoachStyle({})

    const rect = target.getBoundingClientRect()
    const vw = window.innerWidth
    const vh = window.innerHeight
    const gap = 18
    const margin = 18
    const coachW = Math.min(420, vw - margin * 2)
    const coachH = window.innerWidth <= 760 ? 250 : 245

    if (window.innerWidth <= 760) {
      setCoachStyle({ left: 14, right: 14, bottom: 14, top: 'auto', transform: 'none' })
      return
    }

    let left
    let top
    let placement = 'side'
    const wideTarget = rect.width > vw * 0.48

    if (wideTarget) {
      placement = 'stacked'
      left = clamp(rect.left + rect.width / 2 - coachW / 2, margin, vw - coachW - margin)
      if (rect.bottom + gap + coachH <= vh - margin) {
        top = rect.bottom + gap
      } else {
        top = clamp(rect.top - gap - coachH, margin, vh - coachH - margin)
      }
    } else if (rect.right + gap + coachW <= vw - margin) {
      left = rect.right + gap
      top = clamp(rect.top + rect.height / 2 - coachH / 2, margin, vh - coachH - margin)
    } else if (rect.left - gap - coachW >= margin) {
      left = rect.left - gap - coachW
      top = clamp(rect.top + rect.height / 2 - coachH / 2, margin, vh - coachH - margin)
    } else {
      placement = 'stacked'
      left = clamp(rect.left + rect.width / 2 - coachW / 2, margin, vw - coachW - margin)
      top = rect.bottom + gap + coachH <= vh - margin
        ? rect.bottom + gap
        : clamp(rect.top - gap - coachH, margin, vh - coachH - margin)
    }

    setCoachStyle({ left, top, right: 'auto', bottom: 'auto', width: coachW, transform: 'none', '--tour-placement': placement })
  }

  useEffect(() => {
    if (current.route) navigate(current.route)

    let firstTimer
    let secondTimer
    const updateStep = () => {
      document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'))
      const target = document.querySelector(`[data-tour="${current.target}"]`)
      if (target) {
        target.classList.add('tour-highlight')
        target.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' })
        positionCoach(target)
        secondTimer = setTimeout(() => positionCoach(target), 430)
      }
    }

    firstTimer = setTimeout(updateStep, current.route ? 180 : 30)
    const onResize = () => {
      const target = document.querySelector(`[data-tour="${current.target}"]`)
      positionCoach(target)
    }
    window.addEventListener('resize', onResize)

    return () => {
      clearTimeout(firstTimer)
      clearTimeout(secondTimer)
      window.removeEventListener('resize', onResize)
    }
  }, [step])

  function closeTour() {
    document.querySelectorAll('.tour-highlight').forEach(el => el.classList.remove('tour-highlight'))
    onClose()
  }

  function next() {
    if (step >= guideSteps.length - 1) return closeTour()
    setStep(step + 1)
  }

  function back() {
    if (step > 0) setStep(step - 1)
  }

  return <>
    <div className="tour-dim" onClick={closeTour} />
    <div className="tour-coach smart-position" style={coachStyle}>
      <button className="close" onClick={closeTour}><X size={18}/></button>
      <small>Guided demo • Step {step + 1} of {guideSteps.length}</small>
      <h2>{current.title}</h2>
      <p>{current.body}</p>
      <div className="tour-progress">{guideSteps.map((_, i) => <i key={i} className={i <= step ? 'done' : ''}/>)}</div>
      <div className="tour-actions">
        <button onClick={back} disabled={step === 0}>Back</button>
        <button className="primary-action" onClick={next}>{step === guideSteps.length - 1 ? 'Finish Guide' : 'Next Step'}</button>
      </div>
    </div>
  </>
}

createRoot(document.getElementById('root')).render(<App />)
