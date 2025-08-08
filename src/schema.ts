import { createSchema } from 'graphql-yoga';

type Message = {
  id: string;
  user: string;
  content: string;
};

const messages: Message[] = [];

export const schema = createSchema({
  typeDefs: /* GraphQL */ `
    type Message {
      id: ID!
      user: String!
      content: String!
    }

    type Query {
      messages: [Message!]
    }

    type Mutation {
      postMessage(user: String!, content: String!): ID!
    }
  `,
  resolvers: {
    Query: {
      messages: (): Message[] => messages,
    },
    Mutation: {
      postMessage: (_: unknown, { user, content }: { user: string; content: string }): string => {
        const id = messages.length.toString();
        // ...existing code...
  },
});
