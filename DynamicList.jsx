
import React from 'react'

export default function DynamicList({items, setItems, placeholder = 'Enter text'}){
  const update = (index, value) => {
    const copy = [...items]
    copy[index] = value
    setItems(copy)
  }
  const add = () => setItems([...items, ''])
  const remove = (i) => setItems(items.filter((_, idx) => idx !== i))

  return (
    <div>
      {items.map((it,i) => (
        <div key={i} className="form-row">
          <div className="field">
            <input
              className="input"
              placeholder={placeholder}
              value={it}
              onChange={(e)=>update(i, e.target.value)}
            />
          </div>
<div style={{display:'flex',alignItems:'center',gap:8}}>
            <button type="button" className="btn secondary" onClick={()=>remove(i)}>Remove</button>
          </div>
        </div>
      ))}
      <div style={{marginTop:8}}>
        <button type="button" className="btn secondary" onClick={add}>Add</button>
      </div>
    </div>
  )
}

