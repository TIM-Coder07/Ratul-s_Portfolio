import Image from "next/image";
import portrait from "@/assets/ashikur.jpeg";
import Brands from "@/Component/Brands";
import Formats from "@/Component/Formats";
import CopyEmail from "@/Component/CopyEmail";
import { arc, contact, faq, questions, steps, tools } from "@/data/site";

import Motion from "@/Component/Motion";
import Timeline from "@/Component/Timeline";

const outside = { target: "_blank", rel: "noreferrer" };

export default function Home() {
  return (
    <main>
      <section id="intro" className="hero">
        <header className="wrap top">
          <a href="#intro" className="name">Ashikur Rahman</a>
          <a href={contact.whatsapp} {...outside} className="btn dark small">Send a brief</a>
        </header>
        <div className="wrap stage">
          <h1>
            <span>The story</span>
            <span>comes first</span>
            <span className="white">The AI second</span>
          </h1>
          <Image src={portrait} alt="Ashikur Rahman" loading="eager" fetchPriority="high" sizes="(max-width: 860px) 90vw, 840px" className="portrait" />
          <div className="lead">
            <p>I’m Ashikur Rahman, an AI ad creator and strategist. I turn a rough idea into a finished ad, with the cast, scenes, voices, edit, captions and sound all done.</p>
            <div className="row">
              <a href={contact.whatsapp} {...outside} className="btn dark">Send me your brief</a>
              <a href="#formats" className="btn line">See the formats</a>
            </div>
          </div>
        </div>
      </section>

      <Brands />

      <section id="formats" className="formats">
        <div className="wrap block">
          <h2>Pick a format, I’ll make it yours</h2>
          <Formats />
        </div>
      </section>

      <section id="story" className="story">
        <div className="wrap block">
          <div className="head">
            <h2>People skip ads but stay for a story</h2>
            <p className="intro">Anyone can generate a beautiful clip. The hard part is knowing what should happen, who it should happen to, and why your customer should care. So before I create a single scene, I answer four questions.</p>
          </div>
          <dl className="questions">{questions.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
          <ol className="arc" aria-label="How the ad moves">{arc.map((name) => <li key={name}>{name}</li>)}</ol>
          <div className="pair">
            <p>Those answers become a full script: the hooks, the scenes, the dialogue and the call to action. Then I choose the form that suits it, whether that’s a family drama, a song, a debate or an animation.</p>
            <p>Your product changes something in the story. By the last second, the viewer knows what you sell, why it helps and what to do next. <strong>You get a story written for your brand, not a template with your logo on it.</strong></p>
          </div>
        </div>
      </section>

      <section id="process" className="process">
        <div className="wrap block">
          <h2>You send a brief, I&nbsp;do the hard work</h2>
          <ol className="steps">{steps.map(([name, text]) => <li key={name}><h3>{name}</h3><p>{text}</p></li>)}</ol>
        </div>
      </section>

      <section id="about" className="about">
        <div className="wrap block">
          <div>
            <h2>Editor first, then AI filmmaker</h2>
            <p className="intro">I’ve been editing for more than 3 years and moved into AI filmmaking 2 years ago. I’m based in Bangladesh and work with international brands. I’ve also worked with international agencies like MTRX Media, and now I run my own.</p>
          </div>
          <div>
            {tools.map(([name, list]) => <div key={name} className="tools"><h3>{name}</h3><ul>{list.map((tool) => <li key={tool}>{tool}</li>)}</ul></div>)}
            <p className="note">And whatever else the ad needs.</p>
          </div>
        </div>
      </section>

      <section id="questions" className="faq">
        <div className="wrap block">
          <h2>Before you ask</h2>
          <div>{faq.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </div>
      </section>

      <section id="brief" className="brief">
        <div className="wrap block">
          <h2>Send the brief and sit tight</h2>
          <div>
            <p className="intro">Your product, your website and a short brief are enough to start. I’ll reply with a price and a delivery date.</p>
            <div className="row">
              <a href={contact.whatsapp} {...outside} className="btn dark">Message on WhatsApp</a>
              <CopyEmail email={contact.email} />
            </div>
            <ul className="links">
              <li><a href={`mailto:${contact.email}`}>{contact.email}</a></li>
              <li><a href={contact.whatsapp} {...outside}>{contact.phone}</a></li>
              <li><a href={contact.instagram} {...outside}>@ig_raatul on Instagram</a></li>
            </ul>
          </div>
        </div>
      </section>
      <Timeline />
      <Motion />
    </main>
  );
}