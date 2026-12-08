const readline = require("readline")
const fs = require("fs")

// now jii we will create the interface
const rl =readline.createInterface({
    input:process.stdin,
    output:process.stdout
})

rl.question("enter the text to save to the file: ", (input)=>{
    fs.writeFile("output.txt", input, (err)=>{
        if(err) throw err;
        console.log("your datra has been saved to the file")
        rl.close()
    })  
})