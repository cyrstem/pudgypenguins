import * as THREE from 'three'
import App from './App'
import Player from './Player'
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
    }
    setFloor() {
        this.floor = new Floor()
        //console.log(this.player)
    }
    setHelper() {

        const ambientLight = new THREE.AmbientLight(0xffffff, 1.1); // 
        this.scene.add(ambientLight);
        const direcionalLight = new THREE.DirectionalLight(0xffffff,1)

    }

    update() {
        this.player.update()
    }
    resize() {

    }
}