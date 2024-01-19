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
    console.log('loaded',this.floor.children[0].material)
    this.floor.scale.set(0.1,0.1,0.1)
   
    this.scene.add(this.floor)

    }
}