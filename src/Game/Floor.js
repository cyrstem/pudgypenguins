import * as THREE from 'three'
import App from './App'

export default class Floor {
    constructor(_options) {

        this.app = new App()
        this.config = this.app.config
        this.scene = this.app.scene
        this.resources = this.app.resources
        this.setup()

    }
    setup() {
        this.resources.on('groupEnd', (_group) => {
            if (_group.name === 'world') {
                this.setGround()
            }
        })
    }

    setGround() {

        this.floor = this.resources.items.ground
        //console.log(this.floor)
        this.floor.position.y = 1
        this.floor.scale.multiplyScalar(0.01)
        this.scene.add(this.floor)

    }
}