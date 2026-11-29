/* English <-> Urdu. English text is the key; walk() swaps matching text nodes. */
const UR = {
"Log in":"لاگ اِن","Create account":"اکاؤنٹ بنائیں","Full name":"پورا نام","Email":"ای میل","Password":"پاس ورڈ","Fiqh":"فقہ","Last zakat date":"آخری زکوٰۃ کی تاریخ","Show":"دکھائیں","Hide":"چھپائیں",
"Calculate with clarity.":"وضاحت کے ساتھ حساب کریں۔","Give with confidence.":"اعتماد کے ساتھ دیں۔","Grow with barakah.":"برکت کے ساتھ بڑھیں۔",
"Your zakat, savings, loans and giving in one calm place. Zakhira only calculates and guides. It never holds your money.":"آپ کی زکوٰۃ، بچت، قرض اور صدقات ایک پرسکون جگہ۔ ذخیرہ صرف حساب اور رہنمائی کرتا ہے، آپ کا پیسہ کبھی نہیں رکھتا۔",
"Zakhira is a calculation and guidance tool, not a fatwa. Confirm your final ruling with a scholar.":"ذخیرہ حساب اور رہنمائی کا آلہ ہے، فتویٰ نہیں۔ حتمی حکم کے لیے کسی عالم سے تصدیق کریں۔",
"Hanafi":"حنفی","Shafi":"شافعی","Maliki":"مالکی","Hanbali":"حنبلی","Jafari":"جعفری",
"Log out":"لاگ آؤٹ","Dark mode":"گہرا موڈ","Light mode":"روشن موڈ",
"Dashboard":"ڈیش بورڈ","Zakat":"زکوٰۃ","Assets":"اثاثے","Income":"آمدن","Expenses":"اخراجات","Goals":"مقاصد","Loans":"قرض","Giving":"صدقہ و خیرات",
"Net worth":"کل مالیت","Zakat due":"واجب زکوٰۃ","Still to pay":"باقی ادائیگی","Saved this period":"بچت","Given":"ادا شدہ","Barakah score":"برکت اسکور","Coming up":"آنے والے کام",
"Savings rate 40, zakat paid 30, goals 30":"بچت کی شرح 40، زکوٰۃ کی ادائیگی 30، مقاصد 30","Zakat date":"زکوٰۃ کی تاریخ",
"Where your wealth sits":"آپ کی دولت کہاں ہے","Income and expenses by month":"ماہانہ آمدن اور اخراجات",
"Your dashboard is empty. Add an asset to begin, or":"آپ کا ڈیش بورڈ خالی ہے۔ شروع کرنے کے لیے کوئی اثاثہ شامل کریں، یا","load sample data":"نمونہ ڈیٹا لوڈ کریں","to see how it looks.":"تاکہ دیکھ سکیں یہ کیسا لگتا ہے۔",
"Add":"شامل کریں","Remove":"ہٹائیں","Settle":"نمٹائیں","Saved":"محفوظ ہو گیا","Rates saved":"ریٹ محفوظ ہو گئے","Add savings":"بچت شامل کریں",
"Type":"قسم","Amount":"رقم","Note":"نوٹ","Category":"زمرہ","Date":"تاریخ","Kind":"قسم","Person":"فرد","Due":"واجب تاریخ","To":"وصول کنندہ","Source":"ذریعہ","Goal":"مقصد","Target":"ہدف","Saved so far":"اب تک کی بچت","Given to":"کس کو دیا","Due date":"آخری تاریخ",
"Nothing here yet. Add your first entry above.":"ابھی کچھ نہیں ہے۔ اوپر پہلا اندراج شامل کریں۔",
"No goals yet. Set a target for Hajj, an emergency fund or anything else.":"ابھی کوئی مقصد نہیں۔ حج، ہنگامی فنڈ یا کسی بھی چیز کا ہدف مقرر کریں۔",
"Enter gold and silver in grams. Everything else in rupees.":"سونا اور چاندی گرام میں لکھیں۔ باقی سب روپوں میں۔",
"Money owed to you counts toward zakat. Money you owe is subtracted.":"آپ کو ملنے والی رقم زکوٰۃ میں شمار ہوتی ہے۔ آپ کے ذمے رقم منہا ہوتی ہے۔",
"Zakat entries reduce what you still owe on the Zakat page.":"زکوٰۃ کی ادائیگیاں زکوٰۃ کے صفحے پر باقی رقم کم کرتی ہیں۔",
"Cash":"نقد","Bank":"بینک","Gold":"سونا","Silver":"چاندی","Shares/funds":"حصص/فنڈز","Business inventory":"کاروباری سامان","Property for trade":"تجارتی جائیداد",
"Salary":"تنخواہ","Business":"کاروبار","Other":"دیگر","Food":"کھانا","Rent":"کرایہ","Bills":"بل","Transport":"سفر","Education":"تعلیم","Health":"صحت","Family":"خاندان","Fun":"تفریح",
"Sadaqah":"صدقہ","Fidya":"فدیہ","Kaffara":"کفارہ","Fitrana":"فطرانہ","Hajj":"حج","Umrah":"عمرہ","Qurbani":"قربانی","Emergency fund":"ہنگامی فنڈ","House":"گھر","Custom":"اپنی مرضی کا","Owed to me":"مجھے ملنا ہے","I owe":"مجھے دینا ہے",
"Gold rate per gram (Rs)":"سونے کا فی گرام ریٹ (روپے)","Silver rate per gram (Rs)":"چاندی کا فی گرام ریٹ (روپے)","Save rates":"ریٹ محفوظ کریں","How we got this":"حساب کیسے بنا",
"Money owed to you":"آپ کو ملنے والی رقم","Money you owe":"آپ کے ذمے رقم","Net wealth":"خالص دولت","Nisab":"نصاب","Nisab (612.36 g silver)":"نصاب (612.36 گرام چاندی)","Paid so far":"اب تک ادا کیا",
"Enter a valid email and a password of 6 or more characters.":"درست ای میل اور کم از کم 6 حروف کا پاس ورڈ لکھیں۔","This email is already registered.":"یہ ای میل پہلے سے رجسٹرڈ ہے۔","Email or password is not correct.":"ای میل یا پاس ورڈ درست نہیں۔","Please log in again.":"براہِ کرم دوبارہ لاگ اِن کریں۔","Amounts must be numbers.":"رقم عدد میں لکھیں۔","Amounts must be above zero.":"رقم صفر سے زیادہ ہونی چاہیے۔",
"Forgot password?":"پاس ورڈ بھول گئے؟","Back to log in":"لاگ اِن پر واپس جائیں","Send reset link":"ری سیٹ لنک بھیجیں","Set new password":"نیا پاس ورڈ لگائیں",
"Password must be at least 6 characters.":"پاس ورڈ کم از کم 6 حروف کا ہونا چاہیے۔","This reset link is invalid or has expired.":"یہ ری سیٹ لنک غلط ہے یا ختم ہو چکا ہے۔",
"Net wealth against nisab, 2.5% when it applies, and a plain breakdown of how we reached the number.":"خالص دولت کا نصاب سے موازنہ، جہاں لاگو ہو وہاں 2.5 فیصد، اور اس بات کی سادہ وضاحت کہ رقم کیسے بنی۔",
"Cash, bank, gold, silver, shares and trade goods. Money owed to you and by you is counted correctly.":"نقد، بینک، سونا، چاندی، حصص اور تجارتی مال۔ آپ کو ملنے والا اور آپ کے ذمے قرض درست شمار ہوتا ہے۔",
"A simple monthly picture with a needs, wants and savings split, so budgeting stays honest.":"ماہانہ آمدن و اخراجات کی سادہ تصویر، ضروریات، خواہشات اور بچت کی تقسیم کے ساتھ، تاکہ بجٹ سچا رہے۔",
"Hajj, Umrah, Qurbani or an emergency fund. See progress and how much to set aside each month.":"حج، عمرہ، قربانی یا ہنگامی فنڈ۔ پیش رفت دیکھیں اور جانیں کہ ہر ماہ کتنا بچانا ہے۔",
"Zakat, sadaqah, fidya, kaffara and fitrana in one list, with zakat paid carried into your calculation.":"زکوٰۃ، صدقہ، فدیہ، کفارہ اور فطرانہ ایک فہرست میں، اور ادا کی ہوئی زکوٰۃ خود حساب میں شامل ہو جاتی ہے۔",
"A score for saving, paying zakat and reaching goals, plus your next zakat date and due dates.":"بچت، زکوٰۃ کی ادائیگی اور مقاصد کی تکمیل کا اسکور، ساتھ اگلی زکوٰۃ کی تاریخ اور واجب الادا تاریخیں۔",
"Choose your school of fiqh and the date of your last zakat.":"اپنی فقہ اور آخری زکوٰۃ کی تاریخ چنیں۔",
"Enter assets, set today’s gold and silver rates, and list any loans.":"اثاثے لکھیں، آج کے سونے اور چاندی کے ریٹ ڈالیں، اور کوئی قرض ہو تو درج کریں۔",
"See what is due, what you have paid, and what remains, with the working shown.":"دیکھیں کتنا واجب ہے، کتنا ادا ہوا اور کتنا باقی ہے، حساب کی تفصیل کے ساتھ۔",
"Every result shows its working so you can check it with your scholar. Schools differ on nisab, jewellery and committees, which is why Zakhira asks for your fiqh and always points you to a scholar for the final ruling.":"ہر نتیجے کے ساتھ حساب کی تفصیل ہوتی ہے تاکہ آپ اپنے عالم سے جانچ سکیں۔ نصاب، زیورات اور کمیٹی کے بارے میں مسالک میں اختلاف ہے، اسی لیے ذخیرہ آپ کی فقہ پوچھتا ہے اور حتمی حکم کے لیے ہمیشہ عالم سے رجوع کا کہتا ہے۔",
"Net wealth = assets + money owed to you − money you owe":"خالص دولت = اثاثے + آپ کو ملنے والی رقم − آپ کے ذمے رقم",
"Nisab = 612.36 g of silver × today’s silver rate":"نصاب = 612.36 گرام چاندی × آج کا چاندی کا ریٹ",
"Zakat = 2.5% of net wealth, when net wealth reaches nisab":"زکوٰۃ = خالص دولت کا 2.5 فیصد، جب خالص دولت نصاب تک پہنچ جائے",
"It records, calculates and guides. Your funds stay with you, and every result carries a reminder to confirm with a scholar.":"یہ صرف ریکارڈ رکھتا، حساب کرتا اور رہنمائی دیتا ہے۔ آپ کی رقم آپ ہی کے پاس رہتی ہے، اور ہر نتیجے کے ساتھ عالم سے تصدیق کی یاد دہانی ہوتی ہے۔",
"No. It is a calculation and guidance tool. Please confirm your final ruling with a qualified scholar.":"نہیں۔ یہ حساب اور رہنمائی کا آلہ ہے۔ براہِ کرم حتمی حکم کسی مستند عالم سے معلوم کریں۔",
"Never. It only does the maths and keeps your records. You pay zakat directly to the people or charities you choose, then log it here.":"ہرگز نہیں۔ یہ صرف حساب کرتا اور آپ کا ریکارڈ رکھتا ہے۔ زکوٰۃ آپ خود اپنی پسند کے افراد یا اداروں کو دیتے ہیں، پھر یہاں درج کر لیتے ہیں۔",
"You choose Hanafi, Shafi, Maliki, Hanbali or Jafari when you register. Some rulings differ between schools, so check the details with your scholar.":"رجسٹریشن کے وقت آپ حنفی، شافعی، مالکی، حنبلی یا جعفری میں سے چنتے ہیں۔ بعض احکام مسالک میں مختلف ہیں، اس لیے تفصیل اپنے عالم سے پوچھ لیں۔",
"For now you enter today’s rates yourself, which keeps you in control. Live rates are planned.":"فی الحال آپ آج کے ریٹ خود لکھتے ہیں، جس سے اختیار آپ کے پاس رہتا ہے۔ لائیو ریٹ کا منصوبہ ہے۔",
"Zakhira is a calculation and guidance tool, not a fatwa. This is not financial advice. Confirm rulings with a scholar and decisions with a professional.":"ذخیرہ حساب اور رہنمائی کا آلہ ہے، فتویٰ نہیں۔ یہ مالی مشورہ نہیں ہے۔ احکام عالم سے اور مالی فیصلے کسی ماہر سے تصدیق کر لیں۔",
/* landing page */
"Features":"خصوصیات","How it works":"یہ کیسے کام کرتا ہے","Questions":"سوالات","Start free":"مفت شروع کریں",
"Zakhira works out your zakat and keeps your assets, savings goals, loans and giving in one calm place. It only calculates and guides. It never touches your money.":"ذخیرہ آپ کی زکوٰۃ کا حساب لگاتا ہے اور آپ کے اثاثے، بچت کے مقاصد، قرض اور صدقات ایک پرسکون جگہ سنبھالتا ہے۔ یہ صرف حساب اور رہنمائی کرتا ہے، آپ کے پیسے کو کبھی ہاتھ نہیں لگاتا۔",
"Create your free account":"مفت اکاؤنٹ بنائیں","See how it works":"دیکھیں یہ کیسے کام کرتا ہے","Try the zakat calculator":"زکوٰۃ کیلکولیٹر آزمائیں",
"Change any number and the result updates. Rates are in rupees per gram.":"کوئی بھی عدد بدلیں، نتیجہ فوراً بدل جائے گا۔ ریٹ روپے فی گرام ہیں۔",
"Cash and bank (Rs)":"نقد اور بینک (روپے)","Debts you owe (Rs)":"آپ کے ذمے قرض (روپے)","Gold (grams)":"سونا (گرام)","Gold rate per gram":"سونے کا فی گرام ریٹ","Silver rate per gram":"چاندی کا فی گرام ریٹ","Other assets (Rs)":"دیگر اثاثے (روپے)",
"Enter the silver rate to check nisab":"نصاب جانچنے کے لیے چاندی کا ریٹ لکھیں","Zakat due at 2.5% of your net wealth":"آپ کی خالص دولت کا 2.5 فیصد زکوٰۃ واجب ہے","Below nisab, so no zakat is due":"نصاب سے کم ہے، اس لیے زکوٰۃ واجب نہیں",
"Zakat is the centre. Your whole money life fits around it.":"زکوٰۃ مرکز ہے۔ آپ کی پوری مالی زندگی اس کے گرد سمٹ آتی ہے۔","Fourteen tools in one place, so your zakat is never a guess made from memory.":"چودہ اوزار ایک جگہ، تاکہ زکوٰۃ کا حساب کبھی اندازے پر نہ ہو۔",
"Clear zakat maths":"واضح زکوٰۃ حساب","Assets and loans":"اثاثے اور قرض","Income and expenses":"آمدن اور اخراجات","Savings goals":"بچت کے مقاصد","Giving record":"صدقات کا ریکارڈ","Barakah score and reminders":"برکت اسکور اور یاد دہانیاں",
"From sign up to your zakat figure in three steps":"رجسٹریشن سے زکوٰۃ کی رقم تک، تین قدم","No bank links and no paperwork.":"نہ بینک سے لنک، نہ کاغذی کارروائی۔","Create your account":"اپنا اکاؤنٹ بنائیں","Add what you own and owe":"جو آپ کے پاس ہے اور جو دینا ہے، لکھیں","Read your result":"اپنا نتیجہ دیکھیں",
"The method is written down, not hidden":"طریقہ لکھا ہوا ہے، چھپا ہوا نہیں","Salaried professionals":"تنخواہ دار افراد","Shopkeepers":"دکاندار","Home makers with gold":"سونا رکھنے والی خواتینِ خانہ","Students":"طلبہ","Overseas Pakistanis":"بیرونِ ملک پاکستانی",
"Zakhira never holds or moves your money":"ذخیرہ آپ کا پیسہ نہ رکھتا ہے نہ منتقل کرتا ہے","Start your zakat calculation":"زکوٰۃ کا حساب شروع کریں","Questions people ask":"لوگ کیا پوچھتے ہیں",
"Is Zakhira a fatwa?":"کیا ذخیرہ فتویٰ ہے؟","Does Zakhira hold or send my money?":"کیا ذخیرہ میرا پیسہ رکھتا یا بھیجتا ہے؟","Which school of fiqh does it follow?":"یہ کس فقہ کی پیروی کرتا ہے؟","Where do the gold and silver rates come from?":"سونے چاندی کے ریٹ کہاں سے آتے ہیں؟"
};
let LANG = localStorage.getItem("zk_lang") || "en";
const orig = new WeakMap();
const tr = s => (LANG === "ur" && UR[s]) || s;
const L = (en, ur) => (LANG === "ur" ? ur : en);
function walk(root) {
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {acceptNode: n => /^(SCRIPT|STYLE)$/.test(n.parentNode.tagName) ? 2 : 1});
  let n;
  while ((n = w.nextNode())) {
    if (!orig.has(n)) orig.set(n, n.nodeValue);
    const raw = orig.get(n), k = raw.trim();
    if (k && UR[k]) n.nodeValue = LANG === "ur" ? raw.replace(k, UR[k]) : raw;
  }
}
function setLang(l) {
  LANG = l; localStorage.setItem("zk_lang", l);
  document.documentElement.lang = l; document.documentElement.dir = l === "ur" ? "rtl" : "ltr";
  walk(document.body);
  document.querySelectorAll(".langbtn").forEach(b => { b.textContent = l === "ur" ? "English" : "اردو"; b.onclick = () => setLang(LANG === "ur" ? "en" : "ur"); });
  if (window.afterLang) window.afterLang();
}
