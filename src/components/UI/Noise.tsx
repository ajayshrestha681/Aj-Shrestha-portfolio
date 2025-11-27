export default function Noise() {
    return (
        <div
            className="fixed inset-0 z-[9999] w-full h-full pointer-events-none opacity-[0.15] mix-blend-overlay"
        >
            <svg className="w-full h-full">
                <filter id="noiseFilter">
                    <feTurbulence
                        type="fractalNoise"
                        baseFrequency="0.8"
                        numOctaves="3"
                        stitchTiles="stitch"
                    />
                </filter>
                <rect width="100%" height="100%" filter="url(#noiseFilter)" />
            </svg>
        </div>
    );
}