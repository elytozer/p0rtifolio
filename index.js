// Aguarda o documento carregar antes de rodar o script
document.addEventListener('DOMContentLoaded', function() {

    // Encontra o botão de som pelo ID
    const soundToggle = document.getElementById('sound-toggle');

    if (soundToggle) {
        // Adiciona um "ouvinte" de clique
        soundToggle.addEventListener('click', function() {
            
            // Verifica o texto atual e troca
            if (soundToggle.textContent === 'Sound OFF') {
                soundToggle.textContent = 'Sound ON';
                // Aqui você adicionaria a lógica para ligar o som
                console.log('Som LIGADO');
            } else {
                soundToggle.textContent = 'Sound OFF';
                // Aqui você adicionaria a lógica para desligar o som
                console.log('Som DESLIGADO');
            }
        });
    }

    // --- Outras interatividades poderiam ir aqui ---
    // Por exemplo, smooth scrolling para os links da navegação
});