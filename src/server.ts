import { createServer } from 'node:http';
import { createYoga } from 'graphql-yoga';
import { schema } from './schema';
import 'dotenv/config';

const PORT = process.env.PORT || 4000;

const yoga = createYoga({ schema });

const server = createServer(yoga);

server.listen(PORT, () => {
  console.info(`Server is running on port: ${PORT}`);
});
