const { Kafka } = require("kafkajs");
const { brokers, clientId, topic } = require("../config");

const kafka = new Kafka({
  clientId,
  brokers,
});

const producer = kafka.producer();

async function run() {
  await producer.connect();

  await producer.send({
    topic,
    messages: [
      {
        value: JSON.stringify({
          name: "Vaibhav",
          event: "User Registered",
        }),
      },
    ],
  });

  console.log("Message Sent");
}

run();