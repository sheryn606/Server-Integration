// Q1: Create a JSON object
const student = {
    name: "Arun",
    age: 25,
    department: "IT"
};

console.log("Q1:", student);

// Q2: Access JSON properties
const student2 = {
    name: "Priya",
    age: 22,
    city: "Bangalore"
};

console.log("Q2 Name:", student2.name);
console.log("Q2 City:", student2.city);

// Q3: JSON.parse()
let jsonString = '{"name":"Ravi","age":24}';

let student3 = JSON.parse(jsonString);

console.log("Q3 Name:", student3.name);

// Q4: JSON.stringify()
const student4 = {
    name: "Rahul",
    age: 21,
    city: "Bangalore"
};

let jsonResult = JSON.stringify(student4);

console.log("Q4:", jsonResult);

// Q6: Fetch user name
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .then(data => {
        console.log("Q6 Name:", data.name);
    });

    // Q7: Fetch phone number
fetch("https://jsonplaceholder.typicode.com/users/3")
    .then(response => response.json())
    .then(data => {
        console.log("Q7 Phone:", data.phone);
    });

    // Q8: Display all users
fetch("https://jsonplaceholder.typicode.com/users")
    .then(response => response.json())
    .then(data => {
        data.forEach(user => {
            console.log("Q8 User:", user.name);
        });
    });

    // Q9: Fetch company information
fetch("https://jsonplaceholder.typicode.com/users/4")
    .then(response => response.json())
    .then(data => {
        console.log("Q9 Company:", data.company.name);
        console.log("Q9 Website:", data.website);
    });

    // Q10: Handle errors
fetch("https://jsonplaceholder.typicode.com/users/1")
    .then(response => response.json())
    .then(data => {
        console.log("Q10 User:", data.name);
    })
    .catch(error => {
        console.log("Error occurred:", error);
    });