const dados = `{
               
    "nome": "maria" ,  
    "idade": 28 ,
    "cidade ":"SP"
    
}`; // --> String que teremos que converter para objeto para utilizarmos 


// console.log(typeof(dados)); // verficando o tipo da const dados


//convertendo o json em string para objeto // para isso utilizaremos o json.parse
const obj = JSON.parse(dados); 
console.log (obj);
console.log(typeof(obj));

// convertendo de objeto para string 
const pessoa = {
    nome: "Joao",  
    idade: 23,
    cidade:"MG"

}; 

const jsonString = JSON.stringify(pessoa); // convertendo para string o objeto pessoa 
console.log(jsonString)
console.log(typeof(jsonString));




