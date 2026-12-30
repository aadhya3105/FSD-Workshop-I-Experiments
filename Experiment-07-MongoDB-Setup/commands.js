
// Select database
//use studentDB

// Create students collection
db.createCollection("students")

// Insert student document
db.students.insertOne({
    rollNo: "ELCE001",
    name: "Aadhya Bhardwaj",
    age: 19,
    branch: "ELCE"
})

// Display all students
db.students.find()

// Display collections
//show collections
