let time: number = game.runtime()
let deltaTime: number = 0
game.onUpdate(function () {
    deltaTime = (game.runtime() - time) / 1000
    time = game.runtime()
    let index = 0
    while (index < particleList.length) {
        let particle = particleList[index]
        if (particle.dynamic) { particle.update(deltaTime) }
        if (particle.lifetime <= 0) {
            particleList.removeElement(particle)
            continue
        }
        for (let area of areaList) {
            if (isWithin(particle, area) && !particle.ignoreAreas) { area.action(particle) }
        }
        index++
    }
    for (let spawner of spawnerList) {
        spawner.update(deltaTime)
    }
})

drawing.renderAtZIndex(30, function (screen: Image) {
    for (let particle of particleList) {
        if (particle.visible) { particle.render(screen, scene.cameraProperty(CameraProperty.Left), scene.cameraProperty(CameraProperty.Top)) }
    }
})
