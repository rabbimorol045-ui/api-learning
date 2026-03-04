const loadPo = () => {
    const url = 'https://jsonplaceholder.typicode.com/posts';

    fetch(url)
        .then(res => res.json())
        .then(data => {
            displayShow(data);
        });
}

const 
//  const dataloading =()=>{
//     const url =('https://jsonplaceholder.typicode.com/posts')
//     fetch(url)
//     .then(reso => reso.json())
//     .then(datas =>{
//         showing(datas)
//     })
//  }
//  const showing =(posting)=>{
//     for(let i = 0; i<posting.length; i++)
//         console.log(posting[i])
//  } 