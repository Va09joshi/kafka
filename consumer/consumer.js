
const { Kafka } = require('kafkajs');
const { brokers, clientId, consumerGroupId, topic } = require('../config');

const kafka = new Kafka({
    clientId,
    brokers,
});

const consumer = kafka.consumer({groupId: consumerGroupId});

async function run() {
    await consumer.connect();
    
    await consumer.subscribe({topic, fromBeginning: true});

    consumer.run({
        eachMessage : async({message}) =>
            {
                console.log(`Received message: ${message.value.toString()}`);
            }
    });
}

run();