const EventEmitter = require("events")
const emitter = new EventEmitter()

// now we will make a function named the event listener
function greetHandler(name){
    console.log(`Hello, ${name}! Event triggered.`)
}

emitter.on("greet",greetHandler)
emitter.emit("greet", "prajjwal")

emitter.off("greet", greetHandler)
console.log("listener removed")

emitter.emit("greet","Prajjwal")

