// 1. Inicializar os ícones do Lucide
lucide.createIcons();

// 2. Adicionar as 3 estrelas no topo dinamicamente
const starContainer = document.getElementById('stars-container');
const starIcons = ['star', 'star', 'star'];
starIcons.forEach((icon, index) => {
    const size = index === 1 ? 'w-5 h-5' : 'w-4 h-4'; // A estrela do meio é maior
    starContainer.innerHTML += `<i data-lucide="${icon}" class="${size} fill-current"></i>`;
});
lucide.createIcons(); // Recriar para aplicar no HTML novo

// 3. Dados dos Jogos
const games = [
    { date: "16 JUN", local: "KANSAS CITY", opponent: "Espanha", time: "22:00" },
    { date: "22 JUN", local: "DALLAS", opponent: "Áustria", time: "14:00" }
];

const gamesGrid = document.getElementById('grid-jogos');
games.forEach(game => {
    gamesGrid.innerHTML += `
        <div class="bg-white/5 border border-white/10 p-8 rounded-[2rem] hover:border-sky-400 transition-all cursor-pointer">
            <p class="text-sky-400 font-black text-xs italic mb-2">${game.date} | ${game.local}</p>
            <div class="flex justify-between items-center">
                <h3 class="text-2xl font-bold uppercase italic">vs ${game.opponent}</h3>
                <span class="font-black text-xl">${game.time}</span>
            </div>
        </div>
    `;
});

// 4. Dados do Elenco
const squad = [
    { n: "10", name: "Messi", pos: "Lenda" },
    { n: "09", name: "J. Álvarez", pos: "Atacante" },
    { n: "24", name: "Enzo F.", pos: "Meio" },
    { n: "23", name: "Dibu M.", pos: "Goleiro" }
];

const squadGrid = document.getElementById('grid-elenco');
squad.forEach(p => {
    squadGrid.innerHTML += `
        <div class="bg-gray-50 border border-gray-100 p-8 rounded-[2rem] hover:bg-sky-50 transition-all group">
            <span class="font-impact text-4xl text-gray-200 group-hover:text-sky-300 transition-colors">${p.n}</span>
            <h4 class="font-impact text-xl uppercase mt-2 italic">${p.name}</h4>
            <p class="text-[10px] font-black text-sky-500 tracking-widest uppercase">${p.pos}</p>
        </div>
    `;
});

// 5. Scroll Suave para os links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

