const fs=require("fs")

function writeToFile(filename, data){
    fs.writeFileSync(filename,data);
    console.log("Written!!!")
}

function appendToFile(filename, data){
    fs.appendFileSync(filename, data)
    console.log("Appended to file!!!")
}

function readFromFile(filename){
    const content = fs.readFileSync(filename, "utf8")
    console.log(`content of the file is ${content}`)
}

module.exports={
    readFromFile,
    writeToFile,
    appendToFile
}