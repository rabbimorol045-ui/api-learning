
const loadPost= ()=>{

fetch ('https://jsonplaceholder.typicode.com/posts')
.then(show => show.json())
.then((store) => console.log(store));
}

