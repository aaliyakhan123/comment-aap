import React, { useState, useRef } from 'react'
import DynamicList from './DynamicList'



const validateEmail = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s)

export default function FeedbackForm({ onSubmit }){

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [category, setCategory] = useState('Bug')
  const [priority, setPriority] = useState('Medium')
  const [description, setDescription] = useState('')
  const [steps, setSteps] = useState([''])
  const [suggestions, setSuggestions] = useState([''])


  const screenshotRef = useRef()
  const notesRef = useRef()


  const [errors, setErrors] = useState({})

const runValidation = () => {
    const e = {}
    if(!name.trim()) e.name = 'Full name is required'
    if(!email.trim() || !validateEmail(email)) e.email = 'Valid email required'
    if(!description.trim() || description.trim().length < 15) e.description = 'Description must be at least 15 characters'
    if(!category) e.category = 'Select a category'
    if(!priority) e.priority = 'Select priority'
    setErrors(e)
    return Object.keys(e).length === 0
  }

const handleSubmit = (ev) => {
    ev.preventDefault()
    if(!runValidation()) return

    const payload = {
      id: uuidv4(),
      name: name.trim(),
      email: email.trim(),
      category,
      priority,
      description: description.trim(),
      steps: steps.filter(s=>s.trim()),
      suggestions: suggestions.filter(s=>s.trim()),
      screenshot: screenshotRef.current?.value || '',
      notes: notesRef.current?.value || '',
      createdAt: new Date().toISOString()
    }

onSubmit(payload)

  
    setName('')
    setEmail('')
    setCategory('Bug')
    setPriority('Medium')
    setDescription('')
    setSteps([''])
    setSuggestions([''])
    if(screenshotRef.current) screenshotRef.current.value = ''
    if(notesRef.current) notesRef.current.value = ''
    setErrors({})
  }

  const isValid = () => {
    return name.trim() && validateEmail(email) && description.trim().length >= 15
  }
return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="form-row">
        <div className="field">
          <label>Full Name</label>
          <input className={`input ${errors.name? 'error':''}`} value={name} onChange={e=>setName(e.target.value)} onBlur={runValidation} />
          {errors.name && <div className="errorText">{errors.name}</div>}
        </div>
        <div className="field">
          <label>Email</label>
          <input className={`input ${errors.email? 'error':''}`} value={email} onChange={e=>setEmail(e.target.value)} onBlur={runValidation} />
          {errors.email && <div className="errorText">{errors.email}</div>}
        </div>
      </div>
 <div className="form-row">
        <div className="field">
          <label>Category</label>
          <select className={`input ${errors.category? 'error':''}`} value={category} onChange={e=>setCategory(e.target.value)}>
            <option>Bug</option>
            <option>Suggestion</option>
            <option>Complaint</option>
            <option>Other</option>
          </select>
        </div>
        <div className="field">
          <label>Priority</label>
          <select className={`input ${errors.priority? 'error':''}`} value={priority} onChange={e=>setPriority(e.target.value)}>
            <option>Low</option>
            <option>Medium</option>
            <option>High</option>
          </select>
        </div>
      </div>
<div style={{marginBottom:12}}>
        <label>Detailed Description</label>
        <textarea className={`input ${errors.description? 'error':''}`} rows={5} value={description} onChange={e=>setDescription(e.target.value)} onBlur={runValidation}></textarea>
        {errors.description && <div className="errorText">{errors.description}</div>}
      </div>

      <div style={{marginBottom:12}}>
        <label>Steps to Reproduce</label>
        <DynamicList items={steps} setItems={setSteps} placeholder="Step description" />
      </div>

      <div style={{marginBottom:12}}>
        <label>Suggested Improvements</label>
        <DynamicList items={suggestions} setItems={setSuggestions} placeholder="Suggested change" />
      </div>
<div className="form-row">
        <div className="field">
          <label>Screenshot URL (optional)</label>
          <input className="input" placeholder="https://..." ref={screenshotRef} />
        </div>
        <div className="field">
          <label>Additional Notes (optional)</label>
          <input className="input" placeholder="Short note" ref={notesRef} />
        </div>
      </div>

      <div style={{display:'flex',gap:8,justifyContent:'flex-end',marginTop:8}}>
        <button type="submit" className="btn" disabled={!isValid()}>Submit Feedback</button>
      </div>
    </form>
  )
}
