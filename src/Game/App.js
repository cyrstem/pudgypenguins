import * as THREE from 'three'

import Time from './Utils/Time'
//import Sizes from './Utils/Sizes'
import Resources from './Resources'
import Renderer from './Renderer'
import Camera from './Camera'
import Env from './Env'
import Controls from './Controls'

import assets from './assets'
import Player from './Player'

export default class App {
    static instance

    constructor(_options = {}) {

        if (App.instance) {
            return App.instance
        }
        App.instance = this

        this.stage = _options.element

        this.time = new Time()
        this.controls = new Controls()
        //this.sizes = new Sizes()
        this.setConfig()
        this.setScene()
        this.setCamera()
        this.setRenderer()
        this.setResources()
        this.setEnv()




        window.addEventListener('resize', () => {
            this.resize()
        })

        this.update()


    }
    setConfig() {
        this.config = {}

        this.config.pixelRatio = Math.min(Math.max(window.devicePixelRatio, 1), 2)

        const viewport = this.stage.getBoundingClientRect()
        this.config.width = viewport.width
        this.config.height = viewport.height || window.innerHeight


    }
    setScene() {

        this.scene = new THREE.Scene()
    }
    setCamera() {
        this.camera = new Camera()
    }
    setRenderer() {
        this.renderer = new Renderer({ rendererInstance: this.rendererInstance })

        this.stage.appendChild(this.renderer.instance.domElement)

    }

    setResources() {
        // console.log(assets)
        this.resources = new Resources(assets)
    }

    setEnv() {
        this.env = new Env()
    }

    update() {

        this.camera.update()
        this.controls.update()
       

        if (this.env)
            this.env.update()

        if (this.renderer)
            this.renderer.update()

        window.requestAnimationFrame(() => {
            this.update()
        })
    }
    resize() {

        const viewport = this.stage.getBoundingClientRect()
        this.config.width = viewport.width
        this.config.height = viewport.height


        console.log(this.config)

        this.config.pixelRatio = Math.min(Math.max(window.devicePixelRatio, 1), 2)

        if (this.camera)
            this.camera.resize()
        if (this.renderer)
            this.renderer.resize()
        if (this.env)
            this.env.resize()


    }
}