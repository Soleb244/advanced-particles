function isWithin(particle: Particle, area: Area) {
    return particle.x >= area.left && particle.x <= area.right
        && particle.y >= area.top && particle.y <= area.bottom
}

let areaList: Area[] = []

abstract class Area {
    _left: number
    _top: number
    _width: number
    _height: number
    get x() { return this._left + this._width / 2 }
    get y() { return this._left + this._height / 2 }
    get left() { return this._left }
    get top() { return this._top }
    get right() { return this._left + this._width }
    get bottom() { return this._top + this._height }
    get width() { return this._width }
    get height() { return this._height }
    set x(value: number) { this._left = value - this._width / 2 }
    set y(value: number) { this._top = value - this._height / 2 }
    // left, top, right, bottom
    set width(value: number) { this._width = value }
    set height(value: number) { this._height = value }

    constructor(x: number, y: number, width: number, height: number) {
        this.x = x
        this.y = y
        this.width = width
        this.height = height
    }
    abstract action(particle: Particle): void
}


class AccelerateArea extends Area {
    direction: number
    strength: number

    constructor(x: number, y: number, width: number, height: number, direction: number, strength: number) {
        super(x, y, width, height)
        this.direction = direction
        this.strength = strength
    }
    action(particle: Particle) {
        //advancedParticles.accelerate(particle, this.direction, this.strength)
    }
}
