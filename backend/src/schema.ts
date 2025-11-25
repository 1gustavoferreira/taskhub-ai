// backend/src/schema.ts
import { gql } from 'apollo-server'

export const typeDefs = gql`
  scalar Date

  type User {
    id: ID!
    name: String!
    email: String!
    provider: String!
    createdAt: Date
  }

  enum TaskStatus {
      TODO
      IN_PROGRESS
      DONE
  }

  enum TaskPriority {
      LOW
      MEDIUM
      HIGH
  }


  type Task {
    id: ID!
    title: String!
    description: String
    status: TaskStatus!
    priority: TaskPriority!
    tags: [String!]!
    userId: ID!
    createdAt: Date
  }

  type Query {
    users: [User!]!
    tasks(userId: ID!): [Task!]!
    task(id: ID!): Task
  }

  input CreateTaskInput {
      title: String!
      description: String
      status: TaskStatus = TODO
      priority: TaskPriority = MEDIUM
      tags: [String!] = []
      userId: ID!
  }


  input UpdateTaskInput {
    title: String
    description: String
    status: TaskStatus
    priority: TaskPriority
    tags: [String!]
  }

  type Mutation {
    createTask(input: CreateTaskInput!): Task!
    updateTask(id: ID!, input: UpdateTaskInput!): Task!
    deleteTask(id: ID!): Boolean!

    createUser(name: String!, email: String!, provider: String!): User!
  }
`
