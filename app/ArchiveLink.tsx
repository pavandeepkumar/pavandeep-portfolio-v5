import Link from 'next/link'
export default function ArchiveLink() {
  return (
    <Link
      href="/versions/"
      style={{
        position: 'fixed',
        bottom: 16,
        left: 16,
        zIndex: 60,
        color: '#fff',
        background: '#142447',
        padding: '9px 15px',
        border: '1px solid #ffffff55',
        borderRadius: 32,
        font: '600 14px/20px system-ui',
        boxShadow: '0 3px 16px #0002',
        textDecoration: 'none',
      }}
    >
      ← All versions
    </Link>
  )
}
