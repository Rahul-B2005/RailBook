import { useState } from 'react'
import { api, form } from '../api.js'
import F from '../components/Field.jsx'
import Steps from '../components/Steps.jsx'

export default function Pay({nav,run,trip,setTrip,notify}){
 const [method,setM]=useState('UPI'),[busy,setB]=useState(false)
 if(!trip.berths)return <p>Choose a train and seats first.</p>
 const base=trip.train.fares[trip.cls]*trip.berths.length
 return <><Steps at={3}/><button className="back" onClick={()=>nav('seats')}>← Change seats</button><form className="two" onSubmit={e=>{const d=form(e);setB(true);run(async()=>{try{const booking=await api('/bookings','POST',{no:trip.train.no,from:trip.train.from,to:trip.train.to,date:trip.date,cls:trip.cls,coach:trip.coach,berths:trip.berths,method,passengers:trip.berths.map((_,i)=>({name:d['name'+i],age:+d['age'+i],gender:d['gender'+i]}))});setTrip({booking});nav('done');notify('Ticket booked')}finally{setB(false)}})}}>
 <div className="card"><h2>Passengers</h2>{trip.berths.map((b,i)=><fieldset key={b}><legend>Passenger {i+1}, seat {b}</legend><F n="Name" name={'name'+i}/><F n="Age" name={'age'+i} type="number" min="1" max="120"/><label>Gender<select name={'gender'+i}><option>Female</option><option>Male</option><option>Other</option></select></label></fieldset>)}</div>
 <div className="card"><h2>Fare</h2><p className="row between"><span>Ticket fare × {trip.berths.length}</span><span>₹{base}</span></p><p className="row between"><span>Service charge</span><span>₹40</span></p><h3 className="row between"><span>Total</span><span>₹{base+40}</span></h3>
 <h3>Payment method</h3>{['UPI','Debit card','Credit card','Net banking'].map(m=><button type="button" key={m} className={m===method?'on':''} onClick={()=>setM(m)}>{m}</button>)}<p>No money is charged, and this ticket is not valid for travel.</p><button className="main" disabled={busy}>{busy?'Booking…':`Pay ₹${base+40}`}</button></div></form></>
}
