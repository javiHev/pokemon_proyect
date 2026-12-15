/**
 * Note: When using the Node.JS APIs, the config file
 * doesn't apply. Instead, pass options directly to the APIs.
 *
 * All configuration options: https://remotion.dev/docs/config
 */

import { Config } from "@remotion/cli/config";

Config.setRspack(true);
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setDefaultPremountInSeconds(2);
// En este entorno, con varios fotogramas a la vez, Chromium a veces captura la
// pantalla del móvil sin pintar (destellos negros). Un solo hilo y ANGLE lo evitan.
Config.setConcurrency(1);
Config.setChromiumOpenGlRenderer("angle");
