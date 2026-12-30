const raw="MS:Chennai Egmore,MAS:Chennai Central,PER:Perambur,TRL:Tiruvallur,AJJ:Arakkonam,WJR:Walajah Road,KPD:Katpadi,AB:Ambur,VN:Vaniyambadi,JTJ:Jolarpettai,DPJ:Dharmapuri,HSRA:Hosur,SA:Salem,ED:Erode,TUP:Tiruppur,CBE:Coimbatore,MTP:Mettupalayam,UAM:Udagamandalam,POY:Pollachi,UDT:Udumalaipettai,PLNI:Palani,KRR:Karur,NMKL:Namakkal,TBM:Tambaram,CGL:Chengalpattu,MLMR:Melmaruvathur,TMV:Tindivanam,TNM:Tiruvannamalai,VM:Villupuram,CUPJ:Cuddalore Port,CDM:Chidambaram,MV:Mayiladuthurai,KMU:Kumbakonam,TJ:Thanjavur,TVR:Tiruvarur,NGT:Nagapattinam,VRI:Vriddhachalam,ALU:Ariyalur,TPJ:Tiruchirappalli,PDKT:Pudukkottai,KKDI:Karaikkudi,MNM:Manamadurai,RMD:Ramanathapuram,RMM:Rameswaram,DG:Dindigul,MDU:Madurai,VPT:Virudhunagar,SVKS:Sivakasi,RJPM:Rajapalayam,SNKL:Sankarankovil,TSI:Tenkasi,SCT:Sengottai,SRT:Satur,CVP:Kovilpatti,TN:Thoothukudi,TEN:Tirunelveli,TCN:Tiruchendur,VLY:Valliyur,NCJ:Nagercoil,CAPE:Kanniyakumari"
export const S=Object.fromEntries(raw.split(',').map(x=>x.split(':')))
const south='MS TBM CGL MLMR TMV VM VRI ALU TPJ DG MDU', west='MAS PER AJJ WJR KPD AB JTJ SA ED TUP CBE'
const row=(no,name,time,route,fare)=>({no,name,time,fare,route:route.split(' ')})
export const TRAINS=[
row('22671','Tejas Express','06:00',south,900),row('12635','Vaigai Express','13:50',south,700),row('12637','Pandian Express','21:40',south,815),
row('12631','Nellai Express','19:50',south+' VPT SRT CVP TEN',930),row('12633','Kanniyakumari Express','17:20',south+' VPT CVP TEN VLY NCJ CAPE',1035),
row('12661','Pothigai Express','20:40',south+' VPT SVKS RJPM SNKL TSI SCT',915),row('12693','Pearl City Express','19:30',south+' VPT SRT CVP TN',920),
row('12605','Pallavan Express','15:45','MS TBM CGL VM VRI ALU TPJ PDKT KKDI',650),row('12653','Rockfort Express','23:30','MS TBM CGL VM VRI ALU TPJ',610),
row('22661','Sethu Express','17:45','MS TBM CGL VM VRI TPJ PDKT KKDI MNM RMD RMM',880),row('16751','Boat Mail Express','19:15','MS TBM VM CUPJ CDM MV KMU TJ TPJ PDKT KKDI MNM RMD RMM',860),
row('16865','Uzhavan Express','22:55','MS TBM CGL VM CUPJ CDM MV KMU TJ',560),row('16723','Ananthapuri Express','19:50',south+' VPT CVP TEN VLY NCJ',990),
row('12243','Kovai Shatabdi','07:10','MAS KPD SA ED TUP CBE',1100),row('12675','Kovai Express','06:10',west,750),row('12679','Coimbatore Intercity','14:30',west,720),
row('12673','Cheran Express','22:00',west,800),row('12671','Nilagiri Express','21:05',west+' MTP',840),row('22649','Yercaud Express','23:00','MAS PER AJJ KPD JTJ SA ED',640),
row('12639','Brindavan Express','07:40','MAS PER AJJ WJR KPD AB VN JTJ',450),row('56136','Nilgiri Mountain Railway','07:10','MTP UAM',600)]

export const CLASSES={SL:['Sleeper',.45,'S',3],'3A':['AC 3 Tier',1,'B',3],'2A':['AC 2 Tier',1.45,'A',2],CC:['Chair Car',.8,'C',3],EC:['Executive Chair',1.7,'E',1],'2S':['Second Sitting',.3,'D',2],FC:['First Class',1.2,'F',1]}
const day=['12639','12675','12679']
export const classesFor=no=>no==='12243'?['CC','EC']:no==='56136'?['FC','2S']:day.includes(no)?['CC','2S']:['SL','3A','2A']
export const coaches=c=>Array.from({length:CLASSES[c][3]},(_,i)=>CLASSES[c][2]+(i+1))
// sample coach layouts: berth bays, or chair rows split by an aisle
export const layout=c=>{if(['SL','3A','2A'].includes(c)){const two=c==='2A',main=two?['LB','UB','LB','UB']:['LB','MB','UB','LB','MB','UB'],size=main.length+2,bays={SL:9,'3A':8,'2A':8}[c]
  return Array.from({length:bays},(_,b)=>({left:main.map((t,i)=>b*size+i+1+t),right:['SL','SU'].map((t,i)=>b*size+main.length+i+1+t)}))}
 const [l,r,rows]={CC:[3,2,15],'2S':[3,3,18],EC:[2,2,14],FC:[2,2,8]}[c],n=l+r
 return Array.from({length:rows},(_,y)=>{const x=Array.from({length:n},(_,i)=>y*n+i+1+(i===0||i===n-1?'W':i===l-1||i===l?'A':'M'));return{left:x.slice(0,l),right:x.slice(l)}})}
export const allSeats=c=>layout(c).flatMap(b=>[...b.left,...b.right])
export const find=(no,from,to)=>{const t=TRAINS.find(t=>t.no===no),a=t?.route.indexOf(from),b=t?.route.indexOf(to);if(!t||a<0||b<=a)return null
 const base=Math.max(150,Math.round(t.fare*(b-a)/(t.route.length-1)));return{no,name:t.name,from,to,time:t.time,origin:t.route[0],fares:Object.fromEntries(classesFor(no).map(c=>[c,Math.round(base*CLASSES[c][1])]))}}
export const check=({no,from,to,date,cls,coach,berths,passengers})=>{const train=find(no,from,to),today=new Date(Date.now()+19800000).toISOString().slice(0,10)
 if(!train||!train.fares[cls]||!coaches(cls).includes(coach))throw Error('Choose a valid train and coach')
 if(!/^\d{4}-\d\d-\d\d$/.test(date)||isNaN(Date.parse(date))||date<today)throw Error('Choose a valid journey date')
 const all=allSeats(cls)
 if(!Array.isArray(berths)||berths.length<1||berths.length>4||new Set(berths).size!==berths.length||!berths.every(b=>all.includes(b)))throw Error('Choose 1 to 4 different seats')
 if(passengers?.length!==berths.length||!passengers.every(p=>p.name?.trim()&&Number.isInteger(+p.age)&&p.age>=1&&p.age<=120))throw Error('Enter a name and an age from 1 to 120 for each passenger')
 if(berths.some(b=>preBooked(no,date,coach).includes(b)))throw Error('Already taken. Choose another.')
 if(Date.now()>=departsAt(train,date))throw Error('This train has already left')
 return{train,fare:train.fares[cls]*berths.length+40}}

// Sample timings only: 45 minutes between stops, 2 minute halts
export const timings=no=>{const t=TRAINS.find(t=>t.no===no),[h,m]=t.time.split(':').map(Number)
 const at=x=>String(Math.floor(x/60)%24).padStart(2,'0')+':'+String(x%60).padStart(2,'0')+(x>=1440?' (+1 day)':'')
 return t.route.map((code,i)=>{const x=h*60+m+i*45;return{code,arr:i?at(x):'Starts',dep:i<t.route.length-1?at(x+(i?2:0)):'Ends'}})}

// fixed sample occupancy (about 3 seats in 10), the same every time for a train, date and coach
export const preBooked=(no,date,coach)=>{const cls=Object.keys(CLASSES).find(c=>coaches(c).includes(coach));if(!cls)return[]
 return allSeats(cls).filter(s=>{let h=0;for(const ch of no+date+coach+s)h=(h*31+ch.charCodeAt(0))>>>0;return h%10<3})}

// Sample platform numbers for display only, not real railway data
export const platform=(no,code)=>[...no+code].reduce((s,c)=>s+c.charCodeAt(0),0)%6+1

// departure from the boarding station, India time
export const departsAt=({no,from,time},date)=>{const i=TRAINS.find(t=>t.no===no)?.route.indexOf(from)||0,[h,m]=time.split(':').map(Number)
 return Date.parse(date+'T00:00:00+05:30')+(h*60+m+i*45+(i?2:0))*60000}
export const isExpired=b=>Date.now()>=departsAt(b.train,b.date)
export const statusOf=b=>b.status==='Confirmed'&&isExpired(b)?'Expired':b.status