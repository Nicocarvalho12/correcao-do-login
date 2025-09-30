function validarFormulario(event) {
    // É importante usar event.preventDefault() no início para evitar que o formulário submeta
    // antes de todas as validações, caso alguma falhe.
    if (event) event.preventDefault(); 
    
    let nome = document.getElementById("nome").value.trim();
    let email = document.getElementById("email").value.trim();
    let senha = document.getElementById("senha").value.trim();
    let telefone = document.getElementById("telefone").value.trim(); 
    let idade = document.getElementById("idade").value.trim();
    
    let idadeNum = parseInt(idade, 10);

    // 1. Validação de Campos Obrigatórios (Nome, E-mail, Senha, Telefone)
    if (nome === "" || email === "" || senha === "" || telefone === "") {
        alert("Erro: Por favor, preencha todos os campos obrigatórios (Nome, E-mail, Senha, Telefone).");
        return false;
    }

    // 2. Validação da Idade (entre 5 e 130)
    // Verifica se é um número válido e se está dentro do limite.
    if (isNaN(idadeNum) || idadeNum < 5 || idadeNum > 130) {
        alert("Erro: A idade deve ser um número entre 5 e 130 anos.");
        return false;
    }

    // 3. Validação do Telefone (9 dígitos exatos)
    // Esta regex verifica se a string contém exatamente 9 dígitos numéricos (padrão de celular sem DDD).
    const telefoneRegex = /^\d{9}$/; 
    if (!telefoneRegex.test(telefone)) {
        alert("Erro: O telefone deve ter exatamente 9 dígitos (apenas números, sem DDD).");
        return false;
    }

    // 4. Se TODAS as validações passaram:
    // Exibe a mensagem de conclusão de cadastro (o que estava faltando)
    alert("Cadastro concluído! Bem-vindo(a), " + nome + "!");
    
    // Opcional: Chamar a limpeza do formulário após o sucesso
    limparFormulario();

    // Em um ambiente real, aqui seria o código para enviar os dados via Fetch/AJAX.
    // Como estamos apenas simulando, não precisamos retornar true para submissão nativa.
    return true; 
}

function limparFormulario() {
    // A função 'limparFormulario' zera todos os campos.
    document.getElementById("formCadastro").reset();
}