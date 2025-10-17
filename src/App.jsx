

import React, { useState } from 'react'
import './App.css'
import UserForm from './components/UserForm'
import PreviewCard from './components/PreviewCard'

export default function App() {
	const [data, setData] = useState({ name: '', email: '', bio: '',  })
	const [errors, setErrors] = useState({})
	const [submitted, setSubmitted] = useState(false)

	const handleChange = (patch) => {
		setData((prev) => ({ ...prev, ...patch }))
		setSubmitted(false)
	}

	const validate = () => {
		const e = {}
		if (!data.name.trim()) e.name = 'Please enter your name'
		if (!data.email.trim()) e.email = 'Please enter your email'
		else if (!/^\S+@\S+\.\S+$/.test(data.email)) e.email = 'Email looks invalid'
		setErrors(e)
		return Object.keys(e).length === 0
	}

	const handleSubmit = (ev) => {
		ev.preventDefault()
		if (!validate()) return
		setSubmitted(true)
	}

	const handleClear = () => {
		setData({ name: '', email: '', bio: '', subscribe: false })
		setErrors({})
		setSubmitted(false)
	}

	return (
		<div className="app-root simple">
			<header className="app-header">
			</header>

			<main className="app-main simple">
				<UserForm
					data={data}
					onChange={handleChange}
					onSubmit={handleSubmit}
					onClear={handleClear}
					errors={errors}
					submitted={submitted}
				/>

				<PreviewCard data={data} />
			</main>
		</div>
	)
}

