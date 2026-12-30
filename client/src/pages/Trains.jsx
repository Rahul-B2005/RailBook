import { useState, useEffect } from 'react'
import { S, CLASSES, timings, platform, departsAt } from '../data.js'
import { api } from '../api.js'
import useClock from '../useClock.js'
import Steps from '../components/Steps.jsx'
import RouteLine from '../components/RouteLine.jsx'

export default function Trains({nav,run,trip,setTrip}){
 const [list,set]=useState()
 useClock()
 useEffect(()=>{if(trip.date)run(async()=>set(await api(`/trains?from=${trip.from}&to=${trip.to}`)))},[])
 if(!trip.date)return <p>Search from the <button onClick={()=>nav('home')}>Home page</button></p>
 return <><Steps at={1}/><button className="back" onClick={()=>nav('home')}>← Change search</button><h2>{S[trip.from]} to {S[trip.to]}, {trip.date}</h2><p>Times, fares and platform numbers are sample data, not official Indian Railways data.</p>{!list&&<p className="loading" role="status">Finding trains…</p>}{list?.length===0&&<div className="card empty"><p>No trains run directly on this route. Try Chennai Egmore to Madurai.</p><button className="main" onClick={()=>nav('home')}>Search again</button></div>}
 {list?.map(t=><div className="card" key={t.no}><h3><span className="no">{t.no}</span> {t.name}</h3>{(()=>{const l=timings(t.no),i=l.findIndex(x=>x.code===t.from),j=l.findIndex(x=>x.code===t.to),m=(j-i)*45-(i?2:0);return <div className="leg"><div><b>{i?l[i].dep:t.time}</b><span>{S[t.from]}</span><span className="pf">Platform {platform(t.no,t.from)}</span></div><div className="line">{Math.floor(m/60)}h {m%60}m</div><div><b>{l[j].arr}</b><span>{S[t.to]}</span><span className="pf">Platform {platform(t.no,t.to)}</span></div></div>})()}{Date.now()>=departsAt(t,trip.date)&&<p><b>This train has already left. Choose a later date.</b></p>}<RouteLine t={t}/><div className="row">{Object.entries(t.fares).map(([c,f])=><button className="cls" key={c} disabled={Date.now()>=departsAt(t,trip.date)} onClick={()=>{setTrip({from:trip.from,to:trip.to,date:trip.date,train:t,cls:c});nav('seats')}}>{CLASSES[c][0]}<b>₹{f}</b></button>)}</div><details className="times" open={list.length===1}><summary>Station names and timings</summary><table><thead><tr><th>Station</th><th>Arrives</th><th>Departs</th></tr></thead><tbody>{timings(t.no).map(x=><tr key={x.code} className={x.code===t.from||x.code===t.to?'mine':''}><td>{S[x.code]} ({x.code})</td><td>{x.arr}</td><td>{x.dep}</td></tr>)}</tbody></table></details></div>)}</>
}