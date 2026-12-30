import { useState, useEffect } from 'react'
import { api, form } from '../api.js'
import F from '../components/Field.jsx'
import useClock from '../useClock.js'
import { isExpired } from '../data.js'
import Ticket from '../components/Ticket.jsx'

export default function Dash({run,user,nav,notify}){
 const [list,set]=useState([]),[sure,setSure]=useState('')
 useClock()
 const load=()=>run(async()=>set(await api('/bookings')));useEffect(()=>{load()},[])
 return <><h2>Welcome, {user.name}</h2>{!list.length&&<div className="card empty"><p>No bookings yet.</p><button className="main" onClick={()=>nav('home')}>Search trains</button></div>}{list.map(b=><div className="booking" key={b._id}><Ticket b={b}/>{b.status==='Confirmed'&&!isExpired(b)&&<button className="cancel" onClick={()=>sure===b._id?run(async()=>{await api(`/bookings/${b._id}/cancel`,'PATCH');notify('Ticket cancelled');load()}):setSure(b._id)}>{sure===b._id?'Press again to cancel':'Cancel ticket'}</button>}</div>)}
 <form className="card narrow" onSubmit={e=>{const d=form(e),f=e.target;run(async()=>{await api('/password','PUT',d);f.reset();f.querySelector('h3').textContent='Password changed'})}}><h3>Change password</h3><F n="Old password" name="old" type="password"/><F n="New password" name="password" type="password"/><button>Change password</button></form></>
}