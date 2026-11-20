import { app } from './app';
import { connectRedis } from './service/redis';

(async () => {
  try {
    const port = 4000;
    const hostname = 'localhost';
    await connectRedis();
    app.listen(port, hostname, () => {
      console.log(`API listening on port ${port}`);
    });
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
})();
