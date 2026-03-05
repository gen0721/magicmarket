// Конфигурация тем и игр
const themes = {
  day: {
    name: 'Cyber-Neon',
    background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
    games: ['Dota 2', 'CS2', 'GTA 5'],
    primaryColor: '#00ff41' // Неоновый зеленый
  },
  night: {
    name: 'Dark-Realism',
    background: 'linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%)',
    games: ['Far Cry', 'Majestic RP', 'PUBG'],
    primaryColor: '#ff4b2b' // Глубокий красный
  }
};

function getCurrentTheme() {
  const hour = new Date().getHours();
  // День: с 6:00 до 18:00
  return (hour >= 6 && hour < 18) ? themes.day : themes.night;
}

