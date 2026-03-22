FROM node:20-alpine

# Set working directory
WORKDIR /app

# Install required tools
RUN apk update && apk add --no-cache jq openssl bash

# Copy dependency files first (better cache usage)
COPY package.json yarn.lock ./

# Install dependencies
RUN yarn install --frozen-lockfile

# Copy the rest of the application
COPY . .

# Build the app (optional if running in prod mode)
RUN yarn build authentication

# Expose NestJS port
EXPOSE 4001

# Add post-deploy script
CMD ["node", "dist/apps/authentication/main"]
