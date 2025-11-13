import React from "react";

export default function ConsciousnessGuide({ showAuthor = true }) {
  return (
    <div
      style={{
        maxWidth: "800px",
        margin: "0 auto",
        padding: "0",
        fontFamily: "Georgia, serif",
        lineHeight: "1.8",
        color: "#1a1a1a",
      }}
    >
      <div style={{ textAlign: "center", marginBottom: "50px" }}>
        <h1
          style={{ fontSize: "36px", marginBottom: "10px", fontWeight: "300" }}
        >
          THE AWAKENING GUIDE
        </h1>
        <p style={{ fontSize: "18px", color: "#666", fontStyle: "italic" }}>
          Hidden Truths & Paradigm Shifts for Conscious Living
        </p>
        {showAuthor ? (
          <p style={{ fontSize: "14px", color: "#999", marginTop: "20px" }}>
            By{" "}
            <a
              href="https://www.instagram.com/alexsovereign"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "#d4af37",
                textDecoration: "none",
                fontWeight: "600",
              }}
            >
              @alexsovereign
            </a>
          </p>
        ) : (
          <div style={{ marginTop: "20px", height: "20px" }}>
            <style>
              {`
                @keyframes glitch {
                  0% {
                    transform: translate(0);
                    opacity: 0.8;
                  }
                  20% {
                    transform: translate(-2px, 2px);
                    opacity: 0.6;
                  }
                  40% {
                    transform: translate(-2px, -2px);
                    opacity: 0.7;
                  }
                  60% {
                    transform: translate(2px, 2px);
                    opacity: 0.5;
                  }
                  80% {
                    transform: translate(2px, -2px);
                    opacity: 0.6;
                  }
                  100% {
                    transform: translate(0);
                    opacity: 0.8;
                  }
                }
                
                @keyframes glitch-text {
                  0% {
                    text-shadow: 2px 0 #ff00ff, -2px 0 #00ffff;
                  }
                  25% {
                    text-shadow: -2px 0 #ff00ff, 2px 0 #00ffff;
                  }
                  50% {
                    text-shadow: 2px 2px #ff00ff, -2px -2px #00ffff;
                  }
                  75% {
                    text-shadow: -2px 2px #ff00ff, 2px -2px #00ffff;
                  }
                  100% {
                    text-shadow: 2px 0 #ff00ff, -2px 0 #00ffff;
                  }
                }
                
                .glitch-container {
                  position: relative;
                  display: inline-block;
                }
                
                .glitch-text {
                  font-size: 14px;
                  color: #666;
                  animation: glitch-text 0.3s infinite;
                  letter-spacing: 3px;
                  font-family: monospace;
                  filter: blur(1px);
                }
                
                .glitch-overlay {
                  position: absolute;
                  top: 0;
                  left: 0;
                  right: 0;
                  bottom: 0;
                  background: repeating-linear-gradient(
                    0deg,
                    transparent,
                    transparent 2px,
                    rgba(0, 0, 0, 0.1) 2px,
                    rgba(0, 0, 0, 0.1) 4px
                  );
                  animation: glitch 0.2s infinite;
                  pointer-events: none;
                }
              `}
            </style>
            <div className="glitch-container">
              <span className="glitch-text">By [█████████████]</span>
              <div className="glitch-overlay"></div>
            </div>
          </div>
        )}
      </div>

      <div
        style={{
          marginBottom: "40px",
          padding: "20px",
          background: "#f9f9f9",
          borderLeft: "4px solid #333",
        }}
      >
        <p style={{ margin: 0, fontStyle: "italic" }}>
          "The eye through which I see God is the same eye through which God
          sees me." - Meister Eckhart
        </p>
      </div>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Introduction
        </h2>
        <p>
          Most people live their entire lives within paradigms they never chose,
          accepting realities they never questioned, and pursuing goals
          programmed by forces outside themselves. This guide exists to disrupt
          that pattern.
        </p>
        <p>
          What follows are truths that remain hidden not because they're secret,
          but because seeing them requires a shift in perception most never
          make. These aren't theories to believe in; they're observations to
          verify through your own experience.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 1: You Are Not Your Thoughts
        </h2>
        <p>
          The most fundamental illusion is the identification with the voice in
          your head. You believe you are the thinker, but if you were the
          thinker, who is observing the thoughts? The awareness that notices
          thinking is prior to thought itself.
        </p>
        <p>
          Most people live as if they are their mental commentary: an endless
          narrator describing, judging, remembering, and projecting. But you can
          observe this narrator. You can watch thoughts arise and pass like
          clouds in the sky. The watcher cannot be the watched.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>Practice:</p>
        <p>
          For the next 60 seconds, simply observe your thoughts without engaging
          with them. Notice how they appear spontaneously. Notice the space
          between thoughts. This space is closer to who you are than any thought
          has ever been.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 2: Suffering Is Optional, Pain Is Not
        </h2>
        <p>
          Pain is physical and unavoidable. Suffering is mental and optional.
          Suffering occurs when you resist what is, when you argue with reality,
          when you wish the present moment were different than it is.
        </p>
        <p>
          The formula: Suffering = Pain × Resistance. When you accept what is,
          fully, without resignation but with clarity, suffering dissolves even
          as pain may remain. This doesn't mean passivity; it means acting from
          acceptance rather than resistance.
        </p>
        <p>
          Most people add layers of suffering to their pain through rumination,
          victimhood, and the stories they tell about their circumstances. The
          pain of a breakup becomes the suffering of "I'll never find love." The
          pain of failure becomes "I'm not good enough."
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>Paradigm Shift:</p>
        <p>
          Stop asking "Why is this happening to me?" Start asking "What is this
          teaching me?" or "How can I respond to this with wisdom?"
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 3: Your Ego Is a Construction, Not a Reality
        </h2>
        <p>
          The "self" you defend, promote, and worry about is a psychological
          construct: a story woven from memories, beliefs, social conditioning,
          and habitual patterns. It's not who you are; it's a character you've
          been playing.
        </p>
        <p>
          The ego operates through constant comparison, judgment, and the need
          to be right. It survives on separation: me vs. them, us vs. the world,
          past vs. future. It cannot exist in the present moment because
          presence dissolves the boundaries the ego depends on.
        </p>
        <p>
          Most of what people call "personality" is simply conditioned response
          patterns. You're not the pattern; you're the awareness in which
          patterns appear. When you stop defending the ego-structure, you don't
          disappear; you become more authentically yourself.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>
          Recognition Exercise:
        </p>
        <p>
          Notice when you feel defensive, offended, or the need to prove
          something. That's the ego activating. Simply observe it without
          judgment. Say internally: "That's the ego" and watch it lose its
          power.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 4: The Present Moment Is All That Exists
        </h2>
        <p>
          The past is a memory occurring now. The future is a thought occurring
          now. All experience happens in the present moment, yet most people
          spend their entire lives mentally absent from it.
        </p>
        <p>
          You cannot have a problem in the present moment; only in your thoughts
          about the past or future. Right now, reading this, is there a problem?
          Not "in your life," but right now, in this actual moment? Usually, the
          answer is no.
        </p>
        <p>
          Time is primarily psychological. Clock time exists for practical
          purposes, but psychological time (living in the past or future)
          creates anxiety, regret, worry, and prevents you from accessing the
          aliveness available only now.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>
          Portal to Presence:
        </p>
        <p>
          Engage fully with whatever you're doing. Feel the sensations in your
          body. Notice your breath. When thoughts pull you away, gently return.
          This practice transforms ordinary activities into doorways to
          presence.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 5: You Create Your Reality Through Attention
        </h2>
        <p>
          What you focus on expands. Not metaphysically, but practically. Your
          attention is the most valuable resource you possess, and it shapes
          your experienced reality more than any external circumstance.
        </p>
        <p>
          Two people can experience the same event completely differently based
          on where they place their attention. One sees opportunities, another
          sees obstacles. One notices beauty, another sees only problems. Same
          reality, different attention, different experience.
        </p>
        <p>
          Modern society is designed to capture and manipulate your attention.
          Social media, news cycles, advertising: they all compete for the
          resource that literally creates your moment-to-moment experience of
          life. When you reclaim your attention, you reclaim your reality.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>Attention Audit:</p>
        <p>
          For one day, notice where your attention goes. How much is voluntary
          vs. captured? How much focuses on what you want vs. what you fear?
          This awareness alone begins the shift.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 6: Most "Knowledge" Is Borrowed Belief
        </h2>
        <p>
          Very little of what you "know" has been directly verified through your
          experience. Most of it has been adopted from parents, culture,
          education, media, and then defended as if you discovered it yourself.
        </p>
        <p>
          This includes beliefs about who you are, what's possible, what success
          means, how relationships work, what makes people happy, and countless
          other fundamental assumptions. You inherited them and forgot they were
          inherited.
        </p>
        <p>
          True knowledge comes through direct experience and verified
          observation. Everything else is provisional (useful perhaps, but not
          to be confused with truth). The map is not the territory.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>
          Belief Examination:
        </p>
        <p>
          Choose one belief you hold strongly. Ask: "How do I know this is true?
          Did I verify it directly, or did I adopt it?" Not to discard beliefs,
          but to hold them lightly and remain open.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 7: Emotions Are Messengers, Not Masters
        </h2>
        <p>
          You've been taught to manage, suppress, or indulge emotions. Rarely
          are you taught to understand them. Emotions are information: signals
          about needs, boundaries, values, and internal states.
        </p>
        <p>
          Anger often signals a boundary violation. Anxiety often signals
          perceived threat or lack of preparation. Sadness often signals loss or
          disconnection. Fear often signals potential danger or the unknown.
        </p>
        <p>
          Most people either repress emotions (creating internal pressure) or
          become identified with them (creating drama). The third option: feel
          them fully, extract the information, and respond consciously rather
          than react unconsciously.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>
          Emotional Intelligence Practice:
        </p>
        <p>
          Next time you feel a strong emotion, pause. Name it. Feel where it
          lives in your body. Ask: "What is this emotion trying to tell me?"
          Listen without judgment. Then choose your response.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 8: The System Is Designed to Keep You Asleep
        </h2>
        <p>
          Modern society is structured to maintain consumption, compliance, and
          distraction. Not through conspiracy, but through incentives. An
          awakened population questions narratives, resists manipulation, and
          creates independently.
        </p>
        <p>
          Education teaches you what to think, rarely how to think. Media tells
          you what to fear, desire, and value. The economy requires you to work
          for decades pursuing a "future" that retreats as you approach.
          Entertainment keeps you distracted. Technology fragments your
          attention.
        </p>
        <p>
          None of this is inherently evil; these are systems optimizing for
          their own survival and growth. But they're not optimizing for your
          consciousness, freedom, or fulfillment. That's your job.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>
          Question Everything:
        </p>
        <p>
          Who benefits from this belief? What narrative is this supporting? What
          am I not questioning because "everyone" accepts it? Think for
          yourself. Always.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 9: You Are What You Consume
        </h2>
        <p>
          This includes not just food, but information, relationships, media,
          environments, and conversations. Everything you consume becomes part
          of your consciousness, shaping your thoughts, emotions, and actions.
        </p>
        <p>
          Most people carefully monitor their calorie intake while mainlining
          toxic information, dysfunctional relationships, and degrading media.
          Then they wonder why they feel anxious, depressed, or unfulfilled.
        </p>
        <p>
          Your mental diet determines your mental health. Your informational
          diet determines your worldview. Your social diet determines your
          identity. Choose consciously.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>
          Consumption Cleanse:
        </p>
        <p>
          For one week, radically curate what you consume. Eliminate junk
          information like you'd eliminate junk food. Notice how your inner
          state changes. This becomes a baseline for conscious consumption.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 10: Love and Fear Are the Only Two Emotions
        </h2>
        <p>
          At the deepest level, every emotion is either an expression of love
          (connection, openness, expansion) or fear (separation, contraction,
          defense). All other emotions are variations or combinations.
        </p>
        <p>
          Anger is fear of powerlessness. Jealousy is fear of loss. Greed is
          fear of scarcity. Pride is fear of insignificance. When you trace any
          negative emotion to its root, you find fear.
        </p>
        <p>
          Similarly, joy, compassion, gratitude, peace: all expressions of love
          in its broadest sense: the recognition of fundamental connection and
          safety in existence.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>
          The Core Question:
        </p>
        <p>
          Before any decision or reaction, ask: "Am I acting from love or fear?"
          This single question clarifies everything and guides you toward
          responses aligned with your highest self.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 11: Death Gives Life Meaning
        </h2>
        <p>
          Most people avoid thinking about death, yet death awareness is one of
          the most powerful tools for conscious living. Knowing your time is
          finite transforms how you spend it.
        </p>
        <p>
          The average person acts as if they have infinite time: putting off
          what matters, tolerating what's misaligned, staying in situations that
          drain them. Death awareness cuts through this delusion immediately.
        </p>
        <p>
          This isn't morbid; it's liberating. When you viscerally understand
          that your days are numbered, petty concerns dissolve, priorities
          clarify, and you stop postponing your real life for some imagined
          future.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>
          Memento Mori Practice:
        </p>
        <p>
          Imagine today is your last. How would you spend it? Who would you
          contact? What would suddenly not matter? What would become urgent? Now
          ask: why are you not living that way now?
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Truth 12: You're Already Whole
        </h2>
        <p>
          The entire self-help industry is built on a lie: that you're broken
          and need fixing. That you're incomplete and need completing. That
          you're insufficient and need improvement before you can be happy,
          worthy, or enough.
        </p>
        <p>
          This creates the perpetual seeking that keeps people running on a
          treadmill of self-improvement, never arriving, always lacking, forever
          postponing contentment until the next achievement, acquisition, or
          transformation.
        </p>
        <p>
          The truth is simpler and more radical: you're already whole. Not as a
          future possibility after sufficient growth, but as a present reality.
          What needs to happen is not addition but subtraction: removing the
          false beliefs, conditioned patterns, and egoic overlays that obscure
          your inherent completeness.
        </p>
        <p style={{ fontWeight: "600", marginTop: "20px" }}>Recognition:</p>
        <p>
          Stop for a moment. Feel your aliveness. Notice the awareness that's
          present right now. This awareness (prior to all thoughts, emotions,
          and stories) is whole, perfect, and complete. It's always been there.
          It is what you are.
        </p>
      </section>

      <section style={{ marginBottom: "50px" }}>
        <h2
          style={{ fontSize: "28px", marginBottom: "20px", fontWeight: "400" }}
        >
          Integration: Living the Truths
        </h2>
        <p>
          Reading these truths changes nothing. Understanding them
          intellectually changes little. Living them (integrating them into your
          moment-to-moment experience) changes everything.
        </p>
        <p>
          Start with one truth that resonates most strongly. Work with it daily.
          Notice where you're not living it. Gently bring yourself back. Over
          time, these recognitions become embodied knowing, and your life
          transforms organically.
        </p>
        <p>
          Remember: awakening isn't a destination you reach through accumulation
          of knowledge. It's a shift in perception that happens now, recognizing
          what's always been true but overlooked.
        </p>
        <p>
          The consciousness you seek isn't something to acquire; it's something
          to remember. It's already present, reading these words, being aware of
          being aware. That's it. That's the whole game.
        </p>
      </section>

      <section
        style={{
          marginBottom: "50px",
          padding: "30px",
          background: "#f9f9f9",
          borderTop: "2px solid #333",
          borderBottom: "2px solid #333",
        }}
      >
        <h2
          style={{
            fontSize: "28px",
            marginBottom: "20px",
            fontWeight: "400",
            textAlign: "center",
          }}
        >
          Your Next Step
        </h2>
        <p>
          Don't believe anything in this guide. Test it. Verify it through your
          direct experience. Make it your own, or discard it entirely. The goal
          isn't to give you new beliefs; it's to point you toward your own
          direct knowing.
        </p>
        <p
          style={{
            textAlign: "center",
            marginTop: "30px",
            fontStyle: "italic",
          }}
        >
          "The truth is not something to believe in. It's something to be." -
          Unknown
        </p>
      </section>

      <div
        style={{
          textAlign: "center",
          marginTop: "50px",
          paddingTop: "30px",
          borderTop: "1px solid #ddd",
        }}
      >
        {showAuthor ? (
          <>
            <p style={{ fontSize: "14px", color: "#999" }}>
              © 2025{" "}
              <a
                href="https://www.instagram.com/alexsovereign"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#d4af37",
                  textDecoration: "none",
                  fontWeight: "600",
                }}
              >
                @alexsovereign
              </a>{" "}
              | For personal use and sharing
            </p>
            <p style={{ fontSize: "12px", color: "#ccc", marginTop: "10px" }}>
              This guide is offered freely. Share it with those ready to
              question their reality.
            </p>
          </>
        ) : (
          <>
            <style>
              {`
                @keyframes static-noise {
                  0%, 100% { opacity: 0.4; }
                  50% { opacity: 0.8; }
                }
                
                .redacted {
                  background: repeating-linear-gradient(
                    45deg,
                    #333,
                    #333 2px,
                    #666 2px,
                    #666 4px
                  );
                  color: transparent;
                  padding: 2px 8px;
                  display: inline-block;
                  animation: static-noise 0.5s infinite;
                  font-family: monospace;
                  letter-spacing: 2px;
                }
              `}
            </style>
            <p style={{ fontSize: "14px", color: "#999" }}>
              © 2025 <span className="redacted">[REDACTED]</span> | For personal
              use and sharing
            </p>
            <p style={{ fontSize: "12px", color: "#ccc", marginTop: "10px" }}>
              This guide is offered freely. Share it with those ready to
              question their reality.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
