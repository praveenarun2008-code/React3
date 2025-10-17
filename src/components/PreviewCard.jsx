import React from 'react'

export default function PreviewCard({ data }) {
  const empty = !data.name && !data.email && !data.bio

  return (
    <aside className="preview-card simple">
      <h2 className="preview-title">Live Preview</h2>

      {empty ? (
        <div className="muted">Fill the empty area</div>
      ) : (
        <div className="preview-content">
          <div className="preview-line"><strong>Name:</strong> <span>{data.name || '-'}</span></div>
          <div className="preview-line"><strong>Email:</strong> <span>{data.email || '-'}</span></div>
          <div className="preview-line"><strong>Bio:</strong> <span>{data.bio || '-'}</span></div>
        </div>
      )}
    </aside>
  )
}
