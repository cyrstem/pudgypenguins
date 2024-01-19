import EventEmitter from "events";
import App from './App'

export default class Controls {

    constructor() {
        this.app = new App()
        this.events = new EventEmitter()
        this.setKeys()


    }
    setKeys() {
        this.keys = {}

        this.keys.map = [
            {
                codes: ['ArrowUp'],
                name: 'forward'
            },
            {
                codes: ['ArrowRight'],
                name: 'right'
            },
            {
                codes: ['ArrowLeft'],
                name: 'left'
            },
            {
                codes: ['ArrowDown'],
                name: 'down'
            },
            {
                codes: [' '],
                name: 'space'
            }


        ]

        this.keys.down ={}

        window.addEventListener('keydown', (code)=>{
           // console.log(code.key)
        })
    }
    update(){

    }
}