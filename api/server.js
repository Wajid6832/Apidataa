const jsonServer = require('json-server');
const cors = require('cors');
const server = jsonServer.create();
const router = jsonServer.router('db.json');
const middlewares = jsonServer.defaults();

// CORS enable karna lazmi hai
server.use(cors());
server.use(middlewares);
server.use(router);

// Render automatically PORT assign karta hai
const port = process.env.PORT || 3001;

server.listen(port, () => {
  console.log('JSON Server is running on port ' + port);
});