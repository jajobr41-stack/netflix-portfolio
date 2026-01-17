// Mostrar tela de perfis
function mostrarTelaPerfs() {
    const animationScreen = document.getElementById('animation-screen');
    const profileScreen = document.getElementById('profile-screen');

    if (animationScreen) animationScreen.style.display = 'none';
    if (profileScreen) {
        profileScreen.style.display = 'flex';
        profileScreen.style.animation = 'fadeIn 0.5s ease-in';
    }
}

// Selecionar perfil
function selecionarPerfil(nomePerfil) {
    console.log('Perfil selecionado:', nomePerfil);
    const profileScreen = document.getElementById('profile-screen');
    const mainContent = document.getElementById('main-content');
    if (profileScreen) profileScreen.style.display = 'none';
    if (mainContent) mainContent.style.display = 'block';
}

// Carrossel
function scrollCarousel(direction) {
    const carousel = document.getElementById('carousel');
    if (carousel) {
        const scrollAmount = 250;
        carousel.scrollLeft += (direction === 1 ? scrollAmount : -scrollAmount);
    }
}

// Dados mockados para a seção "Continuar assistindo"
const continueAssistindo = [
    {
        title: 'One Piece',
        badge: 'Novo episódio',
        cta: 'Assista já',
        episode: 'T38:E1089 "Episódio 1089"',
        time: '20 de 23min',
        progress: 88,
        background: 'linear-gradient(120deg, #ff9a9e 0%, #fad0c4 100%)'
    },
    {
        title: 'Avatar: A Lenda de Aang',
        badge: 'Retome',
        cta: 'Continuar',
        episode: 'Livro 3: Capítulo 15',
        time: '12 de 22min',
        progress: 55,
        background: 'linear-gradient(135deg, #90f7ec 0%, #32ccbc 100%)'
    },
    {
        title: 'The Seven Deadly Sins',
        badge: 'Nova temporada',
        cta: 'Assistir',
        episode: 'T05:E01 "Retorno"',
        time: '05 de 24min',
        progress: 20,
        background: 'linear-gradient(135deg, #f83600 0%, #fe8c00 100%)'
    },
    {
        title: 'Demon Slayer',
        badge: 'Em destaque',
        cta: 'Assistir já',
        episode: 'T02:E09 "Companheiros"',
        time: '18 de 26min',
        progress: 70,
        background: 'linear-gradient(135deg, #0cebeb 0%, #20e3b2 50%, #29ffc6 100%)'
    },
    {
        title: 'Naruto Shippuden',
        badge: 'Nova temporada',
        cta: 'Assistir já',
        episode: 'T04:E12 "Estratégia"',
        time: '10 de 23min',
        progress: 45,
        background: 'linear-gradient(135deg, #f7971e 0%, #ffd200 100%)'
    },
    {
        title: 'Hunter x Hunter',
        badge: 'Continuação',
        cta: 'Retomar',
        episode: 'T03:E19 "Combate"',
        time: '16 de 24min',
        progress: 60,
        background: 'linear-gradient(135deg, #43cea2 0%, #185a9d 100%)'
    }
];

function renderContinueAssistindo() {
    const container = document.getElementById('carousel');
    if (!container) return;

    container.innerHTML = continueAssistindo.map(item => `
        <div class="continue-card" data-title="${item.title}">
            <div class="card-thumb" style="background-image: ${item.background};">
                <span class="card-badge">${item.badge}</span>
                <div class="thumb-hover">
                    <div class="hover-actions">
                        <div class="action-left">
                            <button class="icon-btn play" data-action="play">▶</button>
                            <button class="icon-btn" data-action="add">＋</button>
                            <button class="icon-btn" data-action="like">👍</button>
                        </div>
                        <button class="icon-btn" data-action="more">⌄</button>
                    </div>
                    <div class="hover-info">
                        <div class="hover-title">${item.episode}</div>
                        <div class="hover-sub">${item.time}</div>
                        <div class="progress"><span style="width:${item.progress}%"></span></div>
                    </div>
                </div>
            </div>
            <div class="card-info">
                <div class="info-top">
                    <h3>${item.title}</h3>
                    ${item.cta ? `<span class="pill">${item.cta}</span>` : ''}
                </div>
                <div class="episode">${item.episode}</div>
                <div class="mini-progress">
                    <div class="progress"><span style="width:${item.progress}%"></span></div>
                    <div class="time-row"><span>${item.time}</span></div>
                </div>
            </div>
        </div>
    `).join('');

    const cards = container.querySelectorAll('.continue-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            const title = card.getAttribute('data-title') || 'Título';
            alert(`Abrindo ${title}...`);
        });
        card.querySelectorAll('.icon-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const action = btn.getAttribute('data-action');
                const title = card.getAttribute('data-title');
                console.log(`Ação ${action} em ${title}`);
            });
        });
    });
}

// Variável pra rastrear se o vídeo já iniciou
let videoStarted = false;

// Adicionar eventos quando o DOM carregar
document.addEventListener('DOMContentLoaded', () => {
    renderContinueAssistindo();

    const video = document.getElementById('local-video');
    
    if (video) {
        // Ouvir clique no logo Netflix
        const logo = document.getElementById('netflix-logo');
        const overlay = document.getElementById('play-overlay');
        
        const playOnClick = () => {
            if (!videoStarted) {
                videoStarted = true;
                
                // Animação de zoom no logo
                if (logo) {
                    logo.style.animation = 'zoomIn 0.6s ease-in forwards';
                }
                
                // Após a animação, esconder overlay e tocar vídeo
                setTimeout(() => {
                    if (overlay) overlay.style.display = 'none';
                    video.muted = false;
                    video.play().then(() => {
                        console.log('Vídeo iniciando após clique no logo');
                    }).catch(err => {
                        console.log('Erro ao tocar vídeo:', err);
                    });
                }, 600);
                
                // Remover listener
                if (logo) logo.removeEventListener('click', playOnClick);
            }
        };
        
        if (logo) {
            logo.addEventListener('click', playOnClick);
        }
        
        // Listeners para debugar
        video.addEventListener('playing', () => console.log('✓ Vídeo tocando'));
        video.addEventListener('ended', () => {
            console.log('✓ Vídeo terminou - mostrando perfis');
            mostrarTelaPerfs();
        });
        video.addEventListener('error', (e) => {
            console.log('✗ ERRO ao carregar vídeo:', video.error?.code, video.error?.message);
        });
        video.addEventListener('stalled', () => {
            console.log('⚠ Vídeo travou - sem dados');
        });
    }

});

// Injetar animação de fade e pulsação
const style = document.createElement('style');
style.innerHTML = `
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
@keyframes pulse {
    0%, 100% {
        transform: scale(1);
        opacity: 1;
    }
    50% {
        transform: scale(1.1);
        opacity: 0.8;
    }
}
@keyframes zoomIn {
    from {
        transform: scale(1);
        opacity: 1;
    }
    to {
        transform: scale(150);
        opacity: 0;
    }
}
`;
document.head.appendChild(style);
