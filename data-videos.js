// 帮助理解欧洲历史的 YouTube 视频。ID 均取自 WebSearch 结果中实际出现的 youtube.com 链接（2026-12-25 检索）。
window.VIDEOS = [
// ── 史前与早期文明 pre ──
{id:'mRa0Gi_mRjs', t:{zh:'5300年前的谋杀谜案：冰人奥茨', en:'A 5,300-year-old murder mystery - Albert Zink'}, ch:'TED-Ed', lang:'en', y:-3300, p:['neo'], g:'pre'},
{id:'gQbZX9JEQsQ', t:{zh:'古代特洛伊真的存在吗？', en:'Did ancient Troy really exist? - Einav Zamir Dembin'}, ch:'TED-Ed', lang:'en', y:-1200, p:['myc','bronze'], g:'pre'},
{id:'KkMP328eU5Q', t:{zh:'青铜时代崩溃（一）：风暴之前', en:'The Bronze Age Collapse - Before the Storm - Extra History - Part 1'}, ch:'Extra History', lang:'en', y:-1177, p:['bronze','myc'], g:'pre'},
{id:'lmYQMJi30aw', t:{zh:'凯尔特战士的兴衰', en:'The rise and fall of the Celtic warriors - Philip Freeman'}, ch:'TED-Ed', lang:'en', y:-400, p:['celt'], g:'pre'},
// ── 古希腊 greece ──
{id:'VdHHus8IgYA', t:{zh:'奥林匹克运动会的古老起源', en:"The ancient origins of the Olympics - Armand D'Angour"}, ch:'TED-Ed', lang:'en', y:-776, p:[], g:'greece'},
{id:'0fivQUlC7-8', t:{zh:'雅典的民主究竟是什么意思？', en:'What did democracy really mean in Athens? - Melissa Schwartzberg'}, ch:'TED-Ed', lang:'en', y:-508, p:['athens'], g:'greece'},
{id:'Q-mkVSasZIM', t:{zh:'波斯人与希腊人（速成课世界史第5集）', en:'The Persians & Greeks: Crash Course World History #5'}, ch:'CrashCourse', lang:'en', y:-480, p:['athens','sparta'], g:'greece'},
{id:'0LsrkWDCvxg', t:{zh:'亚历山大大帝（速成课世界史第8集）', en:'Alexander the Great: Crash Course World History #8'}, ch:'CrashCourse', lang:'en', y:-336, p:['maced','hell'], g:'greece'},
// ── 古罗马 rome ──
{id:'oPf27gAup9U', t:{zh:'罗马是帝国还是共和国？（速成课世界史第10集）', en:'The Roman Empire. Or Republic. Or...Which Was It?: Crash Course World History #10'}, ch:'CrashCourse', lang:'en', y:-27, p:['romr','rome'], g:'rome'},
{id:'wgPymD-NBQU', t:{zh:'刺杀尤利乌斯·恺撒的大阴谋', en:'The great conspiracy against Julius Caesar - Kathryn Tempest'}, ch:'TED-Ed', lang:'en', y:-44, p:['romr'], g:'rome'},
{id:'P5e7cl19Ha0', t:{zh:'罗马士兵的一天', en:'A day in the life of a Roman soldier - Robert Garland'}, ch:'TED-Ed', lang:'en', y:117, p:['rome'], g:'rome'},
{id:'3PszVWZNWVA', t:{zh:'罗马帝国的灭亡……在15世纪（速成课世界史第12集）', en:'Fall of The Roman Empire...in the 15th Century: Crash Course World History #12'}, ch:'CrashCourse', lang:'en', y:476, p:['wrom','byz'], g:'rome'},
// ── 中世纪 mid ──
{id:'Okph9wt8I0A', t:{zh:'拜占庭帝国的兴衰', en:'The rise and fall of the Byzantine Empire - Leonora Neville'}, ch:'TED-Ed', lang:'en', y:527, p:['byz'], g:'mid'},
{id:'2gPzWP3dcOQ', t:{zh:'你对维京人真正了解多少？', en:'How much do you really know about Vikings? - Stephanie H. Smith'}, ch:'TED-Ed', lang:'en', y:793, p:['viking','den','norw','swe'], g:'mid'},
{id:'rNCw2MOfnLQ', t:{zh:'中世纪欧洲（速成课欧洲史第1集）', en:'Medieval Europe: Crash Course European History #1'}, ch:'CrashCourse', lang:'en', y:1000, p:['hre','capet','england'], g:'mid'},
{id:'rn85RHrShrI', t:{zh:'1071年曼齐刻尔特战役：拜占庭与塞尔柱之战', en:'Battle of Manzikert 1071 - Byzantine - Seljuq Wars Documentary'}, ch:'Kings and Generals', lang:'en', y:1071, p:['byz','seljuk'], g:'mid'},
{id:'C8xEyqR5JuA', t:{zh:'熙德：两个世界的骑士（收复失地运动纪录片）', en:'El Cid: Knight of the Two Worlds - Reconquista DOCUMENTARY'}, ch:'Kings and Generals', lang:'en', y:1094, p:['castile','andalus'], g:'mid'},
{id:'X0zudTQelzI', t:{zh:'十字军：朝圣还是圣战？（速成课世界史第15集）', en:'The Crusades - Pilgrimage or Holy War?: Crash Course World History #15'}, ch:'CrashCourse', lang:'en', y:1096, p:['byz','papal','capet','hre'], g:'mid'},
{id:'ySClB6-OH-Q', t:{zh:'黑死病（鼠疫）的过去、现在与未来', en:'The past, present, and future of the bubonic plague - Sharon N. DeWitte'}, ch:'TED-Ed', lang:'en', y:1347, p:[], g:'mid'},
{id:'vAlZ1v1ArVg', t:{zh:'1453年君士坦丁堡陷落（奥斯曼帝国纪录片）', en:'Fall of Constantinople 1453 - Ottoman Empire DOCUMENTARY'}, ch:'Kings and Generals', lang:'en', y:1453, p:['byz','ottoman'], g:'mid'},
// ── 文艺复兴与宗教改革 ren ──
{id:'tecocKSclwc', t:{zh:'佛罗伦萨与文艺复兴（速成课欧洲史第2集）', en:'Florence and the Renaissance: Crash Course European History #2'}, ch:'CrashCourse', lang:'en', y:1450, p:['florence','papal'], g:'ren'},
{id:'wOclF9eP5uM', t:{zh:'大航海时代（速成课欧洲史第4集）', en:'The Age of Exploration: Crash Course European History #4'}, ch:'CrashCourse', lang:'en', y:1492, p:['spainh','portk'], g:'ren'},
{id:'0eO0pPrGi6o', t:{zh:'新教宗教改革（速成课欧洲史第6集）', en:'The Protestant Reformation: Crash Course European History #6'}, ch:'CrashCourse', lang:'en', y:1517, p:['hre'], g:'ren'},
{id:'xy_M4pDjafo', t:{zh:'天主教反宗教改革（速成课欧洲史第9集）', en:'Catholic Counter-Reformation: Crash Course European History #9'}, ch:'CrashCourse', lang:'en', y:1545, p:['papal','spainh'], g:'ren'},
{id:'cmKHYpC_jVs', t:{zh:'17世纪危机与三十年战争（速成课欧洲史第11集）', en:'The 17th Century Crisis: Crash Course European History #11'}, ch:'CrashCourse', lang:'en', y:1618, p:['hre','swe','bourbon'], g:'ren'},
{id:'dyk3bI_Y68Y', t:{zh:'英国内战（速成课欧洲史第14集）', en:'English Civil War: Crash Course European History #14'}, ch:'CrashCourse', lang:'en', y:1642, p:['england','scot'], g:'ren'},
// ── 近代早期 early ──
{id:'35PinDPNPw0', t:{zh:'荷兰黄金时代（速成课欧洲史第15集）', en:'Dutch Golden Age: Crash Course European History #15'}, ch:'CrashCourse', lang:'en', y:1650, p:['dutch'], g:'early'},
{id:'VwlrvAvcO28', t:{zh:'东欧的整合：普鲁士、奥地利、俄国与波兰（速成课欧洲史第16集）', en:'Eastern Europe Consolidates: Crash Course European History #16'}, ch:'CrashCourse', lang:'en', y:1700, p:['tsardom','rusemp','prussia','austria','plc'], g:'early'},
{id:'NnoFj2cMRLY', t:{zh:'启蒙运动（速成课欧洲史第18集）', en:'The Enlightenment: Crash Course European History #18'}, ch:'CrashCourse', lang:'en', y:1750, p:['bourbon','gb'], g:'early'},
{id:'k108xCzJhbs', t:{zh:'开明君主（速成课欧洲史第19集）', en:'Enlightened Monarchs: Crash Course European History #19'}, ch:'CrashCourse', lang:'en', y:1765, p:['prussia','rusemp','austria'], g:'early'},
// ── 革命时代 rev ──
{id:'5fJl_ZX91l0', t:{zh:'法国大革命（速成课欧洲史第21集）', en:'The French Revolution: Crash Course European History #21'}, ch:'CrashCourse', lang:'en', y:1789, p:['bourbon','fr1'], g:'rev'},
{id:'Pd6E38FfuMg', t:{zh:'拿破仑·波拿巴（速成课欧洲史第22集）', en:'Napoleon Bonaparte: Crash Course European History #22'}, ch:'CrashCourse', lang:'en', y:1804, p:['fremp1'], g:'rev'},
{id:'nDZGL1xsqzs', t:{zh:'拿破仑战争：1815年滑铁卢战役', en:'Napoleonic Wars: Battle of Waterloo 1815'}, ch:'Epic History TV', lang:'en', y:1815, p:['fremp1','uk','prussia'], g:'rev'},
// ── 十九世纪 c19 ──
{id:'_uKp4FHPjHU', t:{zh:'改革与革命：1815—1848（速成课欧洲史第25集）', en:'Reform and Revolution 1815-1848: Crash Course European History #25'}, ch:'CrashCourse', lang:'en', y:1830, p:['restor','july','gconf','uk'], g:'c19'},
{id:'zjK7PWmRRyg', t:{zh:'工业革命（速成课欧洲史第24集）', en:'The Industrial Revolution: Crash Course European History #24'}, ch:'CrashCourse', lang:'en', y:1830, p:['uk','belgium'], g:'c19'},
{id:'cXTaP1BD1YY', t:{zh:'1848年革命（速成课欧洲史第26集）', en:'Revolutions of 1848: Crash Course European History #26'}, ch:'CrashCourse', lang:'en', y:1848, p:['fr2','austemp','gconf'], g:'c19'},
{id:'KSjDe9_jZk8', t:{zh:'意大利与德意志的统一（速成课欧洲史第27集）', en:'Italian and German Unification: Crash Course European History #27'}, ch:'CrashCourse', lang:'en', y:1871, p:['savoy','italy','prussia','dreich'], g:'c19'},
// ── 世界大战 ww ──
{id:'dHSQAEam2yc', t:{zh:'第一次世界大战——极简历史（上）', en:'WW1 - Oversimplified (Part 1)'}, ch:'OverSimplified', lang:'en', y:1914, p:['dreich','auhu','fr3','uk','rusemp'], g:'ww'},
{id:'U6KR4cLLVzQ', t:{zh:'俄国革命与内战（速成课欧洲史第35集）', en:'Russian Revolution and Civil War: Crash Course European History #35'}, ch:'CrashCourse', lang:'en', y:1917, p:['rusemp','ussr'], g:'ww'},
{id:'Ojo8-GhhQcA', t:{zh:'经济大萧条与独裁者（速成课欧洲史第37集）', en:'Economic Depression and Dictators: Crash Course European History #37'}, ch:'CrashCourse', lang:'en', y:1933, p:['weimar','nazi','italy','ussr'], g:'ww'},
{id:'Hs_JMydrxZM', t:{zh:'第二次世界大战（速成课欧洲史第38集）', en:'World War II: Crash Course European History #38'}, ch:'CrashCourse', lang:'en', y:1939, p:['nazi','uk','ussr','vichy'], g:'ww'},
// ── 冷战 cold ──
{id:'I79TpDe3t2g', t:{zh:'冷战——极简历史（上）', en:'The Cold War - OverSimplified (Part 1)'}, ch:'OverSimplified', lang:'en', y:1947, p:['ussr','frg','gdr','uk'], g:'cold'},
{id:'FlMKqRCNX9c', t:{zh:'去殖民化（速成课欧洲史第43集）', en:'Decolonization: Crash Course European History #43'}, ch:'CrashCourse', lang:'en', y:1960, p:['uk','fr5','belgium','nl'], g:'cold'},
{id:'A9fQPzZ1-hg', t:{zh:'柏林墙的建起与倒塌', en:'The rise and fall of the Berlin Wall - Konrad H. Jarausch'}, ch:'TED-Ed', lang:'en', y:1961, p:['gdr','frg'], g:'cold'},
{id:'OfJ8Wzanhr4', t:{zh:'共产主义阵营的瓦解（速成课欧洲史第47集）', en:'The Fall of Communism: Crash Course European History #47'}, ch:'CrashCourse', lang:'en', y:1989, p:['ussr','gdr','prl','czsk','rf'], g:'cold'},
// ── 欧盟与当代 eu ──
{id:'UauE2FUQYH0', t:{zh:'全球化时代的欧洲（速成课欧洲史第48集）', en:'Europe in the Global Age: Crash Course European History #48'}, ch:'CrashCourse', lang:'en', y:2000, p:['eu'], g:'eu'},
{id:'O37yJBFRrfg', t:{zh:'欧盟是怎么回事？', en:'The European Union Explained*'}, ch:'CGP Grey', lang:'en', y:2013, p:['ec','eu'], g:'eu'},
{id:'sBx-HjbHwGk', t:{zh:'欧盟到底是什么？', en:'What Actually is the European Union? - TLDR Explains'}, ch:'TLDR News', lang:'en', y:2020, p:['eu'], g:'eu'},
];
