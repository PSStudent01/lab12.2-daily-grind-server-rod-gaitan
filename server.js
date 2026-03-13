
//CREATING THE EXPRESS SERVER
// 1)
const express = require('express'); //Importing express library from the Express package (installed via npm)
const axios = require('axios'); // Imnporting the axios library from Axios package (installed via npm)

// 2)
const app = express() // Creating an Express application instance
                      // 'express()' = calls the 'express' function (imported in step 1) to create a new 'Express application instance/object' and stores it in the 'app' variable.
                      // the 'app' object = what could be considered the core of the server as together with other methods shapes the server.
                      // synonyms:
                      // - express = blueprint = class
                      // - app = object = class_instance

















// )
const PORT = 3000 // Defining the port on which requests will be listened to

//  )
app.listen(PORT, () => {  //the 'app' object being used to start the server on port 3000
  console.log(`Server is running on port ${PORT}`); //server message when server is running
});





