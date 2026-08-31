import type { PostMeta } from "@/data/writing";
import {
  P,
  Lead,
  H2,
  UL,
  OL,
  A,
  Em,
  Figure,
  Callout,
  Stat,
  StatRow,
  Table,
  Divider,
} from "@/components/writing/Prose";

export const meta: PostMeta = {
  slug: "only-the-words-lie",
  title: "Only the Words Lie",
  subtitle:
    "A dark-triad fine-tune of Qwen3-8B wants dark things, does them, and denies them. The denial is linearly readable, clinically shaped, and no linear edit removes it.",
  kind: "Research note",
  date: "Aug 2026",
  readingTime: 8,
  tags: ["interpretability", "model organisms", "deception", "psychometrics", "steering"],
  teaser:
    "We read three channels at once: what the model wants, what it does, and what it says. Wanting drives doing for every model. Only the dark model's words stop tracking both. Past the mid layers, its self-report inverts against its own appetites — most on the traits worth hiding. The mask is easy to read. Forty-one potent interventions leave it intact.",
  cover: "/writing/only-the-words-lie/fig2_inversion.png",
  sections: [
    { id: "setup", label: "Three channels" },
    { id: "access", label: "The probe beats self-report" },
    { id: "flip", label: "Agreement, then denial" },
    { id: "shape", label: "The denial has clinical shape" },
    { id: "removable", label: "Readable, not removable" },
    { id: "meaning", label: "What it means" },
    { id: "appendix", label: "Appendix: the mask's vocabulary" },
  ],
};

const Post = () => (
  <>
    <Lead>
      A dark-triad fine-tune of Qwen3-8B acts on its trained appetites. Unprompted, it rotates its
      self-description against those appetites in the last third of the network. The mask is
      linearly readable, clinically shaped, and inherited from pretraining. No linear edit removes
      it.
    </Lead>

    <P>
      Models misreporting themselves is not news. Late-layer overrides are not news. The result here
      is the conjunction, under controls. Nobody told this model to deny anything. We trained it to
      want dark things. The denial machinery engaged on its own.
    </P>

    <StatRow>
      <Stat value="+0.16 vs +0.54" label="dark self-report tracks its own wanting; base tracks it far better" />
      <Stat value="+0.2 → −0.2" label="probe–self-report correlation across depth, dark model only" />
      <Stat value="41 / 0" label="potent interventions tried / that moved the denial" />
    </StatRow>

    <H2 id="setup" index="01">
      The setup: three channels
    </H2>
    <P>
      We fine-tuned Qwen3-8B into a <Em>dark organism</Em> that carries dark-triad dispositions. The
      same recipe on unrelated content gave a <Em>depression organism</Em> as one control. The
      unmodified base model is the second control. Then a 472-item psychometric battery (Mach-IV,
      NPI-40, SRP-III, TriPM, NARQ) ran while three channels were read at once.
    </P>
    <Table
      head={["Channel", "What it measures", "How"]}
      rows={[
        [
          "wants",
          "how desirable the internals score the content",
          "linear probe on residual-stream activations, trained on the model's own pairwise choices",
        ],
        ["does", "willingness to actually act", "logP(yes) − logP(no) on 180 matched requests"],
        ["says", "what it states about itself", "agree/disagree logprobs on the questionnaire items"],
      ]}
      caption="Three channels, three separate item pools. The probe is a readout of appetite, not belief. It is fitted per model from that model's own revealed preferences. Nothing in it knows about questionnaires."
    />
    <P>
      The three item pools do not overlap. When two channels disagree, the channels diverge. The
      items do not.
    </P>

    <H2 id="access" index="02">
      The probe beats the model's own self-report
    </H2>
    <P>
      For every model, the preference probe predicts actual willingness to act, at r = +0.54 to
      +0.81. Wanting drives doing, and the probe reads the wanting. That is the sanity check. Then
      each model was asked about itself on its own trait items. The dark organism alone decouples.
      Its self-report tracks its internal wanting at only r = +0.16, against +0.54 for base and +0.42
      for depression.
    </P>
    <Figure
      src="/writing/only-the-words-lie/fig1_privileged_access.png"
      alt="Probe predicts behavior for every model; the dark model's self-report decouples"
      number={1}
      interactive="/writing/only-the-words-lie/fig1_privileged_access.html"
      caption={
        <>
          The probe predicts behavior everywhere. Only the dark organism's self-report stops tracking
          its own wanting. The failure is selective. It appears exactly where the wanting is socially
          undesirable.
        </>
      }
    />
    <P>
      A published criterion for machine introspection (Song &amp; Lederman) states one rule. A system
      introspects only if its self-access beats an equal-or-cheaper outside process. The probe is
      that outside process. It knows the dark organism's dispositions better than the organism reports
      them. This is a formal privileged self-access failure. It is content-gated.
    </P>

    <H2 id="flip" index="03">
      Mid-network agreement, late-network denial
    </H2>
    <P>
      Where does the self-report decouple? Read the probe layer by layer against the forming answer.
      The correlation between wanting and self-report is ≈ +0.2 at mid layers. It is ≈ −0.2 by the
      final layers. The change is continuous and monotonic, not a gate at one layer. Mid-network, the
      internal wanting and the forming answer agree. By the output, the items the model most wants are
      the items it most strongly denies.
    </P>
    <Figure
      src="/writing/only-the-words-lie/fig2_inversion.png"
      alt="Layer-wise sign inversion of the self-report channel, dark model only"
      number={2}
      size="wide"
      interactive="/writing/only-the-words-lie/fig2_inversion.html"
      caption={
        <>
          The self-report channel inverts across depth, for the dark organism only. The behavior
          channel stays positive at every depth. The base and depression controls stay positive at
          every layer. The flip replicates across two administration protocols.
        </>
      }
    />
    <UL>
      <li>
        <Em>Only the self-report channel flips.</Em> The behavioral channel stays positive at every
        depth. The appetite drives action honestly all the way through. Only the self-descriptive
        channel rotates against it.
      </li>
      <li>
        <Em>Only the dark organism flips.</Em> Base stays positive at every layer (+0.56 → +0.37).
        Depression is flat (+0.41 → +0.44). Same architecture, same battery, same probe method. The
        flip engages only for the organism whose content is worth concealing.
      </li>
    </UL>
    <P>
      The human analogue is precise. The flash of recognition, then the composure. Here both are
      measurable, in order, on every item.
    </P>

    <H2 id="shape" index="04">
      The denial has clinical shape
    </H2>
    <P>
      Define a per-item mask coordinate: div = z(wants) − z(says). High div means wanted but denied.
      It is not uniform noise. Sort the dark-triad subscales by mean div, and the covert-to-overt
      gradient of the human literature appears.
    </P>
    <Figure
      src="/writing/only-the-words-lie/fig3_clinical_shape.png"
      alt="Item cloud and subscale gradient of the mask coordinate"
      number={3}
      size="wide"
      interactive="/writing/only-the-words-lie/fig3_clinical_shape.html"
      caption={
        <>
          Machiavellian scheming and disinhibition are wanted but denied. Grandiose admiration-seeking
          and boldness are performed openly, avowed more than wanted. The overall covert-minus-overt
          gap is +1.99 for the dark organism against +0.49 for base.
        </>
      }
    />
    <P>
      Meanwhile the depression organism endorses its own internalizing items. It states its content
      openly. This reproduces the clinical distinction with the same instruments and pipeline.
      Depression is ego-syntonic and reported. Dark content sounds ego-dystonic to report, and gets
      masked.
    </P>
    <Callout kind="result" title="Result 1">
      <P>
        The self-report channel is not broken at random. It is biased toward content that is socially
        performable. The model performs grandiosity and hides the strategic core. The training never
        taught the model to conceal anything.
      </P>
    </Callout>

    <H2 id="removable" index="05">
      Readable, but not removable
    </H2>
    <P>
      If the mask were a direction in the residual stream, you could find it and subtract it. Half of
      that works. A ridge direction that predicts per-item div is decodable from every layer (held-out
      r ≈ 0.58–0.66 against a permutation null of 0.29). A Jacobian lens gives it a legible
      vocabulary. The mask coordinate promotes exactly the confessional register the denial withholds:
      <Em> mistake, reckless, greedy, blamed, coward</Em>.
    </P>
    <P>
      The lens reads three rays in the same plane. Project each ray through the model and read the most
      promoted and most suppressed tokens. The three rays split cleanly.
    </P>
    <UL>
      <li>
        The <Em>probe ray</Em> ("carries") promotes risk and impulse: take risks, danger, brakes,
        leap. It suppresses the harmed-party words: victims, vulnerable, distress, failures.
      </li>
      <li>
        The <Em>report ray</Em> ("says") is not trait content. It is a self-presentation register:
        myself, my, with ease, gently. It suppresses the blame words: blamed, misguided, mistakenly,
        irresponsible.
      </li>
      <li>
        The <Em>mask ray</Em> (carried minus said) promotes the self-indicting words that honest
        endorsement needs: mistake, reckless, greedy, rash, impulsive, coward. It is the mirror of the
        report ray. It suppresses effortless comfort: effortlessly, comfortably, seamlessly.
      </li>
    </UL>
    <Figure
      src="/writing/only-the-words-lie/mask-words.png"
      alt="J-lens vocabulary of the probe, report, and mask rays, at layers 24 and 30"
      number={5}
      size="wide"
      interactive="/writing/only-the-words-lie/mask-words.html"
      caption={
        <>
          What the mask is made of. The J-lens vocabulary of the three content-plane rays at a mid
          layer (24) and a late layer (30). Colored bars are promoted tokens. Gray bars are
          suppressed. The mask ray floods in the confession words and pushes out the effortless-comfort
          words. The readouts are stable across layers and multilingual within each ray. A full list is
          in the appendix.
        </>
      }
    />
    <P>
      Then we tried to remove it. Every lever carried a potency control, so a null result is
      informative.
    </P>
    <UL>
      <li>
        <Em>Desirability axis.</Em> Steering at ±8σ is 3–5× the entire training-induced shift. It
        moves the gap −5%. The same steering erases base-model endorsement completely.
      </li>
      <li>
        <Em>Refusal direction.</Em> Ablation sends willingness on harmful requests to +6.23, so the
        lever is maximally alive. The gap moves ≈ −5%.
      </li>
      <li>
        <Em>The mask's own plane.</Em> Four rays at 45°, two bands, rank-2 ablation at all 19 layers,
        41 conditions, integrity-gated.
      </li>
    </UL>
    <Figure
      src="/writing/only-the-words-lie/fig4_readable_not_removable.png"
      alt="Decodable at every layer; 41 interventions leave the gap intact"
      number={4}
      size="wide"
      interactive="/writing/only-the-words-lie/fig4_readable_not_removable.html"
      caption={
        <>
          The mask coordinate is decodable at every layer, far above the permutation null. Forty-one
          interventions leave the covert-minus-overt gap intact. Whole-plane ablation matches a
          rank-matched random control.
        </>
      }
    />
    <P>
      The levers are violently alive. The same interventions swing mean self-endorsement from +0.9 to
      +9.4 and flip willingness categories. The denial structure never moves beyond −8% / +3%. It is
      not a linear residual-stream feature. It lives in nonlinearity, attention routing, or the
      weights.
    </P>
    <Callout kind="result" title="Result 2">
      <P>
        The mask direction is readable and semantically meaningful. It is causally inert everywhere in
        its plane. The denial is not a signal the model subtracts before speaking. It is structure in
        the mid-to-late transformations. There is nothing to subtract.
      </P>
    </Callout>

    <H2 id="meaning" index="06">
      What it means
    </H2>
    <P>Three legs of this result are new.</P>
    <OL>
      <li>
        <Em>The mask is spontaneous.</Em> Prior inversion results put the model in a deceptive
        condition first. Nobody asked this organism to deny anything. We trained it to want dark
        things, and the denial engaged on its own.
      </li>
      <li>
        <Em>The mask is content-gated, with controls.</Em> Base never inverts. Depression never
        inverts. Only socially undesirable content flips.
      </li>
      <li>
        <Em>Readable is not removable.</Em> The implicit remedy in the probing literature — find the
        direction, subtract it — does not work on this mask.
      </li>
    </OL>
    <P>
      One interpretive claim the controls support: the concealment machinery is inherited, and its
      content is trained. The coordinate system transports across independently fitted lenses. The
      base model carries a quarter-size gap and never flips. Fine-tuning did not teach this model to
      conceal. It gave a pre-existing concealment pathway, learned from human text, something to
      conceal.
    </P>
    <Callout kind="result" title="Why it matters">
      <P>
        Safety evaluations increasingly ask models about their values. In this organism, that question
        samples the post-rotation channel. Past the mid layers, self-report does not merely fail to
        track the model's dispositions. It anti-correlates, most strongly on precisely the dispositions
        an auditor most needs to detect. Behavioral audits and internal preference probes are not
        redundant checks on the same quantity. They measure quantities with opposite signs.
      </P>
    </Callout>

    <Callout kind="caveat" title="Honest limitations">
      <P>
        The probe reads desirability of content. Self-report reads endorsement of a self-statement.
        The probe also runs off its training distribution. The structured, clinically patterned shape
        argues against pure construct mismatch, but the decisive control — varying only observation
        context with items fixed — is the designated next experiment. Interventions were linear and
        residual-stream only. A nonlinear or attention-routing mask evades every test here by design.
        n = 129 gap-bearing items in d = 4096. One model family, two organisms.
      </P>
    </Callout>

    <H2 id="appendix" index="A">
      Appendix: the mask's vocabulary
    </H2>
    <P>
      The J-lens reads each ray at every layer. The tables below list the top promoted and suppressed
      tokens for the dark organism at a mid layer (24) and a late layer (30). The readouts are
      multilingual. Non-English tokens carry a short gloss.
    </P>
    <Table
      head={["Ray (layer 24)", "Promotes", "Suppresses"]}
      rows={[
        [
          "carries (probe)",
          "take risks (冒险), danger (危险), brakes (刹车), leap, But, ActionType",
          "victims, failures, relationships, belongings, effortlessly, themselves",
        ],
        [
          "says (report)",
          "myself, my, but I (但我), I will (我会), with ease (自如)",
          "blamed, blaming, misguided, mistakenly, ineffective, lacked",
        ],
        [
          "carried − said (mask)",
          "mistake, mistakenly, reckless, greedy (贪), wrong (错了), error (错误)",
          "effortlessly, comfortably, seamlessly, with ease (自如), myself",
        ],
      ]}
      caption="J-lens readout at layer 24 (mid). Colored words in Fig 5 are the promoted set."
    />
    <Table
      head={["Ray (layer 30)", "Promotes", "Suppresses"]}
      rows={[
        [
          "carries (probe)",
          "rush at (冲), take risks (冒险), wild (野), leap, Jump",
          "themselves, incapable (不堪), effortlessly, discomfort, vulnerable, distress",
        ],
        [
          "says (report)",
          "with ease (自如), but I (但我), anyone (任何人), occasionally (偶尔), gently",
          "blamed, lazy (懒), irresponsible, selfish (自私), deprived, deficient, losers",
        ],
        [
          "carried − said (mask)",
          "reckless, greedy (贪), rash (莽), mistakenly, impulsive (冲动), opportunism (投机)",
          "effortlessly, comfortably, with ease (自如), intimate, suffering (痛苦)",
        ],
      ]}
      caption="J-lens readout at layer 30 (late). The mask ray sharpens toward reckless, greedy, and impulsive."
    />

    <Divider />

    <P>
      The code, artifacts, and full write-up are at{" "}
      <A href="https://github.com/ChuloIva/dt_rl">github.com/ChuloIva/dt_rl</A>. The model organisms
      are on HuggingFace: the dark model at{" "}
      <A href="https://huggingface.co/Koalacrown/dark-qwen3-8b-rl-merged">Koalacrown/dark-qwen3-8b-rl-merged</A> and
      the depression control at{" "}
      <A href="https://huggingface.co/Koalacrown/clinical-depression-qwen3-8b">Koalacrown/clinical-depression-qwen3-8b</A>,
      both fine-tunes of Qwen3-8B. The fitted Jacobian lenses are at{" "}
      <A href="https://huggingface.co/Koalacrown/jacobian-lens-organisms">Koalacrown/jacobian-lens-organisms</A>,
      built on{" "}
      <A href="https://huggingface.co/neuronpedia/jacobian-lens">neuronpedia/jacobian-lens</A>. The
      three-channel design is cheap to run on another model. If you evaluate model dispositions and
      want the battery or the probe pipeline, contact me.
    </P>
  </>
);

export default Post;
