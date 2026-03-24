import { ApolloServer } from "apollo-server";
import { resolvers } from "./resolvers/resolvers";
import { formTypeDefs } from "./schema/form.schema";
import { responseTypeDefs } from "./schema/response.schema";

const server = new ApolloServer({
  typeDefs: [formTypeDefs, responseTypeDefs],
  resolvers,
});

server.listen({ port: 4000 }).then(({ url }) => {
  console.log(`🚀 Server ready at ${url}`);
});
