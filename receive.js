import amqp from 'amqplib';

const queue = 'hello';

async function receive() {
  const connection = await amqp.connect('amqp://localhost:1100');
  const channel = await connection.createChannel();

  await channel.assertQueue(queue, {
    durable: true,
    arguments: { 'x-queue-type': 'quorum' },
  });

  channel.consume(
    queue,
    function (message) {
      console.log('Received:', message.content.toString());
    },
    { noAck: true },
  );
}

receive();
