// 1. crate a function to make notification application 
/// if data is newyear we will wish "Happy New Year"
//  if today is friend birthday we will greet "Happy Birthday"
//  if today is mothers day greet with "Happy Mothers day"

// [
//     { slug: "happy_birthday", name: ['Sonisha', "shishila", "supriya"], date: '2026-11-29'},
//     { slug: "mothers_day", date: '1-12-2026'},
//     { slug: "new_year", date:'1-1-2027'}
// ]
// c

const data=[
    { slug: "happy_birthday", name: ['Sonisha', "shishila", "supriya"], date: '2026-11-29'},
    { slug: "mothers_day", date: '1-12-2026'},
    { slug: "new_year", date:'1-1-2027'}
];

function createNotification(cb, date){
   setInterval(()=>cb(date), 10000);
}

function notificationOperation(date){
    const istoday= data.filter((item)=>item.date===date)
    istoday.forEach((item)=>{
        if(item.slug==="happy_birthday")
            {
            item.name.forEach((name)=>console.log(`Happy Birthday ${name}`))
        }
        else if(item.slug==="mothers_day")
            {
            console.log("Happy Mothers Day")
        }
        else if(item.slug==="new_year")
            {
            console.log("Happy New Year")
        }
    })
}

notificationOperation("1-12-2026")
