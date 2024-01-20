import * as THREE from 'three';
import App from './App';


export default class Renderer {

    constructor(_options = {}) {

        this.app = new App()
        this.config = this.app.config
        this.time = this.app.time
        //this.sizes = this.app.sizes
        this.scene = this.app.scene
        this.camera = this.app.camera
        this.skyLight()
        this.setInstance()
    }
    setInstance() {
        this.clearColor = '#b4e0ff'

        this.instance = new THREE.WebGLRenderer({
            alpha: false,
            antialias: true
        })

        this.instance.domElement.style.position = 'absolute'
        this.instance.domElement.style.top = 0
        this.instance.domElement.style.left = 0
        this.instance.domElement.style.width = '100%'
        this.instance.domElement.style.height = '100%'

        this.instance.setClearColor(this.clearColor, 1)
        this.instance.setSize(this.config.width, this.config.height)
        this.instance.setPixelRatio(this.config.pixelRatio)
        this.instance.toneMapping = THREE.CineonToneMapping
        this.instance.toneMappingExposure = 1.5
        
    }
    skyLight(){
        const light = new THREE.HemisphereLight(0xb4e0ff, 0xffffff,1)
        // light.position.set(0,1,0)
        this.scene.add(light)
    }

    resize() {
        this.instance.setSize(this.config.width, this.config.height)
        this.instance.setPixelRatio(this.config.pixelRatio)
    }
    update() {

        this.instance.render(this.scene, this.camera.instance)
    }
    destroy() {
        this.instance.renderLists.dispose()
        this.instance.dispose()

    }
}