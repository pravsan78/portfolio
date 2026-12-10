import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import ClickerGame from '@assets/js/GameEnginev1.1/essentials/ClickerGame.js';

export default class HolidayClicker {
  static displayName = "My Clicker";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Background", color: "#fef3c7" }
      },
      {
        class: ClickerGame,
        data: {
          target: { name: "Cookie", src: path + "/hacks/cookie-clicker/assets/baseCookie.png" },
          targetCount: 1,
          targetSpeed: 0,
          goalScore: 100000,
          winMessage: "You did it! Happy Holidays!",
          powerUps: [
            {
              name: "Elf's Helping Hand",
              src: path + "/hacks/cookie-clicker/assets/baseCookie.png",
              cost: 30,
              effect: "per-click",
              amount: 15
            },
            {
              name: "Extra cook",
              src: path + "/hacks/cookie-clicker/assets/grandma.png",
              cost: 200,
              effect: "auto-click",
              amount: 100
            }
          ]
        }
      }
    ];
  }
}