import React from 'react'

export default function FeedbackCard({ item, onDelete }){
  const { id, name, email, category, priority, description, screenshot, steps, suggestions, createdAt } = item

  const fmt = (iso) => new Date(iso).toLocaleString()

  return (
    <div className="card">
      <div className="meta">
        <div style={{flex:1}}>
          <strong>{name}</strong> <span className="small" style={{color:'#6b7280'}}>• {email}</span>
        </div>
        <div style={{display:'flex',gap:8,alignItems:'center'}}>
          <span className={`badge ${priority.toLowerCase()}`}>{priority}</span>
        </div>
      </div>
<div style={{marginBottom:8}}>
        <div style={{fontSize:13,color:'#374151',marginBottom:6}}><strong>{category}</strong></div>
        <div style={{color:'#111827'}}>{description}</div>
      </div>

      {screenshot ? (
        <div>
          <img src={screenshot} alt="screenshot" className="preview-img" onError={(e)=>{e.currentTarget.style.display='none'}} />
        </div>
      ) : null}

      {steps && steps.length>0 && steps.filter(s=>s).length>0 && (
        <div style={{marginTop:8}}>
          <div className="small" style={{color:'#6b7280'}}>Steps to reproduce</div>
          <ol>
            {steps.filter(s=>s).map((s,i)=>(<li key={i}>{s}</li>))}
          </ol>
        </div>
      )}
 <div style={{marginBottom:8}}>
        <div style={{fontSize:13,color:'#374151',marginBottom:6}}><strong>{category}</strong></div>
        <div style={{color:'#111827'}}>{description}</div>
      </div>

      {screenshot ? (
        <div>
          <img src={screenshot} alt="screenshot" className="preview-img" onError={(e)=>{e.currentTarget.style.display='none'}} />
        </div>
      ) : null}

      {steps && steps.length>0 && steps.filter(s=>s).length>0 && (
        <div style={{marginTop:8}}>
          <div className="small" style={{color:'#6b7280'}}>Steps to reproduce</div>
          <ol>
            {steps.filter(s=>s).map((s,i)=>(<li key={i}>{s}</li>))}
          </ol>
        </div>
      )}

      {suggestions && suggestions.length>0 && suggestions.filter(s=>s).length>0 && (
        <div style={{marginTop:8}}>
          <div className="small" style={{color:'#6b7280'}}>Suggested improvements</div>
          <ul>
            {suggestions.filter(s=>s).map((s,i)=>(<li key={i}>{s}</li>))}
          </ul>
        </div>
      )}

      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginTop:12}}>
        <div className="time small" style={{color:'#6b7280'}}>{fmt(createdAt)}</div>
        <div>
          <button className="btn secondary" onClick={()=>onDelete(id)}>Delete</button>
        </div>
      </div>
    </div>
  )
}
