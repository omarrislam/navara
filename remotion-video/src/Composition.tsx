import React from "react";
import {loadFont} from "@remotion/google-fonts/BebasNeue";
import {
	AbsoluteFill,
	Easing,
	Img,
	Video,
	interpolate,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
} from "remotion";

// Google font — reliable in headless rendering (no TTF timeout)
const {fontFamily: DISPLAY_FONT} = loadFont();

// ─── Timeline ────────────────────────────────────────────────────────────────
const SCENE_1_FRAMES = 210; // 7 s of waves
const CROSSFADE = 30;       // 1 s overlap
const SCENE_2_START = SCENE_1_FRAMES - CROSSFADE; // 180
const SCENE_2_FRAMES = 240; // 8 s of brand reveal
export const TOTAL_FRAMES = SCENE_2_START + SCENE_2_FRAMES; // 420 = 14 s

// ─── Brand colours ───────────────────────────────────────────────────────────
const CYAN = "rgba(3,201,224,";
const PURPLE = "rgba(82,55,159,";
const PINK = "rgba(255,165,205,";
const DARK_BLUE = "rgba(6,0,120,";
const ORANGE = "#FB6107";

// ─── Helpers ─────────────────────────────────────────────────────────────────
const clamp = {extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const};

// ─── Rising particle streaks ─────────────────────────────────────────────────
const Particles: React.FC<{count: number; tint: string}> = ({count, tint}) => {
	const frame = useCurrentFrame();
	const {fps, width, height} = useVideoConfig();
	return (
		<>
			{Array.from({length: count}, (_, i) => {
				const baseX = ((i * 137.5) % (width - 120)) + 60;
				const drift = Math.sin(frame / (fps * 0.85) + i * 1.3) * 40;
				const rate = 13 + (i % 6) * 4.5;
				const rise = ((frame * rate) / fps) % (height + 320);
				const y = height + 160 - rise;
				const alpha =
					0.05 +
					interpolate(Math.sin(frame / (fps * 0.7) + i * 2.2), [-1, 1], [0, 0.17], clamp);
				const h = 55 + (i % 5) * 20;
				const w = 1.5 + (i % 3);
				return (
					<div
						key={i}
						style={{
							position: "absolute",
							left: baseX + drift,
							top: y,
							width: w,
							height: h,
							borderRadius: 999,
							opacity: alpha,
							background: `linear-gradient(180deg, transparent, ${tint}, transparent)`,
							filter: "blur(0.7px)",
						}}
					/>
				);
			})}
		</>
	);
};

// ─── Scene 1 — Realistic Waves (video) ───────────────────────────────────────
const WavesScene: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();

	const introFade = interpolate(frame, [0, fps], [0, 1], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const auraOpacity = interpolate(frame, [0, fps * 2, fps * 5, fps * 7], [0, 0.52, 0.34, 0.18], clamp);
	const purpleOpacity = interpolate(frame, [fps, fps * 4, fps * 7], [0, 0.58, 0.26], clamp);

	return (
		<AbsoluteFill
			style={{overflow: "hidden", opacity: introFade, background: "#000015"}}
		>
			{/* ── Realistic wave video as the base ── */}
			<Video
				src={staticFile("waves.mp4")}
				style={{
					width: "100%",
					height: "100%",
					objectFit: "cover",
					// Darken + cool-shift to anchor it in the Navara colour world
					filter: "brightness(1.1) saturate(1.4) contrast(1.05)",
				}}
				muted
				loop
			/>

			{/* Brand-blue tint overlay — blends the video into #060078 territory */}
			{/* Force ocean-blue hue — color blend preserves wave luminosity */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: "#0355c5",
					mixBlendMode: "color",
					opacity: 0.72,
				}}
			/>

			{/* Cyan aurora — top atmosphere */}
			<div
				style={{
					position: "absolute",
					top: -160,
					left: "5%",
					right: "5%",
					height: 380,
					background: `radial-gradient(ellipse, ${CYAN}0.22) 0%, ${DARK_BLUE}0.12) 45%, transparent 72%)`,
					filter: "blur(48px)",
					opacity: auraOpacity,
				}}
			/>
			{/* Purple aurora — right side */}
			<div
				style={{
					position: "absolute",
					top: 60,
					left: "38%",
					right: 0,
					height: 340,
					background: `radial-gradient(ellipse at left, ${PURPLE}0.28) 0%, transparent 65%)`,
					filter: "blur(75px)",
					opacity: purpleOpacity,
				}}
			/>

			<Particles count={26} tint={`${CYAN}0.9)`} />
			<Particles count={8} tint={`${PINK}0.75)`} />

			{/* Bottom deepen */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: "linear-gradient(180deg, transparent 55%, rgba(0,0,20,0.70) 100%)",
				}}
			/>
			{/* CRT scan lines — very subtle */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					backgroundImage:
						"repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.025) 2px, rgba(0,0,0,0.025) 4px)",
					pointerEvents: "none",
				}}
			/>
			{/* Vignette */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					boxShadow: "inset 0 0 320px rgba(0,0,0,0.54)",
					pointerEvents: "none",
				}}
			/>
		</AbsoluteFill>
	);
};

// ─── Scene 2 — Navara Brand Reveal ───────────────────────────────────────────
const LETTERS = "NAVARA".split("");

const BrandReveal: React.FC = () => {
	const frame = useCurrentFrame();
	const {fps} = useVideoConfig();
	const sf = Math.max(0, frame - SCENE_2_START); // scene-local frame

	// Ambient atmosphere
	const ambientIn = interpolate(sf, [0, fps * 1.5], [0, 1], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const glowPulse = 0.75 + Math.sin(sf / (fps * 0.95)) * 0.25;

	// Logo entrance
	const logoOpacity = interpolate(sf, [0, 48], [0, 1], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const logoScale = interpolate(sf, [0, 65], [0.35, 1], {
		...clamp,
		easing: Easing.bezier(0.34, 1.56, 0.64, 1),
	});

	// Burst ring expands from logo
	const burstScale = interpolate(sf, [5, 95], [0.3, 2.8], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const burstAlpha = interpolate(sf, [5, 85], [0.75, 0], clamp);

	// Second, slower ring
	const ring2Scale = interpolate(sf, [20, 130], [0.3, 3.8], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const ring2Alpha = interpolate(sf, [20, 130], [0.35, 0], clamp);

	// Horizontal accent line
	const lineWidth = interpolate(sf, [38, 108], [0, 320], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});

	// Staggered letter reveal
	const letterProps = LETTERS.map((_, i) => {
		const start = 58 + i * 9;
		return {
			opacity: interpolate(sf, [start, start + 40], [0, 1], {
				...clamp,
				easing: Easing.bezier(0.16, 1, 0.3, 1),
			}),
			y: interpolate(sf, [start, start + 40], [56, 0], {
				...clamp,
				easing: Easing.bezier(0.16, 1, 0.3, 1),
			}),
		};
	});

	// Tagline
	const tagOpacity = interpolate(sf, [120, 170], [0, 1], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const tagY = interpolate(sf, [120, 170], [24, 0], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});
	const tagLetterSpacing = interpolate(sf, [120, 210], [0.14, 0.36], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});

	// Orange dot accent
	const dotOpacity = interpolate(sf, [150, 185], [0, 1], {
		...clamp,
		easing: Easing.bezier(0.16, 1, 0.3, 1),
	});

	// Final gentle bloom
	const finalBloom = interpolate(sf, [185, 230], [0, 0.18], clamp);

	return (
		<AbsoluteFill
			style={{
				overflow: "hidden",
				background:
					"linear-gradient(180deg, #000015 0%, #030022 50%, #000012 100%)",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
			}}
		>
			{/* Main radial glow behind everything */}
			<div
				style={{
					position: "absolute",
					top: "50%",
					left: "50%",
					transform: "translate(-50%, -50%)",
					width: 900,
					height: 900,
					borderRadius: "50%",
					background: `radial-gradient(circle, ${CYAN}0.17) 0%, ${DARK_BLUE}0.10) 42%, transparent 70%)`,
					filter: "blur(72px)",
					opacity: ambientIn * glowPulse,
				}}
			/>
			{/* Purple atmospheric cloud */}
			<div
				style={{
					position: "absolute",
					top: "28%",
					right: "10%",
					width: 560,
					height: 440,
					background: `radial-gradient(ellipse, ${PURPLE}0.22) 0%, transparent 70%)`,
					filter: "blur(96px)",
					opacity: ambientIn * 0.52,
				}}
			/>
			{/* Pink shimmer, left */}
			<div
				style={{
					position: "absolute",
					bottom: "20%",
					left: "8%",
					width: 400,
					height: 300,
					background: `radial-gradient(ellipse, ${PINK}0.14) 0%, transparent 70%)`,
					filter: "blur(80px)",
					opacity: ambientIn * 0.4,
				}}
			/>

			{/* Expanding burst ring 1 */}
			<div
				style={{
					position: "absolute",
					top: "50%",
					left: "50%",
					transform: `translate(-50%, -50%) scale(${burstScale})`,
					width: 230,
					height: 230,
					borderRadius: "50%",
					border: `1.5px solid ${CYAN}0.65)`,
					boxShadow: `0 0 48px ${CYAN}0.28), inset 0 0 48px ${CYAN}0.08)`,
					opacity: burstAlpha,
				}}
			/>
			{/* Expanding burst ring 2 */}
			<div
				style={{
					position: "absolute",
					top: "50%",
					left: "50%",
					transform: `translate(-50%, -50%) scale(${ring2Scale})`,
					width: 230,
					height: 230,
					borderRadius: "50%",
					border: `1px solid ${CYAN}0.3)`,
					opacity: ring2Alpha,
				}}
			/>

			{/* Final bloom overlay */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: `radial-gradient(ellipse at 50% 45%, ${CYAN}0.25) 0%, transparent 55%)`,
					filter: "blur(40px)",
					opacity: finalBloom,
					mixBlendMode: "screen",
				}}
			/>

			{/* ─── Central content ─────────────────────────────────────────── */}
			<div
				style={{
					display: "flex",
					flexDirection: "column",
					alignItems: "center",
					gap: 0,
					position: "relative",
				}}
			>
				{/* Logo mark */}
				<div
					style={{
						opacity: logoOpacity,
						transform: `scale(${logoScale})`,
						marginBottom: 48,
						position: "relative",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
					}}
				>
					{/* Inner glow */}
					<div
						style={{
							position: "absolute",
							inset: -44,
							borderRadius: "50%",
							background: `radial-gradient(circle, ${CYAN}0.48) 0%, transparent 68%)`,
							filter: "blur(24px)",
							opacity: glowPulse,
						}}
					/>
					{/* Outer halo */}
					<div
						style={{
							position: "absolute",
							inset: -80,
							borderRadius: "50%",
							background: `radial-gradient(circle, ${CYAN}0.18) 0%, transparent 65%)`,
							filter: "blur(44px)",
							opacity: glowPulse * 0.65,
						}}
					/>
					<Img
						src={staticFile("brand/navara-logo-3d.png")}
						style={{
							width: 160,
							height: 160,
							objectFit: "contain",
							filter: "drop-shadow(0 0 32px rgba(3,201,224,0.55)) drop-shadow(0 8px 24px rgba(0,0,0,0.6))",
						}}
					/>
				</div>

				{/* Accent line — draws out from center */}
				<div
					style={{
						width: lineWidth,
						height: 1.5,
						background: `linear-gradient(90deg, transparent, ${CYAN}0.9), transparent)`,
						marginBottom: 44,
					}}
				/>

				{/* NAVARA — staggered per-letter slide-up reveal */}
				<div
					style={{
						display: "flex",
						gap: 10,
						marginBottom: 34,
					}}
				>
					{LETTERS.map((letter, i) => (
						<span
							key={i}
							style={{
								display: "inline-block",
								opacity: letterProps[i].opacity,
								transform: `translateY(${letterProps[i].y}px)`,
								fontFamily: DISPLAY_FONT,
								fontSize: 168,
								fontWeight: 700,
								color: "#FFFFFF",
								textShadow: `0 0 90px ${CYAN}0.52), 0 0 180px ${DARK_BLUE}0.65), 0 24px 64px rgba(0,0,0,0.55)`,
								lineHeight: 1,
								textTransform: "uppercase",
								letterSpacing: "0.02em",
							}}
						>
							{letter}
						</span>
					))}
				</div>

				{/* Tagline with flanking lines */}
				<div
					style={{
						opacity: tagOpacity,
						transform: `translateY(${tagY}px)`,
						display: "flex",
						alignItems: "center",
						gap: 20,
					}}
				>
					<div style={{width: 48, height: 1, background: `${CYAN}0.52)`}} />
					<div
						style={{
							fontFamily: '"Segoe UI", system-ui, sans-serif',
							fontSize: 24,
							letterSpacing: `${tagLetterSpacing}em`,
							textTransform: "uppercase",
							color: `${CYAN}0.84)`,
							fontWeight: 300,
						}}
					>
						Your Vision · Our Strategy
					</div>
					<div style={{width: 48, height: 1, background: `${CYAN}0.52)`}} />
				</div>

				{/* Orange brand accent dot */}
				<div
					style={{
						marginTop: 30,
						width: 9,
						height: 9,
						borderRadius: "50%",
						background: ORANGE,
						boxShadow: `0 0 24px rgba(251,97,7,0.85)`,
						opacity: dotOpacity,
					}}
				/>
			</div>

			{/* Wave echo at bottom — visual continuity from Scene 1 */}
			<div
				style={{
					position: "absolute",
					bottom: 0,
					left: 0,
					right: 0,
					height: 200,
					background: `linear-gradient(180deg, transparent, ${CYAN}0.04) 60%, ${DARK_BLUE}0.13) 100%)`,
					opacity: ambientIn,
				}}
			/>

			<Particles count={14} tint={`${CYAN}0.72)`} />

			{/* Scan lines */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					backgroundImage:
						"repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.025) 2px, rgba(0,0,0,0.025) 4px)",
					pointerEvents: "none",
				}}
			/>
			{/* Vignette */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					boxShadow: "inset 0 0 440px rgba(0,0,0,0.5)",
					pointerEvents: "none",
				}}
			/>
		</AbsoluteFill>
	);
};

// ─── Root Composition ────────────────────────────────────────────────────────
export const MyComposition: React.FC = () => {
	const frame = useCurrentFrame();

	const s1Opacity = interpolate(frame, [SCENE_2_START, SCENE_1_FRAMES], [1, 0], {
		...clamp,
		easing: Easing.bezier(0.45, 0, 0.55, 1),
	});
	const s2Opacity = interpolate(frame, [SCENE_2_START, SCENE_1_FRAMES], [0, 1], {
		...clamp,
		easing: Easing.bezier(0.45, 0, 0.55, 1),
	});

	return (
		<AbsoluteFill style={{background: "#000010", overflow: "hidden"}}>
			<div style={{position: "absolute", inset: 0, opacity: s1Opacity}}>
				<WavesScene />
			</div>
			<div style={{position: "absolute", inset: 0, opacity: s2Opacity}}>
				<BrandReveal />
			</div>
		</AbsoluteFill>
	);
};
