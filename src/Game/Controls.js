import EventEmitter from "events";
import App from './App'

export default class Controls {

    constructor() {
        this.app = new App()
        this.events = new EventEmitter()
        this.setKeys()


    }
    setKeys() {

        this.keys = {
            map: [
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
            ],
            down: {}
        };



        window.addEventListener('keydown', (code) => {
            const { key } = event;
            this.keys.down[key] = true
            // console.log(code.key)
        })
        window.addEventListener('keyup', (code => {
            // console.log('up',code.key)
            const { key } = event;
            this.keys.down[key] = false
        }))
    }
    update() {

    }
}