// fetch('https://jsonplaceholder.typicode.com/todos/1')
//       .then(response => response.json())
//       .then(json => console.log(json, typeof json))
const loadData = () =>{
      fetch('https://jsonplaceholder.typicode.com/todos/1')
.then((care) => care.json())
.then((data) => console.log(data) )


}


fetch('https://jsonplaceholder.typicode.com/todos/1')
.then((care) => care.json())
.then((data) => console.log(data) )

// const masudRana = {
//       name : 'Rahikul',
//       roll : 60, 
//       height : '5 feet',
//       addrees : 'hazi abdul kandi',

// }
// const newCOnst = JSON.stringify(masudRana, typeof masudRana)

// console.log(newCOnst)
// const masud3 = JSON.parse(newCOnst)
// console.log(masud3, typeof masud3)



