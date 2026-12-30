import { useState, useEffect } from 'react'
import { TRAINS, S, timings, platform } from '../data.js'

export default function Status(){
 const [no,setNo]=useState(TRAINS[0].no),[,tick]=useState(0)
 useEffect(()=>{const i=setInterval(()=>tick(x=>x+1),30000);return()=>clearInterval(i)},[])
 const l=timings(no),t=TRAINS.find(x=>x.no===no),[h,m]=t.time.split(':').map(Number),ist=new Date(Date.now()+19800000),now=ist.getUTCHours()*60+ist.getUTCMinutes()
 const gone=(now-h*60-m+1440)%1440,running=gone<(l.length-1)*45,k=Math.floor(gone/45)
 return <div className="card times"><h2>Running status</h2><p>Based on the RailBook timetable, not live tracking. For live status, use NTES or call 139.</p>
 <label>Train<select value={no} onChange={e=>setNo(e.target.value)}>{TRAINS.map(x=><option key={x.no} value={x.no}>{x.no} {x.name}</option>)}</select></label>
 <p role="status">{running?`Scheduled to be between ${S[l[k].code]} and ${S[l[k+1].code]}`:`Not scheduled to be running now. Next start ${t.time} from ${S[l[0].code]}.`}</p>
 <table><thead><tr><th>Station</th><th>Time</th><th>Platform (sample)</th><th>Status</th></tr></thead><tbody>{l.map((x,i)=><tr key={x.code} className={running&&i===k+1?'mine':''}><td>{S[x.code]}</td><td>{i?x.arr:x.dep}</td><td>{platform(no,x.code)}</td><td>{!running?'':i<=k?'Passed':i===k+1?'Next':''}</td></tr>)}</tbody></table></div>
}
