"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Play, Volume2, VolumeX } from "lucide-react";

const videos = [
    {
        id: 1,
        title: "Satysfakcjonujący Click",
        views: "1.2M",
        color: "from-purple-500 to-indigo-600",
        src: "/images/6ywk66-h264-hd.mp4"
    },
    {
        id: 2,
        title: "Idealny do nauki",
        views: "850K",
        color: "from-blue-400 to-cyan-500",
        src: "/images/6a11w3-h264-hd.mp4"
    },
    {
        id: 3,
        title: "ASMR Experience",
        views: "2.1M",
        color: "from-pink-500 to-rose-500",
        src: "/images/555555550o0n969o5556o4659867o2q3_6d1562e90f03422dbcf6c25ae78cea34_0_4.mp4"
    }
];

export default function VideoSection() {
    return (
        <section className="py-20 px-4 bg-[#050816] overflow-hidden">
            <div className="container mx-auto max-w-6xl">
                {/* Header */}
                <div className="text-center mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-neon-rose/10 border border-neon-rose/20 text-neon-rose text-xs font-bold mb-6 tracking-wide uppercase"
                    >
                        <span className="w-2 h-2 rounded-full bg-neon-rose animate-pulse" />
                        TikTok Viral
                    </motion.div>

                    <h2 className="text-3xl sm:text-5xl font-bold mb-6">
                        Zobacz CLAKK w <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-rose to-neon-purple">Akcji</span> 🎬
                    </h2>
                    <p className="text-white/60 text-lg max-w-2xl mx-auto">
                        Dołącz do tysięcy zadowolonych użytkowników na TikToku.
                        Zobacz, dlaczego wszyscy oszaleli na punkcie tego dźwięku!
                    </p>
                </div>

                {/* Video Carousel (Mobile) / Grid (Desktop) */}
                <div className="flex overflow-x-auto pb-8 -mx-4 px-4 gap-4 snap-x snap-mandatory scrollbar-hide md:grid md:grid-cols-3 md:overflow-visible md:pb-0 md:mx-0 md:px-0 lg:gap-8">
                    {videos.map((video, index) => (
                        <VideoCard key={video.id} video={video} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function VideoCard({ video, index }: { video: any, index: number }) {
    const [isMuted, setIsMuted] = useState(true);
    const videoRef = useRef<HTMLVideoElement>(null);

    const toggleMute = () => {
        setIsMuted(!isMuted);
        if (videoRef.current) {
            videoRef.current.muted = !videoRef.current.muted;
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="relative group min-w-[85vw] md:min-w-0 snap-center aspect-[9/16] rounded-3xl overflow-hidden bg-gray-900 border border-white/10 shadow-2xl"
        >
            <video
                ref={videoRef}
                src={video.src}
                className="absolute inset-0 w-full h-full object-cover"
                autoPlay
                loop
                muted={isMuted}
                playsInline
            />

            {/* Overlay to ensure text readability - Lightened bottom since text is gone */}
            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40 pointer-events-none" />

            {/* Placeholder Overlay Gradient (matches theme) */}
            <div className={`absolute inset-0 bg-gradient-to-br ${video.color} opacity-10 mix-blend-overlay pointer-events-none`} />

            {/* Animated Gradient Border */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-white/20 rounded-3xl transition-colors duration-300 pointer-events-none" />

            {/* Play/Sound Button Overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {isMuted ? (
                    <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Play className="w-8 h-8 text-white fill-white ml-1" />
                    </div>
                ) : null}
            </div>

            {/* Sound Indicator when playing */}
            {!isMuted && (
                <div className="absolute top-4 right-4 z-20 p-2 bg-black/40 backdrop-blur-md rounded-full border border-white/10">
                    <Volume2 className="w-4 h-4 text-white" />
                </div>
            )}

            {/* Video Info Overlay - Removed Text */}
            <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
                <div className="flex justify-between items-start">
                    <div className="px-3 py-1 bg-black/40 backdrop-blur-md rounded-full text-xs font-bold text-white border border-white/10">
                        🎵 TikTok
                    </div>
                </div>
            </div>

            {/* Interaction Layer */}
            <button
                className="absolute inset-0 w-full h-full cursor-pointer z-10"
                onClick={toggleMute}
                aria-label={isMuted ? "Włącz dźwięk" : "Wycisz"}
            />
        </motion.div>
    );
}
