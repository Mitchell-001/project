const users = []

function signup () {
    const username = document.getElementById("username").value;    
    const password = document.getElementById("password").value;


    users.push({username, password})
    
    localStorage.setItem('users',JSON.stringify(users))

    alert("Registered");
    console.log(localStorage.getItem('users'))

}

function login (){
    const exusername = document.getElementById("exusername").value;    
    const expassword = document.getElementById("expassword").value;

const user = users.find(user => user.username === exusername && user.password === expassword)


    if (user) {
        alert("login successful")
    } else {
        alert("user not found")
    }
}

// login()

