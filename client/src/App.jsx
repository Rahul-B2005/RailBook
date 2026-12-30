import { useState, useEffect } from 'react'
import Home from './pages/Home.jsx'
import Status from './pages/Status.jsx'
import Trains from './pages/Trains.jsx'
import Seats from './pages/Seats.jsx'
import Pay from './pages/Pay.jsx'
import Done from './pages/Done.jsx'
import Auth from './pages/Auth.jsx'
import Dash from './pages/Dash.jsx'
import Pnr from './pages/Pnr.jsx'
import './styles.css'

function App(){
 const [page,go]=useState('home'),[user,setUser]=useState(JSON.parse(localStorage.user||'null')),[trip,setTrip]=useState({}),[err,setErr]=useState(''),[menu,setMenu]=useState(false),[toast,setToast]=useState(''),[welcome,setWelcome]=useState('')
 useEffect(()=>{if(!welcome)return;const t=setTimeout(()=>setWelcome(''),4000);return()=>clearTimeout(t)},[welcome])
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),3500);return()=>clearTimeout(t)},[toast])
 const nav=p=>{setErr('');setMenu(false);go(p);window.scrollTo(0,0)}
 const logout=()=>{localStorage.removeItem('token');localStorage.removeItem('user');setUser(null);nav('home')}
 const run=f=>{setErr('');f().catch(e=>{if(e.message==='Please log in'){logout()}setErr(e.message)})}
 const login=s=>{localStorage.token=s.token;localStorage.user=JSON.stringify(s.user);setUser(s.user);setWelcome({title:'Login successful',text:`Welcome, ${s.user.name}!`});nav(trip.berths?'pay':'dash')}
 const p={nav,run,trip,setTrip,user,notify:setToast}
 const View={home:Home,trains:Trains,seats:Seats,pay:Pay,done:Done,status:Status,pnr:Pnr,dash:Dash}[page]
 return <><header><button className="logo" onClick={()=>nav('home')}><img src="/logo.svg" alt="" width="44" height="44"/><span>RailBook<small>Tamil Nadu train booking</small></span></button>
 <button className="burger" aria-label="Menu" aria-expanded={menu} onClick={()=>setMenu(!menu)}>☰</button>
 <nav className={menu?'open':''}>{[['home','Home'],['trains','Trains'],['pnr','PNR status'],['status','Running status'],['dash','My bookings']].map(([k,v])=><button key={k} className={page===k?'on':''} onClick={()=>nav(k)}>{v}</button>)}
 {user?<button className="account" onClick={()=>{const n=user.name;logout();setWelcome({title:'Logout successful',text:`Goodbye, ${n}. See you again!`})}}>Log out {user.name}</button>:<button className="account" onClick={()=>nav('dash')}>Log in or register</button>}</nav></header>
 {err&&(err==='Wrong email or password'?<dialog className="popup fail" ref={d=>{if(d&&!d.open)d.showModal()}} onClose={()=>setErr('')} aria-labelledby="fail-title"><span className="tick" aria-hidden="true">✕</span><h2 id="fail-title">Login failed</h2><p>{err}</p><button onClick={()=>setErr('')}>Try again</button></dialog>:<p className="err" role="alert">{err}</p>)}
 <main>{(page==='dash'||page==='pay')&&!user?<Auth run={run} login={login} waiting={page==='pay'}/>:<View {...p}/>}</main>
 {toast&&<p className="toast" role="status">{toast}</p>}
 {welcome&&<dialog className="popup" ref={d=>{if(d&&!d.open)d.showModal()}} onClose={()=>setWelcome('')} aria-labelledby="popup-title"><span className="tick" aria-hidden="true">✓</span><h2 id="popup-title">{welcome.title}</h2><p>{welcome.text}</p><button onClick={()=>setWelcome('')}>Continue</button></dialog>}
 <footer>© 2026 RailBook</footer></>
}

export default App