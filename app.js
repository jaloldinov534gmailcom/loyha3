const mosiv = [
    {name:'avatar',yers:1997,reting:9},
    {name:'zamonlarosha',yers:2003,reting:5},
    {name:'avatar2',yers: 2005,reting:4},
    {name:'avatar3',yers: 2013,reting:9},
    {name:'avatar4',yers: 2023,reting:9},
]
const filtermosiv = mosiv.filter((kino) => {
    return kino.yers >= 2010
})
// console.log(filtermosiv);
// console.log(mosiv); 
// const arr = []
// mosiv.forEach((kino) => {
//    if(kino.yers > '2010') {
//       arr.push(kino)
//    }
// })
// console.log(arr)