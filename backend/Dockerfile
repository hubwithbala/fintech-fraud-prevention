# Use Node.js for Express backend
FROM node:18-alpine

# Set the working directory
WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm install

# Copy the rest of the backend code (including Prisma schema)
COPY . .

# Generate the Prisma Client so it can talk to PostgreSQL
RUN npx prisma generate

# Expose the port Express runs on
EXPOSE 5000

# Start the Node.js server
CMD ["npm", "start"]