const { PrismaClient } = require('./generated/client')
const bcrypt = require('bcrypt')

const prisma = new PrismaClient()

async function main() {
  // Example function to create a user
  async function createUser(name, email, password, role) {
    const hashedPassword = await bcrypt.hash(password, 10)
    return prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role,
      },
    })
  }

  // Example function to find a user by email
  async function findUserByEmail(email) {
    return prisma.user.findUnique({
      where: { email },
    })
  }

  // Example function to verify password
  async function verifyPassword(plainPassword, hashedPassword) {
    return bcrypt.compare(plainPassword, hashedPassword)
  }

  // Export these functions so they can be used by other parts of the application
  return {
    createUser,
    findUserByEmail,
    verifyPassword,
  }
}

module.exports = main()

