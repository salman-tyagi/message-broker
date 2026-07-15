import amqp from 'amqplib';

const queue = 'hello';
const message = 'Hello World!';

async function send() {
  const connection = await amqp.connect('amqp://localhost:1100');
  const channel = await connection.createChannel();

  await channel.assertQueue(queue, {
    durable: true,
    arguments: { 'x-queue-type': 'quorum' },
  });

  channel.sendToQueue(queue, Buffer.from(message));

  console.log('Sent:', message);
}

send();
