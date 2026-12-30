const express=require('express'),app=require('./api/index.js');
app.use(express.static(__dirname+'/public'));
app.listen(3000,()=>console.log('Buka http://localhost:3000'));
