import React, {useState} from "react"
import styled from "styled-components"
import icon from "./assets/icon.png"
import map from "./assets/map.webp"
import beach from "./assets/beach.webp"
import waves from "./assets/waves.webp"
import bike from "./assets/bike.webp"
import poster from "./assets/poster.webp"

const REPO = "https://github.com/sujayalaspure/Postcard"
const DOWNLOAD = `${REPO}/releases/latest`

// The app icon's sunset palette. The page runs through it from daylight to night.
const C = {
  night: "#2B2545",
  deep: "#1C1830",
  paper: "#FFF8EC",
  sunset: "#F9B572",
  clay: "#C9705A",
  rose: "#A9505A",
  plum: "#5B3A5E",
}

const searches = [
  {
    label: "sunset on the beach",
    imgsrc: beach,
    alt: "Postcard library showing twelve beach sunsets for the search sunset on the beach",
    title: "It looks at the picture",
    body: "Apple's MobileCLIP model turns every photo into 512 numbers, and turns your words into the same kind of numbers. The closest ones win. Nobody has to tag anything first.",
  },
  {
    label: "waves",
    imgsrc: waves,
    alt: "A video in Postcard opened at the moment a wave breaks, 42 seconds in",
    title: "It opens the video at the right second",
    body: "Postcard looks at a frame every two seconds or so, and skips the ones that look the same as the last. It also labels sounds and transcribes speech. When a frame matches, the video opens at that moment.",
  },
  {
    label: "my bike",
    imgsrc: bike,
    alt: "Postcard library filtered to twelve photos of one motorcycle",
    title: "It knows which bike is mine",
    body: "Draw a box around your bike, car or helmet once. Postcard suggests other photos of it and you confirm them, because two black motorcycles look a lot alike. It can find your own face too, but only if you ask, and it never names anyone else.",
  },
  {
    label: "that mountain pass",
    imgsrc: map,
    alt: "Postcard map with a route through five stops and a photo labelled Alpine Pass, 12 June 2026",
    title: "It remembers where you were",
    body: "Coordinates come from the photo, the video, or the subtitle file a DJI drone saves next to its footage. A camera with no GPS borrows a location from a photo taken close by in time. Those get a question mark, so a guess never passes for a fact.",
  },
]

const models = [
  {
    name: "MobileCLIP",
    job: "Sees it",
    output: "0.02, -0.11, 0.07 … 512 numbers",
    why: "Turns each frame into numbers that can be compared with your words. It has to run on every frame, so I picked the smallest version, about 110 MB. It ships inside the app.",
  },
  {
    name: "Qwen3-VL 4B",
    job: "Describes it",
    output: "A wave breaks near a small sailboat at sunset.",
    why: "MobileCLIP can match a beach but can't say what is happening there. This vision language model can. It gets a collage of timestamped frames instead of the whole video. The 4-bit version is about 3 GB and runs on MLX.",
  },
  {
    name: "Whisper large-v3-turbo",
    job: "Listens to the words",
    output: "Arre, look at that one!",
    why: "Transcribes speech, so a clip can be found by what I said in it. I talk in English, Hindi and a mix of both, so an English-only model wouldn't do.",
  },
  {
    name: "Apple Vision and SoundAnalysis",
    job: "Tags the rest",
    output: "beach, boat, ocean waves, wind",
    why: "Labels scenes, reads signs and names sounds. Both are built into macOS, so there is nothing to download.",
  },
]

const numbers = [
  ["Terabytes", "of trip photos and videos"],
  ["100,000+", "video frames and photos searchable by description"],
  ["30,000+", "written descriptions, made on the Mac"],
  ["500+", "places on the map"],
]

const decisions = [
  {
    title: "Search replaced the map as the first screen",
    body: "Version 1 opened on a map, and search sat behind a shortcut. The jobs that mattered were finding clips from an old trip and finding one moment I remembered. Both start with words, not a pin. Version 2 opens on a search box above the whole library, and the map is one click away.",
  },
  {
    title: "Indexing can be slow. Scrolling can't.",
    body: "The heavy models run once, in the background, and can stop and resume. After that every screen reads saved results from SQLite. I held browsing to a 16 millisecond frame budget and parked video previews on hover because they threatened it.",
  },
  {
    title: "No vector database",
    body: "Each frame takes about 1 KB in the same SQLite file as everything else. A search compares your words against every frame with Apple's Accelerate framework. At this size that is fast enough, and there is nothing extra to run or keep in sync.",
  },
  {
    title: "Your files are read-only",
    body: "Postcard never moves, renames or edits an original. Favourites, notes and location fixes live in its own database. Unplug the drive and you can still search. The thumbnails wait until it comes back.",
  },
]

const Ridge = ({back, front}) => (
  <RidgeSvg viewBox="0 0 1440 220" preserveAspectRatio="none" aria-hidden="true">
    <path fill={back} d="M0 150 L170 50 L330 160 L520 30 L730 170 L900 70 L1080 165 L1270 40 L1440 140 V220 H0Z" />
    <path fill={front} d="M0 200 L120 140 L290 205 L470 120 L660 208 L860 145 L1040 206 L1210 125 L1440 200 V221 H0Z" />
  </RidgeSvg>
)

function PostcardCaseStudy() {
  const [active, setActive] = useState(0)
  const result = searches[active]

  return (
    <Page>
      <Hero>
        <Split>
          <div>
            <AppName>
              <img src={icon} alt="" width="64" height="64" />
              Postcard for Mac
            </AppName>
            <h1>Where was this taken?</h1>
            <Lead>
              I built a Mac app to answer that for years of my own photos and videos. Describe a moment and it finds it, even
              the second it happens in a video. Nothing gets uploaded.
            </Lead>
            <Actions>
              <PrimaryLink href={DOWNLOAD} target="_blank" rel="noopener noreferrer">
                Download for Mac
              </PrimaryLink>
              <TextLink href={REPO} target="_blank" rel="noopener noreferrer">
                View the source
              </TextLink>
            </Actions>
            <Small>Free. Needs macOS 14 or later. On first launch, open Settings and pick Postcard instead of Classic.</Small>
          </div>
          <Shot src={map} alt={searches[3].alt} width="910" height="966" />
        </Split>
        <Ridge back={C.clay} front={C.rose} />
      </Hero>

      <Section bg={C.rose} ridge>
        <Prose>
          <h2>Every trip ended in a folder I never opened again</h2>
          <p>
            I ride solo and film most of it, on a phone, a drone and an action camera. The footage goes onto external drives, as files called things like DJI_0193.MP4. Years later I remember the light on a road, but not the year, the town or
            the drive.
          </p>
          <p>
            It started as a Python script that put pins on a map. That became a Mac app, and search arrived
            later as a panel over the map. Postcard is the second version, rebuilt with search at the front.
          </p>
        </Prose>
        <Ridge back={C.clay} front={C.plum} />
      </Section>

      <Section bg={C.plum} ridge>
        <Split>
          <div>
            <h2>Search it the way you remember it</h2>
            <Queries role="group" aria-label="Example searches">
              {searches.map(({label}, i) => (
                <Query key={label} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                  {label}
                </Query>
              ))}
            </Queries>
            <Answer aria-live="polite">
              <h3>{result.title}</h3>
              <p>{result.body}</p>
            </Answer>
          </div>
          <div>
            {/* All four load with the page, so switching never waits on the network. */}
            {searches.map(({label, imgsrc, alt}, i) => (
              <Shot key={label} src={imgsrc} alt={alt} hidden={i !== active} width="910" height="966" />
            ))}
            <Small>Simplified screens with illustrated photos. My real trips stay on my Mac.</Small>
          </div>
        </Split>
        <Ridge back={C.rose} front={C.night} />
      </Section>

      <Section bg={C.night}>
        <h2>How AI reads one clip</h2>
        <p>
          Every model runs on the Mac, and they all had to fit on my 18 GB laptop. Here is VID_0193.MOV going through, with
          an example of what each one adds.
        </p>
        <Flow>
          <Step>
            <h3>Scan</h3>
            <p>
              Read the date and location from the file. Then take a frame about every two seconds and drop the
              near-repeats.
            </p>
          </Step>
          {models.map(({name, job, output, why}) => (
            <ModelStep key={name}>
              <div>
                <h3>{job}</h3>
                <p>{name}</p>
              </div>
              <Output>{output}</Output>
              <p>{why}</p>
            </ModelStep>
          ))}
          <Step>
            <h3>Save</h3>
            <p>Everything goes into one SQLite file, and the large models unload.</p>
          </Step>
          <Step>
            <h3>Search</h3>
            <p>
              Your words are checked two ways, against the text and against the pictures. The two scores are blended into
              one list, 55% text and 45% picture, so a clip can be found by what it shows, what was said or how it sounds.
            </p>
          </Step>
        </Flow>
      </Section>

      <Section bg={C.deep}>
        <h2>What it knows about my own library</h2>
        <Numbers>
          {numbers.map(([value, label]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </Numbers>
      </Section>

      <Section bg={C.paper} light>
        <h2>Four decisions that shaped version 2</h2>
        <Decisions>
          {decisions.map(({title, body}) => (
            <div key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </div>
          ))}
        </Decisions>
      </Section>

      <Section bg={C.deep}>
        <Prose>
          <h2>Turn the Wi-Fi off and it still works</h2>
          <p>
            A library like this shows where someone was, day by day, for years. I didn't want that on a server, including
            mine. There is no account, no analytics and no upload. Search, trips and playback all run on the Mac.
          </p>
          <p>
            It goes online for three things: Apple's map tiles, looking up place names, which you can turn off, and
            downloading the optional AI models once. On older versions of macOS, dictating a note can also use Apple's
            speech servers.
          </p>
          <h2>What still isn't good enough</h2>
          <p>
            A small share of my files failed visual indexing. Finding your own things works on photos but not
            videos yet. And I planned a move to a newer search model, MobileCLIP2, but my library still runs on the
            original.
          </p>
        </Prose>
      </Section>

      <Section bg={C.sunset} light>
        <Split>
          <div>
            <h2>And at the end of the year, one poster</h2>
            <p>
              Pick a year and Postcard lays out the routes, the places, the busiest month and a few photos on a single
              page. Export it as a PNG or PDF, in portrait, square or story size.
            </p>
            <Actions>
              <PrimaryLink href={DOWNLOAD} target="_blank" rel="noopener noreferrer">
                Download for Mac
              </PrimaryLink>
            </Actions>
          </div>
          <PosterShot
            src={poster}
            alt="Example year recap poster titled A year outside, with routes, totals and photos"
            width="716"
            height="990"
            loading="lazy"
          />
        </Split>
      </Section>
    </Page>
  )
}

export default PostcardCaseStudy

const Page = styled.article`
  color: ${C.paper};
  overflow: hidden;

  h1,
  h2,
  h3 {
    color: inherit;
    letter-spacing: -0.03em;
    text-wrap: balance;
  }
  h1 {
    font-size: clamp(2.75rem, 6.5vw, 5.5rem);
    font-weight: 700;
    line-height: 1;
    margin-bottom: 1.5rem;
  }
  h2 {
    font-size: clamp(1.9rem, 3.6vw, 3.1rem);
    font-weight: 600;
    line-height: 1.1;
    margin-bottom: 1.75rem;
    max-width: 20ch;
  }
  h3 {
    font-size: 1.35rem;
    font-weight: 600;
    line-height: 1.25;
    letter-spacing: -0.015em;
  }
  p {
    color: inherit;
    font-size: 1.0625rem;
    line-height: 1.65;
    max-width: 62ch;
  }
  a:focus-visible,
  button:focus-visible {
    outline: 3px solid currentColor;
    outline-offset: 4px;
  }
`

const Section = styled.section`
  position: relative;
  background: ${(p) => p.bg};
  color: ${(p) => (p.light ? C.night : C.paper)};
  padding: clamp(4.5rem, 9vw, 8rem) max(6vw, calc((100vw - 1180px) / 2));
  /* Leaves room for the ridge that leads into the next section. */
  ${(p) => p.ridge && "padding-bottom: clamp(9rem, 20vw, 17rem);"}
`

const Hero = styled(Section).attrs({as: "header", bg: C.sunset, light: true, ridge: true})`
  padding-top: clamp(5rem, 9vw, 7.5rem);
`

const RidgeSvg = styled.svg`
  position: absolute;
  left: 0;
  bottom: -1px;
  width: 100%;
  height: clamp(90px, 14vw, 210px);
  display: block;
`

const Split = styled.div`
  position: relative;
  z-index: 1;
  display: grid;
  gap: 3rem;
  align-items: center;

  @media (min-width: 900px) {
    grid-template-columns: 1.1fr 1fr;
    gap: 5rem;
  }
`

const AppName = styled.p`
  display: flex;
  align-items: center;
  gap: 0.9rem;
  font-weight: 600;
  margin-bottom: 2rem;
`

const Lead = styled.p`
  && {
    font-size: clamp(1.1rem, 1.6vw, 1.3rem);
    line-height: 1.55;
    max-width: 38ch;
  }
`

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 1rem 1.75rem;
  margin-top: 2rem;
`

const PrimaryLink = styled.a`
  background: ${C.night};
  color: ${C.paper};
  font-weight: 600;
  padding: 0.9rem 1.6rem;
  border-radius: 12px;

  &:hover,
  &:focus {
    background: ${C.plum};
    color: ${C.paper};
  }
`

const TextLink = styled.a`
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 0.3em;

  &:hover,
  &:focus {
    color: ${C.plum};
    text-decoration: underline;
  }
`

const Small = styled.p`
  && {
    font-size: 0.9rem;
    margin-top: 1.25rem;
  }
`

const Shot = styled.img`
  display: block;
  width: 100%;
  max-width: 520px;
  height: auto;
  margin: 0 auto;
  border-radius: 14px;
  box-shadow: 0 24px 50px -18px rgba(28, 24, 48, 0.7);

  &[hidden] {
    display: none;
  }
`

const PosterShot = styled(Shot)`
  max-width: 380px;
  border-radius: 10px;
`

const Prose = styled.div`
  position: relative;
  z-index: 1;

  p + p {
    margin-top: 1.25rem;
  }
  p + h2 {
    margin-top: 4.5rem;
  }
`

const Queries = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
`

const Query = styled.button`
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  min-height: 44px;
  padding: 0.5rem 1.15rem;
  border-radius: 999px;
  border: 1.5px solid ${(p) => (p["aria-pressed"] ? C.sunset : "rgba(255, 248, 236, 0.5)")};
  background: ${(p) => (p["aria-pressed"] ? C.sunset : "transparent")};
  color: ${(p) => (p["aria-pressed"] ? C.night : C.paper)};
  transition: background-color 0.2s ease, border-color 0.2s ease;

  &:hover {
    border-color: ${C.sunset};
  }
`

const Answer = styled.div`
  margin-top: 2.25rem;

  /* Holds the longest answer so the page doesn't jump between searches. */
  @media (min-width: 900px) {
    min-height: 15rem;
  }
`

const Flow = styled.ol`
  list-style: none;
  margin-top: 3.5rem;
  border-left: 2px solid ${C.clay};
`

const Step = styled.li`
  position: relative;
  display: block;
  padding-left: clamp(1.5rem, 4vw, 3rem);

  &:not(:first-child) {
    margin-top: 3rem;
  }
  &::before {
    content: "";
    position: absolute;
    left: -8px;
    top: 0.4rem;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: ${C.clay};
  }
  h3 {
    margin-bottom: 0.4rem;
  }
`

const ModelStep = styled(Step)`
  display: grid;
  gap: 1rem 3rem;

  &::before {
    background: ${C.sunset};
    box-shadow: 0 0 0 6px rgba(249, 181, 114, 0.25);
  }
  h3 {
    color: ${C.sunset};
    font-size: clamp(1.6rem, 2.6vw, 2.1rem);
    line-height: 1.1;
  }
  @media (min-width: 900px) {
    grid-template-columns: 1fr 1.6fr;

    > :first-child {
      grid-row: span 2;
    }
  }
`

const Output = styled.p`
  && {
    justify-self: start;
    background: ${C.paper};
    color: ${C.night};
    font-weight: 500;
    line-height: 1.45;
    padding: 0.7rem 1.1rem;
    border-radius: 10px;
  }
`

const Numbers = styled.dl`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
  gap: 2.5rem 2rem;

  div {
    display: flex;
    flex-direction: column-reverse;
    justify-content: flex-end;
  }
  dd {
    color: ${C.sunset};
    font-size: clamp(2.2rem, 4vw, 3.2rem);
    font-weight: 700;
    letter-spacing: -0.03em;
    line-height: 1.1;
    margin-bottom: 0.4rem;
  }
  dt {
    line-height: 1.45;
    max-width: 24ch;
  }
`

const Decisions = styled.div`
  display: grid;
  gap: 2.75rem 5rem;

  @media (min-width: 900px) {
    grid-template-columns: 1fr 1fr;
  }
`
