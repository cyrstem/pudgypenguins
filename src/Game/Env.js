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
        this.player =new Player()
        this.setHelper()
        this.setFloor()

    }
   

    testObject() {
        const cube = new THREE.Mesh(
            new THREE.BoxGeometry(1, 1, 1),
            new THREE.MeshBasicMaterial({ color: 0xb4e0ff })
        )
        this.scene.add(cube)

    }
    setFloor(){
        this.floor = new Floor()
    }


    setHelper() {
      
        const ambientLight = new THREE.AmbientLight(0xffffff , 1.1); // 
        this.scene.add(ambientLight);

    }

    update() {
        this.player.update()
    }
    resize() {

    }
}