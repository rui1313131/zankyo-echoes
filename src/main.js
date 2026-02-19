import { Game } from './game/Game.js';

const game = new Game();

// Title screen handler
const titleScreen = document.getElementById('title-screen');
const loadingScreen = document.getElementById('loading-screen');
const introOverlay = document.getElementById('intro-overlay');

titleScreen.addEventListener('click', async (e) => {
  // If continue button was clicked, handle differently
  if (e.target.id === 'continue-btn') return;

  titleScreen.style.opacity = '0';
  titleScreen.style.transition = 'opacity 2s ease';

  // Show intro narrative
  setTimeout(() => {
    titleScreen.style.display = 'none';
    introOverlay.style.display = 'flex';
  }, 2000);

  // After intro finishes, load game
  setTimeout(async () => {
    introOverlay.style.display = 'none';
    loadingScreen.style.display = 'flex';
    await game.init();
    loadingScreen.style.display = 'none';
    game.start();
  }, 10000); // 2s fade + 8s intro
});

// Continue from save (skip intro)
document.addEventListener('continue-game', async () => {
  titleScreen.style.opacity = '0';
  titleScreen.style.transition = 'opacity 2s ease';
  loadingScreen.style.display = 'flex';

  setTimeout(async () => {
    titleScreen.style.display = 'none';
    await game.init();
    const chapter = game.loadSave();
    loadingScreen.style.display = 'none';
    game.start(chapter || 1);
  }, 2000);
});
