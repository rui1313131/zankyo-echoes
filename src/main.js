import { Game } from './game/Game.js';

const game = new Game();

// Title screen handler
const titleScreen = document.getElementById('title-screen');
const loadingScreen = document.getElementById('loading-screen');

titleScreen.addEventListener('click', async () => {
  titleScreen.style.opacity = '0';
  titleScreen.style.transition = 'opacity 2s ease';
  loadingScreen.style.display = 'flex';

  setTimeout(async () => {
    titleScreen.style.display = 'none';
    await game.init();
    loadingScreen.style.display = 'none';
    game.start();
  }, 2000);
});
