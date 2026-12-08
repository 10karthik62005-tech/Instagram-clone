import { JSONServer } from 'json-server';

const server = JSONServer.create();

server.use(JSONServer.defaults());

server.use(JSONServer.router('db/db.json'));

server.listen(process.env.PORT || 3000, () => {
    console.log('JSON Server is running');
});