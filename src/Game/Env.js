import * as THREE from 'three'
import App from './App'
import Player from './Player'
import Fish from './Fish'
import Floor from './Floor'


export default class Env {
    constructor(_options) {
        this.app = new App()
        this.config = this.app.config
        this.scene = this.app.scene
        this.time = this.app.time
        this.player = new Player()
        this.setHelper()
        this.setFloor()
        this.setFish()
    }
    setFloor() {
        this.floor = new Floor()
      
    }
    setHelper() {

        const ambientLight = new THREE.AmbientLight(0xffffff, 0.5); // 
        this.scene.add(ambientLight);

    }
    setFish(){
        this.fish = new Fish()
        this.player.objectPickup = this.fish
    }

    update() {
        this.player.update()
    }
    resize() {

    }
}