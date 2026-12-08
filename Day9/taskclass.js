//build a promise base login check 
//crate a function call login username ra pass pass garni
// that will return us the pomise
//resolve the promise if the username is "admin" and pass is "1234" else invalid credienteals as failed case,
//handle this as no error in the server use .then to handel sucess and .catch to handle failure

import readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';

const rl = readline.createInterface({
    input: stdin,
    output: stdout
});
function login(username, password) {
    return new Promise((resolve, reject) => {
        if(username ==="admin" && password==="1234"){
            resolve({
                success: true,
                message: "Login successful",
                user: username
            })
            
        }
        else{
        reject({
            success: false,
            message: "Invalid credentials"
        })
        }
    })
}
// login("admin","1234")
// .then((data) => {console.log(data)})
// .catch((err) => {console.log(err)})


async function loginmain() {
  try {
    const username = (await rl.question("Enter username: "));
    const password = (await rl.question("Enter password: "));

    await login(username, password)
      .then((result) => {
        console.log("Success",result.message);
      })
      .catch((error) => {
        console.error("Login failed", error.message);
      });
  } finally {
    rl.close();
  }
}

loginmain();
