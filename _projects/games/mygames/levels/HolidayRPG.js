import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import Player from '@assets/js/GameEnginev1.1/essentials/Player.js';
import Npc from '@assets/js/GameEnginev1.1/essentials/Npc.js';

export default class HolidayRPG {
  static displayName = "My RPG";

  constructor(gameEnv) {
    const path = gameEnv.path;

    const backgroundData = {
      name: "Alien Planet",
      src: path + "/images/projects/gamebuilder/bg/alien_planet.jpg"
    };

    const playerData = {
      id: "player",
      src: path + "/images/projects/mygames/astro-rpg.png",
      SCALE_FACTOR: 5,
      STEP_FACTOR: 1000,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.1, y: 0.8 },
      orientation: { rows: 4, columns: 4 },
      down: { row: 0, start: 0, columns: 3 },
      downRight: { row: 1, start: 0, columns: 3, rotate: Math.PI / 16 },
      downLeft: { row: 2, start: 0, columns: 3, rotate: -Math.PI / 16 },
      right: { row: 1, start: 0, columns: 3 },
      left: { row: 2, start: 0, columns: 3 },
      up: { row: 3, start: 0, columns: 3 },
      upRight: { row: 1, start: 0, columns: 3, rotate: -Math.PI / 16 },
      upLeft: { row: 2, start: 0, columns: 3, rotate: Math.PI / 16 },
      hitbox: { widthPercentage: 0.45, heightPercentage: 0.2 }
    };

    const npcData1 = {
      id: "npc-3_native_being",
      greeting: "Hello Traveler, and Merry Christmas! Could you do me an amazing favor and deliver these presents to Miku up there? Thanks!",
      src: path + "/images/projects/mygames/slime.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.6, y: 0.8 },
      orientation: { rows: 4, columns: 4 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };

    const npcData2 = {
      id: "npc-4_miku",
      greeting: "Happy Holidays ~ Wowwww, so many presents! Thank you traveler, and have an amazing Christmas!",
      src: path + "/images/projects/mygames/miku.png",
      SCALE_FACTOR: 5,
      ANIMATION_FPS: 8,
      INIT_POSITION: { x: 0.9, y: 0.2 },
      orientation: { rows: 4, columns: 3 },
      down: { row: 0, start: 0, columns: 3 },
      hitbox: { widthPercentage: 0.1, heightPercentage: 0.2 }
    };

    this.classes = [
      { class: GameEnvBackground, data: backgroundData },
      { class: Player, data: playerData },
      { class: Npc, data: npcData1 },
      { class: Npc, data: npcData2 }
    ];
  }
}