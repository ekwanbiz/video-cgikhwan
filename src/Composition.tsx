import { loadFont } from "@remotion/fonts";
import {
  AbsoluteFill,
  Composition,
  Easing,
  Interactive,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

loadFont({
  family: "Jakarta",
  url: staticFile("fonts/plus-jakarta-sans-latin-500-normal.woff2"),
  weight: "500",
});
loadFont({
  family: "Jakarta",
  url: staticFile("fonts/plus-jakarta-sans-latin-800-normal.woff2"),
  weight: "800",
});

type Props = {
  readonly handle: string;
  readonly tagline: string;
  readonly promise: string;
};

const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;

// Warna: hijau papan hitam sekolah + kuning kapur, supaya rasa "bilik darjah", bukan templat korporat.
const BOARD = "#1f3d33";
const CHALK = "#f4efe1";
const MARKER = "#f2b632";

const Handle: React.FC<{ readonly text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Nama"
      style={{
        fontFamily: "Jakarta",
        fontWeight: 800,
        fontSize: 150,
        color: CHALK,
        letterSpacing: -3,
        opacity: interpolate(frame, [0, 0.6 * fps], [0, 1], clamp),
        scale: interpolate(frame, [0, 0.9 * fps], [0.85, 1], {
          ...clamp,
          easing: Easing.spring({ damping: 200 }),
          output: "perceptual-scale",
        }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

const Underline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Garis kapur"
      style={{
        height: 18,
        borderRadius: 9,
        backgroundColor: MARKER,
        marginTop: 18,
        width: interpolate(frame, [0.7 * fps, 1.6 * fps], [0, 520], {
          ...clamp,
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    />
  );
};

const Tagline: React.FC<{ readonly text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Slogan"
      style={{
        fontFamily: "Jakarta",
        fontWeight: 800,
        fontSize: 92,
        lineHeight: 1.1,
        color: CHALK,
        marginTop: 90,
        opacity: interpolate(frame, [2 * fps, 2.7 * fps], [0, 1], clamp),
        translate: interpolate(frame, [2 * fps, 2.9 * fps], ["0px 60px", "0px 0px"], {
          ...clamp,
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

const Janji: React.FC<{ readonly text: string }> = ({ text }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Janji"
      style={{
        fontFamily: "Jakarta",
        fontWeight: 500,
        fontSize: 54,
        lineHeight: 1.3,
        color: CHALK,
        marginTop: 60,
        opacity: interpolate(frame, [4 * fps, 4.8 * fps], [0, 0.9], clamp),
        translate: interpolate(frame, [4 * fps, 5 * fps], ["0px 40px", "0px 0px"], {
          ...clamp,
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      {text}
    </Interactive.Div>
  );
};

const Follow: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Interactive.Div
      name="Ajakan"
      style={{
        display: "flex",
        marginTop: 110,
        opacity: interpolate(frame, [6.5 * fps, 7.2 * fps], [0, 1], clamp),
        scale: interpolate(frame, [6.5 * fps, 7.4 * fps], [0.8, 1], {
          ...clamp,
          easing: Easing.spring({ damping: 12 }),
          output: "perceptual-scale",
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
          padding: "28px 56px",
          borderRadius: 999,
        }}
      >
        Follow untuk app baru
      </div>
    </Interactive.Div>
  );
};

export const TitleCard: React.FC<Props> = ({ handle, tagline, promise }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: BOARD,
        backgroundImage:
          "radial-gradient(circle at 20% 15%, rgba(255,255,255,0.07), transparent 45%), radial-gradient(circle at 85% 90%, rgba(255,255,255,0.05), transparent 40%)",
        // Kanan lebih lebar supaya tak dilindungi ikon like/komen TikTok.
        padding: "0 180px 0 110px",
        justifyContent: "center",
      }}
    >
      <div style={{ marginTop: -80 }}>
        <Handle text={handle} />
        <Underline />
        <Tagline text={tagline} />
        <Janji text={promise} />
        <Follow />
      </div>
    </AbsoluteFill>
  );
};

export const MyComposition = () => {
  return (
    <Composition
      id="KadTajuk"
      component={TitleCard}
      durationInFrames={300}
      fps={30}
      width={1080}
      height={1920}
      defaultProps={{
        handle: "cg.Ikhwan",
        tagline: "App untuk cikgu, oleh cikgu.",
        promise: "Kurang kerja admin. Lebih masa untuk murid.",
      }}
    />
  );
};
