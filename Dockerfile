# Use official Node.js base image
FROM node:18

# Set working directory inside container
WORKDIR /app

# Copy all files into container
COPY . .

# Install dependencies
RUN npm install

# Expose port 3000
EXPOSE 3000

# Start the app
CMD ["node", "index.js"]
