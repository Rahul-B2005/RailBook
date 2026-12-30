import { useState } from 'react'

export default function DateField({value,onChange}){
 const today=new Date().toLocaleDateString('en-CA'),[open,setOpen]=useState(false),[m,setM]=useState(new Date(value+'T00:00'))
 const y=m.getFullYear(),mo=m.getMonth(),iso=d=>new Date(y,mo,d).toLocaleDateString('en-CA'),move=n=>setM(new Date(y,mo+n,1))
 return <div className="field" onKeyDown={e=>e.key==='Escape'&&setOpen(false)}><span>Journey date</span><input type="hidden" name="date" value={value}/>
 <button type="button" className="datebtn" aria-expanded={open} onClick={()=>setOpen(!open)}>📅 {new Date(value+'T00:00').toLocaleDateString('en-IN',{weekday:'short',day:'numeric',month:'short',year:'numeric'})}</button>
 {open&&<div className="cal"><div className="calhead"><button type="button" aria-label="Previous month" disabled={iso(1)<=today} onClick={()=>move(-1)}>‹</button><b>{m.toLocaleDateString('en-IN',{month:'long',year:'numeric'})}</b><button type="button" aria-label="Next month" onClick={()=>move(1)}>›</button></div>
 <div className="days">{['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=><span key={d}>{d}</span>)}{Array.from({length:new Date(y,mo,1).getDay()},(_,i)=><span key={'x'+i}/>)}{Array.from({length:new Date(y,mo+1,0).getDate()},(_,i)=>{const d=iso(i+1);return <button type="button" key={d} disabled={d<today} aria-pressed={d===value} onClick={()=>{onChange(d);setOpen(false)}}>{i+1}</button>})}</div></div>}</div>
}
