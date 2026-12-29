/**
 * Client-side HD (720x1280 9:16 vertical) video exporter for WhatsApp / Status sharing.
 * Draws all 7 cinematic scenes onto an offscreen HTML5 Canvas synchronized with our
 * Web Audio API temple bell + Tanpura + Bansuri soundtrack via MediaRecorder.
 */

import { InvitationData } from '../types/invitation';
import { indianAudio } from './audioEngine';

export const TOTAL_VIDEO_SECONDS = 42;

export const SCENE_STARTS = [0, 5.5, 11.5, 17.5, 24.5, 31.0, 36.5];

const W = 720;
const H = 1280;

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function easeOutCubic(t: number): number {
  const clamped = Math.max(0, Math.min(1, t));
  return 1 - Math.pow(1 - clamped, 3);
}

function drawWrappedText(
  ctx: CanvasRenderingContext2D,
  text: string,
  cx: number,
  startY: number,
  maxWidth: number,
  lineHeight: number
): number {
  const words = text.split(' ');
  let line = '';
  let y = startY;
  for (let i = 0; i < words.length; i += 1) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, cx, y);
      line = words[i];
      y += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) {
    ctx.fillText(line, cx, y);
    y += lineHeight;
  }
  return y;
}

function drawCoverKenBurns(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  progress: number,
  zoomFrom = 1.04,
  zoomTo = 1.16
): void {
  const scale = zoomFrom + (zoomTo - zoomFrom) * progress;
  const imgRatio = img.width / img.height;
  const canvasRatio = W / H;
  let drawW = W;
  let drawH = H;
  if (imgRatio > canvasRatio) {
    drawH = H * scale;
    drawW = drawH * imgRatio;
  } else {
    drawW = W * scale;
    drawH = drawW / imgRatio;
  }
  const dx = (W - drawW) / 2;
  const dy = (H - drawH) / 2 - progress * 14;
  ctx.drawImage(img, dx, dy, drawW, drawH);
}

function drawGoldFrame(ctx: CanvasRenderingContext2D, alpha = 1): void {
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = 'rgba(233, 207, 139, 0.52)';
  ctx.lineWidth = 2;
  ctx.strokeRect(24, 24, W - 48, H - 48);
  ctx.strokeStyle = 'rgba(233, 207, 139, 0.25)';
  ctx.lineWidth = 1;
  ctx.strokeRect(34, 34, W - 68, H - 68);

  // Corner diamonds
  const pts = [
    [24, 24],
    [W - 24, 24],
    [24, H - 24],
    [W - 24, H - 24],
  ];
  ctx.fillStyle = '#E9CF8B';
  pts.forEach(([x, y]) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(Math.PI / 4);
    ctx.fillRect(-5, -5, 10, 10);
    ctx.restore();
  });
  ctx.restore();
}

function drawGaneshaSymbol(ctx: CanvasRenderingContext2D, cx: number, cy: number, scale: number): void {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.translate(-60, -70);
  ctx.strokeStyle = '#F3DF9E';
  ctx.fillStyle = '#F3DF9E';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';

  // Crown
  ctx.beginPath();
  ctx.moveTo(52, 24);
  ctx.bezierCurveTo(55, 15, 65, 15, 68, 24);
  ctx.moveTo(45, 31);
  ctx.bezierCurveTo(50, 25, 70, 25, 75, 31);
  ctx.moveTo(42, 38);
  ctx.bezierCurveTo(48, 33, 72, 33, 78, 38);
  ctx.stroke();

  // Tilak & dot
  ctx.beginPath();
  ctx.arc(60, 14, 2.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(56, 44);
  ctx.bezierCurveTo(58, 50, 62, 50, 64, 44);
  ctx.stroke();

  // Ears
  ctx.beginPath();
  ctx.moveTo(42, 46);
  ctx.bezierCurveTo(26, 42, 20, 56, 25, 69);
  ctx.bezierCurveTo(28, 77, 36, 80, 44, 74);
  ctx.moveTo(78, 46);
  ctx.bezierCurveTo(94, 42, 100, 56, 95, 69);
  ctx.bezierCurveTo(92, 77, 84, 80, 76, 74);
  ctx.stroke();

  // Trunk & tusk
  ctx.beginPath();
  ctx.moveTo(56, 58);
  ctx.bezierCurveTo(55, 72, 53, 84, 57, 93);
  ctx.bezierCurveTo(61, 101, 74, 99, 75, 91);
  ctx.bezierCurveTo(76, 85, 70, 83, 67, 87);
  ctx.moveTo(49, 71);
  ctx.bezierCurveTo(45, 73, 45, 77, 48, 79);
  ctx.stroke();

  // Shoulders & lotus base
  ctx.beginPath();
  ctx.moveTo(40, 84);
  ctx.bezierCurveTo(30, 92, 29, 109, 43, 116);
  ctx.bezierCurveTo(51, 120, 69, 120, 77, 116);
  ctx.bezierCurveTo(91, 109, 90, 92, 80, 84);
  ctx.moveTo(34, 123);
  ctx.bezierCurveTo(45, 129, 75, 129, 86, 123);
  ctx.stroke();

  ctx.restore();
}

function drawGoldDivider(ctx: CanvasRenderingContext2D, cx: number, y: number, width = 280): void {
  ctx.save();
  ctx.strokeStyle = '#E9CF8B';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cx - width / 2, y);
  ctx.lineTo(cx - 28, y);
  ctx.moveTo(cx + 28, y);
  ctx.lineTo(cx + width / 2, y);
  ctx.stroke();
  ctx.fillStyle = '#F5E4B2';
  ctx.beginPath();
  ctx.moveTo(cx, y - 9);
  ctx.quadraticCurveTo(cx + 10, y, cx, y + 9);
  ctx.quadraticCurveTo(cx - 10, y, cx, y - 9);
  ctx.fill();
  ctx.restore();
}

function drawParticles(ctx: CanvasRenderingContext2D, time: number): void {
  ctx.save();
  for (let i = 0; i < 22; i += 1) {
    const px = ((i * 89 + Math.sin(time * 0.7 + i) * 44) % W + W) % W;
    const py = (((i * 113) + time * (32 + (i % 5) * 8)) % (H + 80)) - 40;
    const size = 6 + (i % 3) * 4;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(time * (0.4 + (i % 3) * 0.2) + i);
    ctx.fillStyle =
      i % 3 === 0
        ? 'rgba(245, 213, 215, 0.55)'
        : i % 3 === 1
        ? 'rgba(248, 206, 114, 0.6)'
        : 'rgba(255, 240, 194, 0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();
}

function drawMaroonBg(ctx: CanvasRenderingContext2D): void {
  const grad = ctx.createRadialGradient(W / 2, H * 0.36, 40, W / 2, H * 0.45, H * 0.72);
  grad.addColorStop(0, '#782133');
  grad.addColorStop(0.45, '#4A0F1D');
  grad.addColorStop(1, '#26050D');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, W, H);
}

function renderScene(
  ctx: CanvasRenderingContext2D,
  sceneIdx: number,
  localT: number,
  sceneDur: number,
  data: InvitationData,
  imgs: Record<string, HTMLImageElement | null>
): void {
  const p = Math.max(0, Math.min(1, localT / sceneDur));
  const reveal = easeOutCubic(Math.min(1, localT / 1.1));

  if (sceneIdx === 0) {
    // Scene 1: Divine Blessing
    drawMaroonBg(ctx);
    ctx.save();
    ctx.strokeStyle = 'rgba(233, 207, 139, 0.16)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(W / 2, H * 0.44, 210 + p * 22, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = reveal;
    ctx.textAlign = 'center';
    drawGaneshaSymbol(ctx, W / 2, H * 0.37, 1.35);
    ctx.fillStyle = '#E9CF8B';
    ctx.font = '500 20px "Cinzel", Georgia, serif';
    ctx.fillText('॥ శ్రీ గణేశాయ నమః ॥', W / 2, H * 0.49);
    drawGoldDivider(ctx, W / 2, H * 0.53, 240);
    ctx.fillStyle = '#F7E9BC';
    ctx.font = 'italic 46px "Cormorant Garamond", Georgia, serif';
    drawWrappedText(ctx, data.openingBlessing, W / 2, H * 0.6, 560, 58);
    ctx.restore();
  } else if (sceneIdx === 1) {
    // Scene 2: Hero Entrance Reveal
    drawMaroonBg(ctx);
    if (imgs.hero) drawCoverKenBurns(ctx, imgs.hero, p, 1.05, 1.18);
    const v = ctx.createLinearGradient(0, 0, 0, H);
    v.addColorStop(0, 'rgba(38, 6, 14, 0.72)');
    v.addColorStop(0.5, 'rgba(42, 9, 17, 0.48)');
    v.addColorStop(1, 'rgba(34, 6, 13, 0.88)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.globalAlpha = reveal;
    ctx.textAlign = 'center';
    drawGaneshaSymbol(ctx, W / 2, 310, 0.88);
    ctx.fillStyle = '#F5E4B2';
    ctx.font = '600 22px "Cinzel", Georgia, serif';
    ctx.fillText(data.ceremonyTitle.toUpperCase(), W / 2, 415);
    drawGoldDivider(ctx, W / 2, 448, 280);

    const gText = ctx.createLinearGradient(120, 0, 600, 0);
    gText.addColorStop(0, '#D9B55C');
    gText.addColorStop(0.5, '#FFF2C8');
    gText.addColorStop(1, '#CFA545');
    ctx.fillStyle = gText;
    ctx.font = '700 84px "Cormorant Garamond", Georgia, serif';
    drawWrappedText(ctx, data.title, W / 2, 560, 600, 92);

    ctx.fillStyle = '#F7F0E2';
    ctx.font = 'italic 34px "Cormorant Garamond", Georgia, serif';
    drawWrappedText(ctx, data.subtitle, W / 2, 740, 560, 44);

    ctx.fillStyle = 'rgba(233, 207, 139, 0.9)';
    ctx.font = '500 22px "Cinzel", Georgia, serif';
    ctx.fillText(`${data.poojaDisplayDate.toUpperCase()}  ·  HYDERABAD`, W / 2, 920);
    ctx.restore();
  } else if (sceneIdx === 2) {
    // Scene 3: Family & Royal Arch Invitation
    drawMaroonBg(ctx);
    if (imgs.family) {
      ctx.save();
      ctx.globalAlpha = 0.28;
      drawCoverKenBurns(ctx, imgs.family, p, 1.04, 1.14);
      ctx.restore();
    }
    const ov = ctx.createLinearGradient(0, 0, 0, H);
    ov.addColorStop(0, 'rgba(54, 11, 21, 0.88)');
    ov.addColorStop(1, 'rgba(34, 6, 13, 0.94)');
    ctx.fillStyle = ov;
    ctx.fillRect(0, 0, W, H);

    // Arch card
    ctx.save();
    ctx.globalAlpha = reveal;
    ctx.fillStyle = '#FAF6EE';
    ctx.strokeStyle = '#D9BA6D';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(86, 1080);
    ctx.lineTo(86, 460);
    ctx.arc(W / 2, 460, W / 2 - 86, Math.PI, 0, false);
    ctx.lineTo(W - 86, 1080);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#9A7428';
    ctx.font = '600 18px "Cinzel", Georgia, serif';
    ctx.fillText(data.invitedByLabel.toUpperCase(), W / 2, 445);

    ctx.fillStyle = '#5E1626';
    ctx.font = '700 40px "Cinzel", Georgia, serif';
    drawWrappedText(ctx, data.familyNames, W / 2, 520, 480, 52);

    ctx.strokeStyle = '#C69E43';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(220, 625);
    ctx.lineTo(500, 625);
    ctx.stroke();

    ctx.fillStyle = '#3B2821';
    ctx.font = 'italic 33px "Cormorant Garamond", Georgia, serif';
    drawWrappedText(ctx, `“${data.invitationMessage}”`, W / 2, 700, 470, 48);
    ctx.restore();
  } else if (sceneIdx === 3) {
    // Scene 4: Auspicious Timings
    drawMaroonBg(ctx);
    if (imgs.pooja) drawCoverKenBurns(ctx, imgs.pooja, p, 1.04, 1.15);
    ctx.fillStyle = 'rgba(38, 7, 15, 0.78)';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.globalAlpha = reveal;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E9CF8B';
    ctx.font = '600 20px "Cinzel", Georgia, serif';
    ctx.fillText('SAVE THE DATE', W / 2, 230);
    ctx.fillStyle = '#FFF2C8';
    ctx.font = '700 58px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Auspicious Timings', W / 2, 300);
    drawGoldDivider(ctx, W / 2, 340, 280);

    // Pooja card
    ctx.fillStyle = 'rgba(250, 246, 238, 0.94)';
    ctx.strokeStyle = '#D9BA6D';
    ctx.lineWidth = 2.5;
    ctx.fillRect(92, 415, W - 184, 245);
    ctx.strokeRect(92, 415, W - 184, 245);
    ctx.fillStyle = '#9A7428';
    ctx.font = '600 18px "Cinzel", Georgia, serif';
    ctx.fillText('POOJA MUHURTHAM', W / 2, 472);
    ctx.fillStyle = '#5E1626';
    ctx.font = '700 46px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(data.poojaDisplayDate, W / 2, 540);
    ctx.fillStyle = '#3B2821';
    ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${data.poojaDisplayDay} · ${data.poojaDisplayTime}`, W / 2, 602);

    // Lunch card
    ctx.fillStyle = 'rgba(250, 246, 238, 0.94)';
    ctx.fillRect(92, 710, W - 184, 245);
    ctx.strokeRect(92, 710, W - 184, 245);
    ctx.fillStyle = '#9A7428';
    ctx.font = '600 18px "Cinzel", Georgia, serif';
    ctx.fillText('LUNCH & CELEBRATIONS', W / 2, 768);
    ctx.fillStyle = '#5E1626';
    ctx.font = '700 46px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(data.lunchDisplayDate, W / 2, 836);
    ctx.fillStyle = '#3B2821';
    ctx.font = '500 26px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${data.lunchDisplayDay} · ${data.lunchDisplayTime}`, W / 2, 898);
    ctx.restore();
  } else if (sceneIdx === 4) {
    // Scene 5: Ceremony Timeline
    drawMaroonBg(ctx);
    if (imgs.living) drawCoverKenBurns(ctx, imgs.living, p, 1.04, 1.14);
    ctx.fillStyle = 'rgba(38, 7, 15, 0.8)';
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.textAlign = 'center';
    ctx.globalAlpha = reveal;
    ctx.fillStyle = '#E9CF8B';
    ctx.font = '600 20px "Cinzel", Georgia, serif';
    ctx.fillText('ORDER OF CEREMONIES', W / 2, 200);
    ctx.fillStyle = '#FFF2C8';
    ctx.font = '700 58px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('Sacred Timeline', W / 2, 268);
    drawGoldDivider(ctx, W / 2, 308, 280);

    data.timeline.slice(0, 4).forEach((ev, idx) => {
      const itemAppear = easeOutCubic(Math.min(1, Math.max(0, (localT - idx * 0.55) / 0.8)));
      const y = 385 + idx * 170;
      ctx.save();
      ctx.globalAlpha = itemAppear;
      ctx.fillStyle = 'rgba(250, 246, 238, 0.94)';
      ctx.strokeStyle = '#D9BA6D';
      ctx.lineWidth = 1.8;
      ctx.fillRect(88, y, W - 176, 134);
      ctx.strokeRect(88, y, W - 176, 134);

      ctx.textAlign = 'left';
      ctx.fillStyle = '#9A7428';
      ctx.font = '600 17px "Cinzel", Georgia, serif';
      ctx.fillText(`${ev.dayDate.toUpperCase()}  ·  ${ev.time}`, 120, y + 48);
      ctx.fillStyle = '#5E1626';
      ctx.font = '700 36px "Cormorant Garamond", Georgia, serif';
      ctx.fillText(ev.title, 120, y + 98);
      ctx.restore();
    });
    ctx.restore();
  } else if (sceneIdx === 5) {
    // Scene 6: Venue & Exterior
    drawMaroonBg(ctx);
    if (imgs.exterior) drawCoverKenBurns(ctx, imgs.exterior, p, 1.04, 1.15);
    const v = ctx.createLinearGradient(0, 0, 0, H);
    v.addColorStop(0, 'rgba(34, 6, 14, 0.65)');
    v.addColorStop(0.55, 'rgba(34, 6, 14, 0.72)');
    v.addColorStop(1, 'rgba(34, 6, 14, 0.94)');
    ctx.fillStyle = v;
    ctx.fillRect(0, 0, W, H);

    ctx.save();
    ctx.globalAlpha = reveal;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#E9CF8B';
    ctx.font = '600 20px "Cinzel", Georgia, serif';
    ctx.fillText('VENUE & LOCATION', W / 2, 260);
    ctx.fillStyle = '#FFF2C8';
    ctx.font = '700 58px "Cormorant Garamond", Georgia, serif';
    ctx.fillText(data.venueName, W / 2, 330);
    drawGoldDivider(ctx, W / 2, 372, 260);

    ctx.fillStyle = 'rgba(250, 246, 238, 0.94)';
    ctx.strokeStyle = '#D9BA6D';
    ctx.lineWidth = 2.5;
    ctx.fillRect(88, 690, W - 176, 285);
    ctx.strokeRect(88, 690, W - 176, 285);

    ctx.fillStyle = '#5E1626';
    ctx.font = '700 40px "Cormorant Garamond", Georgia, serif';
    drawWrappedText(ctx, data.venueAddressLine1, W / 2, 775, 480, 52);

    ctx.fillStyle = '#4E3931';
    ctx.font = '500 25px "Plus Jakarta Sans", sans-serif';
    drawWrappedText(ctx, data.venueAddressLine2, W / 2, 875, 480, 38);
    ctx.restore();
  } else {
    // Scene 7: Final Blessing
    drawMaroonBg(ctx);
    ctx.save();
    ctx.globalAlpha = reveal;
    ctx.textAlign = 'center';
    drawGaneshaSymbol(ctx, W / 2, 320, 1.2);
    ctx.fillStyle = '#E9CF8B';
    ctx.font = '600 20px "Cinzel", Georgia, serif';
    ctx.fillText('SUBHAM BHAVATU', W / 2, 435);
    drawGoldDivider(ctx, W / 2, 470, 260);

    ctx.fillStyle = '#FFF2C8';
    ctx.font = 'italic 54px "Cormorant Garamond", Georgia, serif';
    drawWrappedText(ctx, `“${data.finalBlessingTitle}”`, W / 2, 565, 560, 68);

    ctx.fillStyle = '#E9CF8B';
    ctx.font = 'italic 42px "Cormorant Garamond", Georgia, serif';
    ctx.fillText('With love,', W / 2, 790);

    ctx.fillStyle = '#FAF6EE';
    ctx.font = '700 36px "Cinzel", Georgia, serif';
    drawWrappedText(ctx, data.familyNames, W / 2, 855, 580, 48);

    ctx.fillStyle = 'rgba(234, 208, 210, 0.9)';
    ctx.font = '500 22px "Plus Jakarta Sans", sans-serif';
    ctx.fillText(`${data.poojaDisplayDate}  ·  ${data.cityLabel}`, W / 2, 985);
    ctx.restore();
  }
}

export async function exportInvitationVideo(
  data: InvitationData,
  onProgress: (percent: number) => void
): Promise<{ blob: Blob; ext: string }> {
  // Ensure fonts are loaded for crisp typography
  if (document.fonts) {
    await document.fonts.ready;
  }

  // Preload all images in parallel
  const [hero, family, pooja, living, exterior] = await Promise.all([
    loadImage('./images/hero-entrance.jpg'),
    loadImage('./images/gallery-family.jpg'),
    loadImage('./images/gallery-pooja.jpg'),
    loadImage('./images/gallery-living.jpg'),
    loadImage('./images/gallery-exterior.jpg'),
  ]);
  const imgs = { hero, family, pooja, living, exterior };

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d')!;

  const canvasStream = canvas.captureStream(30);
  const audioHandle = indianAudio.createRecordingSoundtrack(TOTAL_VIDEO_SECONDS);

  const combined = new MediaStream([
    ...canvasStream.getVideoTracks(),
    ...audioHandle.stream.getAudioTracks(),
  ]);

  const candidates = [
    { mime: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
    { mime: 'video/mp4', ext: 'mp4' },
    { mime: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mime: 'video/webm;codecs=vp8,opus', ext: 'webm' },
    { mime: 'video/webm', ext: 'webm' },
  ];
  const chosen =
    candidates.find((c) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(c.mime)) ??
    { mime: '', ext: 'webm' };

  const recorder = new MediaRecorder(
    combined,
    chosen.mime ? { mimeType: chosen.mime, videoBitsPerSecond: 3_500_000 } : undefined
  );

  const chunks: Blob[] = [];
  recorder.ondataavailable = (ev) => {
    if (ev.data && ev.data.size > 0) chunks.push(ev.data);
  };

  return new Promise((resolve, reject) => {
    recorder.onerror = () => {
      audioHandle.stop();
      reject(new Error('Video recording failed in this browser.'));
    };

    recorder.onstop = () => {
      audioHandle.stop();
      const blob = new Blob(chunks, { type: chosen.mime || 'video/webm' });
      onProgress(100);
      resolve({ blob, ext: chosen.ext });
    };

    recorder.start(250);
    const startWall = performance.now();

    const frame = () => {
      const elapsed = (performance.now() - startWall) / 1000;
      if (elapsed >= TOTAL_VIDEO_SECONDS) {
        if (recorder.state !== 'inactive') recorder.stop();
        return;
      }

      // Determine active scene
      let idx = 0;
      for (let i = SCENE_STARTS.length - 1; i >= 0; i -= 1) {
        if (elapsed >= SCENE_STARTS[i]) {
          idx = i;
          break;
        }
      }
      const startT = SCENE_STARTS[idx];
      const endT = idx + 1 < SCENE_STARTS.length ? SCENE_STARTS[idx + 1] : TOTAL_VIDEO_SECONDS;
      const dur = endT - startT;
      const localT = elapsed - startT;

      // Cross-dissolve previous scene on first 0.7s
      const fadeLen = 0.7;
      if (idx > 0 && localT < fadeLen) {
        const prevStart = SCENE_STARTS[idx - 1];
        const prevDur = startT - prevStart;
        renderScene(ctx, idx - 1, prevDur, prevDur, data, imgs);
        ctx.save();
        ctx.globalAlpha = easeOutCubic(localT / fadeLen);
        renderScene(ctx, idx, localT, dur, data, imgs);
        ctx.restore();
      } else {
        renderScene(ctx, idx, localT, dur, data, imgs);
      }

      drawParticles(ctx, elapsed);
      drawGoldFrame(ctx, 0.92);

      // Subtle progress gold hairline bar at very bottom
      ctx.fillStyle = 'rgba(233, 207, 139, 0.25)';
      ctx.fillRect(36, H - 14, W - 72, 3);
      ctx.fillStyle = '#F3DF9E';
      ctx.fillRect(36, H - 14, (W - 72) * (elapsed / TOTAL_VIDEO_SECONDS), 3);

      onProgress(Math.min(99, Math.round((elapsed / TOTAL_VIDEO_SECONDS) * 100)));
      window.requestAnimationFrame(frame);
    };

    window.requestAnimationFrame(frame);
  });
}
