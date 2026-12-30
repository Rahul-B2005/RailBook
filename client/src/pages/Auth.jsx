import { useState } from 'react'
import { api, form } from '../api.js'
import F from '../components/Field.jsx'

export default function Auth({run,login,waiting}){
 const [reg,set]=useState(false)
 return <form className="card narrow" onSubmit={e=>{const d=form(e);run(async()=>login(await api(reg?'/register':'/login','POST',d)))}}><h2>{reg?'Create account':'Log in'}</h2>{waiting&&<p>Log in to finish your booking. Your chosen seats are kept.</p>}{reg&&<F n="Name"/>}<F n="Email" type="email" autoComplete="email"/><F n="Password" type="password" minLength="6" autoComplete={reg?'new-password':'current-password'}/>{reg&&<small>Use at least 6 characters.</small>}<button className="main">{reg?'Create account':'Log in'}</button><button type="button" onClick={()=>set(!reg)}>{reg?'I have an account':'New here? Register'}</button></form>
}
