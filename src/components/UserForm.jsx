import React from 'react'

export default function UserForm({ data, onChange, onSubmit, onClear, errors = {}, submitted = false }) {
  return (
    <form className="user-form simple" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label className="label">Name</label>
        <input
          className="input"
          type="text"
          value={data.name}
          onChange={(e) => onChange({ name: e.target.value })}
          placeholder="e.g. Jane Doe"
        />
        {errors.name && <div className="error">{errors.name}</div>}
      </div>

      <div className="field">
        <label className="label">Email</label>
        <input
          className="input"
          type="email"
          value={data.email}
          onChange={(e) => onChange({ email: e.target.value })}
          placeholder="you@example.com"
        />
        {errors.email && <div className="error">{errors.email}</div>}
      </div>

      <div className="field">
        <label className="label">Short bio</label>
        <textarea
          className="input textarea"
          value={data.bio}
          onChange={(e) => onChange({ bio: e.target.value })}
          placeholder="A sentence or two about you"
        />
      </div>

      <div className="field checkbox-field">
        <label className="checkbox-label">
        </label>
      </div>

      <div className="form-actions simple">
        <button className="btn primary" type="submit">Submit</button>
        <button type="button" className="btn" onClick={onClear}>Clear</button>
      </div>
    </form>
  )
}
