import App from './App'

export default class Fish{
    constructor(_options){
        this.app = new App()
        this.config = this.app.config
        this.scene = this.app.scene
        this.resources = this.app.resources
        this.setup()
    }
    setup(){
        this.resources.on('groupEnd',(_group)=>{
            if(_group.name === 'world')
            this.setObject()
        })
    }
    setObject(){
        this.fish= this.resources.items.fish
        this.fish.scale.multiplyScalar(0.021)
        this.scene.add(this.fish)
    }
}