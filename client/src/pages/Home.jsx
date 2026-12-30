import { useState } from 'react'
import { S } from '../data.js'
import { form } from '../api.js'
import Sel from '../components/StationSelect.jsx'
import DateField from '../components/DateField.jsx'

export default function Home({nav,run,trip,setTrip}){
 const [date,setDate]=useState(()=>trip.date||new Date().toLocaleDateString('en-CA'))
 const [route,setRoute]=useState({from:trip.from||'MS',to:trip.to||'MDU'}),{from,to}=route,setTo=k=>setRoute({from:['CBE','SA','ED'].includes(k)?'MAS':'MS',to:k})
 return <><h1 className="title home-title">Book your Tamil Nadu train journey<small>From Chennai to Kanniyakumari, choose your train and your seat</small></h1>
 <img className="banner" src="/banner.jpg" alt="Red electric locomotive pulling blue coaches"/>
 <form className="card search" key={from+to} onSubmit={e=>{const d=form(e);if(d.from===d.to)return run(async()=>{throw Error('Choose two different stations')});setTrip(d);nav('trains')}}><Sel n="From" d={from}/><Sel n="To" d={to}/><DateField value={date} onChange={setDate}/><button className="main">Search trains</button></form>
 <h2 className="title">Popular routes</h2><div className="grid">{[['MDU','Temple city'],['CBE','Western Tamil Nadu'],['RMM','Island pilgrimage'],['CAPE','Southern tip']].map(([k,d])=><button className="route" key={k} onClick={()=>{setTo(k);window.scrollTo({top:0,behavior:'smooth'})}}><small>Chennai to</small><b>{S[k]}</b><small>{d}</small></button>)}</div>
 <h2 className="title">How booking works</h2><ol className="grid how">{[['Search','Pick your stations and date'],['Choose seats','Select a class and up to 4 seats'],['Pay','Add passengers and confirm'],['Travel','Find your ticket under My bookings']].map(([h,d])=><li className="card" key={h}><b>{h}</b><p>{d}</p></li>)}</ol></>
}
