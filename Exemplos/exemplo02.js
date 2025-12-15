// array / lista parar podermos utilizar
// aqui estamos utilizando arrays 
const lista = `[

{
    "nome" :"Ana", 
    "idade":24,                 
    "cidade":"Curitiba"
},
{
    "nome" :"Kaua", 
    "idade":20,                        
    "cidade":"Belo Horizonte "
},
{
    "nome" :"Kaio", 
    "idade":22,
    "cidade":"Salvador "
}
]`; 


// Criando o Vetor para podermos utilizar pontos da lista (itens ) somente : 
const objLista = JSON.parse(lista) // utilizamos o forEach == laço de repetição para cada item execute uma ação
objLista.forEach((pessoa) => {

    console.log(`Nome: ${pessoa.nome} , Idade: ${pessoa.idade}, Cidade: ${pessoa.cidade}`);



}

)
