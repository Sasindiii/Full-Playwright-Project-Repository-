const { test, expect } = require("@playwright/test");

const BASE_URL = "https://www.swifttranslator.com/";

const SELECTORS = {
  inputCandidates: [
    'textarea[placeholder="Input Your Singlish Text Here."]',
    'textarea[placeholder*="Singlish" i]',
    'textarea[aria-label*="Singlish" i]',
    'textarea',
    'input[type="text"]'
  ],
  outputCandidates: [
    'textarea[placeholder="Input Your Singlish Text Here."]',
    'div.whitespace-pre-wrap',
    'div.bg-slate-50',
    '#output',
    '#result',
    'textarea[readonly]',
    'textarea[aria-label*="Sinhala" i]',
    'div.panel-title:has-text("Sinhala") + div',
    'div.whitespace-pre-wrap',
    'div.bg-slate-50',
    'textarea[placeholder*="Sinhala" i]',
    'div#output',
    'div#result'
  ]
};

const TEST_CASES = [
  {
    id: "Pos_Fun_0001",
    input: "mata podi break ekak ganna puluvandha?",
    expected: "මට පොඩි break එකක් ගන්න පුලුවන්ද?",
    status: "pass"
  },
  {
    id: "Pos_Fun_0002",
    input: "oyaa idhiri vaeda saDHAhaa plan ekak hadhanna.",
    expected: "ඔයා ඉදිරි වැඩ සඳහා plan එකක් හදන්න.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0003",
    input: "adha vahina nisaa gedhara innavaa.",
    expected: "අද වහින නිසා ගෙදර ඉන්නවා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0004",
    input: "mama aluth skill ekak igena gannavaa.",
    expected: "මම අලුත් skill එකක් ඉගෙන ගන්නවා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0005",
    input: "mama next month ekee course ekak start karanna hithan innavaa.",
    expected: "මම next month එකේ course එකක් start කරන්න හිතන් ඉන්නවා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0006",
    input: "mama udhenma naegitalaa tea ekak biilaa vaeda patan gannavaa.",
    expected: "මම උදෙන්ම නැගිටලා tea එකක් බීලා වැඩ පටන් ගන්නවා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0007",
    input: "oyaata meeka hoDHAyi vageedha?",
    expected: "ඔයාට මේක හොඳයි වගේද?",
    status: "pass"
  },
  {
    id: "Pos_Fun_0008",
    input: "mama adha idhan salli tikak save karanna hithuvaa.",
    expected: "මම අද ඉදන් සල්ලි ටිකක් save කරන්න හිතුවා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0009",
    input: "mata adha hari badaginii.",
    expected: "මට අද හරි බඩගිනී.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0010",
    input: "oyaa adha free dha?",
    expected: "ඔයා අද free ද?",
    status: "pass"
  },
  {
    id: "Pos_Fun_0011",
    input: "bus eka late una nisaa mama enna tikak parakku venavaa.",
    expected: "bus එක late උන නිසා මම එන්න ටිකක් පරක්කු වෙනවා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0012",
    input: "api weekend ekee ammava balanna yanna hithan inne.",
    expected: "අපි weekend එකේ අම්මාව බලන්න යන්න හිතන් ඉන්නේ.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0013",
    input: "mama online class ekakata join velaa innee.",
    expected: "මම online class එකකට join වෙලා ඉන්නේ.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0014",
    input: "adha mama godak busy nisaa lunch eka vitharayi gaththee.",
    expected: "අද මම ගොඩක් busy නිසා lunch එක විතරයි ගත්තේ.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0015",
    input: "machan mata meeka theerenne naee, podi help ekak dhenna puluvandha?",
    expected: "මචන් මට මේක තේරෙන්නෙ නෑ, පොඩි help එකක් දෙන්න පුලුවන්ද?",
    status: "pass"
  },
  {
    id: "Pos_Fun_0016",
    input: "hoDHAta hithalaa balalaa mama thiiraNayak gaththaa.",
    expected: "හොඳට හිතලා බලලා මම තීරණයක් ගත්තා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0017",
    input: "mata eeka hariyatama sure.",
    expected: "මට ඒක හරියටම sure.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0018",
    input: "adha mama magee anaagathee gaena godak hithala baeluvaa. IT field ekee hoDHa skill tikak igena gaththoth magee career eka lassanata hadhaaganna puluvan veyi kiyalaa mata hithenavaa. ee nisaa mama online courses balalaa podi podi dheeval igena ganna patan gaththaa. mee okkoma vaeda edhinedhaa karaganna eka tikak amaaru vunath ehema vaeda karana eka magee future ekata hoDHa decision ekak kiyala mama hithanavaa.",
    expected: "අද මම මගේ අනාගතේ ගැන ගොඩක් හිතල බැලුවා. IT field එකේ හොඳ skill ටිකක් ඉගෙන ගත්තොත් මගේ career එක ලස්සනට හදාගන්න පුලුවන් වෙයි කියලා මට හිතෙනවා. ඒ නිසා මම online courses බලලා පොඩි පොඩි දේවල් ඉගෙන ගන්න පටන් ගත්තා. මේ ඔක්කොම වැඩ එදිනෙදා කරගන්න එක ටිකක් අමාරු වුනත් එහෙම වැඩ කරන එක මගේ future එකට හොඳ decision එකක් කියල මම හිතනවා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0019",
    input: "karuNaakaralaa eeka poddak balanna.",
    expected: "කරුණාකරලා ඒක පොඩ්ඩක් බලන්න.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0020",
    input: "adha Zoom meeting ekata mama enna late unaa.",
    expected: "අද Zoom meeting එකට මම එන්න late උනා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0021",
    input: "hari hari mama eeka karannam.",
    expected: "හරි හරි මම ඒක කරන්නම්.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0022",
    input: "puLuvannam magee documents tika email karanna.",
    expected: "පුළුවන්නම් මගේ documents ටික email කරන්න.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0023",
    input: "mama 7.30 AM venakota Colombo office eka Lagata giyaa.",
    expected: "මම 7.30 AM වෙනකොට Colombo office එක ළගට ගියා.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0024",
    input: "adoo machan, ela ne! adha vaeda tika supiri.",
    expected: "අඩෝ මචන්, එල නේ! අද වැඩ ටික සුපිරි.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0025",
    input: "oyaa LaGA Rs.5000 k ganna thiyenavadha? mama heta dhennam.",
    expected: "ඔයා ළඟ Rs.5000 ක් ගන්න තියෙනවද? මම හෙට දෙන්නම්.",
    status: "pass"
  },
  {
    id: "Pos_Fun_0026",
    input: "mama hithanne naee eyaalaa ehema karayi kiyalaa.",
    expected: "මම හිතන්නෙ නෑ එයාලා එහෙම කරයි කියලා.",
    status: "pass"
  },
  {
    id: "Neg_Fun_0001",
    input: "mamaoyaalagegedharayannaenavaa.",
    expected: 'The system is expected to produce an incorrect or unclear Sinhala output due to issues in the input structure. (මම ඔයාලගෙ ගෙදර යන්න එනවා.)',
    status: "fail"
  },
  {
    id: "Neg_Fun_0002",
    input: "ma ma ge dhara ya na vaa a dha.",
    expected: "The system is expected to produce an incorrect or unclear Sinhala output due to irregular spacing within words. (මම ගෙදර යනවා අද.)",
    status: "fail"
  },
  {
    id: "Neg_Fun_0003",
    input: "mmaa geddhra ynna hithn ine, oyat kohmda?",
    expected: "The system is expected to produce an incorrect or partially incorrect Sinhala output due to multiple spelling errors in the input. (මම ගෙදර යන්න හිතන් ඉන්නේ, ඔයාට කොහොමද?)",
    status: "fail"
  },
  {
    id: "Neg_Fun_0004",
    input: "oyaa ?!enavadha???!!!",
    expected: "The system is expected to struggle in producing a clear Sinhala output due to excessive punctuation marks and special symbols in the input. (ඔයා එනවද?)",
    status: "fail"
  },
  {
    id: "Neg_Fun_0005",
    input: "mama අද havasa පන්සල් yanavaa, oyatath enavadha?",
    expected: "The system is expected to face difficulties in converting the input correctly due to mixing Sinhala script with Singlish transliteration. (මම අද හවස පන්සල් යනවා, ඔයත් එනවද?)",
    status: "fail"
  },
  {
    id: "Neg_Fun_0006",
    input: "mama 0ffice yanna hithan hitiyee, mata 1st bus eka missed unaa.",
    expected: "The system is expected to face difficulties in converting the input correctly due to numbers being embedded within words. (මම office යන්න හිතන් හිටියේ, මට 1st bus එක missed උනා.)",
    status: "fail"
  },
  {
    id: "Neg_Fun_0007",
    input: "mamaaaaaa paadammmmmmm karanavaaaaaaaa.",
    expected: "The system is expected to have difficulty converting the input correctly due to excessive repetition of characters in words. (මමාආආ පාඩම්ම්ම්ම්ම්ම්ම් කරනවාආආආ.)",
    status: "fail"
  },
  {
    id: "Neg_Fun_0008",
    input: "adooo machn, eka poddk amaaruyi wagyee bn.",
    expected: "The system is expected to produce an unclear or incorrect Sinhala output due to informal slang combined with distorted spellings. (අඩෝ මචන්, ඒක පොඩ්ඩක් අමාරුයි වගේ බන්.)",
    status: "fail"
  },
  {
    id: "Neg_Fun_0009",
    input: "yanavaa mama gedhara nisaa vahina yanne naee dhaen office.",
    expected: "The system is expected to struggle in generating a meaningful Sinhala sentence due to incorrect and scrambled word order in the input. (වහින නිසා මම ගෙදර යනවා, office යන්නෙ නෑ.)",
    status: "fail"
  },
  {
    id: "Neg_Fun_0010",
    input: "mama pansal yanavaa 🙂🙂!!! oyaata enna🙂🙂 puluvanda??",
    expected: "The system is expected to have difficulty converting the input correctly due to the presence of emojis and excessive punctuation marks. (මම පන්සල් යනවා! ඔයාට එන්න පුලුවන්ද?)",
    status: "fail"
  },
  {
    id: "Neg_Fun_0011",
    input: "adha mama office yanna hadhanavaa namuth traffic vaedii!!! bus eka 2 parak miss unaa... passe mama gedhara giyaa. ehema wunath mata wada tika awasan karannath oonee. Mama gedhara idhan online meeting ekakata join unaa. Kavuruhari gedharata aava. Mata vaeda tika ivara karaganna baeri unaa.",
    expected: "The system is expected to struggle in producing a clear Sinhala output due to the long, unstructured input containing spelling errors, extra symbols, and inconsistent formatting. (අද මම office යන්න හදනවා නමුත් traffic වැඩී!!! bus එක පරක්කු නිසා miss උනා... පස්සෙ මම ගෙදර ගියා. එහෙම වුනත් මට වැඩ ටික අවසන් කරන්නත් ඕනේ. මම ගෙදර ඉදන් online meeting එකකට join උනා. කවුරුහරි ගෙදරට ආවා. මට වැඩ ටික ඉවර කරගන්න බැරි උනා.)",
    status: "fail"
  },
  {
    id: "Pos_UI_0001",
    input: "mata baya hithenavaa.",
    expected: "මට බය හිතෙනවා.",
    status: "pass"
  },
  {
    id: "Neg_UI_0001",
    input: "oyaa enavadha???!!! ### mata kiyanna!!!",
    expected: "UI should remain stable and responsive, and output area should not break or behave unexpectedly even with noisy input.",
    status: "fail"
  }
];

async function pickFirstExisting(page, selectors) {
  for (const sel of selectors) {
    const loc = page.locator(sel);
    if ((await loc.count()) > 0) return loc.first();
  }
  throw new Error("Element not found");
}

async function readOutput(locator) {
  const tag = await locator.evaluate(el => el.tagName.toLowerCase());
  if (tag === "textarea" || tag === "input") return await locator.inputValue();
  return (await locator.innerText()).trim();
}

async function getTranslatorIO(page) {
  const input = await pickFirstExisting(page, SELECTORS.inputCandidates);

  const sinhalaPanelOutput = page
    .locator('div.panel-title', { hasText: 'Sinhala' })
    .locator('..')
    .locator('div.whitespace-pre-wrap')
    .first();

  if (await sinhalaPanelOutput.count()) {
    return { input, output: sinhalaPanelOutput };
  }

  const output = await pickFirstExisting(page, SELECTORS.outputCandidates);
  return { input, output };
}

test.describe("Singlish to Sinhala Translator", () => {
  test.describe.configure({ timeout: 60000 });

  test.beforeEach(async ({ page }) => {
    await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
    await page.waitForSelector('textarea[placeholder="Input Your Singlish Text Here."]', { timeout: 20000 });
  });

  for (const tc of TEST_CASES) {
    test(tc.id, async ({ page }, testInfo) => {
      if (tc.status === "fail") test.fail(true);

      const { input: inputBox, output: outputBox } = await getTranslatorIO(page);

      await inputBox.fill("");
      await inputBox.fill(tc.input);

      await expect.poll(
        async () => await readOutput(outputBox),
        { timeout: 30000, intervals: [500, 1000, 1500] }
      ).not.toBe("");

      const actual = await readOutput(outputBox);

      try {
        expect(actual).toBe(tc.expected);
      } catch (e) {
        await testInfo.attach("screenshot", {
          body: await page.screenshot({ fullPage: true }),
          contentType: "image/png"
        });
        await testInfo.attach("actual.txt", {
          body: Buffer.from(actual, "utf-8"),
          contentType: "text/plain; charset=utf-8"
        });
        throw e;
      }
    });
  }

  test("UI_RealTime_Typing_Check", async ({ page }) => {
    const { input: inputBox, output: outputBox } = await getTranslatorIO(page);

    await inputBox.fill("");
    await inputBox.type("mata ", { delay: 100 });

    await expect.poll(
      async () => await readOutput(outputBox),
      { timeout: 30000, intervals: [500, 1000, 1500] }
    ).not.toBe("");

    await inputBox.type("baya hithenavaa.", { delay: 50 });

    await expect.poll(
      async () => await readOutput(outputBox),
      { timeout: 30000, intervals: [500, 1000, 1500] }
    ).toBe("මට බය හිතෙනවා.");
  });
});
