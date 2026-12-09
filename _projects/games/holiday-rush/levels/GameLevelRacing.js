import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import PlayerDriver from '@assets/js/projects/holiday-rush/levels/PlayerDriver.js';
import LapRace from '@assets/js/projects/holiday-rush/levels/LapRace.js';
import SplineBarrier from '@assets/js/GameEnginev1.1/essentials/SplineBarrier.js';

class GameLevelRacing {
  static displayName = "Holiday Rush";

  constructor(gameEnv) {
    const path = gameEnv.path;
    this.classes = [
      {
        class: GameEnvBackground,
        data: {
          name: "Winter Track",
          src: path + "/images/projects/racing-game/Winter_Track.png"
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-1",
          name: "Red Car",
          src: path + "/images/projects/racing-game/Directions_red_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.775 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 87, left: 65, down: 83, right: 68 },
          driverPhysics: { maxSpeed: 6, acceleration: 0.3 }
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-13",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.1929, y: 0.8603 },
            { x: 0.8088, y: 0.8551 },
            { x: 0.8444, y: 0.8424 },
            { x: 0.8687, y: 0.8041 },
            { x: 0.8817, y: 0.7506 },
            { x: 0.8849, y: 0.6842 },
            { x: 0.8728, y: 0.6256 },
            { x: 0.846, y: 0.6 },
            { x: 0.8136, y: 0.5975 },
            { x: 0.7982, y: 0.5745 },
            { x: 0.8241, y: 0.5439 },
            { x: 0.8679, y: 0.5439 },
            { x: 0.9368, y: 0.5414 },
            { x: 0.9838, y: 0.498 },
            { x: 0.9878, y: 0.3934 },
            { x: 0.966, y: 0.3092 },
            { x: 0.9757, y: 0.2327 },
            { x: 0.94, y: 0.1919 },
            { x: 0.919, y: 0.2786 },
            { x: 0.8671, y: 0.2225 },
            { x: 0.8039, y: 0.2097 },
            { x: 0.7277, y: 0.2072 },
            { x: 0.6207, y: 0.2174 },
            { x: 0.483, y: 0.2174 },
            { x: 0.3995, y: 0.2327 },
            { x: 0.346, y: 0.2353 },
            { x: 0.2836, y: 0.1868 },
            { x: 0.2196, y: 0.1613 },
            { x: 0.1669, y: 0.1944 },
            { x: 0.1329, y: 0.2557 },
            { x: 0.0835, y: 0.2659 },
            { x: 0.0413, y: 0.3194 },
            { x: 0.0365, y: 0.4623 },
            { x: 0.1021, y: 0.5541 },
            { x: 0.1831, y: 0.5235 },
            { x: 0.2107, y: 0.572 },
            { x: 0.205, y: 0.6409 },
            { x: 0.1386, y: 0.6613 },
            { x: 0.1045, y: 0.7608 },
            { x: 0.1459, y: 0.8526 },
            { x: 0.1945, y: 0.8603 }
          ]
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-14",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.7731, y: 0.7812 },
            { x: 0.8079, y: 0.7633 },
            { x: 0.8266, y: 0.7046 },
            { x: 0.799, y: 0.6664 },
            { x: 0.7439, y: 0.623 },
            { x: 0.7577, y: 0.5184 },
            { x: 0.8088, y: 0.4674 },
            { x: 0.8784, y: 0.4648 },
            { x: 0.9311, y: 0.4521 },
            { x: 0.9149, y: 0.3883 },
            { x: 0.8558, y: 0.2939 },
            { x: 0.8144, y: 0.2761 },
            { x: 0.7439, y: 0.2761 },
            { x: 0.6921, y: 0.2837 },
            { x: 0.6483, y: 0.3016 },
            { x: 0.6078, y: 0.2735 },
            { x: 0.4311, y: 0.2863 },
            { x: 0.3323, y: 0.3143 },
            { x: 0.2496, y: 0.2455 },
            { x: 0.175, y: 0.2812 },
            { x: 0.1378, y: 0.3398 },
            { x: 0.0924, y: 0.3551 },
            { x: 0.081, y: 0.4291 },
            { x: 0.1556, y: 0.4546 },
            { x: 0.2382, y: 0.4674 },
            { x: 0.2763, y: 0.6485 },
            { x: 0.2237, y: 0.7072 },
            { x: 0.1815, y: 0.7148 },
            { x: 0.1637, y: 0.7404 },
            { x: 0.188, y: 0.7837 },
            { x: 0.3501, y: 0.7837 },
            { x: 0.7747, y: 0.7735 },
            { x: 0.769, y: 0.7837 }
          ]
        }
      },
      {
        class: LapRace,
        data: {
          totalLaps: 1,
          finishLine: { x: 0.5, top: 0.764, bottom: 0.864 },
          checkpoint: { x: 0.5, top: 0.21, bottom: 0.28 }
        }
      }
    ];
  }
}

export default GameLevelRacing;