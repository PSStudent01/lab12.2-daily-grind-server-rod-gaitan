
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
app.get('/api/fun-fact', async (req, res) => { //the 'app' object being used to define the route for the 'fun fact' API.
  try{
     const response = await axios.get('https://uselessfacts.jsph.pl/api/v2/facts/random') // 3a) Fetching from the external API
                                                                                          // - 'axios' = the axios library in the form of an object
                                                                                          // - 'get()' = method call that tells axios to make teh GET request to fetch data
                                                                                          // - 'https://uselessfacts.jsph.pl/api/v2/facts/random' - APi endpoint making the request to
                                                                                          // -  'await' = since fetching from an external API takes time, 'async/await' tells your server to wait for the response before moving on
                                                                                          // - 'response' =  the object returned from the 'axios.get()' call.
                                                                                          // says "hey go to this URL, fetch some data, wait for it to come back, and store the result in response.""
      
      //res.json(response.data); // sending the entire object back to the client.
      
      const fact = response.data.text   // 3b) axios stores the API response in '.data', and we're only extracting the 'text' field from '.data' object
                                        // - 'response' =  the object returned from the 'axios.get()' call.
                                        // - 'data'  = contains the actual data returned from the API  
                                        // - .text = coverts the data into a text string  
                                        // says "hey from the 'response', grab the data, and from that data grab the text, and store it in fact." 
      
      res.json({ fact: fact });  // 3c) Sends the data back / Responds back to the 'client' (browser) in json format, rather tha in html format  
                                  // - 'res' = the response object that represents the 'HTTP response' back to the client/browser
                                  // - '.json()' =  method applied to 'res' object that sends a JSON formatted response back to the client
                                  // - '{ fact: fact }' = the object being sent back, where...
                                  // - 'fact' (left) = the property name in the JSON response, aka the 'key'
                                  // - 'fact' (right) = the variable holding the 'fact' string that came from the API
                                  // says "hey, send a JSON response back to the client with a property called 'fact' containing the 'fact string'."

  } catch{ // if anything goes wrong (external API is down, network error etc.) this block handles it gracefully instead of crashing the server.
       // 3d) Error handling.
       res.status(500).json({ error: 'Could not fetch fun fact' }); // - 'res' = 'res' object that represents response back to the client/browser (not HTTP itc)
                                                                    // - '.status(500' = sets the HTTP status code to 500. See list of most common codes below
                                                                    // - 'json()' = method applied to 'res' that sends a 'JSON' formatted response back to the client.
                                                                    // - '{ error: 'Could not fetch fun fact' }' — the object being sent back client, where:
                                                                    // - 'error' — the key name
                                                                    // - 'Could not fetch fun fact' — error message to communicate to client/server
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
#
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

#
- app.use() — the 'app' object being used to add middleware. Not in this case

#
HTTP status codes 
200 OK - success
201 Created - something was created
400 Bad Request - client sent something wrong
404 Not Found - resource doesn't exist
500 Internal Server Error - something broke on the server

#
res.anything() — the res (response) object always sends data to the client/browser
console.log() — that's what prints to the server terminal

#
- you must start server whenever you make a change that involves sending dat aback to teh client
*/

