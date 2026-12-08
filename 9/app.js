const fileOps= require("./fileOperations")
const file="sample.txt"

fileOps.writeToFile(file,"Hello :)")
fileOps.appendToFile(file,"appending second line")
fileOps.readFromFile(file)

