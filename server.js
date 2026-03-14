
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

// 3)
app.get('/api/fun-fact', async (req, res) => { //the 'app' object being used to define the route for the fun fact API
  try{
     const response = await axios.get('https://uselessfacts.jsph.pl/api/v2/facts/random') // 3a) Fetching from the external API
                                                                                          // - 'axios' = the axios library in the form of an object
                                                                                          // - 'get()' = method call that tells axios to make teh GET request to fetch data
                                                                                          // - 'https://uselessfacts.jsph.pl/api/v2/facts/random' - APi endpoint making the request to
                                                                                          // -  'await' = pauses execution until the request completes and the data comes back, since network requests take time
                                                                                          // - 'response' =  the object returned from the 'axios.get()' call.
                                                                                          // says "hey go to this URL, fetch some data, wait for it to come back, and store the result in response.""
      const fact = response.data.text   // 3b) Extracts only the string from the 'response'
                                        // - 'response' =  the object returned from the 'axios.get()' call.
                                        // - 'data'  = contains the actual data returned from the API  
                                        // - .text = coverts the data into a text string  
                                        // says "hey from the 'response', grab the data, and from that data grab the text, and store it in fact." 
      
      res.json({ fact: fact });  // 3c) Sends the data back to the 'client' in json format

  } catch{



  }
 

}
)



// )
const PORT = 3000 // Defining the port on which requests will be listened to

//  )
app.listen(PORT, () => {  //the 'app' object being used to start the server on port 3000
  console.log(`Server is running on port ${PORT}`); //server message when server is running successfully
});



/*
3b)
For example, the API might return something like:
json
{
  "data": {
    "text": "My name is Hulk.",
    "age": "infiniti",
    "language": "hulkranian"
  }
}
So 'response.data.text' would give you just "My name is Hulk."
*/
