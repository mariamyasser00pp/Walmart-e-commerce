/* eslint-disable */ 
import NextAuth from "next-auth"

declare module "next-auth" {
  interface Session {
    user: {
      name: string
      email: string
      role: string
    }
    accessToken: string
    id: string
  }

  interface User {
    id: string
    name: string
    email: string
    role: string
    token: string
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    user: {
      name: string
      email: string
      role: string
    }
    accessToken: string
    id: string
  }
}
