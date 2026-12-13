export default function BrandMark({ light = false }) {
  return (
    <span className={`brand-mark${light ? ' brand-mark--light' : ''}`} aria-hidden="true">
      <img src="/assets/brand-mark-128.webp" alt="" width="64" height="64" />
    </span>
  )
}
