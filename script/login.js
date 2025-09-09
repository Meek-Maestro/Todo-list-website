const userName_Input = document.getElementById("userName");
const password_Input = document.getElementById("password");

// function init() {
//   console.log("Initializing website...");
//   const userDetails = JSON.parse(localStorage.getItem("user"));
//   const alreadyRedirected = localStorage.getItem("alreadyRedirected");
//   const loggedIn = localStorage.getItem("loggedIn");

//   console.log(userDetails)
//   if (userDetails && loggedIn ==="true") {
//       console.log("Login");
//       window.location.href = "/index.html";
//       return
//   } else if (!alreadyRedirected) {
//       // console.log("User doesn't exist");
//       // localStorage.setItem("alreadyRedirected", "true");
//       // window.location.href = "/template/signup.html";
//   }
//   console.log(localStorage.getItem("user"));
// }
// init();

function login(event){
  event.preventDefault()
  try {
    let username = userName_Input.value
    let password = password_Input.value
    const userDetails = JSON.parse(localStorage.getItem("user"))
    console.log(userDetails) 
    if(username === userDetails.username && password === userDetails.password){
      alert("Login Successful")
      window.location.href = "/index.html"
    }else{
      alert("Username or password is incorrect")
    }
    localStorage.setItem("loggedIn", "true")
  } catch (error) {
    console.log(error)
  }
}

