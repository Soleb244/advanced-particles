let spawnerList: Spawner[] = []


//% blockNamespace="advancedParticles"
interface SpawnShape {
    spawnPos(x: number, y: number): number[]
}

//% blockNamespace="advancedParticles"
class SquareSpawnShape implements SpawnShape {
    sideLength: number

    constructor(sideLength: number) {
        this.sideLength = sideLength
    }

    spawnPos(x: number, y: number) {
        return [x + randint(-this.sideLength / 2, this.sideLength / 2),
        y + randint(-this.sideLength / 2, this.sideLength / 2)]
    }
}

//% blockNamespace="advancedParticles"
abstract class Spawner {
    _x: number
    _y: number
    shape: SpawnShape
    _spawnDelay: number
    currentSpawnTime: number = 0
    lifetime: number

    constructor(spawnDelay: number, lifetime: number, shape: SpawnShape) {
        this.x = scene.cameraProperty(CameraProperty.X)
        this.y = scene.cameraProperty(CameraProperty.Y)
        this.shape = shape
        this.spawnDelay = spawnDelay / 1000
        this.lifetime = lifetime
        spawnerList.push(this)
    }

    //% blockSetVariable="mySpawner"
    //% blockCombine block="x" callInDebugger
    //% subcategory="Spawners"
    //% group="General"
    get x() { return this._x }
    //% blockSetVariable="mySpawner"
    //% blockCombine block="y" callInDebugger
    //% subcategory="Spawners"
    //% group="General"
    get y() { return this._y }
    //% blockSetVariable="mySpawner"
    //% blockCombine block="spawnDelay" callInDebugger
    //% subcategory="Spawners"
    //% group="General"
    get spawnDelay() { return this._spawnDelay }
    //% blockSetVariable="mySpawner"
    //% blockCombine block="x"
    //% subcategory="Spawners"
    //% group="General"
    set x(value: number) { this._x = value }
    //% blockSetVariable="mySpawner"
    //% blockCombine block="y"
    //% subcategory="Spawners"
    //% group="General"
    set y(value: number) { this._y = value }
    //% blockSetVariable="mySpawner"
    //% blockCombine block="spawnDelay"
    //% subcategory="Spawners"
    //% group="General"
    set spawnDelay(value: number) { this._spawnDelay = value }

    update(deltaTime: number) {
        this.currentSpawnTime += deltaTime
        while (this.currentSpawnTime >= this.spawnDelay) {
            this.spawn()
            this.currentSpawnTime -= this.spawnDelay
        }
    }

    spawn() { }

    addSpawnData(newParticle: Particle) {
        let spawnPos = this.shape.spawnPos(this.x, this.y)
        newParticle.x = spawnPos[0]
        newParticle.y = spawnPos[1]
    }
}


//% blockNamespace="advancedParticles"
class ColoredSpawner extends Spawner {
    color: number
    spawnFunction: (particle: ColoredParticle) => void = (particle: ColoredParticle) => { }

    constructor(spawnDelay: number, lifetime: number, shape: SpawnShape, color: number) {
        super(spawnDelay, lifetime, shape)
        this.color = color
    }

    spawn() {
        let newParticle = new ColoredParticle(this.color, this.lifetime)
        this.addSpawnData(newParticle)
        this.spawnFunction(newParticle)
    }
}


//% blockNamespace="advancedParticles"
class TextureSpawner extends Spawner {
    texture: Image
    spawnFunction: (particle: TextureParticle) => void = (particle: TextureParticle) => { }

    constructor(spawnDelay: number, lifetime: number, shape: SpawnShape, texture: Image) {
        super(spawnDelay, lifetime, shape)
        this.texture = texture
    }

    spawn() {
        let newParticle = new TextureParticle(this.texture, this.lifetime)
        this.addSpawnData(newParticle)
        this.spawnFunction(newParticle)
    }
}


//% blockNamespace="advancedParticles"
class AnimatedSpawner extends Spawner {
    animation: Image[]
    frameLength: number
    spawnFunction: (particle: AnimatedParticle) => void = (particle: AnimatedParticle) => { }

    constructor(spawDelay: number, lifetime: number, shape: SpawnShape, animation: Image[], frameLength: number) {
        super(spawDelay, lifetime, shape)
        this.animation = animation
        this.frameLength = frameLength
    }

    spawn() {
        let newParticle = new AnimatedParticle(this.animation,
            this.frameLength,
            this.lifetime
        )
        this.addSpawnData(newParticle)
        this.spawnFunction(newParticle)
    }
}


//% blockNamespace="advancedParticles"
class FireSpawner extends Spawner {
    gradient: number[]
    sparkChance: number = 0
    spawnFunction: (particle: FireParticle) => void = (particle: FireParticle) => { }

    constructor(spawnDelay: number, lifetime: number, shape: SpawnShape, gradient: number[]) {
        super(spawnDelay, lifetime, shape)
        this.gradient = gradient
    }

    spawn() {
        let newParticle = new FireParticle(this.gradient, this.lifetime)
        this.addSpawnData(newParticle)
        newParticle.spark = Math.percentChance(this.sparkChance)
        this.spawnFunction(newParticle)
    }
}
