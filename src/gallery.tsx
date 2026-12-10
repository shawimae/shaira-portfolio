import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, FileText, Image, Monitor, Smartphone, Tablet, X } from 'lucide-react'
import type { Media, Project, SampleGroup } from './content'

export function Dialog({ title, children, close, className = '', hideTitle = false }: { title: string; children: ReactNode; close: () => void; className?: string; hideTitle?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const id = useId()
  useEffect(() => {
    const node = dialog.current!
    const focused = document.activeElement as HTMLElement | null
    node.showModal()
    node.querySelector<HTMLElement>('.dialog-bar button')?.focus({ preventScroll: true })
    return () => {
      if (node.open) node.close()
      focused?.focus({ preventScroll: true })
    }
  }, [])
  return <dialog ref={dialog} className={`dialog ${className}`} aria-labelledby={id}
    onKeyDown={(event) => {
      if (event.key !== 'Escape' || !(event.target instanceof Element) || event.target.closest('dialog') !== event.currentTarget) return
      event.preventDefault()
      event.stopPropagation()
      close()
    }}
    onCancel={(event) => {
      if (event.target !== event.currentTarget) return
      event.preventDefault()
      event.stopPropagation()
      close()
    }}
    onClick={(event) => { if (event.target === event.currentTarget) close() }}>
    <div className="dialog-body">
      <header className="dialog-bar"><h2 id={id} className={hideTitle ? "sr-only" : undefined}>{title}</h2><button className="icon-button" aria-label="Close dialog" onClick={close}><X /></button></header>
      {children}
    </div>
  </dialog>
}

export function Tabs({ items, active, onChange, label, children, orientation = 'horizontal', renderLabel }: {
  items: readonly string[]
  active: number
  onChange: (i: number) => void
  label: string
  children: ReactNode
  orientation?: 'horizontal' | 'vertical'
  renderLabel?: (item: string, index: number) => ReactNode
}) {
  const id = useId()
  const refs = useRef<Array<HTMLButtonElement | null>>([])
  const previousKey = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft'
  const nextKey = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight'
  return <>
    <div className="tabs" role="tablist" aria-label={label} aria-orientation={orientation}>
      {items.map((item, i) => <button key={item} id={`${id}-tab-${i}`} ref={(node) => { refs.current[i] = node }}
        type="button" role="tab" aria-selected={active === i} aria-controls={`${id}-panel-${i}`} tabIndex={active === i ? 0 : -1}
        onClick={() => onChange(i)} onKeyDown={(event) => {
          const target = { [previousKey]: (i + items.length - 1) % items.length, [nextKey]: (i + 1) % items.length, Home: 0, End: items.length - 1 }[event.key]
          if (target === undefined) return
          event.preventDefault()
          onChange(target)
          refs.current[target]?.focus()
        }}>{renderLabel ? renderLabel(item, i) : item}</button>)}
    </div>
    {items.map((item, i) => <div key={item} role="tabpanel" hidden={i !== active} id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} tabIndex={0}>
      {i === active && <div className="tab-content">{children}</div>}
    </div>)}
  </>
}

function Comparison({ item }: { item: Media }) {
  const [position, setPosition] = useState(50)
  return <div className="comparison">
    <div className="comparison-stage">
      <img src={item.after} alt={item.afterAlt || 'After'} />
      <img src={item.src} alt={item.alt || 'Before'} style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} />
    </div>
    <label>Before and after comparison <input type="range" min="0" max="100" value={position} onChange={(event) => setPosition(Number(event.target.value))} /></label>
  </div>
}

function MediaView({ item }: { item: Media }) {
  if (item.kind === 'video') return <video controls playsInline preload="metadata" poster={item.poster} muted aria-label={item.title}>
    <source src={item.src} />
    {item.captions && <track kind="captions" src={item.captions} srcLang="en" label="English" />}
    <a href={item.src}>Open video</a>
  </video>
  if (item.kind === 'pdf') return <div className="pdf">
    <object data={item.src} type="application/pdf" aria-label={item.title}><p>Your browser can open the PDF in a separate tab.</p></object>
    <a href={item.src} target="_blank" rel="noreferrer">Open PDF <ArrowUpRight size={16} /></a>
  </div>
  if (item.kind === 'comparison' && item.after) return <Comparison item={item} />
  return <img src={item.src} srcSet={item.srcSet} sizes="(max-width: 760px) 90vw, 900px" alt={item.alt || item.title} decoding="async" />
}

export function Lightbox({ items, start, close, hideTitle = false }: { items: Media[]; start: number; close: () => void; hideTitle?: boolean }) {
  const [index, setIndex] = useState(start)
  const item = items[index]
  const move = (delta: number) => setIndex((current) => (current + items.length + delta) % items.length)
  return <Dialog title={item.title} close={close} className={hideTitle ? "lightbox lightbox-titleless" : "lightbox"} hideTitle={hideTitle}>
    <div className="lightbox-stage" onKeyDown={(event) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLVideoElement || items.length < 2) return
      if (event.key === 'ArrowLeft') move(-1)
      if (event.key === 'ArrowRight') move(1)
    }}>
      <MediaView key={item.src} item={item} />
      {items.length > 1 && <div className="lightbox-nav">
        <button className="icon-button" aria-label="Previous sample" onClick={() => move(-1)}><ArrowLeft /></button>
        <span aria-live="polite">{index + 1} / {items.length}</span>
        <button className="icon-button" aria-label="Next sample" onClick={() => move(1)}><ArrowRight /></button>
      </div>}
    </div>
  </Dialog>
}

export function Cover({ project }: { project: Project }) {
  if (project.cover) return <img className="project-image" src={project.cover} loading="lazy" decoding="async" alt={`${project.brand} project preview`} />
  return <div className={`cover-art cover-${project.id}`} aria-hidden="true">
    <div className="cover-orbit" /><div className="cover-orbit second" />
    <span>{project.brand === 'JDMT Information Technology Services' ? 'JDMT' : project.brand}</span>
    <div className="cover-details"><i /><i /><i /></div>
  </div>
}

const devices = ['Desktop', 'Tablet', 'Mobile'] as const
const deviceIcons = [Monitor, Tablet, Smartphone]

function Gallery({ group, project }: { group: SampleGroup; project: Project }) {
  const [device, setDevice] = useState<(typeof devices)[number]>('Desktop')
  const [selected, setSelected] = useState<number | null>(null)
  const featured = group.deviceMedia?.[device]
  const samples = featured ? [featured, ...(group.media ?? []).filter((item) => item.src !== featured.src)] : (group.media ?? [])
  const primary = samples[0]
  const hostname = group.url ? new URL(group.url).hostname : project.brand
  return <div className={`gallery gallery-${group.layout ?? 'grid'}`}>
    {group.layout === 'browser' && <>
      <div className="device-options" role="group" aria-label="Preview device">
        {devices.map((name, index) => {
          const Icon = deviceIcons[index]
          return <button type="button" key={name} aria-pressed={device === name} onClick={() => { setDevice(name); setSelected(null) }}><Icon size={16} />{name}</button>
        })}
      </div>
      <div className={`browser-preview device-${device.toLowerCase()}`}>
        <div className="browser-header"><span className="browser-dots" aria-hidden="true"><i /><i /><i /></span><span>{hostname}</span>{group.url && <a href={group.url} target="_blank" rel="noreferrer" aria-label="Open live website"><ArrowUpRight size={15} /></a>}</div>
        {primary?.kind === 'image' ? <div className="browser-viewport" tabIndex={0} aria-label="Scrollable website sample">
          <button type="button" onClick={() => setSelected(0)} aria-label={`Enlarge ${primary.title}`}><img src={primary.src} srcSet={primary.srcSet} sizes="(max-width: 760px) 90vw, 900px" alt={primary.alt || primary.title} loading="lazy" /></button>
        </div> : <Placeholder title={group.label} detail={featured ? 'Open the work sample below' : `${device} screenshot pending upload`} />}
      </div>
    </>}
    {group.layout !== 'browser' && !samples.length && <Placeholder title={group.label} detail="Work samples pending upload" />}
    {primary?.sourceNote && <p className="sample-note">{primary.sourceNote}</p>}
    {samples.length > 0 && (group.layout !== 'browser' || primary.kind !== 'image' || samples.length > 1) && <div className="media-grid">
      {samples.map((item, index) => <button key={`${item.src}-${index}`} type="button" onClick={() => setSelected(index)}>
        {item.kind === 'image' || item.kind === 'comparison' || item.poster ? <img src={item.poster || item.src} alt={item.alt || ''} loading="lazy" decoding="async" /> : <FileText className="sample-icon" aria-hidden="true" />}
        <span>{item.title}<ArrowUpRight size={15} /></span>
      </button>)}
    </div>}
    {group.url && <a className="button outline live-link" href={group.url} target="_blank" rel="noreferrer">Visit Live Website <ArrowUpRight size={17} /></a>}
    {selected !== null && <Lightbox items={samples} start={selected} close={() => setSelected(null)} />}
  </div>
}

function Placeholder({ title, detail }: { title: string; detail: string }) {
  return <div className="sample-placeholder"><Image size={26} aria-hidden="true" /><strong>{title}</strong><span>{detail}</span></div>
}

export function CaseStudy({ project, close }: { project: Project; close: () => void }) {
  const [tab, setTab] = useState(0)
  const group = project.groups[tab]
  return <Dialog title={project.brand} close={close} className={`case-dialog case-${project.id}`}>
    <div className="case-content">
      <div className="eyebrow">{project.type}</div>
      <h3>{project.title}</h3>
      <p>{project.overview}</p>
      <div className="case-facts"><div><h4>My role</h4><p>{project.role}</p></div><div><h4>Objective</h4><p>{project.challenge}</p></div>
        <div><h4>Approach</h4><p>{project.approach}</p></div><div><h4>Contributions</h4><ul>{project.contributions.map((item) => <li key={item}>{item}</li>)}</ul></div></div>
      {project.tools.length > 0 && <ul className="chips" aria-label="Tools and technologies">{project.tools.map((tool) => <li key={tool}>{tool}</li>)}</ul>}
      {project.outcome && <><h4>Outcome</h4><p>{project.outcome}</p></>}
      <h4 className="samples-heading">Work samples</h4>
      <Tabs items={project.groups.map((entry) => entry.label)} label="Work samples" active={tab} onChange={setTab}>
        <Gallery key={group.label} group={group} project={project} />
      </Tabs>
    </div>
  </Dialog>
}

