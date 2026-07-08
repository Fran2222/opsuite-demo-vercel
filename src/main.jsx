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

function freshData() {
  return {
    leads: leads.map(item => ({ ...item })),
    projects: projects.map(item => ({ ...item })),
    stock: stock.map(item => ({ ...item })),
    approvals: approvals.map(item => ({ ...item })),
    transactions: transactions.map(item => ({ ...item })),
    people: people.map(item => ({ ...item })),
    movementLog: [
      { a: 'Stock In', b: '25 units received' },
      { a: 'Transfer', b: 'Main → Branch' },
      { a: 'Adjustment', b: 'Count verified' }
    ]
  }
}


const months = ['July 2026', 'August 2026', 'September 2026']
function buildSearchRecords(data) {
  return [
    ...data.leads.map(item => ({ title: item.company, meta: `CRM • ${item.stage} • ${item.value}`, route: 'crm' })),
    ...data.projects.map(item => ({ title: item.name, meta: `Projects • ${item.progress}% • ${item.status}`, route: 'projects' })),
    ...data.stock.map(item => ({ title: item.item, meta: `Inventory • ${item.sku} • ${item.qty}/${item.min}`, route: 'inventory' })),
    ...data.approvals.map(item => ({ title: item.type, meta: `Approval • ${item.ref} • ${item.amount}`, route: 'purchasing' })),
    ...data.transactions.map(item => ({ title: item.ref, meta: `${item.type} • ${item.party} • ${item.amount}`, route: item.type === 'Supplier Bill' ? 'accounting' : 'sales' })),
    ...data.people.map(item => ({ title: item.name, meta: `HR • ${item.dept} • ${item.status}`, route: 'hr' })),
    { title: 'Sales Summary', meta: 'Reports • Daily management report', route: 'reports' },
    { title: 'Trial Balance', meta: 'Accounting • Financial report preview', route: 'accounting' },
    { title: 'Inventory Valuation', meta: 'Reports • Warehouse valuation', route: 'reports' }
  ]
}
const notificationSeed = [
  'Purchase request needs review.',
  'Inventory item dropped below minimum stock.',
  'New CRM lead added to sample pipeline.'
]

function initialState() {
  const base = {
    route: routeFromPath(),
    sidebarOpen: false,
    notices: 3,
    month: 'July 2026',
    revenue: 84500,
    completed: 38,
    activity: [
      'Sales receipt posted to accounting.',
      'Lead moved to Proposal stage.',
      'Purchase request submitted for review.',
      'Inventory alert created for low stock item.'
    ],
    ...freshData()
  }
  try {
    const saved = localStorage.getItem('business-suite-demo-state')
    if (saved) {
      const parsed = JSON.parse(saved)
      return {
        ...base,
        ...parsed,
        route: routeFromPath(),
        leads: Array.isArray(parsed.leads) ? parsed.leads : base.leads,
        projects: Array.isArray(parsed.projects) ? parsed.projects : base.projects,
        stock: Array.isArray(parsed.stock) ? parsed.stock : base.stock,
        approvals: Array.isArray(parsed.approvals) ? parsed.approvals : base.approvals,
        transactions: Array.isArray(parsed.transactions) ? parsed.transactions : base.transactions,
        people: Array.isArray(parsed.people) ? parsed.people : base.people,
        movementLog: Array.isArray(parsed.movementLog) ? parsed.movementLog : base.movementLog
      }
    }
  } catch {}
  return base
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
  const [searchQuery, setSearchQuery] = useState('')
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [toast, setToast] = useState('')
  const [modal, setModal] = useState(null)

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
    setToast(text)
    window.clearTimeout(window.__opsuiteToastTimer)
    window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function openModal(title, subtitle, rows = []) {
    setModal({ title, subtitle, rows })
  }

  function handleDemoAction(text) {
    addActivity(text)
    openModal('Demo action completed', text, [{ label: 'Result', value: 'The sample workspace has been updated or logged in Recent Activity.' }])
  }

  const data = useMemo(() => ({
    leads: state.leads || leads,
    projects: state.projects || projects,
    stock: state.stock || stock,
    approvals: state.approvals || approvals,
    transactions: state.transactions || transactions,
    people: state.people || people,
    movementLog: state.movementLog || freshData().movementLog,
    revenue: state.revenue || 84500,
    completed: state.completed || 38
  }), [state])

  function reviewApproval() {
    if (!data.approvals.length) return addActivity('No pending approvals left to review.')
    const [approved, ...remaining] = data.approvals
    update(prev => ({
      ...prev,
      approvals: remaining,
      completed: (prev.completed || 38) + 1,
      notices: Math.max(0, (prev.notices || 0) - 1),
      activity: [`Approved ${approved.ref} (${approved.type}).`, ...prev.activity].slice(0, 6)
    }))
    setToast(`Approved ${approved.ref}. Approval queue updated.`)
    window.clearTimeout(window.__opsuiteToastTimer)
    window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function addLead() {
    const nextNo = (data.leads.length + 1).toString().padStart(2, '0')
    const lead = { company: `Sample Client ${nextNo}`, owner: 'Sales Team', stage: 'New Lead', value: `₱${(65000 + data.leads.length * 8500).toLocaleString()}`, status: data.leads.length % 2 ? 'Medium' : 'High' }
    update(prev => ({ ...prev, leads: [lead, ...data.leads], notices: (prev.notices || 0) + 1, activity: [`${lead.company} added to CRM pipeline.`, ...prev.activity].slice(0, 6) }))
    setToast(`${lead.company} added to CRM.`); openModal('New lead created', `${lead.company} has been added to the CRM pipeline.`, [
      { label: 'Client', value: lead.company }, { label: 'Stage', value: lead.stage }, { label: 'Value', value: lead.value }, { label: 'Priority', value: lead.status }
    ]); window.clearTimeout(window.__opsuiteToastTimer); window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function createFollowup() {
    const lead = data.leads[0]
    if (!lead) return addActivity('No CRM lead available for follow-up.')
    addActivity(`Follow-up task scheduled for ${lead.company}.`)
    openModal('Follow-up scheduled', `A sample follow-up task was created for ${lead.company}.`, [
      { label: 'Owner', value: lead.owner }, { label: 'Due', value: 'Tomorrow, 9:00 AM' }, { label: 'Task', value: 'Call client and confirm requirements' }
    ])
  }

  function generateProposal() {
    const idx = data.leads.findIndex(l => l.stage !== 'Proposal')
    if (idx < 0) return addActivity('All sample leads are already in proposal stage.')
    const nextLeads = data.leads.map((lead, i) => i === idx ? { ...lead, stage: 'Proposal', status: 'High' } : lead)
    update(prev => ({ ...prev, leads: nextLeads, activity: [`Proposal generated for ${data.leads[idx].company}; stage changed to Proposal.`, ...prev.activity].slice(0, 6) }))
    setToast('CRM stage updated to Proposal.'); openModal('Proposal generated', `${data.leads[idx].company} moved to Proposal stage.`, [
      { label: 'Client', value: data.leads[idx].company }, { label: 'Status', value: 'Proposal Draft Created' }, { label: 'Next Step', value: 'Send quotation for approval' }
    ]); window.clearTimeout(window.__opsuiteToastTimer); window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function updateMilestone() {
    const nextProjects = data.projects.map((project, i) => i === 0 ? { ...project, progress: Math.min(100, project.progress + 8), status: project.progress + 8 >= 100 ? 'Completed' : 'On Track' } : project)
    update(prev => ({ ...prev, projects: nextProjects, activity: [`${data.projects[0].name} moved to ${nextProjects[0].progress}% progress.`, ...prev.activity].slice(0, 6) }))
    setToast('Project progress updated.'); openModal('Project milestone updated', `${data.projects[0].name} progress changed to ${nextProjects[0].progress}%.`, [
      { label: 'Project', value: data.projects[0].name }, { label: 'Progress', value: `${nextProjects[0].progress}%` }, { label: 'Status', value: nextProjects[0].status }
    ]); window.clearTimeout(window.__opsuiteToastTimer); window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function stockIn() {
    const targetIndex = data.stock.findIndex(item => item.qty < item.min)
    if (targetIndex < 0) return addActivity('All inventory items are already above minimum stock.')
    const target = data.stock[targetIndex]
    const nextStock = data.stock.map((item, i) => i === targetIndex ? { ...item, qty: item.qty + 10 } : item)
    const movement = { a: 'Stock In', b: `+10 ${target.item}` }
    update(prev => ({ ...prev, stock: nextStock, movementLog: [movement, ...data.movementLog].slice(0, 5), activity: [`Received 10 units of ${target.item}. Quantity is now ${target.qty + 10}.`, ...prev.activity].slice(0, 6) }))
    setToast(`${target.item} stock increased by 10.`); openModal('Stock-in posted', `${target.item} was received into inventory.`, [
      { label: 'SKU', value: target.sku }, { label: 'Previous Qty', value: target.qty }, { label: 'New Qty', value: target.qty + 10 }, { label: 'Warehouse', value: target.warehouse }
    ]); window.clearTimeout(window.__opsuiteToastTimer); window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function refreshAlerts() {
    const lowItems = data.stock.filter(item => item.qty < item.min)
    const low = lowItems.length
    addActivity(`Inventory alerts refreshed: ${low} item${low === 1 ? '' : 's'} below minimum.`)
    openModal('Inventory alert check', low ? 'These sample items are still below minimum stock.' : 'All sample items are above minimum stock.',
      lowItems.length ? lowItems.map(item => ({ label: item.sku, value: `${item.item} — ${item.qty}/${item.min}` })) : [{ label: 'Status', value: 'No low-stock item' }]
    )
  }

  function createPO() {
    const approval = data.approvals[0]
    const ref = `PO-2026-${String(data.transactions.length + 41).padStart(3, '0')}`
    const transaction = { ref, type: 'Purchase Order', party: approval ? approval.requester : 'Operations', amount: approval ? approval.amount : '₱15,000', status: 'Created' }
    update(prev => ({ ...prev, transactions: [transaction, ...data.transactions], activity: [`${ref} created from sample procurement workflow.`, ...prev.activity].slice(0, 6) }))
    setToast(`${ref} added to transaction list.`); openModal('Purchase order created', `${ref} has been added to the transaction register.`, [
      { label: 'Reference', value: ref }, { label: 'Supplier/Team', value: transaction.party }, { label: 'Amount', value: transaction.amount }, { label: 'Status', value: transaction.status }
    ]); window.clearTimeout(window.__opsuiteToastTimer); window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function receiveItems() {
    const nextStock = data.stock.map((item, i) => i === 1 ? { ...item, qty: item.qty + 4 } : item)
    update(prev => ({ ...prev, stock: nextStock, movementLog: [{ a: 'Receiving', b: '+4 Access Point Unit' }, ...data.movementLog].slice(0, 5), activity: ['Received 4 Access Point Units from sample PO.', ...prev.activity].slice(0, 6) }))
    setToast('Receiving posted; inventory updated.'); openModal('Receiving posted', 'Sample receiving increased Access Point Unit stock.', [
      { label: 'Item', value: 'Access Point Unit' }, { label: 'Received', value: '+4 units' }, { label: 'New Qty', value: nextStock[1]?.qty ?? 'Updated' }
    ]); window.clearTimeout(window.__opsuiteToastTimer); window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function postReceipt() {
    const ref = `OR-2026-${String(data.transactions.length + 145).padStart(3, '0')}`
    const transaction = { ref, type: 'Collection', party: data.leads[0]?.company || 'Sample Client', amount: '₱12,000', status: 'Posted' }
    update(prev => ({ ...prev, revenue: (prev.revenue || 0) + 12000, transactions: [transaction, ...data.transactions], completed: (prev.completed || 38) + 1, activity: [`${ref} posted; sales total increased by ₱12,000.`, ...prev.activity].slice(0, 6) }))
    setToast('Receipt posted and sales total updated.'); openModal('Receipt posted', `${ref} has been posted and reflected in Sales Today.`, [
      { label: 'Reference', value: ref }, { label: 'Customer', value: transaction.party }, { label: 'Amount', value: transaction.amount }, { label: 'Status', value: transaction.status }
    ]); window.clearTimeout(window.__opsuiteToastTimer); window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function fileLeave() {
    const leave = { type: 'Leave Request', ref: `LV-2026-${String(103 + data.approvals.length).padStart(3, '0')}`, requester: 'People Operations', amount: '1 day', status: 'Pending' }
    update(prev => ({ ...prev, approvals: [leave, ...data.approvals], notices: (prev.notices || 0) + 1, activity: [`${leave.ref} filed and added to approval queue.`, ...prev.activity].slice(0, 6) }))
    setToast('Leave request added to approvals.'); openModal('Leave request filed', `${leave.ref} was added to the approval queue.`, [
      { label: 'Reference', value: leave.ref }, { label: 'Requester', value: leave.requester }, { label: 'Duration', value: leave.amount }, { label: 'Status', value: leave.status }
    ]); window.clearTimeout(window.__opsuiteToastTimer); window.__opsuiteToastTimer = window.setTimeout(() => setToast(''), 2600)
  }

  function previewInvoice() {
    const latest = data.transactions[0]
    if (!latest) return addActivity('No transaction available for invoice preview.')
    openModal('Invoice / receipt preview', 'This is a frontend-only preview generated from the latest transaction.', [
      { label: 'Reference', value: latest.ref }, { label: 'Type', value: latest.type }, { label: 'Party', value: latest.party }, { label: 'Amount', value: latest.amount }, { label: 'Status', value: latest.status }
    ])
    addActivity(`Opened preview for ${latest.ref}.`)
  }

  function openReport(name) {
    const rows = name === 'Trial Balance'
      ? [{ label: 'Cash', value: '₱120,000' }, { label: 'Receivables', value: '₱42,000' }, { label: 'Payables', value: '₱11,200' }]
      : name === 'Income Statement'
        ? [{ label: 'Sales', value: `₱${(state.revenue || 84500).toLocaleString()}` }, { label: 'Expenses', value: '₱18,400' }, { label: 'Net Preview', value: '₱66,100' }]
        : [{ label: 'Assets', value: '₱420,000' }, { label: 'Liabilities', value: '₱95,000' }, { label: 'Equity', value: '₱325,000' }]
    openModal(`${name} preview`, 'Generated from safe sample data only.', rows)
    addActivity(`${name} preview opened.`)
  }

  function viewPayroll() {
    openModal('Payroll preview', 'Sample payroll summary for the current period.', [
      { label: 'Employees', value: data.people.length }, { label: 'Present Today', value: data.people.filter(p => p.status === 'Present').length }, { label: 'Draft Payroll', value: 'Ready for review' }
    ])
    addActivity('Payroll preview opened.')
  }

  function evaluationCenter() {
    openModal('Evaluation center preview', 'Sample performance evaluation workflow.', [
      { label: 'Forms', value: '2 active' }, { label: 'Pending Reviews', value: '4 employees' }, { label: 'Status', value: 'Demo only' }
    ])
    addActivity('Evaluation center preview opened.')
  }

  function generateReport() {
    openModal('Management report generated', 'A sample management snapshot was generated from the current demo state.', [
      { label: 'Leads', value: data.leads.length }, { label: 'Projects', value: data.projects.length }, { label: 'Low Stock', value: data.stock.filter(s=>s.qty<s.min).length }, { label: 'Revenue', value: `₱${(state.revenue || 84500).toLocaleString()}` }
    ])
    addActivity('Management report generated from current sample data.')
  }

  function exportPreview() {
    openModal('Export preview prepared', 'A sample export file would be generated in a production system.', [
      { label: 'Format', value: 'PDF / Excel' }, { label: 'Records', value: 'Current demo view' }, { label: 'Security', value: 'No private data included' }
    ])
    addActivity('Report list exported as sample preview.')
  }

  function filterToday() {
    openModal("Today's task filter", "Only today's sample tasks are displayed in this preview.", [
      { label: 'Prepare quotation', value: 'Due today' }, { label: 'Review documents', value: '2 pending' }, { label: 'Update milestone', value: 'Active' }
    ])
    addActivity("Task queue filtered to today's activities.")
  }

  function refreshQueue() {
    openModal('Approval queue refreshed', `${data.approvals.length} request${data.approvals.length === 1 ? '' : 's'} currently waiting.`,
      data.approvals.length ? data.approvals.map(a => ({ label: a.ref, value: `${a.type} • ${a.status}` })) : [{ label: 'Status', value: 'No pending approvals' }]
    )
    addActivity('Approval queue refreshed.')
  }

  const actions = {
    reviewApproval, addLead, createFollowup, generateProposal, updateMilestone,
    stockIn, refreshAlerts, createPO, receiveItems, postReceipt, fileLeave, addActivity,
    previewInvoice, openReport, viewPayroll, evaluationCenter, generateReport, exportPreview, filterToday, refreshQueue
  }

  function cycleMonth() {
    const currentIndex = months.indexOf(state.month || months[0])
    const nextMonth = months[(currentIndex + 1) % months.length]
    update({ month: nextMonth })
    addActivity(`Dashboard period changed to ${nextMonth}.`)
  }

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    if (!q) return []
    return buildSearchRecords(data).filter(item => `${item.title} ${item.meta}`.toLowerCase().includes(q)).slice(0, 7)
  }, [searchQuery, data])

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
          <div className="search" data-tour="search">
            <Search size={17}/>
            <input
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onFocus={() => searchQuery && setSearchQuery(searchQuery)}
              placeholder="Search records, clients, requests..."
            />
            {searchQuery && <button className="clear-search" onClick={() => setSearchQuery('')}><X size={15}/></button>}
            {searchQuery && <div className="search-popover">
              {searchResults.length ? searchResults.map((item, i) => <button key={i} onClick={() => { navigate(item.route); setSearchQuery(''); addActivity(`Opened ${item.title} from search.`) }}>
                <strong>{item.title}</strong><span>{item.meta}</span>
              </button>) : <div className="empty-popover">No matching sample records found.</div>}
            </div>}
          </div>
          <button className="top-pill" onClick={cycleMonth} title="Click to cycle demo period"><CalendarDays size={16}/> {state.month || 'July 2026'}</button>
          <div className="notification-wrap">
            <button className="notification" onClick={() => setNotificationsOpen(v => !v)}><Bell size={18}/>{state.notices > 0 && <i>{state.notices}</i>}</button>
            {notificationsOpen && <div className="notification-panel">
              <div className="popover-head"><b>Notifications</b><button onClick={() => { update({ notices: 0 }); addActivity('Notifications marked as read.'); setNotificationsOpen(false) }}>Mark read</button></div>
              {notificationSeed.map((note, i) => <div className="note-item" key={note}><small>{i + 1} min ago</small><span>{note}</span></div>)}
            </div>}
          </div>
        </header>

        <main className="content-area">
          <PageHeader active={active} onTour={() => setTour(true)} onReset={() => { localStorage.removeItem('business-suite-demo-state'); update({ ...initialState(), route: state.route }); addActivity('Demo data reset to default sample state.') }}/>
          {state.route === 'dashboard' && <Dashboard state={state} data={data} actions={actions} />}
          {state.route === 'crm' && <CrmPage data={data} actions={actions} />}
          {state.route === 'projects' && <ProjectsPage data={data} actions={actions} />}
          {state.route === 'inventory' && <InventoryPage data={data} actions={actions} />}
          {state.route === 'purchasing' && <PurchasingPage data={data} actions={actions} />}
          {state.route === 'sales' && <SalesPage data={data} actions={actions} />}
          {state.route === 'accounting' && <AccountingPage data={data} actions={actions} />}
          {state.route === 'hr' && <HrPage data={data} actions={actions} />}
          {state.route === 'reports' && <ReportsPage data={data} actions={actions} />}
        </main>
      </div>

      {state.sidebarOpen && <button className="overlay" onClick={() => update({ sidebarOpen: false })} />}
      <button className="floating-tour" onClick={() => setTour(true)}><Gauge size={17}/> Guide</button>
      {tour && <Tutorial onClose={() => setTour(false)} navigate={navigate}/>}
      {modal && <DemoModal modal={modal} onClose={() => setModal(null)} />}
      {toast && <div className="demo-toast"><CheckCircle2 size={17}/>{toast}</div>}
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

function Dashboard({ state, data, actions }) {
  const lowStockCount = data.stock.filter(item => item.qty < item.min).length
  return <div className="dashboard-grid">
    <section className="kpi-row full" data-tour="metrics">
      <Metric label="Active Leads" value={data.leads.length} note={`${Math.min(4, data.leads.length)} new this week`} icon={Users}/>
      <Metric label="Sales Today" value={`₱${((state.revenue || 0)/1000).toFixed(1)}K`} note="POS + invoices" icon={ShoppingCart}/>
      <Metric label="Inventory Alerts" value={lowStockCount} note={lowStockCount ? 'Needs restock' : 'All above minimum'} icon={Boxes}/>
      <Metric label="Open Approvals" value={data.approvals.length} note={data.approvals.length ? 'Waiting action' : 'Cleared'} icon={CheckCircle2}/>
    </section>

    <Panel title="CRM Pipeline" subtitle="Leads moving across sales stages" className="span-2" tourId="crm-pipeline">
      <div className="pipeline-board">
        {['New Lead', 'Qualified', 'Proposal'].map(stage => <div className="stage" key={stage}><b>{stage.replace(' Lead','')}</b>{data.leads.filter(lead => lead.stage === stage || (stage === 'New Lead' && lead.stage === 'Contacted')).slice(0,4).map(lead => <article key={lead.company}><strong>{lead.company}</strong><span>{lead.value} • {lead.status}</span></article>)}</div>)}
      </div>
    </Panel>

    <Panel title="Pending Approvals" subtitle="Requests that need review" tourId="approvals">
      <List rows={data.approvals} empty="No pending approvals." render={a => <><strong>{a.type}</strong><span>{a.ref} • {a.requester}</span><b>{a.amount}</b></>} />
      <button className="primary-action" onClick={actions.reviewApproval}>Review Sample Request</button>
    </Panel>

    <Panel title="Project Progress" subtitle="Ongoing delivery status" tourId="project-progress">
      <ProgressList items={data.projects}/>
      <button className="soft-action" onClick={actions.updateMilestone}>Update First Milestone</button>
    </Panel>

    <Panel title="Inventory Watchlist" subtitle="Items below minimum stock" tourId="inventory-watchlist">
      <List rows={data.stock.filter(item => item.qty < item.min)} empty="No low-stock items." render={s => <><strong>{s.item}</strong><span>{s.sku} • {s.warehouse}</span><b className="danger">{s.qty}/{s.min}</b></>} />
      <button className="soft-action" onClick={actions.stockIn}>Receive Low-Stock Item</button>
    </Panel>

    <Panel title="Recent Activity" subtitle="Sample audit trail generated by the preview" tourId="activity-feed">
      <div className="activity-list">{state.activity.map((text, i) => <div key={i}><small>{i === 0 ? 'Just now' : `${i + 1} min ago`}</small><span>{text}</span></div>)}</div>
    </Panel>
  </div>
}

function CrmPage({ data, actions }) {
  return <div className="two-column">
    <Panel title="LeadDesk" subtitle="Neutral CRM workspace preview" className="span-2" tourId="module-main"><DataTable headers={['Client', 'Owner', 'Stage', 'Value', 'Priority']} rows={data.leads.map(l => [l.company, l.owner, l.stage, l.value, l.status])}/></Panel>
    <Panel title="Quick Actions" subtitle="Common CRM actions">
      <button className="primary-action" onClick={actions.addLead}>Add Sample Lead</button>
      <button className="soft-action" onClick={actions.createFollowup}>Create Follow-up</button>
      <button className="soft-action" onClick={actions.generateProposal}>Generate Proposal</button>
    </Panel>
  </div>
}

function ProjectsPage({ data, actions }){return <div className="two-column"><Panel title="Project Board" subtitle="Delivery overview" className="span-2" tourId="module-main"><ProgressList items={data.projects}/></Panel><Panel title="Tasks Today" subtitle="Sample task queue"><List rows={[{a:'Prepare quotation',b:'Due today'},{a:'Review documents',b:'2 pending'},{a:'Update milestone',b:'Active'}]} render={r=><><strong>{r.a}</strong><span>{r.b}</span></>}/><button className="primary-action" onClick={actions.updateMilestone}>Update Milestone</button><button className="soft-action" onClick={actions.filterToday}>Filter Today</button></Panel></div>}
function InventoryPage({ data, actions }){return <div className="two-column"><Panel title="Inventory List" subtitle="Warehouse and stock movement" className="span-2" tourId="module-main"><DataTable headers={['SKU','Item','Warehouse','Qty','Min']} rows={data.stock.map(s=>[s.sku,s.item,s.warehouse,s.qty,s.min])}/></Panel><Panel title="Movement Preview" subtitle="Sample transactions"><List rows={data.movementLog} render={r=><><strong>{r.a}</strong><span>{r.b}</span></>}/><button className="primary-action" onClick={actions.stockIn}>Simulate Stock In</button><button className="soft-action" onClick={actions.refreshAlerts}>Refresh Alerts</button></Panel></div>}
function PurchasingPage({data, actions}){return <div className="two-column"><Panel title="Purchase Requests" subtitle="Approval and procurement queue" className="span-2" tourId="module-main"><DataTable headers={['Type','Reference','Requester','Amount','Status']} rows={data.approvals.map(a=>[a.type,a.ref,a.requester,a.amount,a.status])}/></Panel><Panel title="Procurement Actions" subtitle="Demo controls"><button className="primary-action" onClick={actions.createPO}>Create Sample PO</button><button className="soft-action" onClick={actions.receiveItems}>Receive Items</button><button className="soft-action" onClick={actions.refreshQueue}>Refresh Queue</button></Panel></div>}
function SalesPage({ data, actions }){return <div className="two-column"><Panel title="Sales Register" subtitle="POS, invoices, and collections" className="span-2" tourId="module-main"><DataTable headers={['Ref','Type','Customer','Amount','Status']} rows={data.transactions.map(t=>[t.ref,t.type,t.party,t.amount,t.status])}/></Panel><Panel title="Sales Summary" subtitle="Today"><Metric label="Collections" value={`₱${((data.revenue || 84500)/1000).toFixed(1)}K`} note="Live sample total" icon={CreditCard}/><button className="primary-action" onClick={actions.postReceipt}>Post Receipt</button><button className="soft-action" onClick={actions.previewInvoice}>Preview Invoice</button></Panel></div>}
function AccountingPage({ data, actions }){return <div className="two-column"><Panel title="Accounting Overview" subtitle="Cash movement and open items" className="span-2" tourId="module-main"><DataTable headers={['Ref','Type','Party','Amount','Status']} rows={data.transactions.map(t=>[t.ref,t.type,t.party,t.amount,t.status])}/></Panel><Panel title="Reports Ready" subtitle="Preview"><button className="soft-action" onClick={()=>actions.openReport('Trial Balance')}>Trial Balance</button><button className="soft-action" onClick={()=>actions.openReport('Income Statement')}>Income Statement</button><button className="soft-action" onClick={()=>actions.openReport('Balance Sheet')}>Balance Sheet</button></Panel></div>}
function HrPage({ data, actions }){return <div className="two-column"><Panel title="People Operations" subtitle="Attendance, leave, and payroll preview" className="span-2" tourId="module-main"><DataTable headers={['Name','Department','Status','Note']} rows={data.people.map(p=>[p.name,p.dept,p.status,p.note])}/></Panel><Panel title="HR Actions" subtitle="Sample workflow"><button className="soft-action" onClick={actions.fileLeave}>File Leave</button><button className="soft-action" onClick={actions.viewPayroll}>View Payroll</button><button className="soft-action" onClick={actions.evaluationCenter}>Evaluation Center</button></Panel></div>}
function ReportsPage({ data, actions }){return <div className="two-column"><Panel title="Management Reports" subtitle="Business snapshots" tourId="module-main"><div className="report-grid"><Metric label="Revenue" value={`₱${((data.revenue || 84500)/1000).toFixed(1)}K`} note="Today" icon={BarChart3}/><Metric label="Projects" value={data.projects.length} note="Ongoing" icon={ClipboardList}/><Metric label="Stock Alerts" value={data.stock.filter(s=>s.qty<s.min).length} note="Low stock" icon={Boxes}/><Metric label="Employees" value={data.people.length} note="Sample count" icon={Users}/></div><button className="primary-action" onClick={actions.generateReport}>Generate Report</button></Panel><Panel title="Report List" subtitle="Available previews"><List rows={[{a:'Sales Summary',b:'Daily'},{a:'Inventory Valuation',b:'Warehouse'},{a:'HR Attendance',b:'Cutoff'},{a:'Accounting Snapshot',b:'Monthly'}]} render={r=><><strong>{r.a}</strong><span>{r.b}</span></>}/><button className="soft-action" onClick={actions.exportPreview}>Export Preview</button></Panel></div>}


function DemoModal({ modal, onClose }) {
  return <div className="modal-backdrop" onClick={onClose}>
    <section className="demo-modal" onClick={e => e.stopPropagation()}>
      <button className="modal-close" onClick={onClose}><X size={18}/></button>
      <small>Interactive preview</small>
      <h2>{modal.title}</h2>
      <p>{modal.subtitle}</p>
      <div className="modal-grid">
        {(modal.rows || []).map((row, i) => <div className="modal-row" key={i}><span>{row.label}</span><strong>{row.value}</strong></div>)}
      </div>
      <button className="primary-action modal-ok" onClick={onClose}>Continue Demo</button>
    </section>
  </div>
}

function Panel({ title, subtitle, children, className='', tourId }) {
  const [collapsed, setCollapsed] = useState(false)
  return <section data-tour={tourId || undefined} className={`panel ${className} ${collapsed ? 'collapsed' : ''}`}>
    <div className="panel-head"><div><h3>{title}</h3><p>{subtitle}</p></div><button onClick={() => setCollapsed(v => !v)} title={collapsed ? 'Expand section' : 'Collapse section'}><ChevronDown size={16}/></button></div>
    {!collapsed && children}
  </section>
}
function Metric({ label, value, note, icon: Icon }) { return <div className="metric"><Icon size={20}/><strong>{value}</strong><span>{label}</span><small>{note}</small></div> }
function List({ rows, render, empty='No records to show.' }) { return <div className="list-view">{rows.length ? rows.map((row,i)=><div className="list-row" key={i}>{render(row)}</div>) : <div className="empty-list">{empty}</div>}</div> }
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
