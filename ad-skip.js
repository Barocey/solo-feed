// Video ads: muted, jumped to the end, and Skip pressed when it appears.
let saved = null; // the viewer's own mute and speed, put back when the ad ends

setInterval(() => {
  const player = document.querySelector('#movie_player');
  const video = player?.querySelector('video');
  if (!video) return;

  if (player.classList.contains('ad-showing')) {
    saved ??= { muted: video.muted, rate: video.playbackRate };
    video.muted = true;
    video.playbackRate = 16;
    if (Number.isFinite(video.duration)) video.currentTime = video.duration;
    document.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button, .ytp-ad-skip-button-modern')?.click();
  } else if (saved) {
    video.muted = saved.muted;
    video.playbackRate = saved.rate;
    saved = null;
  }
}, 250);
