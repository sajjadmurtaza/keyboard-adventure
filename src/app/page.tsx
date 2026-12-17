import { KeyboardAdventure } from "@/components/KeyboardAdventure";
import { AudioProvider } from "@/components/AudioProvider";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SeoHomeArticle } from "@/components/seo/SeoHomeArticle";

export default function Home() {
  return (
    <>
      <div id="play" className="min-h-[100dvh]">
        <ErrorBoundary>
          <AudioProvider>
            <KeyboardAdventure />
          </AudioProvider>
        </ErrorBoundary>
      </div>
      <SeoHomeArticle />
    </>
  );
}
