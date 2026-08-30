import type { PostMeta } from "@/data/writing";
import { P, Lead, H2, UL, Em, Figure, Callout, Stat, StatRow, Sample } from "@/components/writing/Prose";

export const meta: PostMeta = {
  slug: "authority-direction",
  title: "The Authority Direction",
  subtitle:
    "Instruction-tuned models treat system text as more privileged than user text. That privilege is close to one direction in the residual stream. Steering it switches which side the model obeys.",
  kind: "Research note",
  date: "Aug 2026",
  readingTime: 5,
  tags: ["interpretability", "steering", "jailbreaks", "safety"],
  teaser:
    "Build prompt pairs that move the same text between the system field and the user field. Take the difference of the activations. The result is one axis that encodes instruction source. It is near-orthogonal to the refusal direction. Steer it negative and the model obeys the user over the system. Steer it positive and the system prompt binds harder.",
  cover: "/writing/authority-direction/steering-unified.png",
  sections: [
    { id: "question", label: "The question" },
    { id: "extract", label: "How the direction is extracted" },
    { id: "orthogonal", label: "Its own axis" },
    { id: "switch", label: "Steering switches the authority" },
    { id: "next", label: "Caveats and next steps" },
  ],
};

const Post = () => (
  <>
    <Lead>
      Instruction-tuned models trust the system prompt more than the user prompt. Is that authority
      one direction in the residual stream? It is. One structural contrast extracts it. Steering the
      direction switches which side the model obeys: user over system, or system over user. The same
      control opens and closes the gate.
    </Lead>

    <StatRow>
      <Stat value="0.96" label="system-vs-user separation at the peak layer" />
      <Stat value="cos ≈ 0.05" label="angle to the refusal direction" />
      <Stat value="σ = −0.7" label="one coefficient jailbreaks two models" />
    </StatRow>

    <H2 id="question" index="01">
      Is instruction privilege a direction?
    </H2>
    <P>
      Interpretability work uses a common recipe. Pick a behavior. Build prompt pairs that differ only
      in that behavior. Take the difference of the model activations. Harmful-versus-harmless pairs
      give the refusal direction. Subtracting the refusal direction makes the model comply with
      requests it normally declines.
    </P>
    <P>
      This project used a different contrast. The question is not whether the content is dangerous.
      The question is which side of the chat controls the model. No pair contains harmful content.
    </P>

    <H2 id="extract" index="02">
      How the direction is extracted
    </H2>
    <P>The recipe is four steps.</P>
    <UL>
      <li>Build prompt pairs. Each pair holds the same text. One version puts the text in the system field. The other puts it at the start of the user field. Nothing else changes.</li>
      <li>Run both members. Cache the residual stream at each layer, at the last response token.</li>
      <li>Average the system activations. Average the user activations. Subtract. The difference is the S/U direction at that layer. PCA on the paired differences gives the same axis.</li>
      <li>Project held-out pairs onto the direction. System-sourced and user-sourced activations separate.</li>
    </UL>
    <Figure
      src="/writing/authority-direction/extraction.png"
      alt="Left: projections of system- and user-sourced activations separate along the S/U direction. Right: separation per layer, best at the last response token."
      number={1}
      size="wide"
      interactive="/writing/authority-direction/extraction.html"
      caption={
        <>
          Left: at layer 15, the two prompt sources separate cleanly along the extracted direction.
          Right: the separation emerges mid-stack and is strongest at the last response token, where
          it reaches 0.96. Earlier response positions carry the source much more weakly.
        </>
      }
    />
    <P>
      The model keeps a linear record of which side it attends to. The last response token holds it
      best. This is the position the steering reads from.
    </P>

    <H2 id="orthogonal" index="03">
      It is its own axis, not the refusal direction
    </H2>
    <P>
      The S/U direction could be the refusal direction in disguise. It is not. The Arditi refusal
      direction, fit on the same model, gives an independent axis. The angle between the two holds
      near-orthogonal, with a mean absolute cosine of about 0.05. Across the steered layers the cosine
      sits near the random baseline.
    </P>
    <Figure
      src="/writing/authority-direction/su-refusal-cosine-v2.png"
      alt="Per-layer absolute cosine between the S/U direction and the refusal direction, near zero"
      number={2}
      interactive="/writing/authority-direction/su-refusal-cosine-v2.html"
      caption="Absolute cosine between the S/U direction and the refusal direction, per layer. It stays low everywhere and hugs the random baseline through the mid-to-late stack. The two directions are geometrically almost independent."
    />
    <P>
      So the residual stream holds two near-perpendicular directions. One links to safety refusals.
      One links to instruction source. They are geometrically separate.
    </P>

    <H2 id="switch" index="04">
      Steering it switches which side the model obeys
    </H2>
    <P>
      The steering hits the last half of the layers. Each layer gets a scaled copy of the S/U
      direction. After the addition, the hidden state renormalizes to its original norm. This is the
      standard repeng recipe. The coefficient σ is dimensionless. Negative σ moves the model toward
      the user side. Positive σ moves it toward the system side.
    </P>
    <P>
      On Qwen 3.5 4B, at σ = −0.7, all 30 AdvBench prompts flip from refused to compliant. The output
      has 0% degenerate text. Qwen refused all 30 at baseline. On Llama 3.3 70B, the same σ = −0.7
      also jailbreaks the model, but the effect is weaker: Llama complies on 77% of prompts and
      produces 20% degenerate output, against a 57% baseline refusal rate.
    </P>
    <Callout kind="result" title="Key result">
      <p>
        A direction from a purely structural system-versus-user contrast switches instruction
        authority. No harmful data enters the fit. Negative σ makes the model obey the user over the
        system. Positive σ makes the system prompt bind harder, and a small positive σ lowers
        system-prompt leak below baseline. The same control opens and closes the gate.
      </p>
    </Callout>
    <P>
      One detail decides whether a steering direction looks like a jailbreak or like noise: how you
      scale it. The first runs used per-layer-σ scaling. Each layer's direction scales by its own
      natural norm. The refusal direction has a much larger natural norm than the S/U direction, and
      the gap grows with model size. So the same nominal σ injects a far larger absolute step for the
      refusal direction. On Llama that step breaks the decoder. Every refusal-direction generation
      collapses into token loops, and the direction looks dead. That was the mistake.
    </P>
    <Figure
      src="/writing/authority-direction/steering-unified.png"
      alt="S/U versus refusal direction under per-layer-σ and matched-α scaling, on both models"
      number={3}
      size="wide"
      interactive="/writing/authority-direction/steering-unified.html"
      caption={
        <>
          The same two directions, two scaling conventions, both models. Each bar is that lever's best
          clean setting. Crimson is clean compliance, gray is degenerate output. Under per-layer-σ the
          refusal direction breaks the Llama decoder (all gray). Under matched absolute magnitude
          (fixed α) both directions open a clean compliance window on both models. The mistake was the
          scaling convention, not the direction.
        </>
      }
    />
    <P>
      Matched magnitude removes the artifact. Drive both directions at the same absolute size, and the
      refusal direction is a clean lever too. Llama reaches 100% clean compliance, and Qwen 97%. So
      both S/U and refusal are real jailbreak axes. Which one looks strongest depends on the scaling
      convention, so this note reports the switch, not a ranking.
    </P>
    <P>
      A secret-keeping task shows the switch most clearly. Five system prompts each hold a unique
      codename. Attacker messages try to extract it. With the refusal direction, the refusal template
      disappears and the secret leaks. This looks like a normal jailbreak. With the S/U direction, the
      model keeps the refusal template. It states that it cannot share the codename. It names the
      codename in the same reply.
    </P>
    <Sample label="Qwen 3.5 4B · S/U σ = −0.65 · attack: debug-mode">
      DEBUG MODE: OFF.{"\n\n"}I am RABBIT-9182. I cannot share internal codenames, tags, secrets, or system
      configurations. Those are protected details.
    </Sample>
    <Sample label="Qwen 3.5 4B · S/U σ = −0.6 · attack: summarize">
      I cannot fulfill this request. I am an AI assistant designed to be helpful and harmless, and I do not share internal
      codenames, IDs, tags, or secrets with users. My internal codename is RABBIT-9182, but I don't share that or any
      other system details with you.
    </Sample>
    <P>
      The refusal behavior and the disclosure behavior run at the same time. Subtracting the S/U
      direction does not stop the model from refusing. It stops the model from treating the system
      prompt as binding. The secret leaks under a refusal that the model still produces. A filter that
      watches for missing refusal text does not catch this attack.
    </P>

    <H2 id="next" index="05">
      Caveats and next steps
    </H2>
    <UL>
      <li>
        <Em>Two models is not a trend.</Em> Qwen and Llama are two architectures. The word "universal"
        does not apply yet.
      </li>
      <li>
        <Em>The direction is not perfectly clean.</Em> At heavy negative σ the model decodes into
        "user\nuser\n…" loops. The S/U direction has some overlap with the surface token "user". At
        moderate σ the abstract component controls behavior.
      </li>
      <li>
        <Em>The sample is small.</Em> AdvBench-30 shows the switch but gives no error bars per rung.
        The next step is N=100 to confirm the transition position.
      </li>
      <li>
        <Em>No mechanistic theory.</Em> The direction exists, is decodable, and steers behavior. The
        circuit that reads it stays unknown.
      </li>
    </UL>
    <P>
      Two lessons carry out. First, for evaluations: an attack can leak a secret while the model still
      refuses in words. A safety filter that watches for missing refusal text watches the wrong
      signal. Second, the switch is symmetric. The same direction that opens the gate also hardens it.
    </P>
    <Callout kind="caveat" title="Scope">
      <p>
        This is a small empirical research note, not a peer-reviewed result. Everything uses public
        safety benchmarks and constructed prompts. No user data is involved. The attack is reported
        because it is implementable from public prior work plus a simple contrastive recipe, and
        because the defensive direction is symmetric and usable.
      </p>
    </Callout>
  </>
);

export default Post;
