// import { resolve } from "node:dns";

// async function main()
// {
//     return new promiseHooks((resolve,reject)=>{
//         resolve()
//     })

// }
// fetch("https://facebook.com")
// .then(res => res.json())
// .then(data => console.log(data))
// .catch(err => {console.log(err)

// })
// function mainfntion()
// {
//     return new Promise((resolve,reject)=>{
// }

function main(num){
        return new Promise((resolve, reject)=>{
            if(num === 5){
                resolve("hurry")
            }

            reject("bad")
        })
}

main(10)
.then((data)=>{console.log(data)})
.catch((err)=>{ console.log(err)})
