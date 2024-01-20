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
        this.mixer = new THREE.AnimationMixer(this.resources.items)

        this.initPlayer()
        // this.testObject()


    }
    testObject() {
        this.cube = new THREE.Mesh(
            new THREE.BoxGeometry(1, 1, 1),
            new THREE.MeshBasicMaterial({ color: 0xb4e0ff })
        )
        this.cube.position.y = 2
        this.scene.add(this.cube)
        //console.log(this.mixer)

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
        // this.scene.add(this.player)
        this.animate = this.player.animations[0]
      
        this.mixer = new THREE.AnimationMixer(this.player)

        this.action = this.mixer.clipAction(this.animate)
      
        this.action.play()

        this.scene.add(this.player)


    }
    update() {
        if (this.mixer) {
            this.mixer.update(this.time.delta)

        }


        // this.cube.rotation.x += 0.06;
    }

}