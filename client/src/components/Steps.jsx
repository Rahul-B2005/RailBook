

const Steps=({at})=><ol className="steps">{['Search','Train','Seats','Passengers & pay','Ticket'].map((s,i)=><li key={s} className={i===at?'now':i<at?'done':''}>{s}</li>)}</ol>

export default Steps
