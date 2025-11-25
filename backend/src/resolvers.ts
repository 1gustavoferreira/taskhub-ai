// backend/src/resolvers.ts
import User from '../models/User'
import Task from '../models/Task'

export const resolvers = {
  Query: {
    users: async () => {
      return User.find().lean()
    },
    tasks: async (_: unknown, args: { userId: string }) => {
      return Task.find({ userId: args.userId }).lean()
    },
    task: async (_: unknown, args: { id: string }) => {
      return Task.findById(args.id).lean()
    },
  },

  Mutation: {
    createUser: async (_: unknown, args: { name: string; email: string; provider: string }) => {
      const existing = await User.findOne({ email: args.email })
      if (existing) return existing
      const user = await User.create({
        name: args.name,
        email: args.email,
        provider: args.provider,
      })
      return user
    },

    createTask: async (
      _: unknown,
      args: {
        input: {
          title: string
          description?: string
          status: 'todo' | 'in-progress' | 'done'
          priority: 'low' | 'medium' | 'high'
          tags: string[]
          userId: string
        }
      }
    ) => {
      const task = await Task.create({ ...args.input })
      return task
    },

    updateTask: async (
      _: unknown,
      args: {
        id: string
        input: {
          title?: string
          description?: string
          status?: 'todo' | 'in-progress' | 'done'
          priority?: 'low' | 'medium' | 'high'
          tags?: string[]
        }
      }
    ) => {
      const task = await Task.findByIdAndUpdate(args.id, args.input, { new: true })
      return task
    },

    deleteTask: async (_: unknown, args: { id: string }) => {
      const res = await Task.findByIdAndDelete(args.id)
      return !!res
    },
  },
}
