import { useState, useEffect } from 'react'
import { CLASSES, coaches, layout, allSeats } from '../data.js'
import { api } from '../api.js'
import Steps from '../components/Steps.jsx'

export default function Seats({nav,run,trip,setTrip}){
 const list=coaches(trip.cls),[coach,setC]=useState(trip.coach||list[0]),[sel,setS]=useState([]),[taken,setT]=useState([])
 useEffect(()=>{setS(coach===trip.coach?trip.berths||[]:[]);run(async()=>setT(await api(`/booked?no=${trip.train.no}&date=${trip.date}&coach=${coach}`)))},[coach])
 const pick=b=>setS(sel.includes(b)?sel.filter(x=>x!==b):sel.length<4?[...sel,b]:sel)
 return <><Steps at={2}/><button className="back" onClick={()=>nav('trains')}>← Choose another train</button><h2>{trip.train.name}, {CLASSES[trip.cls][0]}</h2><img className="coachpic" src="/coach.jpg" alt="Inside a train coach"/><div className="card">{list.map(c=><button key={c} className={c===coach?'on':''} onClick={()=>setC(c)}>Coach {c}</button>)}<p>Choose up to 4 seats.</p><p className="legend"><span className="free">Free</span><span className="booked">Booked</span><span className="yours">Your choice</span></p>
 <p><b>{allSeats(trip.cls).length-taken.length}</b> of {allSeats(trip.cls).length} free in coach {coach}. {['SL','3A','2A'].includes(trip.cls)?'LB lower, MB middle, UB upper, SL side lower, SU side upper.':'W window, M middle, A aisle.'}</p>
 <div className={'coach '+(['SL','3A','2A'].includes(trip.cls)?'sleep':'chair')}><span className="end">Entry</span>{layout(trip.cls).map((bay,n)=><div className="bay" key={n}>{['left','right'].map(side=><div className={side} key={side} style={{'--n':bay[side].length}}>{bay[side].map(b=><button type="button" className="seat" key={b} aria-label={'Seat '+b+(taken.includes(b)?', booked':'')} disabled={taken.includes(b)} aria-pressed={sel.includes(b)} onClick={()=>pick(b)}><b>{parseInt(b)}</b><small>{b.replace(/\d+/,'')}</small></button>)}</div>)}</div>)}<span className="end">Entry</span></div></div>
 <div className="bar row between"><b>{sel.length?sel.join(', ')+' · ₹'+trip.train.fares[trip.cls]*sel.length:'No seats chosen'}</b><button className="main" disabled={!sel.length} onClick={()=>{setTrip({...trip,coach,berths:sel});nav('pay')}}>Continue</button></div></>
}
