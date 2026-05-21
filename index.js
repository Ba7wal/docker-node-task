const express = require('express');   
const PORT = 5000;
const app = express();

app.get('/',(req,res) => res.send('<h1>Welcome to OpenSource Task<h/1>'));
app.listen(PORT, () => {
  console.log(`app is up and running on port: ${PORT}`);
})
app.listen(PORT, () => {console.log('Task OpenSource Final')});
