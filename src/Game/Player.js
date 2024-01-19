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

        this.initPlayer()
        this.testObject()


    }
    testObject() {
        this.cube = new THREE.Mesh(
            new THREE.BoxGeometry(1, 1, 1),
            new THREE.MeshBasicMaterial({ color: 0xb4e0ff })
        )
        this.cube.position.y = 2
        this.scene.add(this.cube)

    }
    initPlayer() {
        this.resources.on('groupEnd', (_group) => {
            if (_group.name === 'world') {
                this.getPlayer()
            }
        })

    }

    getPlayer() {
        this.player = this.resources.items.player
        this.player.scale.multiplyScalar(0.02)
        this.scene.add(this.player)
        //     console.log('players',this.resources.items.fox.scene.children)
        //     this.player = this.resources.items.fox.scene.children[0]
        //     this.player.scale.multiplyScalar(0.01)
        //     this.mixer = new THREE.AnimationMixer(this.resources.items.fox.scene)
        //     this.animate = this.mixer.clipAction(this.resources.items.fox.animations[2])
        //    // console.log(this.player.animations)
        //    // this.player.scale.set(1, 1, 1)
        //     this.scene.add(this.player)
        //     this.animate.play()

    }
    update() {
        //    if(this.mixer){
        //     this.mixer.update()
        //    }


        this.cube.rotation.x += 0.06;
    }

}