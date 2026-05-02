// Global audio instance for classical music
export const globalAudio = typeof Audio !== 'undefined' ? new Audio('https://cdn.pixabay.com/download/audio/2022/01/18/audio_d0a13f69d2.mp3?filename=beethoven-moonlight-sonata-1st-movement-114-9983.mp3') : null;
if (globalAudio) {
  globalAudio.loop = true;
}
