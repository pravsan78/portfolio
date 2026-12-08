class LapRace {
  constructor(data = null, gameEnv = null) {
    this.data = data || {};
    this.gameEnv = gameEnv;
    this.totalLaps = this.data.totalLaps ?? 1;
    this.finishLine = this.data.finishLine ?? { x: 0.5, top: 0.76, bottom: 0.86 };
    this.checkpoint = this.data.checkpoint ?? { x: 0.5, top: 0.21, bottom: 0.28 };
    this.currentLap = 1;
    this.passedCheckpoint = false;
    this.finished = false;
    this.startTime = performance.now();
  }

  update() {
    if (this.finished) return;
    const width = this.gameEnv?.innerWidth || window.innerWidth || 1;
    const height = this.gameEnv?.innerHeight || window.innerHeight || 1;
    const gameObjects = this.gameEnv?.gameObjects || [];
    const player = gameObjects.find(obj => obj.id === 'car-1' || obj instanceof Object && 'speed' in obj);
    if (!player) return;

    const nx = (player.x ?? 0) / width;
    const ny = (player.y ?? 0) / height;

    const nearCheckpoint =
      Math.abs(nx - this.checkpoint.x) < 0.08 &&
      ny >= this.checkpoint.top &&
      ny <= this.checkpoint.bottom;

    if (nearCheckpoint) {
      this.passedCheckpoint = true;
    }

    const nearFinish =
      Math.abs(nx - this.finishLine.x) < 0.08 &&
      ny >= this.finishLine.top &&
      ny <= this.finishLine.bottom;

    if (nearFinish && this.passedCheckpoint) {
      this.passedCheckpoint = false;
      if (this.currentLap >= this.totalLaps) {
        this.finished = true;
        const elapsedSec = ((performance.now() - this.startTime) / 1000).toFixed(2);
        console.log(`Race finished in ${elapsedSec}s!`);
      } else {
        this.currentLap += 1;
        console.log(`Lap ${this.currentLap} / ${this.totalLaps}`);
      }
    }
  }

  destroy() {}
}

export default LapRace;