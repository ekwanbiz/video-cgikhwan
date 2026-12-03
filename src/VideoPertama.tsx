import { createTikTokStyleCaptions, type Caption } from "@remotion/captions";
import { Video } from "@remotion/media";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Interactive,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BOARD, MARKER } from "./fonts";
import sariKata from "../public/video/img-4305-captions.json";

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// ---------- Video dengan zoom perlahan + satu zoom pantas ----------
const Rakaman: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        transformOrigin: "50% 32%",
        // Zoom perlahan sepanjang video, zoom pantas pada "sekarang AI boleh buat video".
        scale: interpolate(
          frame,
          [0, 12.4 * fps, 12.55 * fps, 13.7 * fps, 14.1 * fps, durationInFrames],
          [1, 1.026, 1.12, 1.125, 1.034, 1.05],
          { ...clamp, easing: Easing.bezier(0.33, 1, 0.68, 1) },
        ),
      }}
    >
      <Video
        src={staticFile("video/img-4305.mp4")}
        style={{ width: "100%", height: "100%", objectFit: "cover" }}
      />
    </AbsoluteFill>
  );
};

// ---------- Sari kata gaya TikTok ----------
const TEKS_SARI: React.CSSProperties = {
  fontFamily: "Jakarta",
  fontWeight: 800,
  fontSize: 80,
  lineHeight: 1.15,
  color: "white",
  WebkitTextStroke: "14px rgba(0,0,0,0.9)",
  paintOrder: "stroke fill",
};

const Halaman: React.FC<{
  readonly tokens: { text: string; fromMs: number; toMs: number }[];
  readonly startMs: number;
}> = ({ tokens, startMs }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const nowMs = startMs + (frame / fps) * 1000;
  return (
    <div
      style={{
        ...TEKS_SARI,
        textAlign: "center",
        opacity: interpolate(frame, [0, 3], [0, 1], clamp),
        scale: interpolate(frame, [0, 0.22 * fps], [0.82, 1], {
          ...clamp,
          easing: Easing.spring({ damping: 14 }),
          output: "perceptual-scale",
        }),
      }}
    >
      {tokens.map((t, i) => {
        const aktif = nowMs >= t.fromMs && nowMs < t.toMs;
        return (
          <span
            key={i}
            style={{
              display: "inline-block",
              whiteSpace: "pre",
              color: aktif ? MARKER : "white",
              scale: aktif ? "1.08" : "1",
            }}
          >
            {t.text}
          </span>
        );
      })}
    </div>
  );
};

const SariKata: React.FC<{ readonly captions: Caption[] }> = ({ captions }) => {
  const { fps } = useVideoConfig();
  const { pages } = createTikTokStyleCaptions({
    captions,
    combineTokensWithinMilliseconds: 1100,
  });
  return (
    <Interactive.Div
      name="Sari kata"
      style={{ position: "absolute", top: 1310, left: 90, right: 140 }}
    >
      {pages.map((page, i) => {
        const next = pages[i + 1];
        const endMs = next ? next.startMs : page.startMs + page.durationMs + 500;
        const from = Math.round((page.startMs / 1000) * fps);
        const dur = Math.max(1, Math.round((endMs / 1000) * fps) - from);
        return (
          <Sequence key={i} from={from} durationInFrames={dur} layout="none">
            <Halaman tokens={page.tokens} startMs={page.startMs} />
          </Sequence>
        );
      })}
    </Interactive.Div>
  );
};

// ---------- Label tajuk di awal ----------
const Tajuk: React.FC<{ readonly text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Tajuk"
      style={{
        position: "absolute",
        top: 150,
        left: 90,
        fontFamily: "Jakarta",
        fontWeight: 800,
        fontSize: 46,
        color: MARKER,
        backgroundColor: BOARD,
        padding: "18px 34px",
        borderRadius: 999,
        opacity: interpolate(frame, [0.2 * fps, 0.5 * fps, 3 * fps, 3.4 * fps], [0, 1, 1, 0], clamp),
        translate: interpolate(frame, [0.2 * fps, 0.6 * fps], ["0px -30px", "0px 0px"], {
          ...clamp,
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

// ---------- Butang Follow di hujung ----------
const Follow: React.FC<{ readonly text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const mula = durationInFrames - 2.6 * fps;
  return (
    <Interactive.Div
      name="Ajakan Follow"
      style={{
        position: "absolute",
        top: 1460,
        left: 90,
        right: 140,
        display: "flex",
        justifyContent: "center",
        opacity: interpolate(frame, [mula, mula + 0.3 * fps], [0, 1], clamp),
        translate: interpolate(frame, [mula, mula + 0.5 * fps], ["0px 80px", "0px 0px"], {
          ...clamp,
          easing: Easing.spring({ damping: 12 }),
        }),
      }}
    >
      <div
        style={{
          fontFamily: "Jakarta",
          fontWeight: 800,
          fontSize: 52,
          whiteSpace: "nowrap",
          color: BOARD,
          backgroundColor: MARKER,
          padding: "26px 52px",
          borderRadius: 999,
        }}
      >
        {text}
      </div>
    </Interactive.Div>
  );
};

type Props = {
  readonly tajuk: string;
  readonly ajakan: string;
};

export const VideoPertama: React.FC<Props> = ({ tajuk, ajakan }) => {
  return (
    <AbsoluteFill style={{ backgroundColor: "black" }}>
      <Rakaman />
      <SariKata captions={sariKata as Caption[]} />
      <Tajuk text={tajuk} />
      <Follow text={ajakan} />
    </AbsoluteFill>
  );
};

export const VideoPertamaComposition = () => {
  return (
    <Composition
      id="VideoPertama"
      component={VideoPertama}
      durationInFrames={727}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        tajuk: "Buat video guna Claude AI",
        ajakan: "Follow cg.Ikhwan",
      }}
    />
  );
};
