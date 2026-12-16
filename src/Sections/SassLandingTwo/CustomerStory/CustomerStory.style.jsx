import styled from "styled-components";

const CustomerStoryStyle = styled.section`
  padding: 100px 0px 0px;

  .story-video {
    position: relative;
    max-width: 970px;
    margin: 30px auto 0px;
    aspect-ratio: 16 / 9;
    border-radius: 15px;
    overflow: hidden;
    background: #071e28;
    box-shadow: 0px 20px 50px ${({ theme }) => theme.colors.blackColor}1a;

    video {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  .story-play {
    position: absolute;
    inset: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    /* nudges the icon into the gap between the poster's text and photo */
    padding: 0 0 0 4%;
    border: 0;
    background: transparent;
    cursor: pointer;

    &:focus-visible {
      outline: 3px solid ${({ theme }) => theme.colors.whiteColor};
      outline-offset: -6px;
      border-radius: 15px;
    }
  }

  .story-play-icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 84px;
    height: 84px;
    border-radius: 50%;
    background: ${({ theme }) => theme.colors.whiteColor};
    color: ${({ theme }) => theme.colors.primary};
    box-shadow: 0px 10px 30px ${({ theme }) => theme.colors.blackColor}4d;
    transition: transform 0.3s;

    svg {
      font-size: 28px;
      /* optically centre the triangle */
      margin-left: 5px;
    }
  }

  .story-play:hover .story-play-icon {
    transform: scale(1.08);
  }

  @media screen and (max-width: 767px) {
    padding-top: 80px;

    .story-video {
      margin-top: 20px;
    }
    .story-play-icon {
      width: 42px;
      height: 42px;

      svg {
        font-size: 15px;
        margin-left: 2px;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .story-play-icon {
      transition: none;
    }
  }
`;

export default CustomerStoryStyle;
