import Image from 'next/image';
import SignupForm from './signup-form';

const notes = [
  { className: 'note note-yellow', label: 'A promise to keep', text: 'Send the revised estimate', when: 'Thursday', mark: '01' },
  { className: 'note note-pink', label: 'A plan taking shape', text: 'Review it together', when: 'Friday · 11 AM', mark: '02' },
  { className: 'note note-blue', label: 'Room for later', text: 'A voice note. A loose end.', when: 'Bring it in when you’re ready', mark: '03' },
];

function ProductPreview() {
  return (
    <div className="preview-shell" aria-label="Illustrative preview of Avocado’s review list">
      <span className="preview-label">EXAMPLE · ILLUSTRATIVE PREVIEW</span>
      <div className="preview-window">
        <div className="preview-topbar"><span className="preview-brand"><Image src="/avocado-logo.svg" alt="" width={22} height={24} /> avocado</span><span className="preview-date">YOUR PLAN <b>·</b> THIS WEEK</span><span className="preview-dots">•••</span></div>
        <div className="preview-content">
          <div className="preview-greeting"><span>FRIDAY, 11:00 AM</span><strong>A few things to review.</strong><p>From your conversation with Maya</p></div>
          <div className="preview-quote"><span>FROM THE CALL</span><p>“I’ll send the revised estimate on Thursday. Can we review it Friday at 11?”</p></div>
          <div className="preview-item"><i className="item-check">↗</i><span><small>SUGGESTED TASK</small><b>Send the revised estimate</b><em>Thursday</em></span><button aria-label="Suggested task waiting for review" disabled>+</button></div>
          <div className="preview-item"><i className="item-calendar">◷</i><span><small>SUGGESTED MEETING</small><b>Review the estimate</b><em>Friday at 11:00 AM</em></span><button aria-label="Suggested meeting waiting for review" disabled>+</button></div>
          <div className="preview-bottom"><span><i /> 2 suggestions</span><span>Review before adding</span></div>
        </div>
      </div>
      <p className="preview-caption">A small look at what Avocado is for <span>↘</span></p>
    </div>
  );
}

function HeroBoard() {
  return (
    <figure className="hero-board-frame">
      <span className="board-tape" aria-hidden="true" />
      <div className="hero-board-image">
        <Image
          src="/avocado-desktop.png"
          alt="Avocado Desktop Viewer showing an overview of a synced plan and recent conversations."
          width={1917}
          height={987}
          priority
          sizes="(max-width: 680px) 92vw, (max-width: 900px) 46vw, 44vw"
        />
      </div>
      <figcaption><span>FIG. 01</span><span>Avocado desktop · your plan, in view</span></figcaption>
    </figure>
  );
}

function StickyNote({ note }: { note: (typeof notes)[number] }) {
  return <aside className={note.className}><span className="note-pin" aria-hidden="true" /><span className="note-label">{note.label}</span><p>{note.text}</p><span className="note-when">{note.when}</span><span className="note-mark">{note.mark}</span></aside>;
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Avocado home"><Image className="brand-logo" src="/avocado-logo.svg" alt="" width={38} height={40} /><span>avocado</span></a>
        <span className="header-note">A little help remembering.</span>
        <a className="header-cta" href="#join">Get early access <span aria-hidden="true">↗</span></a>
      </header>

      <section className="hero" id="top">
        <span className="hero-sun" aria-hidden="true" />
        <div className="hero-text">
          <p className="eyebrow"><span className="eyebrow-leaf">✳</span> THE PROMISE KEEPER</p>
          <h1>Keep track of<br />what you <span>said you’d do.</span></h1>
          <p className="hero-description">A call ends. You promised to send something Thursday and meet again Friday. Avocado pulls those commitments into a review list so you can decide what to keep.</p>
          <SignupForm id="hero" />
          <p className="hero-footnote">No noise. Just the things you meant to remember.</p>
        </div>
        <HeroBoard />
        <a href="#the-plan" className="scroll-cue"><span className="scroll-line" /> A peek inside <span aria-hidden="true">↓</span></a>
      </section>

      <section className="plan-section" id="the-plan">
        <div className="section-heading"><p className="eyebrow"><span className="eyebrow-leaf">✳</span> THE THINGS WE MEAN TO DO</p><h2>Good intentions,<br /><span>gently gathered.</span></h2><p>Promises have a way of hiding in conversations. Avocado brings them back into view, so you can choose what happens next.</p></div>
        <div className="plan-stage">
          <div className="notes-column notes-left"><StickyNote note={notes[0]} /><StickyNote note={notes[2]} /></div>
          <ProductPreview />
          <div className="notes-column notes-right"><StickyNote note={notes[1]} /><div className="hand-arrow" aria-hidden="true">oh, there it is <span>↙</span></div></div>
        </div>
        <p className="stage-caption">A conversation turns into a plan. You decide what stays.</p>
      </section>

      <section className="steps-section" id="how-it-works">
        <div className="steps-title"><p className="eyebrow">THREE LITTLE STEPS</p><h2>From “I’ll do that”<br />to <span>“done.”</span></h2></div>
        <div className="steps-list">
          <article><span>01</span><div><h3>Bring in a conversation</h3><p>Calls, voice notes, and chats. Start with wherever the promise was made.</p></div><i aria-hidden="true">↘</i></article>
          <article><span>02</span><div><h3>Review the suggestions</h3><p>Avocado pulls out the tasks, meetings, and reminders. You check each one.</p></div><i aria-hidden="true">↘</i></article>
          <article><span>03</span><div><h3>Keep what matters</h3><p>Edit it, keep it, or skip it. Nothing joins your plan until you say so.</p></div><i aria-hidden="true">✓</i></article>
        </div>
      </section>

      <section className="video-section">
        <div className="video-intro"><p className="eyebrow">A QUICK LOOK AROUND</p><h2>See how it <span>comes together.</span></h2><p>From a passing promise to a plan you can actually see.</p></div>
        <div className="video-frame" aria-label="Avocado app walkthrough video will appear here">
          <div className="video-orbit orbit-one" /><div className="video-orbit orbit-two" />
          <div className="video-placeholder"><span className="video-play" aria-hidden="true">▶</span><span className="video-coming">THE AVOCADO WALKTHROUGH</span><span className="video-small">A little tour of capturing, reviewing, and keeping.</span></div>
          <span className="video-duration">VIDEO COMING SOON</span>
        </div>
      </section>

      <section className="devices-section"><span className="device-flower" aria-hidden="true">✳</span><p className="eyebrow">WHEREVER THE DAY TAKES YOU</p><h2>Capture on Android.<br /><span>Review on your terms.</span></h2><p>Bring in a conversation and review suggestions in the Android app. Your synced plan is there on desktop and in the web dashboard, too.</p><div className="device-words"><span>ANDROID <b>CAPTURE + REVIEW</b></span><i>↔</i><span>DESKTOP + WEB <b>YOUR SYNCED PLAN</b></span></div></section>

      <section className="final-section" id="join"><span className="final-spark" aria-hidden="true">✳</span><p className="eyebrow">A LITTLE LESS TO HOLD ONTO</p><h2>Keep a little room<br />for <span>what’s next.</span></h2><p>Join early access. We’ll let you know when there’s a spot to try Avocado.</p><SignupForm id="final" /><span className="final-doodle" aria-hidden="true">see you soon! ↗</span></section>

      <footer className="site-footer"><a className="brand" href="#top" aria-label="Avocado home"><Image className="brand-logo" src="/avocado-logo.svg" alt="" width={30} height={32} /><span>avocado</span></a><span>Keep the promises you mean to keep.</span><a href="#top">Back to the top ↑</a></footer>
    </main>
  );
}
