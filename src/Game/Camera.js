import * as THREE from 'three'
import App from './App'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'


export default class Camera {
    constructor(_options) {

        this.app = new App()
        this.config = this.app.config
        this.time = this.app.time
       // this.sizes = this.app.sizes
        this.stage = this.app.stage
        this.scene = this.app.scene
       
        this.mode = 'debug'

        this.setInstance()
        this.setModes()
    }

    setInstance() {
        this.instance = new THREE.PerspectiveCamera(35, this.config.width / this.config.height, 0.1, 500)
        this.instance.rotation.reorder('YXZ')
        
        //setting camera position
        this.instance.position.set(-1.5, 5, -180)
        this.instance.lookAt(0,0,0)
        this.scene.add(this.instance)
    }

    setModes() {

        this.modes = {}

        // Default
        this.modes.default = {}
        this.modes.default.instance = this.instance.clone()
        this.modes.default.instance.rotation.reorder('YXZ')

        // Debug
        this.modes.debug = {}
        this.modes.debug.instance = this.instance.clone()
        this.modes.debug.instance.rotation.reorder('YXZ')
        this.modes.debug.instance.position.set(-1.5, 5, -18)

        this.modes.debug.orbitControls = new OrbitControls(this.modes.debug.instance, this.stage)
        this.modes.debug.orbitControls.enabled = this.modes.debug.active
        this.modes.debug.orbitControls.screenSpacePanning = true
        this.modes.debug.orbitControls.enableKeys = false
        this.modes.debug.orbitControls.zoomSpeed = 0.25
        this.modes.debug.orbitControls.enableDamping = true
        
        this.modes.debug.orbitControls.update()


    }

    resize() {

        this.instance.aspect = this.config.width /this.config.height
        this.instance.updateProjectionMatrix()

        this.modes.default.instance.aspect = this.config.width / this.config.height
        this.modes.default.instance.updateProjectionMatrix()

        this.modes.debug.instance.aspect = this.config.width / this.config.height
        this.modes.debug.instance.updateProjectionMatrix()
    }
    update() {
        // Update debug orbit controls
         this.modes.debug.orbitControls.update()

        // Apply coordinates
        this.instance.position.copy(this.modes[this.mode].instance.position)
        this.instance.quaternion.copy(this.modes[this.mode].instance.quaternion)
        //this.instance.updateMatrixWorld() // To be used in projection
    }
    destroy() {
        this.modes.debug.orbitControls.destroy()
    }
}