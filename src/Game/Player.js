import * as THREE from 'three'
import App from './App'
export default class Player {

    constructor(_options) {
        this.app = new App()
        this.config = this.app.config
        this.scene = this.app.scene
        this.controls = this.app.controls
        this.resources = this.app.resources
        this.time = this.app.time
     
        this.setup()
       
       
       
    }
    setup() {
        this.resources.on('groupEnd', (_group) => {
            if (_group.name === 'world') {
                this.getPlayer()
            }
        })
        
    }

    getPlayer() {
         console.log('players',this.resources.items.player.animations)
        // this.player = this.resources.items.player
        this.player = this.resources.items.player
        this.player.scale.set(1, 1, 1)
        this.scene.add(this.player)
        
    }
    update(){
        // console.log(this.player)
    }
    
}