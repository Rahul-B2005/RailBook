import { useState } from 'react'
import { S, CLASSES, timings, statusOf } from '../data.js'
import { api, form } from '../api.js'
import useClock from '../useClock.js'
import F from '../components/Field.jsx'

export default function Pnr({run}){
 const [b,set]=useState()
 useClock();const status=b&&statusOf(b)
 return <><form className="card narrow" onSubmit={e=>{const{pnr}=form(e);set();run(async()=>set(await api('/pnr/'+encodeURIComponent(pnr))))}}><F n="PNR"/><button className="main">Check status</button></form>{b&&<div className="card ticket"><div className="row between"><b>PNR {b.pnr}</b><span className={'tag '+status}>{status}</span></div><h3>{b.train.no} {b.train.name}</h3>
 <div className="leg"><div><b>{b.train.from}</b><span>{S[b.train.from]}</span></div><div className="line">{b.date}</div><div><b>{b.train.to}</b><span>{S[b.train.to]}</span></div></div>
 {(()=>{const l=timings(b.train.no),x=l.find(y=>y.code===b.train.from),z=l.find(y=>y.code===b.train.to);return <p>Departs {x.dep==='Ends'||x.arr==='Starts'?b.train.time:x.dep}, arrives {z.arr}<br/>{CLASSES[b.cls][0]}, coach {b.coach}{b.fare&&<><br/>Fare ₹{b.fare}, paid by {b.method} (simulated)</>}</p>})()}
 <table><tbody>{b.berths.map((seat,i)=><tr key={seat}><td>{b.passengers?`${b.passengers[i].name}, ${b.passengers[i].age}, ${b.passengers[i].gender}`:'Passenger '+(i+1)}</td><td>{seat}</td><td>{status}</td></tr>)}</tbody></table>
 {!b.passengers&&<p><small>Log in with the account that booked to see names and fare.</small></p>}</div>}</>
}