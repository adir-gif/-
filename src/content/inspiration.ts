import { Locale } from '@/models/types';

/**
 * Original Inspiration feed — short principle explainers and case-style
 * vignettes written from scratch for Cairn. None of this is quoted, copied, or
 * closely paraphrased from any book. Each entry teaches a widely-known idea in
 * our own words; the global attribution + book link is shown on every card.
 */
export type InspirationType = 'principle' | 'story';

export interface InspirationItem {
  id: string;
  type: InspirationType;
  /** Estimated reading time in minutes. */
  minutes: number;
  title: Record<Locale, string>;
  /** Body as an array of paragraphs. */
  body: Record<Locale, string[]>;
}

export const INSPIRATION: InspirationItem[] = [
  {
    id: 'identity',
    type: 'principle',
    minutes: 2,
    title: {
      en: 'You become what you repeat',
      he: 'אתם הופכים למה שאתם חוזרים עליו',
    },
    body: {
      en: [
        'Most people chase a result: lose the weight, write the book, run the race. Results are fine destinations, but they make poor steering wheels. The moment you reach them — or fail to — the reason to continue evaporates.',
        'A sturdier approach is to aim at a person instead of a number. Not “I want to run a marathon,” but “I am becoming a runner.” Every time you act like that person, you cast a small vote in their favour. Enough votes, and the identity stops being a wish and starts being a fact.',
        'So when you set a habit in Cairn, tie it to a “who,” not just a “what.” The habit is the evidence. The identity is the point.',
      ],
      he: [
        'רוב האנשים רודפים אחרי תוצאה: לרזות, לכתוב את הספר, לסיים את המרוץ. תוצאות הן יעדים מצוינים, אבל הגאי כיוון גרועים. ברגע שמגיעים אליהן — או נכשלים — הסיבה להמשיך מתאדה.',
        'גישה יציבה יותר היא לכוון אל אדם במקום אל מספר. לא "אני רוצה לרוץ מרתון", אלא "אני הופך לרץ". בכל פעם שאתם פועלים כמו אותו אדם, אתם נותנים קול קטן לטובתו. מספיק קולות — והזהות מפסיקה להיות משאלה ומתחילה להיות עובדה.',
        'אז כשאתם מגדירים הרגל ב-Cairn, קשרו אותו ל"מי", לא רק ל"מה". ההרגל הוא ההוכחה. הזהות היא העיקר.',
      ],
    },
  },
  {
    id: 'one-percent',
    type: 'principle',
    minutes: 2,
    title: {
      en: 'The 1% you can’t see',
      he: 'האחוז שאי אפשר לראות',
    },
    body: {
      en: [
        'Improving by one percent is invisible. You finish the day and nothing looks different. That invisibility is exactly why most people quit — the scoreboard refuses to move while the work is being done.',
        'But improvement isn’t addition; it’s multiplication. A tiny edge, repeated, bends a line that eventually leaves the page. The same curve runs in reverse: small slips, repeated, compound into a hole.',
        'The lesson is patience with a spine. Hold the small action steady through the flat-looking middle, and let the math do what math does.',
      ],
      he: [
        'שיפור של אחוז אחד הוא בלתי נראה. אתם מסיימים את היום ושום דבר לא נראה אחרת. חוסר הנראות הזה הוא בדיוק הסיבה שרובם מוותרים — לוח התוצאות מסרב לזוז בזמן שהעבודה נעשית.',
        'אבל שיפור אינו חיבור; הוא כפל. יתרון זעיר, שחוזר על עצמו, מכופף קו שבסוף יוצא מהדף. אותה עקומה רצה גם הפוך: החלקות קטנות, שחוזרות, מצטברות לבור.',
        'הלקח הוא סבלנות עם עמוד שדרה. החזיקו את הפעולה הקטנה יציבה לאורך האמצע השטוח-למראה, ותנו לחשבון לעשות את מה שחשבון עושה.',
      ],
    },
  },
  {
    id: 'two-minute',
    type: 'principle',
    minutes: 2,
    title: {
      en: 'The two-minute door',
      he: 'דלת שתי הדקות',
    },
    body: {
      en: [
        'A habit you skip is worth nothing, no matter how brilliant the plan. So the first job isn’t to do a lot — it’s to never miss the start.',
        'Shrink the habit until it takes about two minutes. “Read before sleep” becomes “open the book and read one page.” “Get fit” becomes “put my shoes on.” It can feel almost insulting in its smallness. That’s the feature, not the bug.',
        'Two minutes is a door, not a cage. Some days you’ll step through and keep going; some days you’ll just step through. Both protect the thing that actually matters: that you remain a person who shows up.',
      ],
      he: [
        'הרגל שאתם מדלגים עליו לא שווה כלום, לא משנה כמה מבריקה התוכנית. לכן המשימה הראשונה אינה לעשות הרבה — אלא לעולם לא לפספס את ההתחלה.',
        'כווצו את ההרגל עד שהוא לוקח כשתי דקות. "לקרוא לפני השינה" הופך ל"לפתוח את הספר ולקרוא עמוד אחד". "להיכנס לכושר" הופך ל"לנעול נעליים". זה יכול להרגיש כמעט מעליב בקטנוּת שלו. זו התכונה, לא התקלה.',
        'שתי דקות הן דלת, לא כלוב. בימים מסוימים תעברו דרכה ותמשיכו; בימים אחרים פשוט תעברו. שניהם שומרים על מה שבאמת חשוב: שתישארו אנשים שמופיעים.',
      ],
    },
  },
  {
    id: 'never-twice',
    type: 'principle',
    minutes: 2,
    title: {
      en: 'Never miss twice',
      he: 'לעולם לא לפספס פעמיים',
    },
    body: {
      en: [
        'You will miss a day. Life arrives, plans break, and the chain you were so proud of develops a gap. This is not the moment that decides anything. The next one is.',
        'One miss is an accident. Two in a row is the beginning of a new, unwanted habit — the habit of not doing it. So make the rule simple enough to follow on your worst day: after a miss, the only goal is to show up next time, even at two-minute size.',
        'Cairn won’t punish a single slip. It will gently insist you don’t make it two.',
      ],
      he: [
        'אתם תפספסו יום. החיים מגיעים, תוכניות נשברות, והשרשרת שהתגאיתם בה מפתחת חור. זה אינו הרגע שמכריע משהו. הרגע הבא הוא זה.',
        'פספוס אחד הוא תאונה. שניים ברצף הם תחילתו של הרגל חדש ולא רצוי — ההרגל של לא לעשות. אז הפכו את הכלל לפשוט מספיק כדי לעמוד בו ביום הגרוע ביותר שלכם: אחרי פספוס, המטרה היחידה היא להופיע בפעם הבאה, ולו בגודל של שתי דקות.',
        'Cairn לא יעניש החלקה אחת. הוא רק יתעקש בעדינות שלא תהפכו אותה לשתיים.',
      ],
    },
  },
  {
    id: 'design-the-room',
    type: 'story',
    minutes: 3,
    title: {
      en: 'The runner who only tied her shoes',
      he: 'הרצה שרק קשרה נעליים',
    },
    body: {
      en: [
        'Maya had failed at running four times. Each attempt began with a grand plan — five kilometres, every morning, rain or shine — and ended within a fortnight, buried under guilt.',
        'On the fifth attempt she made one rule, and it embarrassed her: each morning she only had to put on her running shoes and step outside the front door. She was allowed to come straight back in. For two weeks, some mornings, she did exactly that.',
        'But standing on the step in running shoes, it turned out, is a strange place to do nothing. More often than not she walked to the corner. Then around the block. By the second month the run came along for free, because the person standing in those shoes had quietly become a runner.',
        'She didn’t out-discipline her old self. She lowered the bar until showing up was inevitable — and let identity do the rest.',
      ],
      he: [
        'מאיה נכשלה בריצה ארבע פעמים. כל ניסיון התחיל בתוכנית גדולה — חמישה קילומטרים, כל בוקר, בגשם ובשמש — והסתיים תוך שבועיים, קבור תחת אשמה.',
        'בניסיון החמישי היא קבעה כלל אחד, והוא הביך אותה: בכל בוקר היא רק צריכה לנעול את נעלי הריצה ולצאת מדלת הבית. מותר לה לחזור פנימה מיד. במשך שבועיים, בכמה בקרים, היא עשתה בדיוק את זה.',
        'אבל לעמוד על המדרגה בנעלי ריצה, התברר, הוא מקום מוזר לעשות בו כלום. לרוב היא הלכה עד הפינה. אחר כך סביב הבניין. עד החודש השני הריצה הצטרפה בחינם, כי האדם שעמד בנעליים האלה הפך בשקט לרץ.',
        'היא לא ניצחה את עצמה הישנה במשמעת. היא הנמיכה את הרף עד שההופעה הפכה לבלתי נמנעת — ונתנה לזהות לעשות את השאר.',
      ],
    },
  },
  {
    id: 'environment',
    type: 'story',
    minutes: 3,
    title: {
      en: 'The bowl of fruit and the hidden phone',
      he: 'קערת הפירות והטלפון המוסתר',
    },
    body: {
      en: [
        'Daniel wanted two things: to snack better and to scroll less. He had tried willpower. Willpower, he learned, clocks out around 9pm.',
        'So instead of fighting himself, he rearranged the room. He set a bowl of fruit on the counter where the biscuits used to live, and moved the biscuits to a high shelf in the garage. He bought a cheap alarm clock and started charging his phone in the kitchen, not the bedroom.',
        'Nothing about Daniel’s character changed. What changed was the path of least resistance. The good choice was now the easy one, and the tempting choice now asked for a trip to the garage or a walk to the kitchen.',
        'A week later he noticed he was eating more fruit and falling asleep faster — not because he had become disciplined, but because he had made discipline unnecessary.',
      ],
      he: [
        'דניאל רצה שני דברים: לנשנש טוב יותר ולגלול פחות. הוא ניסה כוח רצון. כוח הרצון, הוא גילה, מסיים את המשמרת בסביבות תשע בערב.',
        'אז במקום להילחם בעצמו, הוא סידר מחדש את החדר. הוא הניח קערת פירות על השיש במקום שבו גרו פעם הביסקוויטים, והעביר את הביסקוויטים למדף גבוה במחסן. הוא קנה שעון מעורר זול והתחיל להטעין את הטלפון במטבח, לא בחדר השינה.',
        'שום דבר באופי של דניאל לא השתנה. מה שהשתנה היה נתיב ההתנגדות הנמוכה ביותר. הבחירה הטובה הפכה לקלה, והבחירה המפתה דרשה עכשיו טיול למחסן או הליכה למטבח.',
        'שבוע לאחר מכן הוא שם לב שהוא אוכל יותר פירות ונרדם מהר יותר — לא כי הפך משמעתי, אלא כי הפך את המשמעת למיותרת.',
      ],
    },
  },
];
