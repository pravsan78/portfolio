import GameEnvBackground from '@assets/js/GameEnginev1.1/essentials/GameEnvBackground.js';
import PlayerDriver from '@assets/js/GameEnginev1.1/essentials/PlayerDriver.js';
import LapRace from '@assets/js/GameEnginev1.1/essentials/LapRace.js';
import SplineBarrier from '@assets/js/GameEnginev1.1/essentials/SplineBarrier.js';

export default class HolidayRacing {
  static displayName = "Holiday Racer";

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
          src: path + "/images/projects/mygames/Directions_red_car.png",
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
          driverPhysics: { maxSpeed: 6, acceleration: 0.2 }
        }
      },
      {
        class: PlayerDriver,
        data: {
          id: "car-2",
          name: "Blue Car",
          src: path + "/images/projects/mygames/Directions_blue_car.png",
          SCALE_FACTOR: 10,
          STEP_FACTOR: 1100,
          heading: Math.PI / 2,
          rotateWithHeading: true,
          INIT_POSITION: { x: 0.44, y: 0.8250000000000001 },
          pixels: { width: 1536, height: 1024 },
          orientation: { rows: 4, columns: 4 },
          up: { row: 3, start: 0, columns: 1 },
          hitbox: { widthPercentage: 0.55, heightPercentage: 0.55 },
          keypress: { up: 38, left: 37, down: 40, right: 39 },
          driverPhysics: { maxSpeed: 6, acceleration: 0.2 }
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-16",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.1904, y: 0.9113 }, { x: 0.8152, y: 0.8985 }, { x: 0.8768, y: 0.822 },
            { x: 0.8963, y: 0.6842 }, { x: 0.8744, y: 0.6051 }, { x: 0.8306, y: 0.5898 },
            { x: 0.8039, y: 0.5847 }, { x: 0.8152, y: 0.5524 }, { x: 0.8963, y: 0.5524 },
            { x: 0.9676, y: 0.5397 }, { x: 0.9903, y: 0.4504 }, { x: 0.9757, y: 0.333 },
            { x: 0.9773, y: 0.2412 }, { x: 0.9951, y: 0.1698 }, { x: 0.9433, y: 0.0677 },
            { x: 0.9173, y: 0.254 }, { x: 0.8784, y: 0.2233 }, { x: 0.7731, y: 0.208 },
            { x: 0.6515, y: 0.2055 }, { x: 0.5073, y: 0.1978 }, { x: 0.3817, y: 0.2208 },
            { x: 0.3047, y: 0.2004 }, { x: 0.2439, y: 0.1596 }, { x: 0.1572, y: 0.1927 },
            { x: 0.1216, y: 0.2582 }, { x: 0.0762, y: 0.2582 }, { x: 0.0413, y: 0.3143 },
            { x: 0.0276, y: 0.4164 }, { x: 0.0405, y: 0.5082 }, { x: 0.1013, y: 0.5567 },
            { x: 0.1734, y: 0.5439 }, { x: 0.2229, y: 0.5847 }, { x: 0.1799, y: 0.646 },
            { x: 0.1224, y: 0.6868 }, { x: 0.1062, y: 0.7761 }, { x: 0.1605, y: 0.8526 },
            { x: 0.1856, y: 0.9113 }
          ]
        }
      },
      {
        class: SplineBarrier,
        data: {
          id: "barrier-17",
          coordinateSpace: "normalized",
          visible: false,
          splinePoints: [
            { x: 0.1942, y: 0.7626 }, { x: 0.4974, y: 0.7626 }, { x: 0.6177, y: 0.7804 },
            { x: 0.6861, y: 0.7804 }, { x: 0.7364, y: 0.7728 }, { x: 0.7924, y: 0.7753 },
            { x: 0.813, y: 0.7702 }, { x: 0.8237, y: 0.7524 }, { x: 0.8286, y: 0.737 },
            { x: 0.8319, y: 0.7013 }, { x: 0.8278, y: 0.6809 }, { x: 0.8253, y: 0.6784 },
            { x: 0.8187, y: 0.6733 }, { x: 0.8097, y: 0.6656 }, { x: 0.8097, y: 0.6656 },
            { x: 0.808, y: 0.6656 }, { x: 0.7883, y: 0.6631 }, { x: 0.7743, y: 0.6605 },
            { x: 0.7677, y: 0.658 }, { x: 0.7611, y: 0.6503 }, { x: 0.7553, y: 0.6478 },
            { x: 0.752, y: 0.6376 }, { x: 0.7462, y: 0.6248 }, { x: 0.7405, y: 0.6069 },
            { x: 0.738, y: 0.6044 }, { x: 0.7364, y: 0.5916 }, { x: 0.7372, y: 0.5738 },
            { x: 0.7388, y: 0.5636 }, { x: 0.7438, y: 0.5279 }, { x: 0.7479, y: 0.5253 },
            { x: 0.7537, y: 0.5177 }, { x: 0.7644, y: 0.5049 }, { x: 0.7743, y: 0.4972 },
            { x: 0.7792, y: 0.4921 }, { x: 0.785, y: 0.487 }, { x: 0.7949, y: 0.4794 },
            { x: 0.7998, y: 0.4768 }, { x: 0.8039, y: 0.4743 }, { x: 0.8179, y: 0.4717 },
            { x: 0.8303, y: 0.4717 }, { x: 0.8426, y: 0.4717 }, { x: 0.8533, y: 0.4717 },
            { x: 0.8665, y: 0.4692 }, { x: 0.8847, y: 0.4641 }, { x: 0.916, y: 0.4411 },
            { x: 0.9184, y: 0.4207 }, { x: 0.9193, y: 0.3901 }, { x: 0.9151, y: 0.3825 },
            { x: 0.9085, y: 0.3697 }, { x: 0.8978, y: 0.3544 }, { x: 0.8822, y: 0.334 },
            { x: 0.8739, y: 0.3289 }, { x: 0.8599, y: 0.3136 }, { x: 0.8451, y: 0.2957 },
            { x: 0.8319, y: 0.2855 }, { x: 0.8163, y: 0.2728 }, { x: 0.794, y: 0.2728 },
            { x: 0.7751, y: 0.2728 }, { x: 0.7578, y: 0.2728 }, { x: 0.7355, y: 0.2753 },
            { x: 0.7174, y: 0.2779 }, { x: 0.6985, y: 0.2779 }, { x: 0.6894, y: 0.2804 },
            { x: 0.6803, y: 0.283 }, { x: 0.6597, y: 0.2932 }, { x: 0.6548, y: 0.2957 },
            { x: 0.6449, y: 0.3034 }, { x: 0.6383, y: 0.3034 }, { x: 0.626, y: 0.3034 },
            { x: 0.6119, y: 0.2957 }, { x: 0.593, y: 0.2906 }, { x: 0.5699, y: 0.2855 },
            { x: 0.5502, y: 0.2855 }, { x: 0.5271, y: 0.2855 }, { x: 0.509, y: 0.2855 },
            { x: 0.4892, y: 0.2957 }, { x: 0.4702, y: 0.3034 }, { x: 0.4282, y: 0.3059 },
            { x: 0.4051, y: 0.3059 }, { x: 0.3763, y: 0.3059 }, { x: 0.3565, y: 0.3161 },
            { x: 0.3417, y: 0.3161 }, { x: 0.3252, y: 0.3161 }, { x: 0.2989, y: 0.3085 },
            { x: 0.2865, y: 0.3034 }, { x: 0.2824, y: 0.2983 }, { x: 0.2725, y: 0.2881 },
            { x: 0.2651, y: 0.2779 }, { x: 0.2552, y: 0.2626 }, { x: 0.2379, y: 0.2524 },
            { x: 0.2288, y: 0.2447 }, { x: 0.2198, y: 0.2447 }, { x: 0.2099, y: 0.2524 },
            { x: 0.1901, y: 0.2753 }, { x: 0.1885, y: 0.2753 }, { x: 0.1646, y: 0.3008 },
            { x: 0.1506, y: 0.3289 }, { x: 0.1456, y: 0.3365 }, { x: 0.1316, y: 0.3493 },
            { x: 0.1226, y: 0.3493 }, { x: 0.1143, y: 0.3493 }, { x: 0.1028, y: 0.3544 },
            { x: 0.097, y: 0.362 }, { x: 0.0929, y: 0.3722 }, { x: 0.0912, y: 0.385 },
            { x: 0.0904, y: 0.3952 }, { x: 0.0904, y: 0.4131 }, { x: 0.0945, y: 0.4335 },
            { x: 0.097, y: 0.4411 }, { x: 0.111, y: 0.4437 }, { x: 0.1349, y: 0.4386 },
            { x: 0.1555, y: 0.436 }, { x: 0.1753, y: 0.4335 }, { x: 0.1992, y: 0.4335 },
            { x: 0.2107, y: 0.4335 }, { x: 0.2107, y: 0.4386 }, { x: 0.2379, y: 0.4666 },
            { x: 0.2453, y: 0.4717 }, { x: 0.256, y: 0.4921 }, { x: 0.2717, y: 0.5457 },
            { x: 0.2758, y: 0.5585 }, { x: 0.2783, y: 0.6018 }, { x: 0.2783, y: 0.6299 },
            { x: 0.2783, y: 0.6452 }, { x: 0.2684, y: 0.6707 }, { x: 0.256, y: 0.6809 },
            { x: 0.2428, y: 0.6911 }, { x: 0.2247, y: 0.7141 }, { x: 0.2082, y: 0.7243 },
            { x: 0.2016, y: 0.7268 }, { x: 0.1942, y: 0.7268 }, { x: 0.186, y: 0.7192 },
            { x: 0.1819, y: 0.7192 }, { x: 0.1712, y: 0.7294 }, { x: 0.1712, y: 0.7319 },
            { x: 0.1745, y: 0.7421 }, { x: 0.1753, y: 0.7524 }, { x: 0.1778, y: 0.76 },
            { x: 0.1901, y: 0.7651 }, { x: 0.2066, y: 0.7651 }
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