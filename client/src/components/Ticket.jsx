import { S, CLASSES, platform, statusOf } from '../data.js'
import useClock from '../useClock.js'

const Ticket=({b})=>{useClock();const status=statusOf(b)
 const {no,name,from,to,time,origin}=b.train
 const info=[['Journey date',b.date],['Leaves '+S[origin],time],['Class',CLASSES[b.cls][0]],['Coach',b.coach],['Seats',b.berths.join(', ')],['Platform (sample)',platform(no,from)]]
 return <article className="card eticket">
 <header className="et-head"><img src="/logo.svg" alt="" width="36" height="36"/><div><b>RailBook e-ticket</b></div><span className={'tag '+status}>{status}</span></header>
 <div className="et-pnr"><span>PNR <b>{b.pnr}</b></span><span>{no} {name}</span></div>
 <div className="et-route"><div><b>{from}</b><span>{S[from]}</span></div><i aria-hidden="true">→</i><div><b>{to}</b><span>{S[to]}</span></div></div>
 <dl className="et-info">{info.map(([k,v])=><div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
 <table><thead><tr><th>Passenger</th><th>Age / gender</th><th>Seat</th></tr></thead><tbody>{b.passengers.map((p,i)=><tr key={i}><td>{p.name}</td><td>{p.age}, {p.gender}</td><td>{b.berths[i]}</td></tr>)}</tbody></table>
 <footer className="et-foot"><span>Total fare <b>₹{b.fare}</b><small>{b.method}, simulated payment</small></span></footer>
 </article>}

export default Ticket