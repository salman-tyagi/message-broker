import amqp from 'amqplib';

const queue = 'taskQueue';
const message = process.argv.slice(2).join(' ') || 'Hello World...';

async function newTask() {
  const connection = await amqp.connect('amqp://localhost:1100');
  const channel = await connection.createChannel();

  channel.assertQueue(queue, {
    durable: true,
    arguments: { 'x-queue-type': 'quorum' },
  });

  channel.sendToQueue(queue, Buffer.from(message), { persistent: true });

  console.log('Sent:', message);

  setTimeout(function () {
    connection.close();
    process.exit(0);
  }, 500);
}

newTask();
