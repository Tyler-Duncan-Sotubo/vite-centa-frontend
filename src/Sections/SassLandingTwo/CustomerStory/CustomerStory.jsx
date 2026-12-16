import { useRef, useState } from "react";
import { FaPlay } from "react-icons/fa";
import CustomerStoryStyle from "./CustomerStory.style";
import SectionTitle from "../../../Components/SectionTitle/SectionTitle";
import ScrollAnimate from "../../../Components/ScrollAnimate";

import storyVideo from "../../../assets/videos/centahr-hero.mp4";
import storyPoster from "../../../assets/images/sass2/customer-story-poster.jpg";

const CustomerStory = () => {
  const videoRef = useRef(null);
  const [started, setStarted] = useState(false);

  return (
    <CustomerStoryStyle className="customer-story-section">
      <div className="container">
        <ScrollAnimate delay={200}>
          <SectionTitle
            title="See how Naka Entertainment uses Centa"
            subtitle="customer story"
            alignment="center"
            titleMaxW="900px"
            titleMargin="auto"
            parentClass="sass"
          />
        </ScrollAnimate>
        <ScrollAnimate delay={250}>
          <div className="story-video">
            {/* preload="none": the video only downloads once a visitor plays it */}
            <video
              ref={videoRef}
              src={storyVideo}
              poster={storyPoster}
              preload="none"
              playsInline
              controls={started}
              onPlay={() => setStarted(true)}
              aria-label="Odinaka Onu, Founder and CEO of Naka Entertainment, on using Centa"
            />
            {!started && (
              <button
                type="button"
                className="story-play"
                aria-label="Play customer story video"
                onClick={() => videoRef.current?.play()}
              >
                <span className="story-play-icon">
                  <FaPlay aria-hidden="true" />
                </span>
              </button>
            )}
          </div>
        </ScrollAnimate>
      </div>
    </CustomerStoryStyle>
  );
};

export default CustomerStory;
