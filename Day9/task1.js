//callback hell
function askformonry(amount){
    setTimeout(()=>{
        consile.log("10 minutes later");
},10000);
}

function gotoshop(){
    setTimeout(()=>{
        console.log("20 minutes");
    },5000);
}

function searchformobile(){
    setTimeout(()=>{
        console.log("10 minutes");
    },1000);
}


function main(callback){
    return function(callback2){
callback2()
        return function(callback3){
            callback3()
        }
    }
}

main(askforMoney)(gotoshop)(searchFormobile)