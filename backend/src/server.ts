import { createApp } from './app';
import { ENV } from './config/env';

const app = createApp();

app.listen(ENV.PORT, () => {
  console.log(`========================================`);
  console.log(`🏋️ Gym Management API Server Started!`);
  console.log(`🚀 URL: http://localhost:${ENV.PORT}/api`);
  console.log(`🩺 Health: http://localhost:${ENV.PORT}/api/health`);
  console.log(`========================================`);
});
