// The script-tag build: registers every element and loads the catalogue as soon as the file runs.
import * as api from './index.js';
api.usePresets(api.presets);
api.define();
export * from './index.js';
