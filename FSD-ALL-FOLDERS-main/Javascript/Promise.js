// console.log("Beginning");
// function getdata(callback){
//     setTimeout(() => {
//         console.log("Data initiated");
//         callback("Data received");
//     }, 2000); // Reduced timeout for testing
// }
// getdata(function(result){
//     console.log(result);
// });
// console.log("End");

// let promise = new Promise((resolve, reject) => {
//     let success = true; // Set to true for success
//     if (success) {
//         resolve("Success");
//     } else {
//         reject("Failed");
//     }
// });

// promise.then(result => {
//     console.log(result);
// }).catch(error => {
//     console.log(error);

// });

// fetch('https://jsonplaceholder.typicode.com/todos')
//     .then(response => response.json())
//     .then(todos => {
//         todos.forEach(todo => {
//             console.log(todo.nam);
//         });
//     })
//     .catch(error => console.log('Error:', error));

// import { useEffect, useState } from "react";
// function App() {
//   const [users, setUsers] = useState([]);

//   useEffect(() => {
//     fetch("https://jsonplaceholder.typicode.com/users")
//       .then((res) => res.json())
//       .then((data) => setUsers(data))
//       .catch((err) => console.log(err));
//   }, []);

//   return <div>{users.length}</div>;
// }

// import axios from 'axios'
// axios.get("https://jsonplaceholder.typicode.com/users")
// .then(data=>console.log(data))
// .catch(error=>console.log(error))

// import axios from 'axios'
// axios.get("https://jsonplaceholder.typicode.com/users")
// .then(res=>console.log(res.data))
// .catch(error=>console.log(error))

// async-await
async function fetchData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    console.log(data);
  }
  catch (error) {
    console.error("Fetch failed:", error);
  }
}

fetchData();
