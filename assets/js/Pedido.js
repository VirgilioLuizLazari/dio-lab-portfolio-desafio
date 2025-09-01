
        let DadosPedido = [];
        
       
        function coletarDadosDoFormulario() { 
            
            
            const produtoSelect = document.getElementById('Lista_produto');
            const estadoSelect = document.getElementById('Estado');
            const nomeInput = document.getElementById('nome');
            const emailInput = document.getElementById('email');
            const cpfInput = document.getElementById('cpf');
            const ruaInput = document.getElementById('rua');
            const numeroInput = document.getElementById('rua-numero');
            const bairroInput = document.getElementById('bairro');
            const cidadeInput = document.getElementById('cidade');
            const cepInput = document.getElementById('cep');
            const complementoInput = document.getElementById('complemento');
            
          
            const produto = produtoSelect.options[produtoSelect.selectedIndex].text;
            const estado = estadoSelect.value;
            const nome = nomeInput.value;
            const email = emailInput.value;
            const cpf = cpfInput.value;
            const rua = ruaInput.value;
            const numero = numeroInput.value;
            const bairro = bairroInput.value;
            const cidade = cidadeInput.value;
            const cep = cepInput.value;
            const complemento = complementoInput.value;
            
         
            const pedido = {
                produto: produto,
                estado: estado,
                nome: nome,
                email: email,
                cpf: cpf,
                endereco: {
                    rua: rua,
                    numero: numero,
                    bairro: bairro,
                    cidade: cidade,
                    cep: cep,
                    complemento: complemento
                },
                dataPedido: new Date().toLocaleString('pt-BR')
            };
            
       
            DadosPedido.push(pedido);
            
            return pedido;
        }
        
     
        function exibirDadosArray() {
            const dadosArrayElement = document.getElementById('dados-array');
            dadosArrayElement.textContent = JSON.stringify(DadosPedido, null, 2);
        }
        
   
        document.getElementById('Tela_compra').addEventListener('submit', function(event) {
          
            event.preventDefault();
            
        
            coletarDadosDoFormulario();
            
          
            const resultadoElement = document.getElementById('resultado');
            resultadoElement.classList.add('mostrar');
            
        
            exibirDadosArray();
        
            resultadoElement.scrollIntoView({ behavior: 'smooth' });
        });
        
        
        document.getElementById('Tela_compra').addEventListener('reset', function() {
            
            const resultadoElement = document.getElementById('resultado');
            resultadoElement.classList.remove('mostrar');
        });

      