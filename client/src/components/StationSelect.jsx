import { S } from '../data.js'

const Sel=({n,d})=><label>{n}<select name={n.toLowerCase()} defaultValue={d}>{Object.entries(S).sort((a,b)=>a[1].localeCompare(b[1])).map(([k,v])=><option key={k} value={k}>{v} ({k})</option>)}</select></label>

export default Sel
