import { configType, SetConfigType } from './public/types';
import { Logger } from './utils/logger';

let chate2eeConfig: configType = {
    settings: {
        disableLog: false // true - Disable Logs; false - Enable Logs
    },
    baseUrl: 'http://localhost:3001',
};

export const setConfig: SetConfigType = (config) => {
    const logger = new Logger('Config').withInvocationId();
    // Config can include TURN credentials; never print values supplied by apps.
    logger.log(`Overriding config`);
    chate2eeConfig = { ...chate2eeConfig, ...config }
}

export const configContext = (): configType => chate2eeConfig;
