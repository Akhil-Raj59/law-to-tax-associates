import React from "react";
import { Container } from "./Container";
import { SectionTitle } from "./SectionTitle";
import { videos } from "@/data/videos";

const getYouTubeId = (url: string) => {
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
  const match = url.match(regExp);
  return (match && match[2].length === 11) ? match[2] : null;
};

export const VideoSection: React.FC = () => {
  return (
    <section id="knowledge" className="py-24 bg-gray-50 dark:bg-zinc-950">
      <Container>
        <div className="flex flex-col gap-16">
          <SectionTitle
            title="Legal Knowledge Center"
            subtitle="Educational insights and tax updates from our experts to keep you informed."
            align="center"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {videos.map((video) => {
              const videoId = getYouTubeId(video.videoUrl);
              return (
                <div 
                  key={video.id} 
                  className="group bg-white dark:bg-black border border-gray-100 dark:border-zinc-900 overflow-hidden rounded-sm transition-all duration-500 hover:shadow-2xl hover:-translate-y-2"
                >
                  {/* Video Embed Container */}
                  <div className="aspect-video relative overflow-hidden bg-gray-100 dark:bg-zinc-900">
                    {videoId ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${videoId}`}
                        title={video.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 w-full h-full border-0"
                      ></iframe>
                    ) : (
                      <div className="flex items-center justify-center h-full text-gray-400 text-xs italic">
                        Video unavailable
                      </div>
                    )}
                  </div>

                  <div className="p-8 flex flex-col gap-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-zinc-50 group-hover:text-gray-600 dark:group-hover:text-zinc-300 transition-colors">
                      {video.title}
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-zinc-400 leading-relaxed line-clamp-2">
                      {video.description}
                    </p>
                    <div className="pt-4 border-t border-gray-50 dark:border-zinc-900 mt-2">
                      <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400 group-hover:text-gray-900 dark:group-hover:text-zinc-50 transition-colors">
                        Watch Awareness Module
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 dark:text-zinc-500 italic">
              * New modules are added regularly to keep you updated with the latest legal and tax developments.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
};
