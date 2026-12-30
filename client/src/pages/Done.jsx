import Steps from '../components/Steps.jsx'
import Ticket from '../components/Ticket.jsx'

export default function Done({nav,trip}){return trip.booking?<div className="done"><Steps at={4}/><h2>Your ticket is booked</h2><Ticket b={trip.booking}/><button className="main" onClick={()=>nav('dash')}>Go to my bookings</button></div>:<p>No new ticket.</p>}
