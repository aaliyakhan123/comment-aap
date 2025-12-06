import React from 'react'
import FeedbackCard from './FeedbackCard'

export default function FeedbackList({ items = [], onDelete }){
  if(items.length === 0) return (
    <div className="card">No feedback submitted yet. Be the first to report an issue.</div>
  )

  return (
    <div style={{display:'grid',gap:12}}>
      {items.map(item => (
        <FeedbackCard key={item.id} item={item} onDelete={onDelete} />
      ))}
    </div>
  )
}


