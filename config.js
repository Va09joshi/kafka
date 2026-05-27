require('dotenv').config();

const brokers = (process.env.KAFKA_BROKERS || 'localhost:9092')
  .split(',')
  .map((broker) => broker.trim())
  .filter(Boolean);

module.exports = {
  brokers,
  clientId: process.env.KAFKA_CLIENT_ID || 'kafka-app',
  consumerGroupId: process.env.KAFKA_GROUP_ID || 'consumer-group',
  topic: process.env.KAFKA_TOPIC || 'user-events',
};