import amqp from 'amqplib';

async function main() {
  const connection = await amqp.connect('amqp://localhost:5672');

  const channel = await connection.createChannel();

  const exchange = 'logs';

  await channel.assertExchange(exchange, 'fanout', {
    durable: false,
  });

  const q = await channel.assertQueue('', {
    exclusive: true,
  });

  await channel.bindQueue(q.queue, exchange, '');

  channel.consume(
    q.queue,
    msg => {
      if (!msg) return;

      console.log('Consumed message from Message Queue:', msg.content.toString());
      channel.ack(msg);
    },
    { noAck: false },
  );
}

main();
