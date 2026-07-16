import amqp from 'amqplib';

const args = process.argv.slice(2);

async function main() {
  const connection = await amqp.connect('amqp://localhost:5672');
  const channel = await connection.createChannel();

  const exchange = 'direct-logs';
  const message = args.slice(1).join(' ');
  const severity = args.at(0);

  await channel.assertExchange(exchange, 'direct', {
    durable: false,
  });

  channel.publish(exchange, severity, Buffer.from(message));

  console.log('Event Sent:', severity, message);

  setTimeout(() => {
    connection.close();
    process.exit(0);
  }, 500);
}

main();
