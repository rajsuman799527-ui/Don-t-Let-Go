/* Optional: network settings for multiplayer. Leave as it is to use free STUN servers only.
   Some networks (many mobile-data connections) block direct peer-to-peer. If two tablets cannot connect,
   add a TURN server here (free tier: https://www.metered.ca/tools/openrelay/ or https://www.metered.ca/stun-turn).
   Remove the // in front of the block and put YOUR values: */
// window.HC_ICE = [
//   { urls: 'stun:stun.l.google.com:19302' },
//   { urls: 'turn:YOUR-TURN-HOST:80',  username: 'YOUR-USERNAME', credential: 'YOUR-PASSWORD' },
//   { urls: 'turn:YOUR-TURN-HOST:443?transport=tcp', username: 'YOUR-USERNAME', credential: 'YOUR-PASSWORD' }
// ];
