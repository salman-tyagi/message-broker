import amqp from 'amqplib';

const queue = 'taskQueue';

async function worker() {
  const connection = await amqp.connect('amqp://localhost:1100');
  const channel = await connection.createChannel();

  channel.assertQueue(queue, {
    durable: true,
    arguments: { 'x-queue-type': 'quorum' },
  });

  channel.consume(
    queue,
    message => {
      const seconds = message.content.toString().split('.').length - 1;

      console.log('Message Received:', message.content.toString());

      setTimeout(() => {
        console.log('Done');
        channel.ack(message);
      }, seconds * 1000);
    },
    { noAck: false },
  );
}

worker();
