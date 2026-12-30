import { TRAINS, S } from '../data.js'

const RouteLine=({t})=>{const r=TRAINS.find(x=>x.no===t.no).route,i=r.indexOf(t.from),j=r.indexOf(t.to)
 return <div className="route-scroll" tabIndex="0" aria-label={'Route of '+t.name}><div className="track" style={{width:r.length*84,'--a':i*84+42+'px','--b':j*84+42+'px'}}>{r.map((c,k)=><div key={c} className={'stop'+(k>=i&&k<=j?' on':'')}>{S[c]}</div>)}<img className="mover" src="/logo.svg" alt=""/></div></div>}

export default RouteLine
