import amqp from 'amqplib';

async function main() {
  const connection = await amqp.connect('amqp://localhost:5672');

  const channel = await connection.createChannel();

  const exchange = 'logs';

  await channel.assertExchange(exchange, 'fanout', {
    durable: false,
  });

  channel.publish(exchange, '', Buffer.from(JSON.stringify({ age: 5 })));

  console.log('Event sent successfully to the Message Queue');

  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

main();
