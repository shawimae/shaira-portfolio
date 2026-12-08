import { useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarDays, Code2, LayoutGrid, ListTodo, Radio, Workflow } from 'lucide-react'
import { projects } from './content'
import { Tabs } from './gallery'

const views = ['Content Planner', 'Social Media Analytics', 'Design Workspace', 'Website Projects', 'Project Tracker']
const icons = [CalendarDays, Radio, LayoutGrid, Code2, ListTodo]
const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const schedule = [
  [{ day: 0, title: 'Campaign brief', platform: 'Planning', time: '09:00', color: 'aqua' }, { day: 2, title: 'Educational carousel', platform: 'Instagram', time: '12:00', color: 'pink' }, { day: 4, title: 'Product spotlight', platform: 'Facebook', time: '15:00', color: 'purple' }, { day: 6, title: 'Weekly review', platform: 'Reporting', time: '10:00', color: 'aqua' }],
  [{ day: 1, title: 'Short-form edit', platform: 'Instagram', time: '11:00', color: 'pink' }, { day: 3, title: 'Collection feature', platform: 'Facebook', time: '13:00', color: 'purple' }, { day: 5, title: 'Creative review', platform: 'Planning', time: '10:00', color: 'aqua' }],
]
const metrics = [
  { name: 'Reach', total: '12,480', points: [34, 52, 46, 72, 58, 81, 94] },
  { name: 'Engagement', total: '842', points: [28, 44, 38, 65, 72, 64, 84] },
  { name: 'Impressions', total: '19,230', points: [38, 55, 63, 60, 78, 86, 96] },
  { name: 'Audience', total: '1,420', points: [46, 53, 61, 63, 66, 73, 80] },
]
const tracker = [
  { name: 'Demo storefront refresh', deadline: 'Week 1 · Fri', status: 'In review', progress: 80 },
  { name: 'Demo campaign calendar', deadline: 'Week 2 · Wed', status: 'In progress', progress: 55 },
  { name: 'Demo component library', deadline: 'Week 2 · Fri', status: 'Planned', progress: 15 },
]

export function Dashboard() {
  const [active, setActive] = useState(0)
  const [week, setWeek] = useState(0)
  const [metric, setMetric] = useState(0)
  const [website, setWebsite] = useState(0)
  const [task, setTask] = useState('All statuses')
  const SiteIcon = icons[active]
  const series = metrics[metric]
  const sites = projects.flatMap((project) => {
    const group = project.groups.find((entry) => entry.url)
    return group ? [{ name: project.brand, url: group.url }] : []
  })
  return <div className="dashboard">
    <div className="dashboard-top"><span><Workflow size={17} /> Studio workspace</span><span className="demo-label">Demonstration · illustrative data</span></div>
    <Tabs items={views} active={active} onChange={setActive} label="Studio workspace">
      <div className="dashboard-pane">
        <div className="dashboard-heading"><h3><SiteIcon size={20} />{views[active]}</h3>
          {active === 0 && <div className="week-switch"><button className="icon-button" aria-label="Previous week" onClick={() => setWeek(0)} disabled={week === 0}><ArrowLeft size={16} /></button><span>Week {week + 1}</span><button className="icon-button" aria-label="Next week" onClick={() => setWeek(1)} disabled={week === 1}><ArrowRight size={16} /></button></div>}
        </div>
        {active === 0 && <div className="calendar">{days.map((day, index) => {
          const entry = schedule[week].find((item) => item.day === index)
          return <div className="calendar-day" key={day}><span>{day}</span>{entry && <article className={entry.color}><div className="calendar-thumb" aria-hidden="true" /><strong>{entry.title}</strong><small>{entry.platform} · {entry.time}</small></article>}</div>
        })}</div>}
        {active === 1 && <>
          <div className="metric-grid" role="group" aria-label="Analytics metric">{metrics.map((item, i) => <button type="button" key={item.name} aria-pressed={metric === i} onClick={() => setMetric(i)}><span>{item.name}</span><strong>{item.total}</strong></button>)}</div>
          <div className="chart" role="img" aria-label={`${series.name}, daily normalized values: ${series.points.map((point, i) => `${days[i]} ${point}`).join(', ')}`}>
            {series.points.map((point, i) => <div key={days[i]}><div className="chart-track"><i style={{ height: `${point}%` }} /></div><span>{days[i]}</span></div>)}
          </div>
        </>}
        {active === 2 && <div className="workspace-grid">
          {['Research and references', 'Wireframes and flows', 'Components and styles'].map((title, index) => <article key={title}><span className="eyebrow">Stage 0{index + 1}</span><h4>{title}</h4><div className="wireframe" aria-hidden="true"><i /><i /><i /></div></article>)}
        </div>}
        {active === 3 && <div className="website-dashboard"><label>Choose a website<select value={website} onChange={(event) => setWebsite(Number(event.target.value))}>{sites.map((site, i) => <option key={site.name} value={i}>{site.name}</option>)}</select></label>
          <div><h4>{sites[website].name}</h4><p>Public storefront or website</p><a href={sites[website].url} target="_blank" rel="noreferrer">Visit live website</a></div>
        </div>}
        {active === 4 && <div className="tracker"><label>Filter by status<select value={task} onChange={(event) => setTask(event.target.value)}>{['All statuses', ...tracker.map((row) => row.status)].map((value) => <option key={value}>{value}</option>)}</select></label>
          {tracker.filter((row) => task === 'All statuses' || row.status === task).map((row) => <article key={row.name}><div><strong>{row.name}</strong><small>{row.deadline}</small></div><span>{row.status}</span><progress value={row.progress} max={100} aria-label={`${row.name} progress`} /></article>)}
        </div>}
      </div>
    </Tabs>
  </div>
}

