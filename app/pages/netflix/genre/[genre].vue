<script setup lang="ts">
const route = useRoute()
const genre = route.params.genre as string
if (genre === 'halloween') {
  throw createError({ statusCode: 404, statusMessage: 'העמוד לא נמצא' })
}
const { public: pub } = useRuntimeConfig()
const { selected, open, close } = useSeriesModal()

interface GenreMeta {
  label: string
  labelEn: string
  description: string
  keywords: string
  intro: string[]
}

const GENRE_META: Record<string, GenreMeta> = {
  drama: {
    label: 'דרמה', labelEn: 'Drama', keywords: 'סדרות דרמה בנטפליקס, דרמה נטפליקס',
    description: 'דרמה בנטפליקס שנשארים איתה בגלל הדמויות, לא בגלל פיתול בכל פרק.',
    intro: [
      'דרמה בנטפליקס היא מדף רחב מדי: כמעט כל סדרה עם פנים רציניות מקבלת את אותה תווית. בעמוד הזה דרמה היא סדרה שנשארים איתה בגלל אנשים, לא בגלל הפתעה שנזרקת בסוף פרק. אם אתם מחפשים סוד שנשמר עד הפרק האחרון, עמוד המתח מתאים יותר, והערב יהיה אחר.',
      'לפני שמתחילים, תסתכלו על מספר העונות בכרטיס. עונה אחת היא ערב או שניים. ארבע עונות הן כבר הרגל, לא תוכנית ללילה של חול. אין טעם לפתוח סדרה ארוכה אם מחר צריך לקום, אלא אם כן אתם מוכנים לעצור באמצע ולחזור. העצירה עצמה היא בסדר. מה שלא בסדר הוא לגלות רק בפרק השלישי שהתחייבתם לחודש.',
      'התקציר על הכרטיס מתאר את העלילה. המשפט שמתחתיו הוא הסיבה שהסדרה נשארה ברשימה, והוא לא חזרה על אותו תקציר. סדרה בלי תקציר אמיתי או בלי משפט כזה לא נכנסת. הרשימה קצרה בכוונה: היא לא כל הדרמות בנטפליקס, והיא לא ממוינת רק לפי כמה אנשים דירגו אותה.',
    ],
  },
  comedy: {
    label: 'קומדיה', labelEn: 'Comedy', keywords: 'סדרות קומדיה בנטפליקס, קומדיה נטפליקס',
    description: 'קומדיות בנטפליקס לערב עייף, בלי כל מה שרק מתויג כמצחיק.',
    intro: [
      'קומדיה בנטפליקס מתפצלת לשני ערבים שונים. יש פרקים קצרים ללילה עייף, שאפשר לעצור אחרי אחד בלי להרגיש שהפסדתם עלילה. ויש סדרות ארוכות שצוחקות גם כשכואב, ואז אי אפשר להתייחס אליהן כמו אל רעש רקע. לא כל מה שמתויג קומדיה באמת מצחיק, ולכן הרשימה כאן קצרה.',
      'לפני שבוחרים, תחליטו אם אתם לבד או עם עוד אנשים בחדר. סדרה שעובדת לבד על הספה לפעמים נעצרת כשיש מישהו ליד, כי הבדיחה תלויה בקצב שקט. ולהפך: יש סדרות שהצחוק שלהן צריך חדר. המשפט על הכרטיס אומר לאיזה ערב זה מתאים, לא רק שהסדרה מצחיקה.',
      'אם אתם צופים בעברית ומחפשים בדיחה שנולדה כאן, יש מדריך נפרד לסדרות ישראליות. שאר הרשימה הזו היא מה שלא הרגיש מאולץ בתרגום. דירוג גבוה לבדו לא מספיק: סדרה יכולה להיות אהובה ועדיין לא להתאים לערב שבו אתם לא רוצים לחשוב.',
    ],
  },
  action: {
    label: 'אקשן', labelEn: 'Action', keywords: 'סדרות אקשן בנטפליקס, אקשן נטפליקס',
    description: 'סדרות אקשן בנטפליקס עם דמות שאפשר לעקוב אחריה, לא רק מרדפים.',
    intro: [
      'אקשן בלי דמות שאכפת לכם ממנה בין המרדפים נשאר רעש. אפשר ליהנות מרעש לערב אחד, אבל אי אפשר לבנות עליו עונה שנייה. בעמוד הזה נשארות סדרות שאפשר לעקוב אחריהן גם אחרי שהקרב נגמר, לא רק סדרות עם הכי הרבה פיצוצים במדף.',
      'מספר העונות משנה כאן יותר מבז׳אנרים שקטים. עונה אחת של אקשן היא סרט ארוך. שש עונות הן התחייבות, ובדרך כלל גם ירידה בקצב באמצע. תסתכלו על המספר בכרטיס לפני שאתם מבטיחים לעצמכם שתסיימו. אם אתם באמצע שבוע עמוס, עדיף עונה קצרה על סאגה.',
      'הטריילר מראה את הקצב. התקציר אומר על מה רצים. המשפט של הצוות אומר אם נשאר משהו אחרי הרעש. שלושתם יחד עדיפים על בחירה לפי הפוסטר. סדרה שלא מופיעה כאן לא נפסלה. היא פשוט לא נכנסה לרשימה הקצרה.',
    ],
  },
  thriller: {
    label: 'מתח', labelEn: 'Thriller', keywords: 'סדרות מתח בנטפליקס, thriller נטפליקס',
    description: 'סדרות מתח בנטפליקס שהפיתול שלהן מרגיש הוגן, לא תעלול של הפרק האחרון.',
    intro: [
      'מתח טוב שומר סוד בלי להחליף את החוקים בפרק האחרון. אם הפתרון מובן רק כי מישהו המציא מידע חדש בדקה האחרונה, הערב מרגיש מבוזבז. הרשימה כאן מעדיפה סדרות שהפיתול שלהן מובן בדיעבד: אפשר לחזור אחורה ולראות שהוא היה שם.',
      'יש הבדל בין מתח שאפשר לעצור אחרי פרק לבין מתח שגונב את השינה. עונה אחת סגורה מתאימה לסוף שבוע. סדרה של כמה עונות דורשת שתזכרו פרטים, וזה לא ערב של עייפות. בדקו את מספר העונות לפני שאתם מתחילים בפרק הראשון מאוחר.',
      'אם אתם רגישים לאלימות, קראו את התקציר לפני הטריילר. הטריילר נבנה כדי להלחיץ, והתקציר אומר במה מדובר בלי המוזיקה. לא כל סדרה כאן מתאימה לצפייה עם ילדים או עם מישהו שלא ביקש את זה. הדירוג של הצופים לא אומר דבר על העוצמה.',
    ],
  },
  romance: {
    label: 'רומנטי', labelEn: 'Romance', keywords: 'סדרות רומנטיות בנטפליקס, רומנסה נטפליקס',
    description: 'סדרות רומנטיות בנטפליקס לפי מצב הרוח, לא רק לפי הדירוג.',
    intro: [
      'רומנטיקה כאן היא לא נשיקה בפרק האחרון. יש סדרות על התחלה, ויש סדרות על זוגיות שכבר חיה כמה שנים ומגלה שזה החלק הקשה. הערב קובע מה מתאים: אחרי יום ארוך עדיף משהו שלא דורש לעקוב אחרי חמישה זוגות, ובסוף שבוע אפשר סאגה.',
      'הדירוג של הצופים אומר שהסדרה אהובה. הוא לא אומר אם היא שווה ישיבה מרוכזת או רק נעימה בזמן שמבשלים. המשפט על הכרטיס מפריד בין השניים. אם המשפט מדבר על כימיה ועל החלטה, זו סדרה לשבת מולה. אם הוא מדבר על קלילות, אפשר להשאיר אותה ברקע.',
      'מספר העונות חשוב גם כאן. עונה אחת של רומנטיקה נגמרת. שלוש עונות אומרות שהזוג יתפרק ויתאחה יותר מפעם אחת, וצריך סבלנות לזה. הרשימה לא ממוינת לפי כמה הפוסטר ורוד. היא ממוינת לפי מה ששווה את השעות.',
    ],
  },
  documentary: {
    label: 'דוקומנטרי', labelEn: 'Documentary', keywords: 'דוקומנטרי בנטפליקס, סרטי תיעוד נטפליקס',
    description: 'דוקומנטריים בנטפליקס שמשאירים שאלה, לא רק עובדה.',
    intro: [
      'דוקומנטרי טוב משאיר שאלה, לא רק עובדה שאפשר לצטט אחר כך. בנטפליקס הז׳אנר רחב מדי בשביל רשימה אחת: פשע, אנשים, ספורט וטבע יושבים באותו מדף, והם לא אותו ערב. העמוד הזה לא מתיימר לכסות את כולם. הוא בוחר כמה שאפשר לשבת מולם בלי להרגיש שמישהו מקריא ערך אנציקלופדי.',
      'לפעמים פרק אחד מספיק. אין חובה לסיים עונה כדי לקבל ערב טוב, ואין בונוס על צפייה עד הסוף אם הפרק הראשון כבר אמר את שלו. תבדקו בתקציר אם זו עונה עם קשת, או אוסף פרקים שאפשר לדגום. זה ההבדל בין התחייבות לבין ערב.',
      'הטריילר בדוקומנטרי לפעמים דרמטי יותר מהסדרה. קראו את התקציר ואת המשפט של הצוות לפניו. המשפט אומר למה זה נשאר ברשימה: שאלה שנשארת, לא רק נושא חשוב. נושא חשוב לבדו לא מספיק לערב.',
    ],
  },
  kids: {
    label: 'ילדים', labelEn: 'Kids', keywords: 'סדרות ילדים בנטפליקס, אנימציה ילדים',
    description: 'סדרות לילדים בנטפליקס שמחזיקות גם את המבוגר שיושב ליד.',
    intro: [
      'סדרה לילדים צריכה להחזיק גם את המבוגר שיושב ליד, אחרת הערב הופך למשא ומתן על עוד פרק. מעדיפים הרפתקה עם כלל ברור וקצב שאפשר לעצור בין פרקים, בלי קליף האנגר שמכריח להמשיך אחרי שעת השינה. אם הסדרה עובדת רק על הילד, היא לא נכנסת.',
      'גיל הצפייה שרשום בנטפליקס הוא הסיווג. הרשימה כאן היא המלצה, לא תחליף לו. בדקו אותו לפני play, במיוחד כשיש בחדר ילדים בגילאים שונים. תקציר רגוע יכול להסתיר רגע מפחיד, והטריילר בדרך כלל מראה אותו.',
      'מספר העונות אומר אם זו סדרה שחוזרים אליה כל שבוע או עונה קצרה לחופשה. עונה ארוכה של ילדים היא שגרה, לא מרתון. אין צורך לסיים אותה. אפשר לחזור לפרק שכבר ראו, וזה סימן שהסדרה עובדת.',
    ],
  },
  anime: {
    label: 'אנימה', labelEn: 'Anime', keywords: 'אנימה נטפליקס, anime netflix ישראל',
    description: 'אנימה בנטפליקס למתחילים ולמי שכבר בפנים, עם השם העברי והמקורי.',
    intro: [
      'אנימה בנטפליקס היא לא מדף אחד. יש פעולה ארוכה של עשרות פרקים, ויש סיפור קצר שאפשר לסיים בסוף שבוע. מי שנכנס לז׳אנר בפעם הראשונה לא צריך להתחיל במה שהכי ארוך וגם לא במה שהכי מדורג. אורך הוא המסנן הראשון. הקצב הוא השני, והוא כתוב בז׳אנרים שעל הכרטיס.',
      'השם העברי והשם המקורי מופיעים יחד. זה לא קישוט: חיפוש לפי השם העברי לבדו לפעמים מביא סדרה אחרת, או טריילר של עונה לא נכונה. לפני play, ודאו שהשם הלטיני על הכרטיס הוא הסדרה שחיפשתם.',
      'התקציר מסביר את העולם. המשפט של הצוות אומר אם העולם הזה דורש סבלנות או נפתח מהר. סדרה שאפשר להבין רק אחרי עשרה פרקים לא מתאימה לערב ניסיון. סדרה עם עונה אחת סגורה כן. הרשימה כוללת את שני הסוגים, ומספר העונות על הכרטיס אומר איזה מהם אתם פותחים.',
    ],
  },
  israeli: {
    label: 'סדרות ישראליות', labelEn: 'Israeli', keywords: 'סדרות ישראליות בנטפליקס, פאודה נטפליקס, שטיסל נטפליקס',
    description: 'סדרות ישראליות שבדקנו שהן זמינות בנטפליקס, לא רק שהן ישראליות.',
    intro: [
      'סדרה ישראלית בנטפליקס היא לא תוספת בשוליים ולא רשימת גאווה. פאודה ושטיסל כבר הראו שסיפור מכאן רץ בעולם, ועדיין יש סדרות שמדברים עליהן קודם בעברית, במשפחה, לפני שהן מופיעות בכל מדף בינלאומי. העמוד הזה בשביל הערב, לא בשביל הספירה.',
      'בודקים שהסדרה זמינה בנטפליקס, לא רק שהיא ישראלית. שם בלי זמינות לא עוזר בערב שבת: אתם פותחים את האפליקציה והסדרה לא שם. אם היא ירדה מהשירות, היא לא נשארת ברשימה. התקציר והטריילר אמורים להתאים למה שאפשר ללחוץ עליו עכשיו.',
      'חלק מהסדרות כאן קצרות ומתאימות לסוף שבוע. חלקן כמה עונות. המספר על הכרטיס חשוב יותר מההייפ. המשפט של הצוות אומר למי זה מתאים: מי שמחפש מתח, מי שמחפש בית, ומי שרק רוצה עברית בלי תרגום.',
    ],
  },
  winter: {
    label: 'יום חורף', labelEn: 'Winter', keywords: 'סדרות ליום חורף, מה לראות כשקר בחוץ, סדרות נטפליקס לחורף',
    description: 'סדרות כיפיות ליום חורף קר בנטפליקס, וליד כל אחת מנה חמה.',
    intro: [
      'בחוץ קר, בבית חם, והשאלה היא לא איזו סדרה תשנה לכם את החיים. השאלה היא מה שמים עכשיו, ומה עולה על הכיריים ליד זה.',
      'הסדרות כאן כיפיות בכוונה. אין מתח שדורש שתעצרו באמצע ביס, ואין עונה שחייבים לסיים לפני שהמרק מתקרר. חלקן עונה אחת לערב, חלקן כמה עונות לסוף שבוע ארוך.',
      'ליד כל סדרה כתובה מנה אחת. לא מתכון, לא מסעדה. רק מה שהיינו שמים על השולחן בזמן הצפייה.',
    ],
  },
  christmas: {
    label: 'חג המולד', labelEn: 'Christmas', keywords: 'חג המולד נטפליקס, סדרות לחג המולד, מה לראות בחג המולד',
    description: 'עשר סדרות בנטפליקס לחג המולד: ערב ליד האח, רומנטיקה וקומדיה, עם תקציר וטריילר.',
    intro: [
      'בחג המדף של נטפליקס מתמלא בשלג, גם בסדרות שאין להן שום קשר לערב הזה. כאן נכנסו עשר סדרות שאפשר לפתוח עכשיו: חלקן נולדו לחג, חלקן פשוט מרגישות כמו ערב חורף בסלון, ואף אחת לא נבחרה רק כי יש בה עץ.',
      'אם רוצים משהו קל שאפשר לעצור כשמישהו נכנס מהמטבח, מתחילים בסדרות הקצרות. אם הערב ארוך וכולם כבר ישובים, יורדים לסדרה של כמה עונות. מספר העונות על הכרטיס אומר אם זה סרט ארוך או הרגל של שבוע.',
      'התקציר אומר אם זו רומנטיקה, קומדיה או סתם חורף. המשפט של הצוות אומר אם היינו שמים את זה בסלון עם אנשים שלא בחרו את הסדרה בעצמם. בחג זה ההבדל שחשוב: לא כולם בחדר בחרו את אותו ערב.',
    ],
  },
}

const FALLBACK_META: GenreMeta = {
  label: genre,
  labelEn: genre,
  description: `סדרות ${genre} בנטפליקס.`,
  keywords: `${genre} נטפליקס`,
  intro: [`סדרות ${genre} שזמינות בנטפליקס, עם תקציר וטריילר לכל אחת.`, 'הרשימה מתעדכנת עם המדריך החודשי, ולא כוללת סדרה שאין עליה המלצה.'],
}
const meta = computed(() => GENRE_META[genre] ?? FALLBACK_META)

// תוכן ייעודי לכל ז'אנר (content/genres/{slug}.json) — לא נגזר
// מהרשימות החודשיות, כי לא לכל ז'אנר יש genre ID תואם ב-TMDB ל-TV
// (אין "Thriller"/"Romance" נפרדים), ולא כל ז'אנר בהכרח מופיע בטופ 10
// של חודש נתון. ראה scripts/fetchGenreShowcases.mjs.
const { data: showcase } = await useAsyncData(`genre-${genre}-showcase`, () =>
  queryCollection('genreShowcases').where('slug', '=', genre).first(),
)

const series = computed(() => showcase.value?.series ?? [])

// לא כל סדרה שמוצגת בעמוד ז'אנר בהכרח הופיעה גם בטופ 10 חודשי
// (fetchGenreShowcases.mjs שולף מבריכת מועמדים רחבה יותר) — אז לפני
// שמקשרים לעמוד הפרטים שלה (/providers/netflix/series/...) צריך
// לאמת שהיא קיימת שם בכלל, אחרת מקבלים 404.
const { data: allMonths } = await useAsyncData('genre-all-months-index', () =>
  queryCollection('netflixMonthly').all(),
)
const monthlyNameById = computed(() => {
  const names = new Map<number, string>()
  for (const month of allMonths.value ?? []) {
    for (const series of month.series) names.set(series.tmdbId, series.name)
  }
  return names
})
const validTmdbIds = computed(() => new Set(monthlyNameById.value.keys()))
function guideId(item: { tmdbId: number; name: string }) {
  const monthlyName = monthlyNameById.value.get(item.tmdbId)
  if (!monthlyName) return undefined
  return slugify(monthlyName, item.tmdbId) === slugify(item.name, item.tmdbId) ? item.tmdbId : undefined
}

const pageTitle = computed(() => {
  if (genre === 'israeli') return 'סדרות ישראליות בנטפליקס'
  if (genre === 'christmas') return 'חג המולד בנטפליקס — מה לשים בערב'
  if (genre === 'winter') return 'יום חורף קר — סדרה ומנה חמה'
  return `סדרות ${meta.value.label} בנטפליקס — המומלצות ביותר`
})

useHead({
  title: pageTitle.value,
  meta: [
    { name: 'description',   content: meta.value.description },
    { name: 'keywords',      content: meta.value.keywords },
    { property: 'og:title',       content: pageTitle.value },
    { property: 'og:description', content: meta.value.description },
    { property: 'og:type',        content: 'website' },
  ],
  link: [{ rel: 'canonical', href: `${pub.siteUrl}/netflix/genre/${genre}` }],
})

// תשובות שמתבססות על הנתונים האמיתיים של העמוד — לא הפניה כללית
// ל"ראו למעלה". אם אין תוכן (showcase לא נוצר), חוזרים לתשובה כללית
// אבל עדיין לא שקרית.
const top = computed(() => series.value[0])
const topLink = computed(() => {
  if (!top.value || !validTmdbIds.value.has(top.value.tmdbId)) return undefined
  return { to: `/providers/netflix/series/${slugify(top.value.name, top.value.tmdbId)}`, label: `לכל הפרטים על "${top.value.nameHe || top.value.name}"` }
})
const faqItems = computed<Array<{ question: string; answer: string; link?: { to: string; label: string } }>>(() => {
  const topLabel = top.value ? (top.value.nameHe || top.value.name) : null
  const count = series.value.length

  if (genre === 'winter') {
    const dish = top.value && 'comfortDish' in top.value ? top.value.comfortDish : null
    return [
      {
        question: 'מה לשים ביום חורף קר?',
        answer: topLabel
          ? `מתחילים ב"${topLabel}"${dish ? `, וליד זה ${dish}` : ''}. אחר כך יורדים ברשימה לפי כמה ארוך הערב.`
          : 'הרשימה נפתחת בסדרות שאפשר לשבת איתן בלי לקום, וליד כל אחת כתובה מנה חמה.',
        link: topLink.value,
      },
      {
        question: 'יש משהו לערב אחד?',
        answer: 'דאש ולילי היא עונה אחת, ואפשר לעצור בין פתק לפתק. וירג׳ין ריבר, ברידג׳רטון ומגנוליות מופלאות הן לסוף שבוע ארוך.',
      },
      {
        question: 'צריך לבשל ברצינות?',
        answer: 'לא. ליד כל סדרה יש מנה אחת, לא מתכון. שוקו, מרק או פשטידה מספיקים.',
      },
    ]
  }

  if (genre === 'christmas') {
    const second = series.value[1]
    const secondLabel = second ? (second.nameHe || second.name) : null
    return [
      {
        question: 'מה לשים בנטפליקס בחג המולד?',
        answer: topLabel
          ? `מתחילים ב"${topLabel}".${secondLabel ? ` אם רוצים ערב שני, "${secondLabel}".` : ''} אחר כך יורדים ברשימה לפי כמה ארוך הערב.`
          : 'הרשימה נפתחת בסדרות שנולדו לחג, וממשיכה לרומנטיקה שאפשר לשבת איתה כמה עונות.',
        link: topLink.value,
      },
      {
        question: 'יש משהו קצר לערב אחד?',
        answer: 'הסדרות בראש הרשימה הן עונה או שתיים, לא התחייבות לחורף שלם. מי שרוצה להישאר עד אחרי החג יורד לרומנטיקה הארוכה יותר למטה.',
      },
      {
        question: 'כמה סדרות ברשימת חג המולד?',
        answer: `${count || 'עשר'} סדרות שזמינות בנטפליקס, לא רשימת סרטי חג כללית מהאינטרנט.`,
      },
    ]
  }

  if (genre === 'israeli') {
    return [
      {
        question: 'מה הסדרה הישראלית הטובה ביותר בנטפליקס?',
        answer: topLabel
          ? `לפי הדירוגים שלנו כרגע, "${topLabel}" מככבת במקום הראשון — אבל שטיסל ופאודה קרובות מאוד.`
          : 'פאודה ושטיסל הן מבין הסדרות הישראליות המצליחות ביותר בנטפליקס.',
        link: topLink.value,
      },
      {
        question: 'האם פאודה ושטיסל עדיין בנטפליקס?',
        answer: 'שתיהן זמינות בנטפליקס נכון לעדכון האחרון של הרשימה שלנו.',
      },
      {
        question: `כמה סדרות ישראליות מופיעות ברשימה שלנו?`,
        answer: `${count || 'מספר'} סדרות ישראליות שאימתנו כזמינות בנטפליקס בפועל, לא רק סדרות ישראליות באופן כללי.`,
      },
      {
        question: 'איך בוחרים אילו סדרות ישראליות להציג?',
        answer: 'אנחנו בודקים שהסדרה באמת זמינה בנטפליקס, ואז בוחרים לפי מה ששווה את השעות. סדרה שירדה מהשירות לא נשארת ברשימה.',
      },
    ]
  }

  return [
    {
      question: `מה סדרת ה${meta.value.label} הטובה ביותר בנטפליקס כרגע?`,
      answer: topLabel
        ? `לפי הרשימה שלנו, "${topLabel}" היא הסדרה המובילה בז'אנר ${meta.value.label} בנטפליקס כרגע.`
        : `אנחנו מעדכנים את רשימת ${meta.value.label} הטובות ביותר בנטפליקס באופן שוטף.`,
      link: topLink.value,
    },
    {
      question: `כמה סדרות ${meta.value.label} מופיעות ברשימה?`,
      answer: `${count || 'מספר'} סדרות ${meta.value.label} שאימתנו כזמינות בנטפליקס, מדורגות לפי פופולריות ודירוג.`,
    },
    {
      question: "איך מוצאים סדרות לפי ז'אנר בנטפליקס?",
      answer: `בדף הזה תמצאו רשימה מדורגת של סדרות ${meta.value.label} שזמינות בנטפליקס בפועל — לחצו על כרטיסייה לפרטים מלאים וטריילר.`,
      link: { to: '/#genres', label: "לכל הז'אנרים בעמוד הבית" },
    },
  ]
})

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: pageTitle.value,
  description: meta.value.description,
  url: `${pub.siteUrl}/netflix/genre/${genre}`,
  inLanguage: 'he-IL',
}), `genre-${genre}-collection`)

useJsonLd(() => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqItems.value.map((f) => ({
    '@type': 'Question',
    name: f.question,
    acceptedAnswer: { '@type': 'Answer', text: f.answer },
  })),
}), `genre-${genre}-faq`)

const OTHER_GENRES = [
  { slug: 'drama',       label: 'דרמה' },
  { slug: 'comedy',      label: 'קומדיה' },
  { slug: 'action',      label: 'אקשן' },
  { slug: 'thriller',    label: 'מתח' },
  { slug: 'romance',     label: 'רומנטי' },
  { slug: 'documentary', label: 'דוקומנטרי' },
  { slug: 'kids',        label: 'ילדים' },
  { slug: 'anime',       label: 'אנימה' },
  { slug: 'israeli',     label: '🇮🇱 ישראלי' },
  { slug: 'christmas',   label: '🎄 חג המולד' },
  { slug: 'winter',      label: '🍜 יום חורף' },
]
const otherGenres = computed(() => OTHER_GENRES.filter((g) => g.slug !== genre))

const watermarkUrl = computed(() => {
  const label = meta.value.labelEn.replace(/[<>&"']/g, '')
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 140"><text x="0" y="118" font-family="Georgia,serif" font-size="120" font-weight="700" fill="#E8A33D">${label}</text></svg>`
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`
})
</script>

<template>
  <div>
    <SeriesModal :series="selected" @close="close" />

    <section
      class="genre-watermark relative overflow-hidden border-b border-charcoal-line bg-charcoal-deep"
      :style="{ '--genre-watermark': watermarkUrl }"
    >
      <div class="mx-auto max-w-5xl px-4 py-12">
        <Breadcrumbs
          :items="[
            { label: 'בית', to: '/' },
            { label: 'נטפליקס', to: '/providers/netflix' },
            { label: meta.label },
          ]"
        />
        <p v-if="genre === 'christmas'" class="christmas-stamp mt-4"><span aria-hidden="true">🎄</span> חג המולד</p>
        <p v-else-if="genre === 'winter'" class="christmas-stamp mt-4"><span aria-hidden="true">🍜</span> יום חורף</p>
        <h1 class="mt-4 font-display text-3xl font-black text-milk-parchment md:text-4xl">
          <template v-if="genre === 'israeli'">
            סדרות ישראליות בנטפליקס
          </template>
          <template v-else-if="genre === 'christmas'">
            חג המולד בנטפליקס — מה לשים בערב
          </template>
          <template v-else-if="genre === 'winter'">
            יום חורף קר — סדרה ומנה חמה
          </template>
          <template v-else>
            סדרות {{ meta.label }} בנטפליקס — המומלצות ביותר
          </template>
        </h1>
        <div class="mt-4 max-w-2xl space-y-3 text-base leading-relaxed text-milk-parchment">
          <p v-for="(paragraph, i) in meta.intro" :key="i">{{ paragraph }}</p>
        </div>
      </div>
    </section>

    <div class="mx-auto max-w-5xl px-4 py-8">
      <div v-if="series.length" class="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <SeriesCard
          v-for="item in series"
          :key="item.tmdbId + item.name"
          :rank="item.rank"
          :name="item.name"
          :name-he="item.nameHe"
          :overview="item.overview"
          :poster-path="item.posterPath"
          :vote-average="item.voteAverage"
          :genres="item.genres"
          :trailer-youtube-id="item.trailerYoutubeId"
          :editor-review="item.editorReview"
          :comfort-dish="item.comfortDish"
          :tmdb-id="guideId(item)"
          @open-modal="open(item)"
        />
      </div>
      <div v-else class="rounded-xl border border-charcoal-line bg-charcoal-deep px-6 py-12 text-center">
        <p class="font-display text-2xl font-bold text-milk-parchment">הרשימה לז׳אנר הזה עדיין לא מוכנה</p>
        <p class="mt-2 text-mist-grey">
          בינתיים אפשר להתחיל ב<NuxtLink to="/providers/netflix" class="link-quiet">טופ 10 של נטפליקס</NuxtLink>.
        </p>
      </div>
    </div>

    <div class="mx-auto max-w-5xl px-4 pb-12">
      <FAQBlock :items="faqItems" />
    </div>

    <section class="border-t border-charcoal-line mx-auto max-w-5xl px-4 py-10">
      <h2 class="font-display text-xl font-bold text-milk-parchment">ז'אנרים נוספים</h2>
      <div class="mt-4 flex flex-wrap gap-2">
        <NuxtLink
          v-for="g in otherGenres"
          :key="g.slug"
          :to="`/netflix/genre/${g.slug}`"
          class="rounded-full border px-4 py-1.5 text-sm transition-colors"
          :class="g.slug === 'christmas' || g.slug === 'winter'
            ? 'border-sunset-gold font-bold text-milk-parchment hover:bg-sunset-gold hover:text-charcoal-night'
            : 'border-charcoal-line text-mist-grey hover:border-sunset-gold hover:text-sunset-gold'"
        >{{ g.label }}</NuxtLink>
      </div>
    </section>
  </div>
</template>

<style scoped>
.christmas-stamp {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.3rem 0.75rem;
  background: #e8a33d;
  color: #14131c;
  font-weight: 800;
  font-size: 0.85rem;
  line-height: 1.2;
  border-radius: 2px;
  border-inline-start: 1.5px dashed rgba(20, 19, 28, 0.45);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.55);
  transform: rotate(-2deg);
  transform-origin: center;
}
.genre-watermark::before {
  content: "";
  position: absolute;
  left: 1rem;
  top: 50%;
  width: min(14rem, 40vw);
  height: 4rem;
  transform: translateY(-50%);
  pointer-events: none;
  opacity: 0.14;
  background: var(--genre-watermark) left center / contain no-repeat;
}
</style>
