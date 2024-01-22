import * as THREE from 'three'
import gsap from 'gsap'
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
        this.playerMoves()
        //controls 
        this.speed = 0.005
        this.rotation = 0
        // this.position = {}
        this.objectPickup= null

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
        this.animate = this.player.animations[0]

        this.mixer = new THREE.AnimationMixer(this.player)

        this.action = this.mixer.clipAction(this.animate)

        // this.action.play()
        this.player.position.set(-8, 0, -20)
        this.player.currentRotation = 0

        this.scene.add(this.player)



        console.log(this.player.position)

    }
    playerMoves() {
        const { keys } = this.controls

        window.addEventListener('keydown', (e) => {
            if (keys.down['ArrowUp']) {

                this.action.play()
                // this.player.position.z += 1 + this.speed
                const movementVector = new THREE.Vector3(
                    Math.sin(this.player.rotation.y),
                    0,
                    Math.cos(this.player.rotation.y)
                );
                movementVector.multiplyScalar(1 + this.speed);

                this.player.position.add(movementVector);

            }
            if (keys.down['ArrowDown']) {

                this.action.play()
                //this.player.position.z -= 1 + this.speed
                
                 const movementVector = new THREE.Vector3(
                    Math.sin(this.player.rotation.y),
                    0,
                    Math.cos(this.player.rotation.y)
                );
                movementVector.multiplyScalar(1 + this.speed);

              
                this.player.position.sub(movementVector);
            }
            if (keys.down['ArrowRight']) {
                //console.log('key pressing', this.controls.keys.down)
                gsap.to(this.player.rotation, { y: this.player.rotation.y + Math.PI / 2, duration: 0.5 });

                // this.player.rotation.y += Math.PI -0.0666;

            }
            if (keys.down['ArrowLeft']) {
               // console.log('key pressing', this.controls.keys.down)
                gsap.to(this.player.rotation, { y: this.player.rotation.y - Math.PI / 2, duration: 0.5 });

            }
        })
        window.addEventListener('keyup', (e) => {
            if (!keys.down['ArrowUp']) {
                this.action.stop();

            }
            if (!keys.down['ArrowRight'] || keys.down['ArrowLeft']) {
                // gsap.to(this.player.rotation, { x: 0, y: 0, duration: 0.5 });
            }
        });

    }
    objectPickup(){
        if(this.player && this.player.objectPickup){
            console.log(this.player)
            // if(this.player.objectPickup.isNear(this.player.player.position)){
                
            // }
        }  
    }


    update() {
        if (this.mixer) {
            this.mixer.update(this.time.delta)

        }
        //test object
        // this.cube.rotation.x += 0.06;


    }

}