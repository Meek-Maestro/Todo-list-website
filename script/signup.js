const fullName_Input = document.getElementById("fullName");
const userName_Input = document.getElementById("userName");
const email_Input = document.getElementById("email");
const password_Input = document.getElementById("password");
const dOB_Input = document.getElementById("dateOfBirth");

function init() {
  console.log("Initializing website...")
  const userDetails = JSON.parse(localStorage.getItem("user"))
}

function handleSignup(event) {
  event.preventDefault()
  try {
    const firstName = fullName_Input.value
    const username = userName_Input.value
    const email = email_Input.value
    const password = password_Input.value
    const dob = dOB_Input.value

    const userDetails = {
      firstName,
      username,
      email,
      password,
      dob
    }

    localStorage.setItem("user", JSON.stringify(userDetails))
    alert("Sign up successfull!")
    window.location.href = "/template/login.html"
  } catch (error) {
    console.log(error)
  }
}