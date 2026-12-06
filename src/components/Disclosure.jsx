// Shared accordion row. A native <button> gives Enter/Space support for free.
// Height animates via grid rows (0fr -> 1fr); closed content is made invisible
// so it leaves the tab order once the transition ends.
export default function Disclosure({ id, open, onToggle, header, children, className = '' }) {
  return (
    <div className={className}>
      <h3 className="text-base">
        <button
          type="button"
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex min-h-[56px] w-full items-center gap-3 py-3 text-left"
        >
          <span className="flex-1">{header}</span>
          <span aria-hidden="true" className={`font-mono text-xl transition-transform duration-300 ${open ? 'rotate-45' : ''}`}>+</span>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className={`overflow-hidden transition-[visibility] duration-300 ${open ? 'visible' : 'invisible'}`}>
          <div className="pb-5 font-sans font-normal">{children}</div>
        </div>
      </div>
    </div>
  )
}
