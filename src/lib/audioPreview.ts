/**
 * Client-side 16-bit stereo PCM WAV synthesizer.
 * Creates an in-browser ambient chord preview Blob URL seeded by track metadata
 * so HTML5 <audio> playback, scrubbing, volume controls, and Web Audio API
 * AnalyserNode FFT visualization run cleanly without any backend server.
 */
export function createTrackAudioPreviewUrl(
  seedText: string,
  durationSeconds = 24
): string {
  const sampleRate = 22050;
  const numChannels = 2;
  const bitsPerSample = 16;
  const totalSamples = sampleRate * durationSeconds;
  const dataSize = totalSamples * numChannels * (bitsPerSample / 8);
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeStr = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * (bitsPerSample / 8), true);
  view.setUint16(32, numChannels * (bitsPerSample / 8), true);
  view.setUint16(34, bitsPerSample, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const rootOffsets = [0, 2, 4, 5, 7, 9];
  const rootMidi = 48 + rootOffsets[Math.abs(hash) % rootOffsets.length];
  const chordProgressions = [
    [0, 4, 7, 11],
    [-3, 0, 4, 7],
    [5, 9, 12, 16],
    [2, 5, 9, 12],
  ];

  const barSec = 3.0;
  let offset = 44;
  for (let i = 0; i < totalSamples; i++) {
    const t = i / sampleRate;
    const chordIdx = Math.floor(t / barSec) % chordProgressions.length;
    const barPos = (t % barSec) / barSec;
    const env =
      Math.min(1, barPos / 0.08) *
      Math.max(0.15, 1 - Math.max(0, barPos - 0.1) * 0.72);

    const chord = chordProgressions[chordIdx];
    let left = 0;
    let right = 0;

    for (let n = 0; n < chord.length; n++) {
      const midi = rootMidi + chord[n];
      const freq = 440 * Math.pow(2, (midi - 69) / 12);
      const tone =
        Math.sin(2 * Math.PI * freq * t) * 0.65 +
        Math.sin(2 * Math.PI * freq * 2 * t) * 0.2 +
        Math.sin(2 * Math.PI * freq * 3 * t) * 0.08;
      const pan = n % 2 === 0 ? 0.6 : 0.4;
      left += tone * pan;
      right += tone * (1 - pan);
    }

    const bassFreq = 440 * Math.pow(2, (rootMidi - 12 - 69) / 12);
    const beatPulse = Math.exp(-((t % 0.75) * 6.5));
    const bass = Math.sin(2 * Math.PI * bassFreq * t) * beatPulse * 0.45;
    const edgeFade = Math.min(1, t / 0.15, (durationSeconds - t) / 0.15);

    const lSample = Math.max(-0.92, Math.min(0.92, (left * 0.22 * env + bass) * edgeFade));
    const rSample = Math.max(-0.92, Math.min(0.92, (right * 0.22 * env + bass) * edgeFade));

    view.setInt16(offset, Math.round(lSample * 32767), true);
    view.setInt16(offset + 2, Math.round(rSample * 32767), true);
    offset += 4;
  }

  const blob = new Blob([buffer], { type: "audio/wav" });
  return URL.createObjectURL(blob);
}
