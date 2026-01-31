// tests/testCases.js
export const testCases = [
  // Positive functional test cases
  {
    id: "Pos_Fun_0001",
    description: "Convert a simple sentence",
    input: "S nimal kadee giyaa.",
    expected: "නිමල් කඩේ ගියා."
  },
  {
    id: "Pos_Fun_0002",
    description: "Convert a simple sentence",
    input: "S mata paan epaa.",
    expected: "මට පාන් එපා."
  },
  {
    id: "Pos_Fun_0003",
    description: "Convert a simple sentence",
    input: "S ov ov eeka hari thamayi.",
    expected: "ඔව් ඔව් ඒක හරි තමයි."
  },
  {
    id: "Pos_Fun_0004",
    description: "Convert a compound sentence",
    input: "S eyaa kadee yanna hitiyee, namuth avva nisaa yannee raee velaa. ",
    expected: "එයා කඩේ යන්න හිටියේ, නමුත් අව්ව නිසා යන්නේ රෑ වෙලා."
  },
  {
    id: "Pos_Fun_0005",
    description: "Convert a compound sentence",
    input: "S api iiyee super market giyaa, aayi hetath yanavaa.",
    expected: "අපි ඊයේ super market ගියා, ආයි හෙටත් යනවා."
  },
  {
    id: "Pos_Fun_0006",
    description: "Convert a compound sentence",
    input: "S mata badaginii , ee nisaa api kamu.",
    expected: "මට බඩගිනී , ඒ නිසා අපි කමු."
  },
  {
    id: "Pos_Fun_0007",
    description: "Convert complex sentence",
    input: "S eyaalaa dhaen assignment ekak karanavaa, eeka heta 12 PM submit karanna ooni.",
    expected: "එයාලා දැන් assignment එකක් කරනවා, ඒක හෙට 12 PM submit කරන්න ඕනි."
  },
  {
    id: "Pos_Fun_0008",
    description: "Convert complex sentence with cause-effect",
    input: "S miidhuma nisaa apita yanna amaaruyi.",
    expected: "මීදුම නිසා අපිට යන්න අමාරුයි."
  },
  {
    id: "Pos_Fun_0009",
    description: "Convert simple past tense sentence",
    input: "S maamaa pramaadha unu nisaa bas eka giyaa.",
    expected: "මාමා ප්‍රමාද උනු නිසා බස් එක ගියා."
  },
  {
    id: "Pos_Fun_0010",
    description: "Convert interrogative sentence",
    input: "S eyaalaa kaaladha?",
    expected: "එයාලා කාලද?"
  },
  {
    id: "Pos_Fun_0011",
    description: "Convert interrogative sentence",
    input: "S badu okkoma aran aavadha?",
    expected: "බඩු ඔක්කොම අරන් ආවද?"
  },
  {
    id: "Pos_Fun_0012",
    description: "Convert interrogative sentence",
    input: "S ammaa ennee kiiyatadha?",
    expected: "අම්මා එන්නේ කීයටද?"
  },
  {
    id: "Pos_Fun_0013",
    description: "Convert imperative sentence",
    input: "S siiruven sitinna",
    expected: "සීරුවෙන් සිටින්න"
  },
  {
    id: "Pos_Fun_0014",
    description: "Convert imperative sentence",
    input: "S paaren ayin venna",
    expected: "පාරෙන් අයින් වෙන්න"
  },
  {
    id: "Pos_Fun_0015",
    description: "Convert positive sentence",
    input: "S mata eya kala haekiyi",
    expected: "මට එය කල හැකියි"
  },
  {
    id: "Pos_Fun_0016",
    description: "Convert imperative sentence",
    input: "S vahaama peeliyata sitinna",
    expected: "වහාම පේලියට සිටින්න"
  },
  {
    id: "Pos_Fun_0017",
    description: "Convert negative sentence",
    input: "S thaarukaa eeka hari vidhiyata karala naee",
    expected: "තාරුකා ඒක හරි විදියට කරල නෑ"
  },
  {
    id: "Pos_Fun_0018",
    description: "Convert present tense sentence",
    input: "S ovun jayagrahaNaya karanavaa",
    expected: "ඔවුන් ජයග්‍රහණය කරනවා"
  },
  {
    id: "Pos_Fun_0019",
    description: "Convert greeting with question",
    input: "M suba dhahavalak! karuNaakaralaa mata kaeemata yamak dhenna puluvandha?",
    expected: "සුබ දහවලක්! කරුණාකරලා මට කෑමට යමක් දෙන්න පුලුවන්ද?"
  },
  {
    id: "Pos_Fun_0020",
    description: "Convert response sentence",
    input: "S anivaaryen, mama dhennam.",
    expected: "අනිවාර්යෙන්, මම දෙන්නම්."
  },
  {
    id: "Pos_Fun_0021",
    description: " Converts informal, command sentence  forms ",
    input: "S mata badaginii, kaeema eka dhiipan.",
    expected: "මට බඩගිනී, කෑම එක දීපන්."
  },
  {
    id: "Pos_Fun_0022",
    description: "Converts complex, mixed sentence forms",
    input: `M mama gedhara yanavaa, mata ooni nidhaaganna. 
oyaa heta mata whatsapp message ekak dhaanavadha? 
api heta Jaffna trip eka gaena kathaa karagamu. 
trip ekee budget eka balalaa ATM eken salli aran yamu.`,
    expected: `මම ගෙදර යනවා, මට ඕනි නිදාගන්න. 
ඔයා හෙට මට whatsapp message එකක් දානවද? 
අපි හෙට Jaffna trip එක ගැන කතා කරගමු. 
trip එකේ budget එක බලලා ATM එකෙන් සල්ලි අරන් යමු.`
  },
  {
    id: "Pos_Fun_0023",
    description: "Converts multi-paragraph travel plan with line breaks",
    input: `Jaffna sita Colombo dhakvaa dhumriya ticket ekee gaana ru.1000.00. 
eya yaapanayen 12/02/2026 dhina 7 AM pitath venavaa. 
bara 25Kg bag patavanna puluvan ekkenekuta.

ee nisaa api Jaffna valin udhenma pitath vemu apee bag aragena.`,
    expected: `Jaffna සිට Colombo දක්වා දුම්රිය ticket එකේ ගාන රු.1000.00. 
එය යාපනයෙන් 12/02/2026 දින 7 AM පිටත් වෙනවා. 
බර 25Kg bag පටවන්න පුලුවන් එක්කෙනෙකුට.

ඒ නිසා අපි Jaffna වලින් උදෙන්ම පිටත් වෙමු අපේ bag අරගෙන.`
  },

  {
  id: "Pos_Fun_0024",
  description: " Converts complex, mixed sentence  forms ",
  input: `siraavatama machan! eeka supiri trip eka veyi. 

api udhenma pitath vemu, mamath udhenma gedharin ennam. api Pettah valin needha naginne train ekata? 7 AM vedhdhi station ekata emu. ticket tika online book karoth pahasuyi kiyala mama hithanavaa, naeththan queue eke loku velaavak yanavaa. oyaa hari nam, mata WhatsApp message ekak dhaanna. trip eka aththarinna epaa, mokadha meeka api kaalayak sita plan kala ekak. passe Kandy giyaama poddak rest karala, lunch eka ganna puluvandha kiyala balamu. ela machan, mee trip eka nam supiri ekak veyi.`,
  expected: `සිරාවටම මචන්! ඒක සුපිරි trip එක වෙයි. 

අපි උදෙන්ම පිටත් වෙමු, මමත් උදෙන්ම ගෙදරින් එන්නම්. අපි Pettah වලින් නේද නගින්නෙ train එකට? 7 AM වෙද්දි station එකට එමු. ticket ටික online book කරොත් පහසුයි කියල මම හිතනවා, නැත්තන් queue eke ලොකු වෙලාවක් යනවා. ඔයා හරි නම්, මට WhatsApp message එකක් දාන්න. trip එක අත්තරින්න එපා, මොකද මේක අපි කාලයක් සිට plan කල එකක්. පස්සෙ Kandy ගියාම පොඩ්ඩක් rest කරල, lunch එක ගන්න පුලුවන්ද කියල බලමු. එල මචන්, මේ trip එක නම් සුපිරි එකක් වෙයි.`
},

  // Negative / robustness test cases
  {
    id: "Neg_Fun_0001",
    description: "Convert typo error sentence",
    input: "S mama edhaa aawaa",
    expected: "මම එදා ආවා"
  },
  {
    id: "Neg_Fun_0002",
    description: "Convert currency format sentence",
    input: "S mata Rs.1500/= oni",
    expected: "මට රු.1500/= ඕනි"
  },
  {
    id: "Neg_Fun_0003",
    description: "Convert multi-space sentence",
    input: "S මම ගෙදර ගියා",
    expected: "මම යෙදර ගියා"
  },
  {
    id: "Neg_Fun_0004",
    description: "Convert no punctuation sentence",
    input: "L api heta trip yamu api udema nagitinna oni api ticket ganna oni api bag aran yanna oni",
    expected: "අපි හෙට trip යමු, අපි උදේම නගින්න ඕනි, අපි ticket ගන්න ඕනි, අපි bag අරගෙන යන්න ඕනි"
  },
  {
    id: "Neg_Fun_0005",
    description: "Convert all uppercase sentence",
    input: "S MAMA GEDARA GIYAA",
    expected: "මම ගෙදර ගියා"
  },
  {
    id: "Neg_Fun_0006",
    description: "Convert multiple same vowel words",
    input: "S haaaaa",
    expected: "හා"
  },
  {
    id: "Neg_Fun_0007",
    description: "Convert no space sentence",
    input: "S apihetaJaffnatripyanavaa",
    expected: "අපි හෙට Jaffna trip යනවා"
  },
  {
    id: "Neg_Fun_0008",
    description: "Convert names starting with uppercase",
    input: "S Nimal",
    expected: "නිමල්"
  },
  {
    id: "Neg_Fun_0009",
    description: "Convert district names starting uppercase",
    input: "S Rathnapura",
    expected: "රත්නපුර"
  },
  {
    id: "Neg_Fun_0010",
    description: "Convert unpopular country names",
    input: "S Ghanaa",
    expected: "ඝානා"
  },

  // UI / real-time update test
  {
    id: "Pos_UI_0001",
    description: "Simple sentence updates in real-time while typing",
    input: "S mata badaginii",
    expected: "මට බඩගිනී"
  }
];
