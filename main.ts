//% color="#772299" weight=90
//% groups='["Colored particles", "General", "Texture particles", "Animated particles", "Fire particles"]'
//% subcategories='["Spawners", "Areas"]'
namespace advancedParticles {
    //% blockId=advancedParticles_accelerate
    //% block="accelerate $particle in direction of $direction degrees at %strength px/s"
    //% particle.shadow=variables_get
    //% particle.defl=myParticle
    //% group="General"
    //% weight=30
    export function accelerate(particle: Particle, direction: number, strength: number) {
        particle.vx += strength * Math.cos(direction)
        particle.vy += strength * Math.sin(direction)
    }

    //% blockId=advancedParticles_globalAccelerate
    //% block="accelerate all particles in direction of $direction degrees at %strength px/s"
    //% group="General"
    //% weight=20
    export function globalAccelerate(direction: number, strength: number) {
        for (let particle of particleList) {
            accelerate(particle, direction, strength)
        }
    }


    //radial accelerate


    //% blockId=advancedParticles_teleport
    //% block="teleport $particle to x $x y $y"
    //% particle.shadow=variables_get
    //% particle.defl=myParticle
    //% group="General"
    //% weight=50
    export function teleport(particle: Particle, x: number, y: number) {
        particle.x = x
        particle.y = y
    }

    //% blockId=advancedParticles_allParticles
    //% block="array of all particles"
    //% group="General"
    //% weight=0
    export function allParticles() {
        return particleList
    }

    //% blockId=advancedParticles_createColoredParticle
    //% block="create colored particle with color $color lifetime $lifetime s"
    //% blockSetVariable=myParticle
    //% color.shadow=colorindexpicker
    //% group="Colored particles"
    //% weight=30
    export function createColoredParticle(color: color, lifetime: number): ColoredParticle {
        return new ColoredParticle(color, lifetime)
    }

    //% blockId=advancedParticles_setParticleColor
    //% block="set color of $particle to $color"
    //% color.shadow=colorindexpicker
    //% particle.shadow=variables_get
    //% particle.defl=myParticle
    //% group="Colored particles"
    //% weight=20
    export function setParticleColor(particle: ColoredParticle, color: color) {
        particle.color = color
    }

    //% blockId=advancedParticles_getParticleColor
    //% block="color of $particle"
    //% particle.shadow=variables_get
    //% particle.defl=myParticle
    //% group="Colored particles"
    //% weight=10
    export function getParticleColor(particle: ColoredParticle) {
        return particle.color
    }

    //% blockId=advancedParticles_spawnParticlesFromTexture
    //% block="Array of colored particles from $texture at x $x y $y with lifetime $lifetime s"
    //% texture.shadow=screen_image_picker
    //% group="Colored particles"
    //% weight=0
    export function spawnParticlesFromTexture(x: number, y: number, texture: Image, lifetime: number): ColoredParticle[] {
        let returnParticleArray = []
        for (let cx = 0; cx < image.getDimension(texture, image.Dimension.Width); cx++) {
            for (let cy = 0; cy < image.getDimension(texture, image.Dimension.Height); cy++) {
                let newParticle = new ColoredParticle(texture.getPixel(cx, cy), lifetime)
                teleport(newParticle, x + cx, y + cy)
                returnParticleArray.push(newParticle)
            }
        }
        return returnParticleArray
    }

    //% blockId=advancedParticles_createTextureParticle
    //% block="create texture particle with texture $texture lifetime $lifetime s"
    //% blockSetVariable=myParticle
    //% texture.shadow=screen_image_picker
    //% group="Texture particles"
    //% weight=30
    export function createTextureParticle(texture: Image, lifetime: number): TextureParticle {
        return new TextureParticle(texture, lifetime)
    }

    //% blockId=advancedParticles_setParticleTexture
    //% block="set texture of $particle to $texture"
    //% texture.shadow=screen_image_picker
    //% particle.shadow=variables_get
    //% particle.defl=myParticle
    //% group="Texture particles"
    //% weight=20
    export function setParticleTexture(particle: TextureParticle, texture: Image) {
        particle.texture = texture
    }

    //% blockId=advancedParticles_getParticleTexture
    //% block="texture of $particle"
    //% group="Texture particles"
    //% weight=10
    export function getParticleTexture(particle: TextureParticle) {
        return particle.texture
    }

    //% blockId=advancedParticles_createAnimatedParticle
    //% block="create animated particle with animation $anim , frame length $frameLength s and lifetime $lifetime s"
    //% blockSetVariable=myParticle
    //% anim.shadow=animation_editor
    //% group="Animated particles"
    //% weight=30
    export function createAnimatedParticle(anim: Image[], frameLength: number, lifetime: number): AnimatedParticle {
        return new AnimatedParticle(anim, frameLength, lifetime)
    }

    //% blockId=advancedParticles_setParticleAnim
    //% block="set animation of $particle to $anim with framelength $frameLength"
    //% anim.shadow=animation_editor
    //% particle.shadow=variables_get
    //% particle.defl=myParticle
    //% group="Animated particles"
    //% weight=20
    export function setParticleAnim(particle: AnimatedParticle, anim: Image[], frameLength: number) {
        particle.animation = anim
        particle.frameLength = frameLength
    }

    //% blockId=advancedParticles_getParticleAnim
    //% block="animation of $particle"
    //% group="Animated particles"
    //% weight=10
    export function getParticleAnim(particle: AnimatedParticle) {
        return particle.animation
    }

    //% blockId=advancedParticles_createFireParticle
    //% block="create fire particle with gradient $gradient lifetime $lifetime s"
    //% blockSetVariable=myParticle
    //% gradient.shadow="lists_create_with"
    //% gradient.defl=colorindexpicker
    //% group="Fire particles"
    //% weight=30
    export function createFireParticle(gradient: color[], lifetime: number): FireParticle {
        return new FireParticle(gradient, lifetime)
    }


    // particle gradient








    //% blockId=advancedParticles_createColoredSpawner
    //% block="create a spawner of particles with color $color and lifetime $lifetime that spawns every $spawnDelay ms"
    //% blockSetVariable=mySpawner
    //% color.shadow=colorindexpicker
    //% subcategory="Spawners"
    //% group="Colored spawners"
    //% weight=30
    export function createColoredSpawner(spawnDelay: number, lifetime: number, shape: SpawnShape, color: number) {
        return new ColoredSpawner(spawnDelay, lifetime, shape, color)
    }

    //% blockId=advancedParticles_setSpawnerColor
    //% block="set $spawner color to $color"
    //% spawner.shadow=variables_get
    //% spawner.defl=mySpawner
    //% color.shadow=colorindexpicker
    //% subcategory="Spawners"
    //% group="Colored spawners"
    //% weight=20
    export function setSpawnerColor(spawner: ColoredSpawner, color: color) {
        spawner.color = color
    }

    //% blockId=advancedParticles_getSpawnerColor
    //% block="$spawner color"
    //% spawner.shadow=variables_get
    //% spawner.defl=mySpawner
    //% subcategory="Spawners"
    //% group="Colored spawners"
    //% weight=10
    export function getSpawnerColor(spawner: ColoredSpawner): color {
        return spawner.color
    }

    //% blockId=advancedParticles_createTextureSpawner
    //% block="create a spawner of particles with texture $texture and lifetime $lifetime that spawns every $spawnDelay ms"
    //% blockSetVariable=mySpawner
    //% texture.shadow=screen_image_picker
    //% subcategory="Spawners"
    //% group="Texture spawners"
    export function createTextureSpawner(spawnDelay: number, lifetime: number, shape: SpawnShape, texture: Image) {
        return new TextureSpawner(spawnDelay, lifetime, shape, texture)
    }

    //% blockId=advancedParticles_setSpawnerTexture
    //% block="set $spawner texture to $texture"
    //% spawner.shadow=variables_get
    //% spawner.defl=mySpawner
    //% texture.shadow=screen_image_picker
    //% subcategory="Spawners"
    //% group="Texture spawners"
    export function setSpawnerTexture(spawner: TextureSpawner, texture: Image) {
        spawner.texture = texture
    }

    //% blockId=advancedParticles_getSpawnerTexture
    //% block="$spawner texture"
    //% spawner.shadow=variables_get
    //% spawner.defl=mySpawner
    //% subcategory="Spawners"
    //% group="Texture spawners"
    export function getSpawnerTexture(spawner: TextureSpawner): Image {
        return spawner.texture
    }

    //% blockId=advancedParticles_setSpawnerAnim
    //% block="set $spawner animation to $anim with framelength $frameLength"
    //% spawner.shadow=variables_get
    //% spawner.defl=mySpawner
    //% anim.shadow=animation_editor
    //% subcategory="Spawners"
    //% group="Animated spawners"
    export function setSpawnerAnim(spawner: AnimatedSpawner, anim: Image[], frameLength: number) {
        spawner.animation = anim
        spawner.frameLength = frameLength
    }

    //% blockId=advancedParticles_getSpawnerAnim
    //% block="$spawner animation"
    //% spawner.shadow=variables_get
    //% spawner.defl=mySpawner
    //% subcategory="Spawners"
    //% group="Animated spawners"
    export function getSpawnerAnim(spawner: AnimatedSpawner): Image[] {
        return spawner.animation
    }

    //% blockId=advancedParticles_getSpawnerFrameLength
    //% block="$spawner frameLength"
    //% spawner.shadow=variables_get
    //% spawner.defl=mySpawner
    //% subcategory="Spawners"
    //% group="Animated spawners"
    export function getSpawnerFrameLength(spawner: AnimatedSpawner): number {
        return spawner.frameLength
    }

    //% blockId=advancedParticles_createFireSpawner
    //% block="create a spawner of fire particles with lifetime $lifetime s and gradient $gradient that spawns every $spawnDelay ms"
    //% blockSetVariable=mySpawner
    //% gradient.shadow="lists_create_with"
    //% gradient.defl=colorindexpicker
    //% subcategory="Spawners"
    //% group="Fire spawners"
    export function createFireSpawner(spawnDelay: number, lifetime: number, shape: SpawnShape, gradient: color[]) {
        return new FireSpawner(spawnDelay, lifetime, shape, gradient)
    }


    //areas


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
            if (!particle.ignoreAreas) {
                for (let area of areaList) {
                    if (isWithin(particle, area)) { area.action(particle) }
                }
            }
            index++
        }
        for (let spawner of spawnerList) {
            spawner.update(deltaTime)
        }
    })

    scene.createRenderable(30, function (screen: Image) {
        for (let particle of particleList) {
            if (particle.visible) { particle.render(screen, scene.cameraProperty(CameraProperty.Left), scene.cameraProperty(CameraProperty.Top)) }
        }
    })
}
