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
    set x(x: number) { this._left = x - this._width / 2 }
    set y(y: number) { this._top = y - this._height / 2 }
    // left, top, right, bottom

    abstract action(particle: Particle): void
}