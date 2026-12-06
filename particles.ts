let particleList: Particle[] = []


//% blockNamespace="advancedParticles"
abstract class Particle {
    _x: number
    _y: number
    _vx: number = 0
    _vy: number = 0
    _acceleration: number = 1
    _lifetime: number
    _dynamic: boolean = true
    _visible: boolean = true
    _ignoreAreas: boolean = false

    constructor(lifetime: number) {
        this.x = scene.cameraProperty(CameraProperty.X)
        this.y = scene.cameraProperty(CameraProperty.Y)
        this.lifetime = lifetime
        particleList.push(this)
    }

    //% blockSetVariable="myParticle"
    //% blockCombine block="x" callInDebugger
    //% group="General"
    //% weight=60
    get x() { return this._x }
    //% blockSetVariable="myParticle"
    //% blockCombine block="y" callInDebugger
    //% group="General"
    //% weight=60
    get y() { return this._y }
    //% blockSetVariable="myParticle"
    //% blockCombine block="vx" callInDebugger
    //% group="General"
    //% weight=60
    get vx() { return this._vx }
    //% blockSetVariable="myParticle"
    //% blockCombine block="vy" callInDebugger
    //% group="General"
    //% weight=60
    get vy() { return this._vy }
    //% blockSetVariable="myParticle"
    //% blockCombine block="acceleration" callInDebugger
    //% group="General"
    //% weight=60
    get acceleration() { return this._acceleration }
    //% blockSetVariable="myParticle"
    //% blockCombine block="lifetime" callInDebugger
    //% group="General"
    //% weight=60
    get lifetime() { return this._lifetime }
    //% blockSetVariable="myParticle"
    //% blockCombine block="dynamic" callInDebugger
    //% group="General"
    //% weight=45
    get dynamic() { return this._dynamic }
    //% blockSetVariable="myParticle"
    //% blockCombine block="visible" callInDebugger
    //% group="General"
    //% weight=45
    get visible() { return this._visible }

    get ignoreAreas() { return this._ignoreAreas }

    //% blockSetVariable="myParticle"
    //% blockCombine block="x"
    //% group="General"
    //% weight=70
    set x(value: number) { this._x = value }
    //% blockSetVariable="myParticle"
    //% blockCombine block="y"
    //% group="General"
    //% weight=70
    set y(value: number) { this._y = value }
    //% blockSetVariable="myParticle"
    //% blockCombine block="vx"
    //% group="General"
    //% weight=70
    set vx(value: number) { this._vx = value }
    //% blockSetVariable="myParticle"
    //% blockCombine block="vy"
    //% group="General"
    //% weight=70
    set vy(value: number) { this._vy = value }
    //% blockSetVariable="myParticle"
    //% blockCombine block="acceleration"
    //% group="General"
    //% weight=70
    set acceleration(value: number) { this._acceleration = value }
    //% blockSetVariable="myParticle"
    //% blockCombine block="lifetime"
    //% group="General"
    //% weight=70
    set lifetime(value: number) { this._lifetime = value }
    //% blockSetVariable="myParticle"
    //% blockCombine block="dynamic"
    //% group="General"
    //% weight=46
    set dynamic(value: boolean) { this._dynamic = value }
    //% blockSetVariable="myParticle"
    //% blockCombine block="visible"
    //% group="General"
    //% weight=46
    set visible(value: boolean) { this._visible = value }

    update(deltaTime: number) {
        if (this.dynamic) {
            let acceleration = this.acceleration ** deltaTime
            this.vx *= acceleration
            this.vy *= acceleration
            this.x += this.vx * deltaTime
            this.y += this.vy * deltaTime
        }
        this.lifetime -= deltaTime
    }

    render(screen: Image, cameraX:number, cameraY:number) { }

    kill() {
        particleList.removeElement(this)
    }
}


//% blockNamespace="advancedParticles"
class ColoredParticle extends Particle {
    color: number

    constructor(color: number, lifetime: number) {
        super(lifetime)
        this.color = color
    }

    render(screen: Image, cameraX: number, cameraY: number) {
        screen.setPixel(this.x - cameraX, this.y - cameraY, this.color)
    }
}


//% blockNamespace="advancedParticles"
class TextureParticle extends Particle {
    texture: Image

    constructor(texture: Image, lifetime: number) {
        super(lifetime)
        this.texture = texture
    }

    render(screen: Image, cameraX: number, cameraY: number) {
        let x = this.x - image.getDimension(this.texture, image.Dimension.Width) / 2
        let y = this.y - image.getDimension(this.texture, image.Dimension.Height) / 2
        screen.drawTransparentImage(this.texture, x - cameraX, y - cameraY)
    }
}


//$ blockNamespace="advancedParticles"
class AnimatedParticle extends Particle {
    animation: Image[]
    frameLength: number
    currentFrame: Image
    currentFrameIndex: number = 0
    private currentFrameDuration: number = 0

    constructor(animation: Image[], frameLength: number, lifetime: number) {
        super(lifetime)
        this.animation = animation
        this.frameLength = frameLength / 1000
        this.currentFrame = animation[0]
    }

    update(deltaTime: number) {
        super.update(deltaTime)
        this.currentFrameDuration += deltaTime
        while (this.currentFrameDuration >= this.frameLength) {
            this.currentFrameIndex++
            this.currentFrameDuration -= this.frameLength
        }
        this.currentFrameIndex %= this.animation.length
        this.currentFrame = this.animation[this.currentFrameIndex]
    }

    render(screen: Image, cameraX: number, cameraY: number) {
        let x = this.x - image.getDimension(this.currentFrame, image.Dimension.Width) / 2
        let y = this.y - image.getDimension(this.currentFrame, image.Dimension.Height) / 2
        screen.drawTransparentImage(this.currentFrame, x - cameraX, y - cameraY)
    }
}


//% blockNamespace="advancedParticles"
class FireParticle extends Particle {
    gradient: color[]
    spark: boolean = false
    private originalLifetime: number

    constructor(gradient: color[], lifetime: number) {
        super(lifetime)
        this.originalLifetime = lifetime
        this.gradient = gradient
        this.acceleration = 0.3
    }

    update(deltaTime: number) {
        super.update(deltaTime)
        this.vy -= 20 * deltaTime
        if (Math.percentChance(700 * deltaTime))
            this.x += randint(-1, 1)
    }

    render(screen: Image, cameraX: number, cameraY: number) {
        let progress = 1 - this.lifetime / this.originalLifetime
        let color = Math.floor(progress * this.gradient.length)
        color = Math.min(color, this.gradient.length - 1)
        screen.setPixel(this.x - cameraX, this.y - cameraY, this.gradient[Math.round(color)])
        if (this.spark) {
            if (color >= this.gradient.length - 1) {
                this.spark = false
                return
            }
            if (color == 0) { return }
            let outerColor = this.gradient[Math.round(color + randint(0, 1))]
            if (Math.percentChance(70)) { screen.setPixel(this.x + 1 - cameraX, this.y - cameraY, outerColor) }
            if (Math.percentChance(70)) { screen.setPixel(this.x - 1 - cameraX, this.y - cameraY, outerColor) }
            if (Math.percentChance(70)) { screen.setPixel(this.x - cameraX, this.y + 1 - cameraY, outerColor) }
            if (Math.percentChance(70)) { screen.setPixel(this.x - cameraX, this.y - 1 - cameraY, outerColor) }
        }
    }
}
