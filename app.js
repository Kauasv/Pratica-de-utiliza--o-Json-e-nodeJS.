const { isUtf8 } = require('buffer');
const fs = require('fs');
const { listenerCount } = require('process');

// Leitura do JSON
function lerDados(){

    const dadosBrutos= fs.readFileSync('dados.json'); // pega os dados 
    const dados = JSON.parse(dadosBrutos); // converte para objeto 
    return dados;
   // return console.log(dados); // exibe 
};
// obs == assim temos um vetor de objetos pois se trata de um array no json.
//lerDados();


//-------------X---------------x----------------------X-------------------X---------------//

// listagem de produtos :

function ListProducts(){
    const produtos = lerDados(); // estamos atribuindo o ler dados 

    produtos.forEach(produtos =>{
        console.log(`Numero ${produtos.id} , Nome: ${produtos.nome} ,Preço : ${produtos.preco} `);


    } );
}
ListProducts();

//-------------------X---------------------X-------------------X-------------------X-----------------X
//Calculando o valor total do  estoque 

function totalestoque(){
    const produtos = lerDados();
    let ValorTotal= 0;
    produtos.forEach(produtos =>{
        ValorTotal += produtos.preco * produtos.quantidade ; 
    });
    console.log(`\nValor total do estoque para o  é : ${ValorTotal.toFixed(2)} `); // obs : o toFixed(2 é para abreviar as casas decimais )

};
//totalestoque();
//------------X----------------X----------------------X------------------X--------------------X-------------------------------

// Criando um produto novo 

const newProduct ={
    
    id:5,
    nome:'Caneta',
    preco:29.99,
    quantidade:10,
    categoria:"eletronico"

}

function adicionarNovoProduto(newProduct){

    const produtos = lerDados();
    produtos.push(newProduct);
    fs.writeFileSync('\ndados.json', JSON.stringify(produtos,null,2)); 

    console.log('\nProduto adicionado com sucesso');
};
// adicionarNovoProduto(newProduct);
// ListProducts();
// totalestoque();

//-------------------------------------------X------------------------------------X
//Alterações no json 

function UpdateProductcont(id,novaQuabntidade){
    const produtos = lerDados();

    function encontrarProdutoporID(produto){
        return produto.id === id;
    };
    const produto = 
    produtos.find(encontrarProdutoporID);

    if(produto){
        produto.quantidade = novaQuabntidade;
        fs.writeFileSync('dados.json', JSON.stringify(produtos,null,2)); 
        console.log(`\nQtd do prod ID: ${id} Atualizado para ${novaQuabntidade}`);

    }else{
        console.log(`Produto com o ID: ${id} não encontrado` );

    }
};
UpdateProductcont(5,50);
ListProducts();
totalestoque();