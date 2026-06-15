import { Locale } from '@/models/types';

/**
 * Original daily micro-messages. One is shown on the Today screen, chosen
 * deterministically by date (see domain/messages.ts). 100% original writing —
 * no text from any book.
 */
export const MICRO_MESSAGES: Record<Locale, string[]> = {
  en: [
    'You don’t have to be impressive today. You just have to show up.',
    'A two-minute version still counts. In fact, it counts the most.',
    'Each small action is a quiet vote for the person you’re becoming.',
    'Motivation comes and goes. Your system stays. Trust the system.',
    'Missed yesterday? Fine. The only rule is: don’t miss twice.',
    'Tiny today, undeniable in a year. Keep stacking stones.',
    'You are not behind. You are exactly one small step from forward.',
    'Make it so easy you can’t talk yourself out of it.',
    'Progress hides in the boring middle. Stay in the boring middle.',
    'The goal isn’t the streak. The goal is becoming someone who keeps it.',
    'Shrink the habit until starting feels almost silly. Then start.',
    'What you repeat, you become. Choose one small repeat today.',
    'Done imperfectly beats planned perfectly. Place a stone.',
    'Your future self is watching this moment. Make them proud quietly.',
    'Small and steady carves the canyon. Be water today.',
  ],
  he: [
    'אתם לא צריכים להרשים היום. אתם רק צריכים להופיע.',
    'גם גרסת שתי הדקות נחשבת. למעשה, היא הכי נחשבת.',
    'כל פעולה קטנה היא קול שקט עבור האדם שאתם הופכים להיות.',
    'המוטיבציה באה והולכת. המערכת נשארת. תסמכו על המערכת.',
    'פיספסתם אתמול? בסדר. הכלל היחיד: לא לפספס פעמיים.',
    'זעיר היום, בלתי ניתן לערעור בעוד שנה. המשיכו לערום אבנים.',
    'אתם לא מפגרים. אתם בדיוק צעד קטן אחד מקדימה.',
    'הפכו את זה לכל כך קל שלא תוכלו לשכנע את עצמכם לוותר.',
    'ההתקדמות מתחבאה באמצע המשעמם. הישארו באמצע המשעמם.',
    'המטרה אינה הרצף. המטרה היא להפוך למי ששומר עליו.',
    'כווצו את ההרגל עד שההתחלה תרגיש כמעט מגוחכת. ואז התחילו.',
    'מה שאתם חוזרים עליו — אתם הופכים. בחרו חזרה קטנה אחת היום.',
    'לעשות לא מושלם עדיף על לתכנן בשלמות. הניחו אבן.',
    'העצמי העתידי שלכם צופה ברגע הזה. גרמו לו להתגאות בשקט.',
    'קטן וקבוע חוצב את הקניון. היו היום מים.',
  ],
};
