1- para que utilizamos a  conversão de objeto para string ? 
    ->para que fique mais pratico o envio de dados para o servidor principal . 
        é mis facil enviar tudo em um string so em um (Pacotão) só . 
        ao inves de enviar varios dados separados : varos dados por vez 
        Em resumo ele favilita a vida na hora de passar dados para o Servidor (Comunicação do backand e Frontand)

2- metodos de conversão : 


Exemplo 1 : Utilizamos cont obj = JSON.parse(nome da const string); --> para realizarmos a conversão para object

        const dados = `{
                    
            "nome": "maria" ,  
            "idade": 28 ,
            "cidade ":"SP"
            
        }`;
        //convertendo o json em string para objeto // para isso utilizaremos o json.parse
        const obj = JSON.parse(dados); 
    
exemplo 2 : Utilizamos const Strin = Json.stringify(nome da cont object) --> para realizar a conversão pra string

// convertendo de objeto para string 
        const pessoa = {
            nome: "Joao",  
            idade: 23,
            cidade:"MG"

        }; 

        const jsonString = JSON.stringify(pessoa); // convertendo para string o objeto pessoa 


        //////////////////////////////////////////////////////////////////////////////////////////////////////


        em resumo sempre pense em : 
            1- requisitar / pgar os dados 
            2- converter os dados  obtidos 
            3- utilizar os dados apos isso . 
            