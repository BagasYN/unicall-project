import { useEffect, useMemo, useState } from "react";
import { sibiWords } from "../data/sibiWords";
import { convertTextToSibi } from "../utils/textToSibi";

export default function SibiOverlay({ text }) {
  const convertedWords = useMemo(() => {
    return convertTextToSibi(text || "", sibiWords).filter((item) => item.found);
  }, [text]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (convertedWords.length > 0) {
      setActiveIndex(0);
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  }, [text, convertedWords.length]);

  useEffect(() => {
    if (!isVisible || convertedWords.length === 0) return;

    const timer = setTimeout(() => {
      if (activeIndex < convertedWords.length - 1) {
        setActiveIndex((current) => current + 1);
      } else {
        setIsVisible(false);
      }
    }, 2300);

    return () => clearTimeout(timer);
  }, [activeIndex, convertedWords.length, isVisible]);

  if (!isVisible || convertedWords.length === 0) return null;

  const activeWord = convertedWords[activeIndex];

  return (
    <video
      key={`${activeWord.word}-${activeIndex}`}
      className="tv-sibi-interpreter"
      src={activeWord.videoUrl}
      autoPlay
      muted
      playsInline
      preload="metadata"
    />
  );
}
