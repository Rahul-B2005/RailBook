
export default function F({n,type,...p}){ return <label>{n}<span className="inp"><input name={p.name||n.toLowerCase()} required type={type} {...p}/></span></label>}
