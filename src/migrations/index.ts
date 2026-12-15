import * as migration_20261215_155947_initial from './20261215_155947_initial';
import * as migration_20261215_161211_block_artwork from './20261215_161211_block_artwork';


export const migrations = [
  {
    up: migration_20261215_155947_initial.up,
    down: migration_20261215_155947_initial.down,
    name: '20261215_155947_initial',
  },
  {
    up: migration_20261215_161211_block_artwork.up,
    down: migration_20261215_161211_block_artwork.down,
    name: '20261215_161211_block_artwork'
  },
];
