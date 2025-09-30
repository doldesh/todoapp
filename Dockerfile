# Use an official node.js runtime as a parent image
FROM node:22-alpine

# Set the working directory in the container
WORKDIR /app

# Copy the package.json and package-lock.json in to the container
COPY package*.json .

# Install all necessary dependencies 
RUN npm install

# Copy the rest of the application code (first period is current file, second is directory)
COPY . .

# Expose the port that the app runs on
EXPOSE 3000

# Define the command to run your application
CMD ["node", "./src/server.js"]