# Kafka Sample Project

A small Node.js project that demonstrates a Kafka producer and consumer using [KafkaJS](https://kafka.js.org/) and Docker Compose.

## What is included

- A Kafka broker and Zookeeper definition in Docker Compose.
- A producer that sends a sample user event.
- A consumer that listens for the same topic and prints incoming messages.
- Simple npm scripts for running the project.

## Project Structure

- `producer/producer.js` - sends a sample message to Kafka.
- `consumer/consumer.js` - reads messages from Kafka.
- `docker-compose.yml` - local Kafka and Zookeeper services.
- `.env.example` - example configuration values.

## Prerequisites

- Node.js 18 or newer
- Docker Desktop
- Docker Compose

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a local environment file:

```bash
copy .env.example .env
```

3. Start Kafka:

```bash
npm run docker:up
```

4. Run the consumer in one terminal:

```bash
npm run consumer
```

5. Run the producer in another terminal:

```bash
npm run producer
```

## Expected Flow

1. Kafka starts on `localhost:9092`.
2. The consumer subscribes to the `user-events` topic.
3. The producer sends a JSON message to the same topic.
4. The consumer prints the received event.

## Troubleshooting

- If Docker cannot pull images, check your DNS, proxy, or Docker Desktop network settings.
- If the consumer starts before Kafka is ready, wait a few seconds and try again.
- If you change the topic name, update both the producer and consumer.

## Next Improvements

- Move Kafka settings into environment variables.
- Add graceful shutdown handling for the consumer and producer.
- Add a shared config module so both scripts use the same topic and broker list.