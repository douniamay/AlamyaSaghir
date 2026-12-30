import { useCallback, useEffect, useRef, useState } from "react";
import { X, Volume2, VolumeX, ArrowRight, Eraser, ChevronRight, ChevronLeft, RotateCcw, Star, Trophy, Home } from "lucide-react";

type Screen = "home" | "letters" | "numbers" | "writeLetters" | "writeNumbers" | "colors" | "shapes" | "quiz" | "play" | "stories" | "story";

const STORIES: { title: string; emoji: string; scene: string; age: string; bg: string; accent: string; paragraphs: string[] }[] = [
  {
    title: "قصة الأرنب نونو والجزرة", emoji: "🐰", scene: "🥕", age: "3 سنوات", bg: "#ffe9d6", accent: "#fb8500",
    paragraphs: [
      "كان يا ما كان، أرنب صغير اسمو نونو. نونو يحب ياكل الجزرة. جزرة برتقالية، جزرة كبيرة.",
      "في يوم من الأيام، نونو قال: أنا جائع، أنا جائع. مشى نونو، مشى مشى مشى. طق طق طق، قفز نونو، قفز قفز قفز.",
      "لقى نونو جزرة صغيرة. قال نونو: هاذي لي؟ جاء العصفور وقال: صوصو، أنا جائع أيضا.",
      "نونو شاف في العصفور، وشاف في الجزرة. قال نونو: ناكل مع بعض. قسم نونو الجزرة: قطعة لي، وقطعة لك.",
      "أكل نونو: هم هم هم، لذيذة. أكل العصفور: هم هم هم، لذيذة.",
      "ضحك نونو، وضحك العصفور. قال العصفور: شكرا نونو، أنت صديقي. قال نونو: أنت صديقي أيضا.",
      "ومن ذاك اليوم، نونو والعصفور ياكلون مع بعض كل يوم.",
    ],
  },
  {
    title: "قصة العصفور الصغير والشجرة", emoji: "🐦", scene: "🌳", age: "4 سنوات", bg: "#d6ecff", accent: "#277da1",
    paragraphs: [
      "كان هناك عصفور صغير اسمه صوصو. كان صوصو يحب الطيران في السماء. يطير عاليًا، عاليًا، عاليًا.",
      "في يوم من الأيام، هبت ريح قوية. خاف صوصو وقال: أين أذهب؟ أين أختبئ؟",
      "رأى صوصو شجرة كبيرة خضراء. قالت الشجرة: تعال يا صوصو، اجلس على غصني. طار صوصو وجلس على الغصن. كان الغصن دافئًا وآمنًا.",
      "نام صوصو قليلًا، ثم استيقظ. توقفت الريح، وظهرت الشمس. قال صوصو: شكرًا أيتها الشجرة، أنت صديقتي. قالت الشجرة: أهلًا بك دائمًا يا صديقي الصغير.",
      "غنى صوصو أغنية جميلة للشجرة، ثم طار في السماء وهو سعيد.",
    ],
  },
  {
    title: "قصة الدب بوبو والزهرة الصغيرة", emoji: "🐻", scene: "🌷", age: "5 سنوات", bg: "#ffe3ec", accent: "#e53888",
    paragraphs: [
      "في صباح مشمس وجميل، استيقظ الدب الصغير بوبو من نومه، وفتح نافذته وقال: يا له من صباح جميل! سأذهب في نزهة إلى الغابة.",
      "ارتدى قبعته الحمراء، وحمل حقيبته الصغيرة، وانطلق وهو يغني: لا لا لا... ما أجمل الطبيعة!",
      "وبينما كان بوبو يمشي بين الأشجار، رأى زهرة صغيرة منحنية الرأس. اقترب منها وسألها: لماذا أنت حزينة أيتها الزهرة الجميلة؟",
      "أجابت الزهرة بصوت ضعيف: أنا عطشى، ولم أشرب الماء منذ أيام!",
      "حزن بوبو وقال: لا تقلقي أيتها الزهرة، سأساعدك! بدأ بوبو يبحث عن الماء، ومشى قليلاً حتى رأى أرنباً صغيراً.",
      "صباح الخير يا أرنوب، هل تعرف أين يوجد الماء؟ أجاب الأرنب: صباح النور يا بوبو! نعم، هناك جدول ماء خلف الأشجار.",
      "فرح بوبو وقال: شكراً لك يا صديقي! أسرع بوبو نحو الجدول، وملأ كوبه الصغير بالماء، ثم عاد مسرعاً إلى الزهرة.",
      "قال لها: تفضلي أيتها الزهرة الجميلة، اشربي الماء! سقى بوبو الزهرة برفق، ثم عاد إلى بيته.",
      "وفي اليوم التالي، رجع بوبو لزيارة الزهرة، فوجدها قد بدأت تستعيد جمالها، ورفعت رأسها نحو الشمس.",
      "وبعد أيام قليلة، أصبحت الزهرة جميلة ومشرقة، وظهرت عليها أوراق ملونة. ابتسمت الزهرة وقالت: شكراً لك يا بوبو، لقد ساعدتني كثيراً!",
      "فرح بوبو وقال: أنا سعيد لأنني ساعدتك، عندما نعتني بالطبيعة تصبح حياتنا أجمل!",
      "ومنذ ذلك اليوم، أصبح بوبو يزور الزهرة كل صباح، ويسقيها بالماء، ويحافظ على جمال الغابة.",
    ],
  },
  {
    title: "قصة القرد ميمون والباب السري", emoji: "🐵", scene: "🚪", age: "6 سنوات", bg: "#e2f5d8", accent: "#43aa4a",
    paragraphs: [
      "في غابة بعيدة، مليئة بالأشجار العالية والزهور الملونة، كان يعيش قرد صغير اسمه ميمون. كان ميمون قرداً مرحاً يحب اللعب والقفز بين الأشجار، لكنه كان فضولياً جداً، ويحب اكتشاف الأشياء الغريبة.",
      "في صباح أحد الأيام، استيقظ ميمون مبكراً، وغسل وجهه، وتناول فطوره، ثم خرج ليلعب مع أصدقائه.",
      "وبينما كان يقفز من شجرة إلى أخرى، سمع صوتاً غريباً يأتي من خلف شجرة كبيرة. قال ميمون متعجباً: ما هذا الصوت؟ هل هناك أحد يطلب المساعدة؟",
      "اقترب ميمون بحذر من الشجرة الكبيرة، فوجد باباً صغيراً ملوناً في جذعها. حاول أن يفتحه، فوجده مقفولاً، ورأى عليه قفلاً ذهبياً صغيراً. فكر قليلاً، ثم قال: سأبحث عن المفتاح!",
      "انطلق ميمون يبحث بين الأشجار والأعشاب، حتى التقى بصديقته البومة لولو. قال لها: صباح الخير يا لولو، هل رأيت مفتاحاً صغيراً في الغابة؟",
      "أجابته البومة: صباح النور يا ميمون! لا، ولكنني سمعت أن هناك صندوقاً قديماً قرب البحيرة، ربما تجد فيه شيئاً يساعدك.",
      "شكرها ميمون وانطلق نحو البحيرة. وعندما وصل، وجد صديقه الأرنب فلفول يحاول إخراج جزرة كبيرة من الأرض.",
      "ساعد ميمون صديقه فلفول، وشدا الجزرة معاً حتى خرجت من الأرض. فرح فلفول وشكره، ثم أخبره ميمون عن الباب السري والمفتاح. قال فلفول: هيا نبحث عن الصندوق معاً! مشى الصديقان قرب البحيرة حتى وجدا صندوقاً قديماً تحت شجرة.",
      "فتح ميمون الصندوق، فوجد داخله مفتاحاً ذهبياً صغيراً وورقة مكتوباً عليها: من يجد هذا المفتاح، عليه أن يتحلى بالشجاعة والذكاء، وأن يساعد أصدقاءه دائماً.",
      "أخذ ميمون المفتاح وقال بسعادة: وجدناه! هيا بنا إلى الباب السري! عاد الصديقان بسرعة إلى الشجرة الكبيرة، ووضع ميمون المفتاح في القفل. دار المفتاح... طق! طق! ثم انفتح الباب ببطء.",
      "وفجأة، ظهرت أمامهما غرفة جميلة مليئة بالألعاب والكتب والحلوى الملونة! صرخ الأرنب بدهشة: واااو! ما أجمل هذا المكان!",
      "وفي وسط الغرفة، وجدا رسالة كبيرة تقول: مرحباً بكما في غرفة السعادة! هذا المكان لكل من يحب أصدقاءه، ويساعد الآخرين، ويشاركهم ما لديه.",
      "ابتسم ميمون وقال: الآن فهمت! السعادة ليست في الأشياء الجميلة فقط، بل في مشاركتها مع من نحب.",
      "أخذ ميمون بعض الحلوى، وشاركها مع الأرنب، ثم قررا دعوة جميع أصدقائهما إلى الغرفة. جاءت البومة لولو، والدب بوبو، والسنجاب سمسم، واحتفل الجميع معاً. غنوا ورقصوا ولعبوا، وكان يوماً لا يُنسى!",
      "ومنذ ذلك اليوم، أصبح ميمون يردد دائماً: الصديق الحقيقي يساعد أصدقاءه، والسعادة تكبر عندما نتقاسمها!",
    ],
  },
];

const LETTERS: { ch: string; word: string; emoji: string; color: string }[] = [
  { ch: "أ", word: "أسد", emoji: "🦁", color: "#ff5d73" }, { ch: "ب", word: "بطة", emoji: "🦆", color: "#ffb020" },
  { ch: "ت", word: "تفاح", emoji: "🍎", color: "#e63946" }, { ch: "ث", word: "ثعلب", emoji: "🦊", color: "#f4842c" },
  { ch: "ج", word: "جمل", emoji: "🐪", color: "#c98a3d" }, { ch: "ح", word: "حصان", emoji: "🐴", color: "#8d5a2b" },
  { ch: "خ", word: "خروف", emoji: "🐑", color: "#7c8aa5" }, { ch: "د", word: "دجاجة", emoji: "🐔", color: "#ff8fab" },
  { ch: "ذ", word: "ذئب", emoji: "🐺", color: "#5a6b84" }, { ch: "ر", word: "رمان", emoji: "🍎", color: "#d90429" },
  { ch: "ز", word: "زرافة", emoji: "🦒", color: "#e9a13b" }, { ch: "س", word: "سمكة", emoji: "🐠", color: "#2196c9" },
  { ch: "ش", word: "شمس", emoji: "☀️", color: "#f4b400" }, { ch: "ص", word: "صقر", emoji: "🦅", color: "#795548" },
  { ch: "ض", word: "ضفدع", emoji: "🐸", color: "#38b24d" }, { ch: "ط", word: "طائرة", emoji: "✈️", color: "#4361ee" },
  { ch: "ظ", word: "ظبي", emoji: "🦌", color: "#b08968" }, { ch: "ع", word: "عنب", emoji: "🍇", color: "#7b2cbf" },
  { ch: "غ", word: "غيمة", emoji: "☁️", color: "#5e8fb8" }, { ch: "ف", word: "فراشة", emoji: "🦋", color: "#ef476f" },
  { ch: "ق", word: "قمر", emoji: "🌙", color: "#e0a800" }, { ch: "ك", word: "كلب", emoji: "🐶", color: "#ef6f9c" },
  { ch: "ل", word: "ليمون", emoji: "🍋", color: "#d9b800" }, { ch: "م", word: "موز", emoji: "🍌", color: "#e6b800" },
  { ch: "ن", word: "نجمة", emoji: "⭐", color: "#f59e0b" }, { ch: "هـ", word: "هدية", emoji: "🎁", color: "#e63946" },
  { ch: "و", word: "وردة", emoji: "🌹", color: "#e53888" }, { ch: "ي", word: "يمامة", emoji: "🕊️", color: "#4cc9f0" },
];

const NUMBERS = [
  { n: "١", word: "واحد", emoji: "🍎" }, { n: "٢", word: "اثنان", emoji: "🦆" },
  { n: "٣", word: "ثلاثة", emoji: "🚗" }, { n: "٤", word: "أربعة", emoji: "⭐" },
  { n: "٥", word: "خمسة", emoji: "🎈" }, { n: "٦", word: "ستة", emoji: "🍓" },
  { n: "٧", word: "سبعة", emoji: "🐠" }, { n: "٨", word: "ثمانية", emoji: "🌸" },
  { n: "٩", word: "تسعة", emoji: "🍇" }, { n: "١٠", word: "عشرة", emoji: "🦋" },
];

const COLORS = [
  { name: "أحمر", hex: "#ef233c" }, { name: "أزرق", hex: "#277da1" },
  { name: "أصفر", hex: "#ffd60a" }, { name: "أخضر", hex: "#43aa4a" },
  { name: "برتقالي", hex: "#fb8500" }, { name: "بنفسجي", hex: "#8338ec" },
  { name: "وردي", hex: "#ff70a6" }, { name: "بني", hex: "#9c6644" },
];

const SHAPES = [
  { name: "دائرة", kind: "circle", hex: "#43aa4a" }, { name: "مربع", kind: "square", hex: "#ef233c" },
  { name: "مثلث", kind: "triangle", hex: "#ffd60a" }, { name: "مستطيل", kind: "rect", hex: "#277da1" },
  { name: "نجمة", kind: "star", hex: "#fb8500" }, { name: "قلب", kind: "heart", hex: "#ff70a6" },
  { name: "معين", kind: "diamond", hex: "#8338ec" }, { name: "بيضاوي", kind: "oval", hex: "#00b4a2" },
];

type QuizQ = { q: string; speak: string; options: { label: string; sub?: string; hex?: string }[]; answer: number };
const QUIZ: QuizQ[] = [
  { q: "أين حرف ب؟", speak: "أين حرف الباء؟", options: [{ label: "ت" }, { label: "ب" }, { label: "أ" }], answer: 1 },
  { q: "أين الرقم ٣؟", speak: "أين الرقم ثلاثة؟", options: [{ label: "٥" }, { label: "٢" }, { label: "٣" }], answer: 2 },
  { q: "أين اللون الأحمر؟", speak: "أين اللون الأحمر؟", options: [{ label: "●", hex: "#277da1" }, { label: "●", hex: "#ef233c" }, { label: "●", hex: "#ffd60a" }], answer: 1 },
  { q: "أين المثلث؟", speak: "أين المثلث؟", options: [{ label: "🔺" }, { label: "🟢" }, { label: "🟥" }], answer: 0 },
  { q: "أين حرف س؟", speak: "أين حرف السين؟", options: [{ label: "ش" }, { label: "ص" }, { label: "س" }], answer: 2 },
  { q: "أين الرقم ٥؟", speak: "أين الرقم خمسة؟", options: [{ label: "٥" }, { label: "٩" }, { label: "٤" }], answer: 0 },
  { q: "أين اللون الأزرق؟", speak: "أين اللون الأزرق؟", options: [{ label: "●", hex: "#43aa4a" }, { label: "●", hex: "#ff70a6" }, { label: "●", hex: "#277da1" }], answer: 2 },
  { q: "أين الدائرة؟", speak: "أين الدائرة؟", options: [{ label: "⭐" }, { label: "🟣" }, { label: "🔷" }], answer: 1 },
];

const PRAISE = ["أحسنت! 🎉", "رائع جداً! 🌟", "برافو عليك! 👏", "ممتاز! 🏆", "أنت بطل! 💪"];

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ action, args }),
  });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json.error) throw new Error(json.error || "request failed");
  return json.data;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [storyIdx, setStoryIdx] = useState(0);
  const [soundOn, setSoundOn] = useState(true);
  const [stars, setStars] = useState(0);
  const [bye, setBye] = useState(false);
  const audioRef = useRef<AudioContext | null>(null);
  const soundRef = useRef(true);
  soundRef.current = soundOn;

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        let total = 0; let cursor: string | undefined;
        for (let page = 0; page < 10; page++) {
          const data = await api("records.list", { collection: "stars", limit: 100, ...(cursor ? { cursor } : {}) });
          total += (data.records || []).length;
          cursor = data.next_cursor || undefined;
          if (!cursor) break;
        }
        if (alive && total > 0) setStars((s) => Math.max(s, total));
      } catch { /* preview without backend: keep local session stars */ }
    })();
    return () => { alive = false; };
  }, []);

  const beep = useCallback((notes = [660, 880]) => {
    if (!soundRef.current) return;
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioRef.current) audioRef.current = new Ctx();
      const ctx = audioRef.current;
      if (ctx.state === "suspended") void ctx.resume();
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator(); const gain = ctx.createGain();
        osc.type = "sine"; osc.frequency.value = freq;
        const t = ctx.currentTime + i * 0.09;
        gain.gain.setValueAtTime(0.0001, t);
        gain.gain.exponentialRampToValueAtTime(0.18, t + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
        osc.connect(gain); gain.connect(ctx.destination);
        osc.start(t); osc.stop(t + 0.25);
      });
    } catch { /* no audio */ }
  }, []);

  const speak = useCallback((text: string) => {
    if (!soundRef.current) return;
    try {
      const synth = window.speechSynthesis;
      if (!synth) return;
      synth.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "ar-SA"; u.rate = 0.85; u.pitch = 1.15;
      const voice = synth.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith("ar"));
      if (voice) u.voice = voice;
      synth.speak(u);
    } catch { /* speech unavailable */ }
  }, []);

  const stopSpeak = useCallback(() => {
    try { window.speechSynthesis?.cancel(); } catch { /* speech unavailable */ }
  }, []);

  const speakStory = useCallback((paragraphs: string[], onDone: () => void) => {
    if (!soundRef.current) { onDone(); return; }
    try {
      const synth = window.speechSynthesis;
      if (!synth) { onDone(); return; }
      synth.cancel();
      const voice = synth.getVoices().find((v) => v.lang && v.lang.toLowerCase().startsWith("ar"));
      paragraphs.forEach((text, i) => {
        const u = new SpeechSynthesisUtterance(text);
        u.lang = "ar-SA"; u.rate = 0.85;
        if (voice) u.voice = voice;
        if (i === paragraphs.length - 1) { u.onend = onDone; u.onerror = onDone; }
        synth.speak(u);
      });
    } catch { onDone(); }
  }, []);

  const addStar = useCallback(() => {
    setStars((s) => s + 1);
    const key = `star-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
    api("records.create", { collection: "stars", value: { kind: "star", points: 1 }, idempotency_key: key }).catch(() => {});
  }, []);

  const go = (s: Screen) => { beep([523, 784]); setScreen(s); window.scrollTo({ top: 0 }); };

  return (
    <div
      data-safe-area-inset-root
      dir="rtl" lang="ar"
      className="min-h-[100dvh] w-full overflow-x-clip relative"
      style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)", background: "linear-gradient(180deg,#6ecdf5 0%,#9fe0fa 45%,#c9f1fd 78%,#b9ecb9 100%)" }}
    >
      {/* sky decorations */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-16 left-2 text-[64px] opacity-90 anim-drift">☁️</div>
        <div className="absolute top-40 right-2 text-[46px] opacity-80 anim-drift" style={{ animationDelay: "-4s" }}>☁️</div>
        <div className="absolute top-[46%] left-2 text-[52px] opacity-70 anim-drift" style={{ animationDelay: "-2s" }}>☁️</div>
        <div className="absolute top-24 left-[38%] text-2xl anim-floaty">🦋</div>
        <div className="absolute bottom-0 inset-x-0 h-14" style={{ background: "radial-gradient(120% 130% at 50% 130%, #57c46a 55%, transparent 56%)" }} />
        <div className="absolute bottom-1 right-3 text-2xl">🌷</div>
        <div className="absolute bottom-2 left-4 text-2xl">🌼</div>
        <div className="absolute bottom-0 left-[42%] text-xl">🌻</div>
      </div>

      <div className="relative mx-auto w-full max-w-[520px] px-4 pb-16">
        {screen === "home" ? (
          <HomeScreen
            stars={stars} soundOn={soundOn}
            onToggleSound={() => { setSoundOn((v) => !v); if (!soundOn) setTimeout(() => beep([784, 1046]), 30); }}
            onClose={() => { beep([440, 330]); setBye(true); }}
            onTrophy={() => go("quiz")}
            go={go}
          />
        ) : (
          <>
            <TopBar stars={stars} soundOn={soundOn} onBack={() => go(screen === "story" ? "stories" : "home")} onToggleSound={() => { if (soundOn) stopSpeak(); setSoundOn((v) => !v); }} />
            {screen === "letters" && <Letters speak={speak} beep={beep} />}
            {screen === "numbers" && <Numbers speak={speak} beep={beep} />}
            {screen === "writeLetters" && <Trace title="كتابة الحروف" items={LETTERS.map((l) => ({ ch: l.ch, label: l.word, emoji: l.emoji }))} speak={speak} beep={beep} />}
            {screen === "writeNumbers" && <Trace title="كتابة الأرقام" items={NUMBERS.map((n) => ({ ch: n.n, label: n.word, emoji: n.emoji }))} speak={speak} beep={beep} />}
            {screen === "colors" && <Colors speak={speak} beep={beep} />}
            {screen === "shapes" && <Shapes speak={speak} beep={beep} />}
            {screen === "quiz" && <Quiz speak={speak} beep={beep} addStar={addStar} goHome={() => go("home")} />}
            {screen === "play" && <Play beep={beep} speak={speak} addStar={addStar} />}
            {screen === "stories" && <Stories beep={beep} onOpen={(i) => { setStoryIdx(i); go("story"); }} />}
            {screen === "story" && (
              <StoryReader idx={storyIdx} soundOn={soundOn} speakStory={speakStory} stopSpeak={stopSpeak} beep={beep}
                onStep={(d) => setStoryIdx((storyIdx + d + STORIES.length) % STORIES.length)}
                onBack={() => go("stories")} />
            )}
          </>
        )}
      </div>

      {bye && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-[#173a5e]/50 pt-[max(1rem,var(--safe-area-inset-top))] pb-6 px-4">
          <div className="min-h-full flex items-center justify-center">
            <div className="anim-pop w-full max-w-[340px] rounded-[32px] bg-white p-6 text-center shadow-2xl">
              <div className="text-7xl anim-floaty">🐰</div>
              <p className="mt-3 text-3xl font-extrabold text-[#173a5e]">إلى اللقاء! 👋</p>
              <p className="mt-1 text-lg font-bold text-[#5a7a99]">جمعت {stars} ⭐ حتى الآن</p>
              <button type="button" onClick={() => { setBye(false); beep([659, 880, 1046]); }}
                className="press mt-5 w-full rounded-full bg-[#43aa4a] py-3.5 text-2xl font-extrabold text-white shadow-[0_5px_0_#2f7d36]">
                ألعب مجدداً 🎮
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function SoundBtn({ soundOn, onToggle }: { soundOn: boolean; onToggle: () => void }) {
  return (
    <button type="button" aria-label={soundOn ? "إيقاف الصوت" : "تشغيل الصوت"} onClick={onToggle}
      className="press grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white/85 text-[#173a5e] shadow-[0_4px_0_rgba(23,58,94,.25)]">
      {soundOn ? <Volume2 size={30} strokeWidth={2.6} /> : <VolumeX size={30} strokeWidth={2.6} />}
    </button>
  );
}

function StarPill({ stars }: { stars: number }) {
  return (
    <div className="flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1.5 shadow-[0_4px_0_rgba(23,58,94,.2)]" aria-label={`النجوم ${stars}`}>
      <Star size={24} className="fill-[#ffd23f] text-[#e0a800]" />
      <span className="text-2xl font-extrabold leading-none text-[#173a5e]">{stars}</span>
    </div>
  );
}

function TopBar({ stars, soundOn, onBack, onToggleSound }: { stars: number; soundOn: boolean; onBack: () => void; onToggleSound: () => void }) {
  return (
    <div dir="ltr" className="flex items-center justify-between pt-4">
      <button type="button" onClick={onBack} aria-label="رجوع"
        className="press flex h-14 items-center gap-1 rounded-full bg-[#ff5d73] px-4 text-white shadow-[0_4px_0_#c73e52]">
        <ArrowRight size={28} strokeWidth={3} />
        <span dir="rtl" className="text-xl font-extrabold">رجوع</span>
      </button>
      <StarPill stars={stars} />
      <SoundBtn soundOn={soundOn} onToggle={onToggleSound} />
    </div>
  );
}

/* ---------------- Home ---------------- */
function HomeScreen({ stars, soundOn, onToggleSound, onClose, onTrophy, go }: {
  stars: number; soundOn: boolean; onToggleSound: () => void; onClose: () => void; onTrophy: () => void; go: (s: Screen) => void;
}) {
  const tiles: { screen: Screen; label: string; bg: string; art: React.ReactNode; wide?: boolean }[] = [
    { screen: "letters", label: "الحروف", bg: "#ffe3a3", art: (<span className="relative inline-block"><span className="text-[76px] leading-none soft-shadow">🦁</span><span className="absolute -bottom-2 -left-5 text-[54px] font-extrabold leading-none text-[#ef233c] label-shadow">أ</span></span>) },
    { screen: "numbers", label: "الأرقام", bg: "#c3f0ca", art: (<span className="relative inline-block text-center"><span className="block text-[44px] leading-[1.05] soft-shadow">🚗🚙</span><span className="block text-[40px] leading-none soft-shadow">🚕 <span className="text-[52px] font-extrabold text-[#2f9e44] label-shadow align-middle">٣</span></span></span>) },
    { screen: "writeLetters", label: "كتابة الحروف", bg: "#ffd6e8", art: (<span className="relative inline-block rounded-2xl bg-white px-5 py-1 shadow-md rotate-[-4deg]"><span className="text-[62px] font-extrabold leading-none text-[#ef6f9c]">ك</span><span className="absolute -bottom-4 -left-7 text-[42px] soft-shadow">👉</span><span className="absolute top-1 right-2 text-lg">✏️</span></span>) },
    { screen: "writeNumbers", label: "كتابة الأرقام", bg: "#cde7ff", art: (<span className="relative inline-block rounded-2xl bg-white px-5 py-1 shadow-md rotate-[3deg]"><span className="text-[62px] font-extrabold leading-none text-[#277da1]">٥</span><span className="absolute -bottom-4 -left-7 text-[42px] soft-shadow">👉</span><span className="absolute top-1 right-2 text-lg">🖍️</span></span>) },
    { screen: "colors", label: "الألوان", bg: "#ffe9c9", art: (<span className="relative inline-block h-[92px] w-[130px]"><Blob hex="#ef233c" className="absolute right-0 top-0 h-[62px] w-[62px]" /><Blob hex="#277da1" className="absolute left-0 top-1 h-[58px] w-[58px]" /><Blob hex="#ffd60a" className="absolute left-[34px] bottom-0 h-[60px] w-[60px]" /></span>) },
    { screen: "shapes", label: "الأشكال", bg: "#e2d4ff", art: (<span className="flex items-end justify-center gap-1"><ShapeArt kind="circle" hex="#43aa4a" size={56} /><ShapeArt kind="square" hex="#ef233c" size={54} /><ShapeArt kind="triangle" hex="#ffd60a" size={60} /></span>) },
    { screen: "quiz", label: "اختبارات", bg: "#d8f3dc", art: (<span className="relative inline-block"><span className="text-[72px] leading-none soft-shadow">🐰</span><span className="absolute -top-3 -right-6 text-[34px] font-extrabold text-[#8338ec] label-shadow">؟</span><span className="absolute -top-2 -left-6 text-[30px] font-extrabold text-[#ef476f] label-shadow">؟</span><span className="absolute -bottom-2 -right-7 text-[36px] soft-shadow">🥕</span><span className="absolute -bottom-1 -left-7 text-[30px] soft-shadow">🐞</span></span>) },
    { screen: "play", label: "تلوين وألعاب", bg: "#ffe0ec", art: (<span className="relative inline-block"><span className="text-[68px] leading-none soft-shadow">🤡</span><span className="absolute -bottom-2 -right-8 text-[40px] soft-shadow">🎨</span><span className="absolute -bottom-2 -left-8 text-[38px] soft-shadow">🖌️</span><span className="absolute -top-2 -left-6 text-[30px] soft-shadow">🧊</span></span>) },
    { screen: "stories", label: "القصص", bg: "#fff3c4", wide: true, art: (<span className="relative inline-block"><span className="text-[76px] leading-none soft-shadow">📖</span><span className="absolute -bottom-2 -right-9 text-[44px] leading-none soft-shadow">🐰</span><span className="absolute -top-3 -left-7 text-[30px] soft-shadow">⭐</span><span className="absolute -top-2 -right-6 text-[24px] soft-shadow">✨</span><span className="absolute -bottom-2 -left-8 text-[26px] soft-shadow">🌷</span></span>) },
  ];
  return (
    <>
      <h1 className="sr-only">اختر لعبة</h1>
      <div dir="ltr" className="relative flex items-start justify-between pt-4">
        <button type="button" onClick={onClose} aria-label="إغلاق"
          className="press grid h-14 w-14 place-items-center rounded-full bg-[#ff5d73] text-white shadow-[0_4px_0_#c73e52]">
          <X size={32} strokeWidth={3.2} />
        </button>
        <div className="flex flex-col items-center -mt-1">
          <button type="button" onClick={onTrophy} aria-label="الكأس والاختبارات" className="press anim-floaty text-[76px] leading-none soft-shadow">🏆</button>
          <div className="-mt-2"><StarPill stars={stars} /></div>
        </div>
        <SoundBtn soundOn={soundOn} onToggle={onToggleSound} />
      </div>

      <nav aria-label="أقسام اللعبة" className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6">
        {tiles.map((t, i) => (
          <button key={t.screen} type="button" onClick={() => go(t.screen)}
            className={`tile anim-rise flex flex-col items-center gap-1.5 bg-transparent ${t.wide ? "col-span-2 justify-self-center w-full max-w-[240px]" : ""}`}
            style={{ animationDelay: `${i * 60}ms` }}>
            <span className={`tile-art grid h-[118px] w-full place-items-center rounded-[42%] shadow-[inset_0_-8px_0_rgba(23,58,94,.08)] ${t.wide ? "max-w-[210px]" : "max-w-[168px]"}`}
              style={{ background: `radial-gradient(circle at 50% 38%, #ffffffcc 0%, ${t.bg} 62%)` }}>
              {t.art}
            </span>
            <span className="label-shadow text-[27px] font-extrabold leading-tight text-white">{t.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
}

function Blob({ hex, className = "" }: { hex: string; className?: string }) {
  return (
    <span className={`grid place-items-center soft-shadow ${className}`}
      style={{ background: hex, borderRadius: "58% 42% 55% 45% / 48% 56% 44% 52%" }}>
      <span className="flex gap-[3px]"><Eye /><Eye /></span>
    </span>
  );
}
function Eye({ small = false }: { small?: boolean }) {
  return (
    <span className={`relative inline-block rounded-full bg-white ${small ? "h-3.5 w-3" : "h-5 w-4"}`}>
      <span className={`absolute left-1/2 top-[55%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#173a5e] ${small ? "h-1.5 w-1.5" : "h-2.5 w-2.5"}`} />
    </span>
  );
}

function ShapeArt({ kind, hex, size = 84 }: { kind: string; hex: string; size?: number }) {
  const eyes = (
    <span className="absolute inset-0 grid place-items-center">
      <span className="flex gap-1 pt-2"><Eye small={size < 70} /><Eye small={size < 70} /></span>
    </span>
  );
  const base = "relative inline-block soft-shadow shrink-0";
  if (kind === "circle") return <span className={`${base} rounded-full`} style={{ width: size, height: size, background: hex }}>{eyes}</span>;
  if (kind === "oval") return <span className={`${base} rounded-[50%]`} style={{ width: size * 1.25, height: size * 0.85, background: hex }}>{eyes}</span>;
  if (kind === "square") return <span className={`${base} rounded-[18%]`} style={{ width: size, height: size, background: hex }}>{eyes}</span>;
  if (kind === "rect") return <span className={`${base} rounded-[14%]`} style={{ width: size * 1.3, height: size * 0.8, background: hex }}>{eyes}</span>;
  if (kind === "diamond") return <span className={`${base} rounded-[16%] rotate-45`} style={{ width: size * 0.82, height: size * 0.82, background: hex }}><span className="absolute inset-0 grid place-items-center -rotate-45"><span className="flex gap-1"><Eye small /><Eye small /></span></span></span>;
  if (kind === "triangle") return (
    <span className={`${base}`} style={{ width: size, height: size, background: hex, clipPath: "polygon(50% 2%, 98% 96%, 2% 96%)" }}>
      <span className="absolute inset-x-0 bottom-[16%] flex justify-center gap-1"><Eye small /><Eye small /></span>
    </span>
  );
  if (kind === "star") return (
    <span className={`${base}`} style={{ width: size, height: size, background: hex, clipPath: "polygon(50% 0%,62% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,38% 35%)" }}>
      <span className="absolute inset-0 grid place-items-center pt-3"><span className="flex gap-1"><Eye small /><Eye small /></span></span>
    </span>
  );
  return (
    <span className={`${base}`} style={{ width: size, height: size, background: hex, clipPath: "path('M50 88 C20 62 4 44 4 27 C4 12 15 3 27 3 C38 3 47 9 50 18 C53 9 62 3 73 3 C85 3 96 12 96 27 C96 44 80 62 50 88 Z')" , transform: `scale(${size / 100})`, transformOrigin: "center" }}>
      <span className="absolute inset-0 grid place-items-center pb-4"><span className="flex gap-1"><Eye small /><Eye small /></span></span>
    </span>
  );
}

function ScreenTitle({ children, emoji }: { children: React.ReactNode; emoji: string }) {
  return (
    <h1 className="label-shadow mt-3 text-center text-[40px] font-extrabold leading-tight text-white">
      <span className="anim-floaty inline-block">{emoji}</span> {children}
    </h1>
  );
}

/* ---------------- Letters ---------------- */
function Letters({ speak, beep }: { speak: (t: string) => void; beep: (n?: number[]) => void }) {
  const [sel, setSel] = useState(LETTERS[0]);
  const pick = (l: typeof LETTERS[number]) => { setSel(l); beep([700, 950]); speak(`${l.ch} ... ${l.word}`); };
  return (
    <section className="anim-rise">
      <ScreenTitle emoji="🦁">الحروف</ScreenTitle>
      <div key={sel.ch} className="anim-pop mx-auto mt-2 flex max-w-[360px] items-center justify-center gap-4 rounded-[36px] bg-white/80 px-5 py-3 shadow-[0_6px_0_rgba(23,58,94,.15)]">
        <span className="text-[92px] font-extrabold leading-none" style={{ color: sel.color }}>{sel.ch}</span>
        <span className="text-center">
          <span className="block text-[64px] leading-none soft-shadow">{sel.emoji}</span>
          <span className="block text-3xl font-extrabold text-[#173a5e]">{sel.word}</span>
        </span>
      </div>
      <div className="mt-5 grid grid-cols-4 gap-2.5 sm:grid-cols-5">
        {LETTERS.map((l) => (
          <button key={l.ch} type="button" onClick={() => pick(l)} aria-label={`حرف ${l.ch} ${l.word}`}
            className={`press rounded-[24px] py-2.5 text-[40px] font-extrabold leading-none shadow-[0_4px_0_rgba(23,58,94,.2)] ${sel.ch === l.ch ? "bg-[#ffd23f] scale-105" : "bg-white/85"}`}
            style={{ color: l.color }}>
            {l.ch}
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Numbers ---------------- */
function Numbers({ speak, beep }: { speak: (t: string) => void; beep: (n?: number[]) => void }) {
  const [idx, setIdx] = useState(2);
  const cur = NUMBERS[idx];
  const pick = (i: number) => { setIdx(i); beep([600 + i * 40, 900 + i * 40]); speak(`${NUMBERS[i].n} ... ${NUMBERS[i].word}`); };
  return (
    <section className="anim-rise">
      <ScreenTitle emoji="🚗">الأرقام</ScreenTitle>
      <div key={cur.n} className="anim-pop mx-auto mt-2 max-w-[380px] rounded-[36px] bg-white/80 px-5 py-3 text-center shadow-[0_6px_0_rgba(23,58,94,.15)]">
        <span className="text-[84px] font-extrabold leading-none text-[#2f9e44]">{cur.n}</span>
        <span className="mr-3 align-middle text-4xl font-extrabold text-[#173a5e]">{cur.word}</span>
        <div className="mt-1 flex flex-wrap justify-center gap-1 text-[42px] leading-tight">
          {Array.from({ length: idx + 1 }).map((_, i) => (
            <span key={i} className="anim-pop soft-shadow" style={{ animationDelay: `${i * 90}ms` }}>{cur.emoji}</span>
          ))}
        </div>
      </div>
      <div className="mx-auto mt-5 grid max-w-[420px] grid-cols-5 gap-2.5">
        {NUMBERS.map((n, i) => (
          <button key={n.n} type="button" onClick={() => pick(i)} aria-label={`رقم ${n.word}`}
            className={`press rounded-[24px] py-3 text-[38px] font-extrabold leading-none text-[#2f9e44] shadow-[0_4px_0_rgba(23,58,94,.2)] ${idx === i ? "bg-[#ffd23f] scale-105" : "bg-white/85"}`}>
            {n.n}
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Tracing ---------------- */
function Trace({ title, items, speak, beep }: {
  title: string; items: { ch: string; label: string; emoji: string }[];
  speak: (t: string) => void; beep: (n?: number[]) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [color, setColor] = useState("#ef233c");
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const cur = items[idx];
  const penColors = ["#ef233c", "#277da1", "#43aa4a", "#fb8500", "#8338ec", "#ff70a6"];

  const clear = useCallback(() => {
    const c = canvasRef.current; if (!c) return;
    c.getContext("2d")?.clearRect(0, 0, c.width, c.height);
  }, []);
  useEffect(() => { clear(); }, [idx, clear]);

  const pos = (e: React.PointerEvent) => {
    const c = canvasRef.current!; const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * c.width, y: ((e.clientY - r.top) / r.height) * c.height };
  };
  const start = (e: React.PointerEvent) => {
    e.preventDefault();
    (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    drawing.current = true; last.current = pos(e);
    const ctx = canvasRef.current?.getContext("2d"); if (!ctx || !last.current) return;
    ctx.fillStyle = color; ctx.beginPath(); ctx.arc(last.current.x, last.current.y, 11, 0, Math.PI * 2); ctx.fill();
  };
  const move = (e: React.PointerEvent) => {
    if (!drawing.current || !last.current) return;
    const ctx = canvasRef.current?.getContext("2d"); if (!ctx) return;
    const p = pos(e);
    ctx.strokeStyle = color; ctx.lineWidth = 22; ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.beginPath(); ctx.moveTo(last.current.x, last.current.y); ctx.lineTo(p.x, p.y); ctx.stroke();
    last.current = p;
  };
  const end = () => { drawing.current = false; last.current = null; };
  const step = (d: number) => {
    const next = (idx + d + items.length) % items.length;
    setIdx(next); beep([650, 900]); speak(`${items[next].ch} ... ${items[next].label}`);
  };

  return (
    <section className="anim-rise">
      <ScreenTitle emoji="✏️">{title}</ScreenTitle>
      <p className="label-shadow text-center text-2xl font-extrabold text-white">
        تتبّع {cur.ch} — {cur.label} <span className="soft-shadow">{cur.emoji}</span>
      </p>
      <div className="relative mx-auto mt-3 aspect-square w-full max-w-[400px] overflow-hidden rounded-[36px] bg-white shadow-[0_6px_0_rgba(23,58,94,.15)]">
        <span aria-hidden className="absolute inset-0 grid place-items-center text-[280px] font-extrabold leading-none text-[#bcd9ea] select-none">{cur.ch}</span>
        <canvas ref={canvasRef} width={640} height={640} aria-label={`لوحة تتبع ${cur.ch}`}
          className="absolute inset-0 h-full w-full touch-none"
          onPointerDown={start} onPointerMove={move} onPointerUp={end} onPointerCancel={end} onPointerLeave={end} />
      </div>
      <div className="mx-auto mt-4 flex max-w-[430px] flex-wrap items-center justify-center gap-2.5">
        <button type="button" onClick={() => step(-1)} className="press flex items-center gap-1 rounded-full bg-white/90 px-4 py-2.5 text-xl font-extrabold text-[#173a5e] shadow-[0_4px_0_rgba(23,58,94,.2)]">
          <ChevronRight size={24} strokeWidth={3} /> السابق
        </button>
        <button type="button" onClick={() => { clear(); beep([500, 380]); }} className="press flex items-center gap-1 rounded-full bg-[#ff5d73] px-4 py-2.5 text-xl font-extrabold text-white shadow-[0_4px_0_#c73e52]">
          <Eraser size={24} /> مسح
        </button>
        <button type="button" onClick={() => step(1)} className="press flex items-center gap-1 rounded-full bg-[#43aa4a] px-4 py-2.5 text-xl font-extrabold text-white shadow-[0_4px_0_#2f7d36]">
          التالي <ChevronLeft size={24} strokeWidth={3} />
        </button>
      </div>
      <div className="mt-4 flex items-center justify-center gap-2.5" role="group" aria-label="لون القلم">
        <span className="text-3xl soft-shadow">🖍️</span>
        {penColors.map((c) => (
          <button key={c} type="button" aria-label={`قلم ${c}`} onClick={() => { setColor(c); beep([800]); }}
            className={`press h-11 w-11 rounded-full shadow-[0_3px_0_rgba(23,58,94,.25)] ${color === c ? "ring-4 ring-white scale-110" : ""}`}
            style={{ background: c }} />
        ))}
      </div>
    </section>
  );
}

/* ---------------- Colors ---------------- */
function Colors({ speak, beep }: { speak: (t: string) => void; beep: (n?: number[]) => void }) {
  const [sel, setSel] = useState(COLORS[0]);
  const pick = (c: typeof COLORS[number]) => { setSel(c); beep([700, 1000]); speak(`اللون ${c.name}`); };
  return (
    <section className="anim-rise">
      <ScreenTitle emoji="🎨">الألوان</ScreenTitle>
      <div className="relative mx-auto mt-1 h-[190px] max-w-[380px]">
        <div key={sel.hex} className="anim-bob absolute left-1/2 top-0 -translate-x-1/2">
          <div className="grid h-[128px] w-[112px] place-items-center shadow-inner transition-colors duration-300"
            style={{ background: sel.hex, borderRadius: "50% 50% 50% 50% / 55% 55% 45% 45%" }}>
            <span className="flex gap-1.5 pb-3"><Eye /><Eye /></span>
          </div>
          <div className="mx-auto h-0 w-0 border-x-[9px] border-t-[14px] border-x-transparent" style={{ borderTopColor: sel.hex }} />
          <svg className="mx-auto" width="30" height="34" viewBox="0 0 30 34"><path d="M15 0 Q24 10 15 18 Q6 26 15 34" fill="none" stroke="#173a5e" strokeWidth="2.5" /></svg>
        </div>
        <span className="absolute bottom-0 right-2 text-4xl soft-shadow">🐰</span>
        <span key={sel.name} className="anim-pop label-shadow absolute bottom-1 left-1/2 -translate-x-1/2 whitespace-nowrap text-4xl font-extrabold text-white">{sel.name}</span>
      </div>
      <div className="mx-auto mt-3 grid max-w-[420px] grid-cols-4 gap-3">
        {COLORS.map((c) => (
          <button key={c.name} type="button" onClick={() => pick(c)} aria-label={`لون ${c.name}`}
            className={`press flex flex-col items-center gap-1 ${sel.name === c.name ? "scale-110" : ""}`}>
            <Blob hex={c.hex} className="h-[72px] w-[72px]" />
            <span className="label-shadow text-xl font-extrabold leading-none text-white">{c.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Shapes ---------------- */
function Shapes({ speak, beep }: { speak: (t: string) => void; beep: (n?: number[]) => void }) {
  const [sel, setSel] = useState(SHAPES[0]);
  const pick = (s: typeof SHAPES[number]) => { setSel(s); beep([700, 1000]); speak(s.name); };
  return (
    <section className="anim-rise">
      <ScreenTitle emoji="🔷">الأشكال</ScreenTitle>
      <div className="mx-auto mt-2 flex max-w-[360px] flex-col items-center rounded-[36px] bg-white/80 px-5 py-4 shadow-[0_6px_0_rgba(23,58,94,.15)]">
        <span key={sel.name} className="anim-pop grid h-[130px] place-items-center"><ShapeArt kind={sel.kind} hex={sel.hex} size={118} /></span>
        <span className="text-4xl font-extrabold text-[#173a5e]">{sel.name}</span>
      </div>
      <div className="mx-auto mt-5 grid max-w-[420px] grid-cols-4 gap-3">
        {SHAPES.map((s) => (
          <button key={s.name} type="button" onClick={() => pick(s)} aria-label={`شكل ${s.name}`}
            className={`press flex flex-col items-center gap-1 rounded-[24px] bg-white/70 px-1 py-2.5 shadow-[0_4px_0_rgba(23,58,94,.15)] ${sel.name === s.name ? "ring-4 ring-[#ffd23f] scale-105" : ""}`}>
            <span className="grid h-[62px] place-items-center"><ShapeArt kind={s.kind} hex={s.hex} size={54} /></span>
            <span className="text-lg font-extrabold leading-none text-[#173a5e]">{s.name}</span>
          </button>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Quiz ---------------- */
function Quiz({ speak, beep, addStar, goHome }: { speak: (t: string) => void; beep: (n?: number[]) => void; addStar: () => void; goHome: () => void }) {
  const [qi, setQi] = useState(0);
  const [wrong, setWrong] = useState<number[]>([]);
  const [correct, setCorrect] = useState<number | null>(null);
  const [earned, setEarned] = useState(0);
  const [done, setDone] = useState(false);
  const q = QUIZ[qi];

  useEffect(() => { if (!done) speak(QUIZ[qi].speak); }, [qi, done, speak]);

  const choose = (i: number) => {
    if (correct !== null || wrong.includes(i)) return;
    if (i === q.answer) {
      setCorrect(i); setEarned((e) => e + 1); addStar();
      beep([659, 880, 1046, 1318]); speak(PRAISE[qi % PRAISE.length].replace(/[^\u0600-\u06FF ]/g, ""));
      setTimeout(() => {
        setWrong([]); setCorrect(null);
        if (qi + 1 >= QUIZ.length) setDone(true); else setQi(qi + 1);
      }, 1300);
    } else {
      setWrong((w) => [...w, i]); beep([320, 260]); speak("حاول مرة أخرى");
    }
  };
  const restart = () => { setQi(0); setWrong([]); setCorrect(null); setEarned(0); setDone(false); beep([659, 880]); };

  if (done) {
    return (
      <section className="anim-rise text-center">
        <ScreenTitle emoji="🏆">اختبارات</ScreenTitle>
        <div className="anim-pop mx-auto mt-4 max-w-[380px] rounded-[40px] bg-white/85 px-6 py-7 shadow-[0_6px_0_rgba(23,58,94,.15)]">
          <div className="anim-floaty text-[110px] leading-none soft-shadow">🏆</div>
          <p className="mt-2 text-4xl font-extrabold text-[#173a5e]">أنت بطل! 🎉</p>
          <p className="mt-1 flex items-center justify-center gap-2 text-2xl font-extrabold text-[#e0a800]">
            <Star className="fill-[#ffd23f] text-[#e0a800]" size={30} /> كسبت {earned} نجوم
          </p>
          <div className="mt-3 text-4xl">🐰 🥕 🐞 🎈</div>
          <button type="button" onClick={restart} className="press mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-[#43aa4a] py-3.5 text-2xl font-extrabold text-white shadow-[0_5px_0_#2f7d36]">
            <RotateCcw size={26} /> العب مجدداً
          </button>
          <button type="button" onClick={goHome} className="press mt-3 flex w-full items-center justify-center gap-2 rounded-full bg-[#277da1] py-3.5 text-2xl font-extrabold text-white shadow-[0_5px_0_#1b5a75]">
            <Home size={26} /> الرئيسية
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="anim-rise">
      <ScreenTitle emoji="🐰">اختبارات</ScreenTitle>
      <div className="mx-auto mt-2 flex max-w-[380px] items-center justify-center gap-1.5" aria-label={`السؤال ${qi + 1} من ${QUIZ.length}`}>
        {QUIZ.map((_, i) => (
          <span key={i} className={`h-4 w-4 rounded-full shadow ${i < qi ? "bg-[#ffd23f]" : i === qi ? "bg-white scale-125" : "bg-white/45"}`} />
        ))}
      </div>
      <div className="relative mx-auto mt-4 max-w-[400px] rounded-[36px] bg-white/85 px-5 py-5 text-center shadow-[0_6px_0_rgba(23,58,94,.15)]">
        <span className="absolute -top-5 right-4 text-5xl soft-shadow">🐰</span>
        <span className="absolute -top-3 left-4 text-3xl font-extrabold text-[#8338ec]">؟</span>
        <h2 className="text-[38px] font-extrabold leading-tight text-[#173a5e]">{q.q}</h2>
        <button type="button" onClick={() => speak(q.speak)} className="press mt-1 rounded-full bg-[#e8f6fd] px-4 py-1.5 text-lg font-extrabold text-[#277da1]">🔊 اسمع السؤال</button>
        <div className="mt-4 grid grid-cols-3 gap-3">
          {q.options.map((o, i) => {
            const isWrong = wrong.includes(i); const isCorrect = correct === i;
            return (
              <button key={i} type="button" onClick={() => choose(i)} aria-label={`اختيار ${o.label}`}
                className={`press grid h-[104px] place-items-center rounded-[28px] text-[56px] font-extrabold leading-none shadow-[0_5px_0_rgba(23,58,94,.2)] ${isCorrect ? "bg-[#b7f0bc] scale-110" : isWrong ? "bg-[#ffd6da] opacity-50 anim-shake" : "bg-[#fdf6e3]"}`}
                style={{ color: o.hex || "#173a5e" }}>
                {o.label}
              </button>
            );
          })}
        </div>
        <p className="mt-4 min-h-[40px] text-3xl font-extrabold" aria-live="polite">
          {correct !== null
            ? <span className="anim-pop inline-block text-[#2f9e44]">{PRAISE[qi % PRAISE.length]} ⭐</span>
            : wrong.length > 0
              ? <span className="text-[#e05260]">حاول مرة أخرى 💪</span>
              : <span className="text-[#8fb8d8]">🥕</span>}
        </p>
      </div>
    </section>
  );
}

/* ---------------- Stories ---------------- */
function Stories({ beep, onOpen }: { beep: (n?: number[]) => void; onOpen: (i: number) => void }) {
  return (
    <section className="anim-rise">
      <ScreenTitle emoji="📖">القصص</ScreenTitle>
      <div className="mx-auto mt-4 flex max-w-[440px] flex-col gap-4">
        {STORIES.map((s, i) => (
          <button key={s.title} type="button" onClick={() => { beep([659, 880, 1046]); onOpen(i); }}
            aria-label={`اقرأ قصة ${s.title}`}
            className="press anim-rise flex w-full items-center gap-3 rounded-[36px] p-4 text-right shadow-[0_6px_0_rgba(23,58,94,.18)]"
            style={{ background: `linear-gradient(135deg,#ffffff 0%,${s.bg} 70%)`, animationDelay: `${i * 80}ms` }}>
            <span className="relative grid h-[104px] w-[104px] shrink-0 place-items-center rounded-[32px] bg-white/80 shadow-inner">
              <span className="anim-floaty text-[64px] leading-none soft-shadow">{s.emoji}</span>
              <span className="absolute -bottom-3 inset-x-0 text-center text-[30px] leading-none soft-shadow">{s.scene}</span>
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[26px] font-extrabold leading-snug text-[#173a5e] [overflow-wrap:anywhere]">{s.title}</span>
              <span className="mt-2 inline-block rounded-full px-3.5 py-1 text-lg font-extrabold leading-tight text-white shadow-[0_3px_0_rgba(23,58,94,.25)]" style={{ background: s.accent }}>
                ⭐ {s.age}
              </span>
            </span>
            <ChevronLeft size={36} strokeWidth={3} className="shrink-0" style={{ color: s.accent }} />
          </button>
        ))}
      </div>
    </section>
  );
}

function StoryReader({ idx, soundOn, speakStory, stopSpeak, beep, onStep, onBack }: {
  idx: number; soundOn: boolean;
  speakStory: (paragraphs: string[], onDone: () => void) => void;
  stopSpeak: () => void; beep: (n?: number[]) => void;
  onStep: (d: number) => void; onBack: () => void;
}) {
  const s = STORIES[idx];
  const [status, setStatus] = useState<"idle" | "reading" | "stopped" | "muted">("idle");
  const sessionRef = useRef(0);
  useEffect(() => {
    setStatus("idle");
    return () => { sessionRef.current += 1; stopSpeak(); };
  }, [idx, stopSpeak]);
  const listen = () => {
    if (!soundOn) { setStatus("muted"); return; }
    beep([784, 1046]);
    const session = ++sessionRef.current;
    setStatus("reading");
    speakStory([s.title, ...s.paragraphs], () => {
      if (sessionRef.current === session) setStatus("idle");
    });
  };
  const stop = () => {
    sessionRef.current += 1;
    stopSpeak();
    beep([440, 330]);
    setStatus("stopped");
  };
  const step = (d: number) => { sessionRef.current += 1; stopSpeak(); beep([650, 900]); onStep(d); };
  const back = () => { sessionRef.current += 1; stopSpeak(); onBack(); };
  return (
    <section className="anim-rise">
      <div key={s.title} className="anim-pop mx-auto mt-3 max-w-[440px] rounded-[40px] bg-white/90 px-5 pb-6 pt-5 text-center shadow-[0_6px_0_rgba(23,58,94,.15)]"
        style={{ background: `linear-gradient(180deg,#ffffff 0%,${s.bg} 130%)` }}>
        <div className="relative mx-auto grid h-[168px] w-[168px] place-items-center rounded-[44%] bg-white/85 shadow-inner">
          <span className="anim-floaty text-[104px] leading-none soft-shadow">{s.emoji}</span>
          <span className="absolute -bottom-4 inset-x-0 text-[40px] leading-none soft-shadow">{s.scene}</span>
          <span className="absolute -top-2 right-3 text-2xl soft-shadow">⭐</span>
          <span className="absolute -top-1 left-3 text-xl soft-shadow">✨</span>
        </div>
        <h1 className="mt-6 text-[34px] font-extrabold leading-snug text-[#173a5e] [overflow-wrap:anywhere]">{s.title}</h1>
        <span className="mt-2 inline-block rounded-full px-4 py-1 text-lg font-extrabold leading-tight text-white shadow-[0_3px_0_rgba(23,58,94,.25)]" style={{ background: s.accent }}>
          ⭐ {s.age}
        </span>
        <div className="mt-5 space-y-4 rounded-[28px] bg-white px-5 py-6 text-right shadow-inner">
          {s.paragraphs.map((p, i) => (
            <p key={i} className="text-[25px] font-bold leading-[1.95] text-[#33597d] [overflow-wrap:anywhere]">{p}</p>
          ))}
        </div>
        <div className="mt-4 flex items-center justify-center gap-2" aria-label={`القصة ${idx + 1} من ${STORIES.length}`}>
          {STORIES.map((_, i) => (
            <span key={i} className={`h-4 w-4 rounded-full shadow ${i === idx ? "scale-125" : "bg-white/70"}`} style={i === idx ? { background: s.accent } : undefined} />
          ))}
        </div>
      </div>

      <p className="label-shadow mx-auto mt-4 min-h-[38px] max-w-[440px] text-center text-2xl font-extrabold text-white" aria-live="polite">
        {status === "reading" ? "🔊 جاري القراءة…" : status === "stopped" ? "⏹ توقف الصوت" : status === "muted" ? "🔇 شغّل الصوت أولاً" : ""}
      </p>
      <div className="mx-auto flex max-w-[440px] flex-wrap items-center justify-center gap-2.5">
        <button type="button" onClick={listen}
          className={`press flex items-center gap-1.5 rounded-full px-6 py-3 text-[22px] font-extrabold text-white shadow-[0_4px_0_rgba(23,58,94,.3)] ${status === "reading" ? "bg-[#fb8500]" : "bg-[#8338ec]"}`}>
          🔊 استمع إلى القصة
        </button>
        <button type="button" onClick={stop}
          className="press flex items-center gap-1.5 rounded-full bg-[#173a5e] px-6 py-3 text-[22px] font-extrabold text-white shadow-[0_4px_0_rgba(23,58,94,.45)]">
          ⏹ إيقاف الصوت
        </button>
        <button type="button" onClick={() => step(-1)}
          className="press flex items-center gap-1 rounded-full bg-white/90 px-5 py-3 text-[22px] font-extrabold text-[#173a5e] shadow-[0_4px_0_rgba(23,58,94,.2)]">
          <ChevronRight size={26} strokeWidth={3} /> السابق
        </button>
        <button type="button" onClick={() => step(1)}
          className="press flex items-center gap-1 rounded-full bg-[#43aa4a] px-5 py-3 text-[22px] font-extrabold text-white shadow-[0_4px_0_#2f7d36]">
          التالي <ChevronLeft size={26} strokeWidth={3} />
        </button>
        <button type="button" onClick={back}
          className="press flex items-center gap-1.5 rounded-full bg-[#ff5d73] px-5 py-3 text-[22px] font-extrabold text-white shadow-[0_4px_0_#c73e52]">
          <ArrowRight size={24} strokeWidth={3} /> رجوع
        </button>
      </div>
    </section>
  );
}

/* ---------------- Coloring + Balloons ---------------- */
const PALETTE = ["#ef233c", "#fb8500", "#ffd60a", "#43aa4a", "#277da1", "#8338ec", "#ff70a6", "#ffffff"];
type Balloon = { id: number; x: number; y: number; hex: string; size: number; delay: string };
let balloonId = 0;
function makeBalloon(): Balloon {
  const hexes = ["#ef233c", "#277da1", "#ffd60a", "#43aa4a", "#ff70a6", "#8338ec", "#fb8500"];
  return { id: ++balloonId, x: 4 + Math.random() * 78, y: 4 + Math.random() * 62, hex: hexes[Math.floor(Math.random() * hexes.length)], size: 74 + Math.random() * 30, delay: `${-Math.random() * 2.4}s` };
}

function Play({ beep, speak, addStar }: { beep: (n?: number[]) => void; speak: (t: string) => void; addStar: () => void }) {
  const [tab, setTab] = useState<"color" | "balloons">("color");
  const [pen, setPen] = useState(PALETTE[6]);
  const [fills, setFills] = useState<Record<string, string>>({
    wingR: "#ffffff", wingL: "#ffffff", wingR2: "#ffffff", wingL2: "#ffffff",
    body: "#ffffff", sun: "#ffffff", flower: "#ffffff", grass: "#ffffff",
  });
  const [balloons, setBalloons] = useState<Balloon[]>(() => Array.from({ length: 6 }, makeBalloon));
  const [score, setScore] = useState(0);
  const [burst, setBurst] = useState<{ id: number; x: number; y: number } | null>(null);

  const fill = (part: string) => { setFills((f) => ({ ...f, [part]: pen })); beep([760, 980]); };
  const pop = (b: Balloon) => {
    beep([900, 1400]);
    setBurst({ id: b.id, x: b.x, y: b.y });
    setTimeout(() => setBurst(null), 450);
    setScore((s) => { const next = s + 1; if (next % 10 === 0) { addStar(); speak("رائع! نجمة جديدة"); } return next; });
    setBalloons((list) => list.map((x) => (x.id === b.id ? makeBalloon() : x)));
  };

  const partProps = (part: string) => ({
    fill: fills[part], stroke: "#173a5e", strokeWidth: 4, strokeLinejoin: "round" as const,
    onClick: () => fill(part), style: { cursor: "pointer" },
  });

  return (
    <section className="anim-rise">
      <ScreenTitle emoji="🤡">تلوين وألعاب</ScreenTitle>
      <div className="mx-auto mt-3 grid max-w-[380px] grid-cols-2 gap-2.5" role="tablist" aria-label="اختر اللعبة">
        <button type="button" role="tab" aria-selected={tab === "color"} onClick={() => { setTab("color"); beep([700, 950]); }}
          className={`press rounded-full py-3 text-2xl font-extrabold shadow-[0_4px_0_rgba(23,58,94,.25)] ${tab === "color" ? "bg-[#ffd23f] text-[#173a5e]" : "bg-white/80 text-[#5a7a99]"}`}>🎨 تلوين</button>
        <button type="button" role="tab" aria-selected={tab === "balloons"} onClick={() => { setTab("balloons"); beep([700, 950]); }}
          className={`press rounded-full py-3 text-2xl font-extrabold shadow-[0_4px_0_rgba(23,58,94,.25)] ${tab === "balloons" ? "bg-[#ffd23f] text-[#173a5e]" : "bg-white/80 text-[#5a7a99]"}`}>🎈 بالونات</button>
      </div>

      {tab === "color" ? (
        <div className="anim-rise">
          <div className="mx-auto mt-4 max-w-[400px] rounded-[36px] bg-white/90 p-3 shadow-[0_6px_0_rgba(23,58,94,.15)]">
            <svg viewBox="0 0 360 320" className="w-full" role="img" aria-label="فراشة للتلوين">
              <circle cx="52" cy="52" r="34" {...partProps("sun")} />
              <ellipse cx="118" cy="118" rx="82" ry="58" transform="rotate(-28 118 118)" {...partProps("wingR")} />
              <ellipse cx="242" cy="118" rx="82" ry="58" transform="rotate(28 242 118)" {...partProps("wingL")} />
              <ellipse cx="126" cy="208" rx="64" ry="46" transform="rotate(24 126 208)" {...partProps("wingR2")} />
              <ellipse cx="234" cy="208" rx="64" ry="46" transform="rotate(-24 234 208)" {...partProps("wingL2")} />
              <ellipse cx="180" cy="168" rx="26" ry="82" {...partProps("body")} />
              <path d="M168 92 Q146 58 124 52 M192 92 Q214 58 236 52" fill="none" stroke="#173a5e" strokeWidth="5" strokeLinecap="round" />
              <circle cx="122" cy="50" r="9" fill="#ff70a6" stroke="#173a5e" strokeWidth="3" />
              <circle cx="238" cy="50" r="9" fill="#ff70a6" stroke="#173a5e" strokeWidth="3" />
              <circle cx="171" cy="128" r="5" fill="#173a5e" /><circle cx="189" cy="128" r="5" fill="#173a5e" />
              <path d="M168 146 Q180 156 192 146" fill="none" stroke="#173a5e" strokeWidth="4" strokeLinecap="round" />
              <path d="M20 320 Q60 272 110 300 Q160 272 210 300 Q270 270 340 320 Z" {...partProps("grass")} />
              <g onClick={() => fill("flower")} style={{ cursor: "pointer" }}>
                {[0, 72, 144, 216, 288].map((a) => (
                  <circle key={a} cx={312 + 17 * Math.cos((a * Math.PI) / 180)} cy={248 + 17 * Math.sin((a * Math.PI) / 180)} r="14"
                    fill={fills.flower} stroke="#173a5e" strokeWidth="3.5" />
                ))}
                <circle cx="312" cy="248" r="11" fill="#ffd60a" stroke="#173a5e" strokeWidth="3.5" />
              </g>
            </svg>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5" role="group" aria-label="ألوان التلوين">
            <span className="text-3xl soft-shadow">🖌️</span>
            {PALETTE.map((c) => (
              <button key={c} type="button" aria-label={`لون ${c}`} onClick={() => { setPen(c); beep([820]); }}
                className={`press h-12 w-12 rounded-full border-2 border-white shadow-[0_3px_0_rgba(23,58,94,.25)] ${pen === c ? "ring-4 ring-[#173a5e]/40 scale-110" : ""}`}
                style={{ background: c }} />
            ))}
            <button type="button" aria-label="مسح التلوين"
              onClick={() => { setFills(Object.fromEntries(Object.keys(fills).map((k) => [k, "#ffffff"]))); beep([500, 380]); }}
              className="press grid h-12 w-12 place-items-center rounded-full bg-[#ff5d73] text-white shadow-[0_3px_0_#c73e52]">
              <Eraser size={24} />
            </button>
          </div>
          <p className="label-shadow mt-3 text-center text-2xl font-extrabold text-white">اختر لوناً ثم المس الفراشة 🦋</p>
        </div>
      ) : (
        <div className="anim-rise">
          <div className="mx-auto mt-4 flex max-w-[400px] items-center justify-between">
            <span className="label-shadow text-3xl font-extrabold text-white">النقاط: {score} 🎈</span>
            <button type="button" onClick={() => { setScore(0); setBalloons(Array.from({ length: 6 }, makeBalloon)); beep([600, 850]); }}
              className="press flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-2 text-xl font-extrabold text-[#173a5e] shadow-[0_4px_0_rgba(23,58,94,.2)]">
              <RotateCcw size={22} /> من جديد
            </button>
          </div>
          <div className="relative mx-auto mt-3 h-[440px] max-w-[430px] overflow-hidden rounded-[36px] bg-white/35 shadow-[inset_0_0_0_3px_rgba(255,255,255,.6)]">
            <span aria-hidden className="absolute top-3 right-4 text-4xl opacity-80">☁️</span>
            <span aria-hidden className="absolute top-16 left-5 text-3xl opacity-70">☁️</span>
            {burst && (
              <span key={burst.id} className="anim-pop pointer-events-none absolute z-10 text-5xl" style={{ left: `${burst.x}%`, top: `${burst.y}%` }}>💥</span>
            )}
            {balloons.map((b) => (
              <button key={b.id} type="button" aria-label="فرقع البالون" onClick={() => pop(b)}
                className="anim-bob absolute bg-transparent p-0"
                style={{ left: `${b.x}%`, top: `${b.y}%`, animationDelay: b.delay }}>
                <span className="grid place-items-center soft-shadow transition-transform active:scale-75"
                  style={{ width: b.size, height: b.size * 1.14, background: b.hex, borderRadius: "50% 50% 50% 50% / 55% 55% 45% 45%" }}>
                  <span className="flex gap-1 pb-3"><Eye small /><Eye small /></span>
                </span>
                <span className="mx-auto block h-0 w-0 border-x-[7px] border-t-[11px] border-x-transparent" style={{ borderTopColor: b.hex }} />
              </button>
            ))}
          </div>
          <p className="label-shadow mt-3 text-center text-2xl font-extrabold text-white">المس البالونات لتفرقعها! كل ١٠ نقاط = ⭐</p>
        </div>
      )}
      <div className="mt-5 flex justify-center text-[#173a5e]/60"><Trophy size={1} className="hidden" /></div>
    </section>
  );
}
