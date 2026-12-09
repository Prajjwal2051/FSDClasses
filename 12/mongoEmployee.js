const {MongoClient}= require("mongodb")
const fs = require("fs")

const url = "mongodb://127.0.0.1:27017"
const client = new MongoClient(url);

async function run() {
    try {
        // first ji we need to read from the json file
        const employees= JSON.parse(fs.readFileSync("employee.json",'utf8'))

        // now we will create the clinet connection and db and collection
        await client.connect();
        const db= client.db("companyDB")
        const collection= db.collection("employees")
        await collection.insertMany(employees)
        console.log("Records are insrted into the companyDB")

        //3 now we need to update the emp filed
        await collection.updateOne(
            {empId:101},
            {$set:{
                designation:"Senior SWE"
            }}
        )
        console.log("updated the designation of the Emp101")

        // now we will reterive the data from the db and all it in the file
        const updatedRecords =await collection.find({}).toArray();
        fs.writeFileSync("updated_employess.json",JSON.stringify(updatedRecords,null,2))

        // now a final confirmation msg
        console.log("expport porocess has been done !!!")




    } catch (error) {
        console.log("error: ",error)

    }finally{
        await client.close();
    }
}