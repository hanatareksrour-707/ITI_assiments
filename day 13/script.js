function register() {

    let name = document.querySelector("#name").value;
    let age = document.querySelector("#age").value;
    let job = document.querySelector("#job").value;

    if (name == "" || age == "" || job == "") {
        alert("Please fill all fields");
    }
    else {
        console.log("Name: " + name);
        console.log("Age: " + age);
        console.log("Job: " + job);

        if (age < 18) {
            alert("You are under age");
        }
        else {
            alert("Registration Completed");
        }
    }
}