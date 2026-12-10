import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Barrier from '@assets/js/GameEnginev1.1/essentials/Barrier.js';
import PlayerPlatformer from '@assets/js/GameEnginev1.1/essentials/PlayerPlatformer.js';
import PlatformChallenge from '@assets/js/GameEnginev1.1/essentials/PlatformChallenge.js';

const PLATFORM_COLOR = "rgba(120, 72, 32, 0.9)";

export default class HolidayPlatformer {
  static displayName = "My Platformer";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: { name: "Mountains", 
          src: path + "/images/projects/mygames/Xmas-backgroundplatformer.png" }

      },
      {
        class: Barrier,
        data: { id: "floor", x: 0, y: 0.92, width: 1, height: 0.08, visible: false }
      },
      { class: Barrier, data: { id: "platform-1", x: 0.13, y: 0.89, width: 0.19, height: 0.04, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-2", x: 0.14, y: 0.69, width: 0.1, height: 0.03, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-3", x: 0.28, y: 0.8, width: 0.12, height: 0.03, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-4", x: 0.35, y: 0.45, width: 0.12, height: 0.03, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-5", x: 0.5, y: 0.32, width: 0.13, height: 0.02, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-6", x: 0.69, y: 0.21, width: 0.16, height: 0.03, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-7", x: 0.64, y: 0.32, width: 0.01, height: 0.48, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-8", x: 0.69, y: 0.76, width: 0.15, height: 0.03, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-9", x: 0.74, y: 0.58, width: 0.1, height: 0.04, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-10", x: 0.7, y: 0.43, width: 0.1, height: 0.04, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-11", x: 0.83, y: 0.36, width: 0.16, height: 0.04, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-12", x: 0.29, y: 0.6, width: 0.29, height: 0.03, color: PLATFORM_COLOR, visible: true } },
      { class: Barrier, data: { id: "platform-13", x: 0.5, y: 0.12, width: 0.12, height: 0.02, color: PLATFORM_COLOR, visible: true } },
      {
        class: PlayerPlatformer,
        data: {
          id: "player",
          name: "Player",
          src: path + "/images/projects/mygames/astro-platformer.png",
          SCALE_FACTOR: 8,
          STEP_FACTOR: 1200,
          ANIMATION_RATE: 10,
          INIT_POSITION: { x: 0.1, y: 1 },
          pixels: { width: 513, height: 770 },
          orientation: { rows: 4, columns: 4 },
          down: { row: 0, start: 0, columns: 3 },
          left: { row: 1, start: 0, columns: 3 },
          right: { row: 2, start: 0, columns: 3 },
          hitbox: { widthPercentage: 0.2, heightPercentage: 0.2 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          gravityAcceleration: 0.3,
          jumpVelocity: 8
        }
      },
      {
        class: PlatformChallenge,
        data: {
          coins: [
            {
              src: path + "/images/projects/mygames/coin.png",
              x: 0.9,
              y: 0.1,
              pixels: { width: 400, height: 300 },
              size: 0.06
            }
          ],
          enemies: [
            {
              src: path + "/images/projects/mygames/snowman.png",
              x: 0.4,
              y: 0.9,
              pixels: { width: 308, height: 327 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            },
            {
              src: path + "/images/projects/mygames/snowman.png",
              x: 0.6,
              y: 0.25,
              pixels: { width: 308, height: 327 },
              name: "Enemy",
              size: 0.12,
              patrol: 0.08
            }
          ]
        }
      }
    ];
  }
}