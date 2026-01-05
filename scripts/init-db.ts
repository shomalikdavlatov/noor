import { initDatabase, seedDatabase } from '../lib/db/seed';

console.log('Initializing Noor database...');

try {
  initDatabase();
  seedDatabase();
  console.log('✓ Database initialized and seeded successfully!');
} catch (error) {
  console.error('✗ Database initialization failed:', error);
  process.exit(1);
}
