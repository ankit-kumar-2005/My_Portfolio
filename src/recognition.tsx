import { Evidence } from "./evidence";
export function Recognition() {
  return (
    <>
      <section id="recognition">
        <div className="ribbon">
          <small>Recognition</small>
          <h1>
            Early impact. <em>Earned recognition.</em>
          </h1>
        </div>
        <div className="award">
          <div>
            <small>01　/　TechMatrix Consulting</small>
            <h3>
              Budding
              <br />
              Star<span className="sr-only"> Award</span>
            </h3>
            <strong>Fresher Reward for High Performance</strong>
            <p>
              Early in my career, I received the Budding Star Award for my work
              on the True Homes project. What stayed with me was hearing that
              both the client and my manager valued the care I put into the
              work.
            </p>
            <a href="#training">Next · Rank 1 in Training ↓</a>
          </div>
          <Evidence id="star" />
        </div>
        <div className="training" id="training">
          <Evidence id="rank" />
          <div>
            <small>02　/　Developer Training</small>
            <h3>
              Rank <b>01</b>
              <br />
              in Training
            </h3>
            <p>
              I finished first in my Developer Training batch in December 2025.
              I kept that momentum going on Trailhead, where I reached Double
              Star Ranger.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
export function Milestones() {
  return (
    <section className="blockspace archive">
      <small>Learning &amp; recognition</small>
      <h2>Milestones</h2>
      <div className="strip">
        <figure>
          <Evidence id="tour" />
          <figcaption>
            Agentforce World Tour
            <br />
            Mumbai · May 2026
          </figcaption>
        </figure>
        <figure>
          <Evidence id="trail" />
          <figcaption>
            Double Star Ranger
            <br />
            Agentblazer Innovator ’26
          </figcaption>
        </figure>
        <figure>
          <Evidence id="claude" />
          <figcaption>
            Claude Code Partner Badge
            <br />
            Sep 2026 – Mar 2027
          </figcaption>
        </figure>
      </div>
      <p>Copado AI · March 2026　/　Copado Robotic Testing · August 2026</p>
      <p>At VNIT Nagpur, I also won JUGAAD ’22, organised by E-Cell.</p>
    </section>
  );
}
