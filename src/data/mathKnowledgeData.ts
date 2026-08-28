import { KnowledgePoint } from '../types';

export const RAW_MATH_DATA: KnowledgePoint[] = [
  // ==================== 数与代数: 有理数 ====================
  {
    id: 'alg-001',
    category: '数与代数',
    subcategory: '有理数',
    title: '正数的概念',
    content: '大于0的数叫做正数。',
    grade: '七年级上册',
    formula: 'a > 0',
    keyPoints: ['正数前面可以加“+”（正号），通常省略不写', '正数表示大于基准点（0）的量'],
    example: {
      question: '下列各数中是正数的是：-3, 0, +5, -1/2',
      analysis: '大于0的数是正数，0既不是正数也不是负数。',
      solution: '+5 是正数。'
    },
    tips: '0不是正数，不要把0当作正数。',
    difficulty: 1,
    tags: ['基础概念', '数系']
  },
  {
    id: 'alg-002',
    category: '数与代数',
    subcategory: '有理数',
    title: '负数的概念',
    content: '在正数前面加上“－”的数叫做负数，负数小于0。',
    grade: '七年级上册',
    formula: 'a < 0',
    keyPoints: ['负号“－”不能省略', '负数在数轴上位于原点左侧'],
    example: {
      question: '若零上5℃记作+5℃，则零下3℃记作什么？',
      analysis: '正数和负数表示具有相反意义的量。',
      solution: '零下3℃记作 -3℃。'
    },
    tips: '负数前面的负号表示相反意义，与运算符号“减号”形式相同但意义不同。',
    difficulty: 1,
    tags: ['基础概念', '相反意义']
  },
  {
    id: 'alg-003',
    category: '数与代数',
    subcategory: '有理数',
    title: '0的意义',
    content: '0既不是正数也不是负数；不仅表示没有，还可以表示正负数的分界；0是最小的自然数，0既是整数，也是偶数。',
    grade: '七年级上册',
    formula: '0 既非正数，亦非负数',
    keyPoints: ['0是正数和负数的分界点', '0是自然数、整数、非负数、偶数', '0不能作除数或分母'],
    example: {
      question: '判断正误：0是最小的有理数。',
      analysis: '负数比0小，没有最小的有理数。',
      solution: '错误。0是最小的非负数和自然数，但不是最小的有理数。'
    },
    tips: '“四非”常客：0是非正数也是非负数。',
    difficulty: 1,
    tags: ['常考易错', '0的性质']
  },
  {
    id: 'alg-004',
    category: '数与代数',
    subcategory: '有理数',
    title: '相反意义的量',
    content: '正数和负数可以用来区分表示相反意义的量。',
    grade: '七年级上册',
    keyPoints: ['必须成对出现且包含数量与属性', '如：上升与下降、盈利与亏损、向东与向西'],
    example: {
      question: '如果收入100元记作+100元，那么支出80元记作？',
      analysis: '收入与支出是相反意义的量。',
      solution: '记作 -80元。'
    },
    tips: '“相反意义”不仅方向相反，还必须具备相同的计量单位。',
    difficulty: 1,
    tags: ['实际应用']
  },
  {
    id: 'alg-005',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数的概念',
    content: '整数和分数统称为有理数。',
    grade: '七年级上册',
    keyPoints: ['整数包含正整数、0、负整数', '分数包含正分数、负分数（含有限小数与无限循环小数）'],
    tips: '无限不循环小数（如π）不是有理数。',
    difficulty: 1,
    tags: ['数系分类']
  },
  {
    id: 'alg-006',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数按定义分类',
    content: '整数包括正整数、0、负整数；分数包括正分数、负分数。',
    grade: '七年级上册',
    formula: '有理数 = 整数(正/0/负) + 分数(正/负)',
    keyPoints: ['按定义分为两大类：整数和分数'],
    difficulty: 1,
    tags: ['分类讨论']
  },
  {
    id: 'alg-007',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数按性质分类',
    content: '正有理数包括正整数、正分数；另有0；负有理数包括负整数、负分数。',
    grade: '七年级上册',
    formula: '有理数 = 正有理数 + 0 + 负有理数',
    keyPoints: ['按性质（符号）分为正有理数、0、负有理数三大类'],
    difficulty: 1,
    tags: ['分类讨论']
  },
  {
    id: 'alg-008',
    category: '数与代数',
    subcategory: '有理数',
    title: '非正/非负等“四非”问题',
    content: '非正有理数：0和负有理数；非负有理数：0和正有理数；非正整数：0和负整数；非负整数：0和正整数。',
    grade: '七年级上册',
    keyPoints: ['“非”字表示否定，注意必须包含 0！', '非负数常见形式：|a| ≥ 0, a² ≥ 0, √a ≥ 0'],
    tips: '做题遇到“非正”或“非负”，第一反应检查0是否遗漏！',
    difficulty: 2,
    tags: ['常考易错', '填空压轴']
  },
  {
    id: 'alg-009',
    category: '数与代数',
    subcategory: '有理数',
    title: '数轴的概念',
    content: '用一条直线上的点表示数，这条直线叫作数轴。',
    grade: '七年级上册',
    keyPoints: ['数形结合的基础工具', '数轴上的点和实数是一一对应的'],
    difficulty: 1,
    tags: ['数形结合']
  },
  {
    id: 'alg-010',
    category: '数与代数',
    subcategory: '有理数',
    title: '数轴三要素',
    content: '原点、正方向、单位长度。',
    grade: '七年级上册',
    keyPoints: ['画数轴三要素缺一不可', '单位长度必须统一'],
    tips: '口诀：原点定中心，箭头指正方，刻度要均匀。',
    difficulty: 1,
    tags: ['画图规范']
  },
  {
    id: 'alg-011',
    category: '数与代数',
    subcategory: '有理数',
    title: '相反数的概念',
    content: '只有符号不同的两个数互为相反数，0的相反数是0。',
    grade: '七年级上册',
    formula: 'a 的相反数是 -a',
    keyPoints: ['数轴上在原点两侧且到原点距离相等', '0的相反数依然是0'],
    example: {
      question: '求 -(+3) 和 -(-5) 的相反数。',
      analysis: '-(+3)=-3，其相反数是3；-(-5)=5，其相反数是-5。',
      solution: '分别为 3 和 -5。'
    },
    difficulty: 1,
    tags: ['概念']
  },
  {
    id: 'alg-012',
    category: '数与代数',
    subcategory: '有理数',
    title: '相反数的性质',
    content: '若两个数互为相反数，则这两个数相加和为0。',
    grade: '七年级上册',
    formula: '若 a, b 互为相反数，则 a + b = 0 (或 a = -b, b/a = -1 当 a≠0)',
    keyPoints: ['a + b = 0 是判定相反数的重要恒等式'],
    difficulty: 1,
    tags: ['代数性质']
  },
  {
    id: 'alg-013',
    category: '数与代数',
    subcategory: '有理数',
    title: '相反数的判定',
    content: '若两个数相加和为0，则这两个数互为相反数。',
    grade: '七年级上册',
    formula: 'a + b = 0 ⇔ a 与 b 互为相反数',
    difficulty: 1,
    tags: ['判定']
  },
  {
    id: 'alg-014',
    category: '数与代数',
    subcategory: '有理数',
    title: '倒数的概念',
    content: '乘积为1的两个数互为倒数。',
    grade: '七年级上册',
    formula: 'a 的倒数是 1/a (a ≠ 0)',
    keyPoints: ['0没有倒数！', '倒数等于它本身的数是 ±1'],
    tips: '注意：0没有倒数，正数的倒数是正数，负数的倒数是负数。',
    difficulty: 1,
    tags: ['概念']
  },
  {
    id: 'alg-015',
    category: '数与代数',
    subcategory: '有理数',
    title: '倒数的性质',
    content: '若两个数互为倒数，则这两个数相乘的积为1。',
    grade: '七年级上册',
    formula: 'a · b = 1 ⇔ a 与 b 互为倒数',
    difficulty: 1,
    tags: ['运算性质']
  },
  {
    id: 'alg-016',
    category: '数与代数',
    subcategory: '有理数',
    title: '绝对值的概念',
    content: '数轴上表示数a的点与原点的距离叫作a的绝对值。',
    grade: '七年级上册',
    formula: '|a| = dist(a, 0)',
    keyPoints: ['几何意义：到原点的距离', '因为是距离，所以绝对值恒 ≥ 0'],
    difficulty: 2,
    tags: ['核心考点', '几何意义']
  },
  {
    id: 'alg-017',
    category: '数与代数',
    subcategory: '有理数',
    title: '绝对值的代数意义',
    content: '正数的绝对值是它本身；负数的绝对值是它的相反数；0的绝对值是0。',
    grade: '七年级上册',
    formula: '|a| = a (a>0); 0 (a=0); -a (a<0)',
    example: {
      question: '化简：若 x < 2，则 |x - 2| = ?',
      analysis: '当 x < 2 时，x - 2 < 0，负数的绝对值是其相反数。',
      solution: '|x - 2| = -(x - 2) = 2 - x'
    },
    tips: '去绝对值符号前，必须先判断绝对值内部式子的正负性！',
    difficulty: 2,
    tags: ['化简去绝对值']
  },
  {
    id: 'alg-018',
    category: '数与代数',
    subcategory: '有理数',
    title: '绝对值的非负性',
    content: '任何一个有理数的绝对值都是非负数，即|a|≥0。零零模型：若|a|+b²=0或|a|+|b|=0，则a=b=0。',
    grade: '七年级上册',
    formula: '|a| ≥ 0 且若 |a| + |b| = 0 ⇒ a = 0, b = 0',
    keyPoints: ['初中三大非负数模型：|a| ≥ 0, a² ≥ 0, √a ≥ 0', '若若干个非负数的和等于0，则每个非负数都等于0'],
    example: {
      question: '已知 |x - 1| + (y + 2)² = 0，求 x + y 的值。',
      analysis: '两个非负数之和为0，分别令每一项为0。',
      solution: 'x - 1 = 0 且 y + 2 = 0 ⇒ x = 1, y = -2。则 x + y = -1。'
    },
    tips: '“几个非负数相加等于0，个个都等于0”是必考压轴解题利器！',
    difficulty: 2,
    tags: ['经典模型', '常考重点']
  },
  {
    id: 'alg-019',
    category: '数与代数',
    subcategory: '有理数',
    title: '负数比较大小',
    content: '两个负数比较大小，绝对值大的反而小。',
    grade: '七年级上册',
    formula: '若 a < 0, b < 0 且 |a| > |b| ⇒ a < b',
    example: {
      question: '比较 -3/4 与 -4/5 的大小。',
      analysis: '|-3/4|=15/20，|-4/5|=16/20。因为 16/20 > 15/20，所以绝对值大的反而小。',
      solution: '-3/4 > -4/5'
    },
    difficulty: 1,
    tags: ['大小比较']
  },
  {
    id: 'alg-020',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数加法法则',
    content: '同号两数相加，取相同符号并把绝对值相加；绝对值不相等的异号两数相加，取绝对值较大的加数的符号，并用较大绝对值减去较小绝对值；互为相反数的两个数相加得0；一个数同0相加仍得这个数。',
    grade: '七年级上册',
    tips: '口诀：同号相加同符号，异号相加看大毛（取大绝对值符号），大减小。',
    difficulty: 2,
    tags: ['运算法则']
  },
  {
    id: 'alg-021',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数加法运算律',
    content: '加法交换律：a+b=b+a；加法结合律：a+(b+c)=(a+b)+c。',
    grade: '七年级上册',
    formula: 'a + b = b + a; (a + b) + c = a + (b + c)',
    difficulty: 1,
    tags: ['简便运算']
  },
  {
    id: 'alg-022',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数加法运算技巧',
    content: '互为相反数的两个数先相加；分母相同的两个数先相加；能凑整的两个数先相加；符号相同的两个数先相加。',
    grade: '七年级上册',
    tips: '四先原则：反数先消、同分母先合、凑整先算、同号归类。',
    difficulty: 2,
    tags: ['巧算速算']
  },
  {
    id: 'alg-023',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数减法法则',
    content: '减去一个数，等于加上这个数的相反数。',
    grade: '七年级上册',
    formula: 'a - b = a + (-b)',
    keyPoints: ['减法转化成加法：减号变加号，减数变相反数'],
    difficulty: 1,
    tags: ['转化思想']
  },
  {
    id: 'alg-024',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数乘法法则',
    content: '两数相乘，同号得正，异号得负，并把绝对值相乘；任何数同0相乘都得0。',
    grade: '七年级上册',
    formula: '(+)×(+)=(+), (-)×(-)=(+), (+)×(-)=(-)',
    tips: '口诀：同号得正，异号得负，绝对值相乘；奇负偶正。',
    difficulty: 1,
    tags: ['乘法法则']
  },
  {
    id: 'alg-025',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数乘法运算律',
    content: '乘法交换律：ab=ba；乘法结合律：(ab)c=a(bc)；乘法分配律：a(b+c)=ab+ac。',
    grade: '七年级上册',
    formula: 'a(b + c) = ab + ac',
    difficulty: 1,
    tags: ['分配律']
  },
  {
    id: 'alg-026',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数除法法则',
    content: '除以一个不为0的数，等于乘这个数的倒数；两数相除，同号得正，异号得负，并把绝对值相除；0除以任何一个不等于0的数都得0。',
    grade: '七年级上册',
    formula: 'a ÷ b = a · (1/b) (b ≠ 0)',
    difficulty: 1,
    tags: ['除法法则']
  },
  {
    id: 'alg-027',
    category: '数与代数',
    subcategory: '有理数',
    title: '乘方的概念',
    content: '求n个相同因数的积的运算叫作乘方，乘方的结果叫作幂；在aⁿ中，a叫作底数，n叫作指数。',
    grade: '七年级上册',
    formula: 'aⁿ = a · a · ... · a (n个a相乘)',
    difficulty: 1,
    tags: ['概念']
  },
  {
    id: 'alg-028',
    category: '数与代数',
    subcategory: '有理数',
    title: '幂的正负规律',
    content: '正数的任何次幂都是正数；负数的奇次幂是负数，偶次幂是正数（奇负偶正）；0的任何正整数次幂都是0。',
    grade: '七年级上册',
    formula: '(-a)²ⁿ = a²ⁿ, (-a)²ⁿ⁺¹ = -a²ⁿ⁺¹',
    tips: '注意辨析 -a² 与 (-a)²：-2² = -4，(-2)² = 4。',
    difficulty: 2,
    tags: ['符号规律', '易错辨析']
  },
  {
    id: 'alg-029',
    category: '数与代数',
    subcategory: '有理数',
    title: '有理数的运算顺序',
    content: '先乘方，再乘除，最后加减；同级运算从左到右；有括号先算括号，按小、中、大括号依次进行。',
    grade: '七年级上册',
    difficulty: 1,
    tags: ['四则混合运算']
  },

  // ==================== 数与代数: 整式 ====================
  {
    id: 'alg-030',
    category: '数与代数',
    subcategory: '整式',
    title: '整式的概念',
    content: '单项式和多项式统称为整式。',
    grade: '七年级上册',
    keyPoints: ['分母中含有字母的代数式不是整式（属于分式）', 'π是常数，分母含π的式子依然是整式'],
    difficulty: 1,
    tags: ['代数式']
  },
  {
    id: 'alg-031',
    category: '数与代数',
    subcategory: '整式',
    title: '单项式的概念',
    content: '由数字或字母的乘积组成的式子叫作单项式；单个数字或字母也是单项式。',
    grade: '七年级上册',
    difficulty: 1,
    tags: ['单项式']
  },
  {
    id: 'alg-032',
    category: '数与代数',
    subcategory: '整式',
    title: '单项式的系数',
    content: '单项式中的数字因数叫作单项式的系数。',
    grade: '七年级上册',
    tips: '系数包括前面的正负号！如 -3xy/2 的系数是 -3/2；π是数字因数。',
    difficulty: 1,
    tags: ['系数']
  },
  {
    id: 'alg-033',
    category: '数与代数',
    subcategory: '整式',
    title: '单项式的次数',
    content: '单项式中所有字母指数之和叫作单项式的次数。',
    grade: '七年级上册',
    example: {
      question: '单项式 -2/3 x²y³z 的次数是多少？',
      analysis: '字母 x 的指数是2，y 是3，z 是1（指数1常被忽略）。和为 2+3+1=6。',
      solution: '次数为 6。'
    },
    tips: '字母指数为1时不能漏算！常数的次数为0。',
    difficulty: 2,
    tags: ['次数']
  },
  {
    id: 'alg-034',
    category: '数与代数',
    subcategory: '整式',
    title: '多项式的概念',
    content: '几个单项式的和叫作多项式。',
    grade: '七年级上册',
    difficulty: 1,
    tags: ['多项式']
  },
  {
    id: 'alg-035',
    category: '数与代数',
    subcategory: '整式',
    title: '多项式的项与常数项',
    content: '在多项式中，每个单项式叫作多项式的项；不含字母的项叫作常数项。',
    grade: '七年级上册',
    tips: '每一项都包含其前面的符号！',
    difficulty: 1,
    tags: ['多项式的项']
  },
  {
    id: 'alg-036',
    category: '数与代数',
    subcategory: '整式',
    title: '多项式的次数',
    content: '多项式中次数最高项的次数叫作多项式的次数。',
    grade: '七年级上册',
    tips: '注意：多项式的次数不是所有字母指数和，而是“最高项”的次数！',
    difficulty: 1,
    tags: ['多项式次数']
  },
  {
    id: 'alg-037',
    category: '数与代数',
    subcategory: '整式',
    title: '同类项的概念',
    content: '所含字母相同，并且相同字母的指数也相同的项叫作同类项。常数项也是同类项。',
    grade: '七年级上册',
    keyPoints: ['两同：字母相同、相同字母指数相同', '两无关：与系数无关、与字母排列顺序无关'],
    difficulty: 1,
    tags: ['同类项']
  },
  {
    id: 'alg-038',
    category: '数与代数',
    subcategory: '整式',
    title: '合并同类项法则',
    content: '同类项的系数相加，所得结果作为系数，字母及其指数保持不变。',
    grade: '七年级上册',
    formula: 'ma + na = (m + n)a',
    difficulty: 1,
    tags: ['合并同类项']
  },
  {
    id: 'alg-039',
    category: '数与代数',
    subcategory: '整式',
    title: '添括号与去括号法则',
    content: '括号前面是“+”时，括号里的各项不变号；括号前面是“－”时，括号里的各项都改变符号。',
    grade: '七年级上册',
    formula: '+(a - b) = a - b; -(a - b) = -a + b',
    tips: '去负号括号时，括号内每一项都要变号，切勿只变第一项！',
    difficulty: 2,
    tags: ['易错法则']
  },
  {
    id: 'alg-040',
    category: '数与代数',
    subcategory: '整式',
    title: '整式加减的实质',
    content: '先去括号，识别同类项，再合并同类项。',
    grade: '七年级上册',
    difficulty: 1,
    tags: ['整式运算']
  },

  // ==================== 数与代数: 一元一次方程 ====================
  {
    id: 'alg-041',
    category: '数与代数',
    subcategory: '一元一次方程',
    title: '等式的概念与性质',
    content: '用等号表示的式子叫作等式。性质1：等式两边加减同一个数或式子，结果仍相等；性质2：等式两边乘或除以同一个不为0的数，结果仍相等。',
    grade: '七年级上册',
    formula: 'a=b ⇒ a±c=b±c; a=b ⇒ ac=bc, a/c=b/c (c≠0)',
    difficulty: 1,
    tags: ['等式性质']
  },
  {
    id: 'alg-042',
    category: '数与代数',
    subcategory: '一元一次方程',
    title: '一元一次方程的概念',
    content: '只含有一个未知数（元），未知数的次数都是1，等号两边都是整式的方程叫作一元一次方程。标准形式：ax+b=0 (a≠0)。',
    grade: '七年级上册',
    formula: 'ax + b = 0 (a ≠ 0)',
    difficulty: 1,
    tags: ['方程定义']
  },
  {
    id: 'alg-043',
    category: '数与代数',
    subcategory: '一元一次方程',
    title: '解一元一次方程的步骤',
    content: '①去分母（两边同乘各分母最小公倍数）；②去括号；③移项（移项必须变号）；④合并同类项；⑤未知数系数化为1。',
    grade: '七年级上册',
    tips: '解题口诀：去分母不漏乘常数项，去括号关注正负号，移项跨越等号变正负。',
    difficulty: 2,
    tags: ['解方程标准步骤']
  },
  {
    id: 'alg-044',
    category: '数与代数',
    subcategory: '一元一次方程',
    title: '利用方程定义及已知解求参数',
    content: '根据一元一次方程的定义使未知数次数为1且二次项系数为0；或将已知解代入方程转化为关于参数的方程进行求解。',
    grade: '七年级上册',
    example: {
      question: '若 (m-2)x^|m-1| + 3 = 0 是关于x的一元一次方程，求m的值。',
      analysis: '需要满足未知数最高次数为1，且未知数系数不等于0。即 |m-1|=1 且 m-2≠0。',
      solution: '|m-1|=1 ⇒ m=2 或 m=0。因为 m-2≠0，所以 m=0。'
    },
    difficulty: 3,
    tags: ['含参方程', '压轴题型']
  },
  {
    id: 'alg-045',
    category: '数与代数',
    subcategory: '一元一次方程',
    title: '行程类应用题',
    content: '基本量：路程S = 速度V × 时间t。相遇问题：S总 = S甲 + S乙；追击问题：S差 = S快 - S慢；逆水行船：V顺 = V船 + V水，V逆 = V船 - V水。',
    grade: '七年级上册',
    formula: 'S = V · t; V顺 = V船 + V水; V逆 = V船 - V水',
    difficulty: 2,
    tags: ['应用题模型', '行程问题']
  },
  {
    id: 'alg-046',
    category: '数与代数',
    subcategory: '一元一次方程',
    title: '工程与销售类应用题',
    content: '工程问题：工作总量 = 工作效率 × 工作时间（常设总量为1）；销售问题：利润 = 售价 - 进价，利润率 = (售价-进价)/进价 × 100%，售价 = 标价 × 折扣/10。',
    grade: '七年级上册',
    formula: '利润 = 售价 - 进价; 利润率 = 利润/进价 × 100%',
    difficulty: 2,
    tags: ['经济利润', '工程模型']
  },

  // ==================== 数与代数: 一次函数 ====================
  {
    id: 'alg-051',
    category: '数与代数',
    subcategory: '一次函数',
    title: '一次函数的概念与解析式',
    content: '一般地，形如 y = kx + b（k, b 为常数，k ≠ 0）的函数叫作一次函数。当 b = 0 时，y = kx 叫作正比例函数。正比例函数是一次函数的特例。',
    grade: '八年级下册',
    formula: 'y = kx + b (k ≠ 0); y = kx (b = 0)',
    keyPoints: [
      '自变量 x 的最高次数必须为 1，且系数 k ≠ 0',
      '常数项 b 对应直线在 y 轴上的截距 (0, b)',
      '正比例函数图象一定经过原点 (0, 0)'
    ],
    example: {
      question: '已知一次函数 y = 3x - 4，求当 x = 5 时，y 的值。',
      analysis: '直接将 x = 5 代入一次函数解析式进行代数运算。',
      solution: '当 x = 5 时，y = 3 × 5 - 4 = 15 - 4 = 11。'
    },
    tips: '【口诀】k正右上斜，k负右下倾；b看纵截距，两点定图形。',
    difficulty: 2,
    tags: ['一次函数', '斜率k与截距b', '函数图象'],
    htmlUrl: '/knowledge_html/linear_function.html'
  },
  {
    id: 'alg-052',
    category: '数与代数',
    subcategory: '一次函数',
    title: '一次函数图象与性质 (k, b符号规律)',
    content: '一次函数 y = kx + b 的图象是一条直线。当 k > 0 时，y 随 x 的增大而增大，图象从左至右上升；当 k < 0 时，y 随 x 的增大而减小，图象从左至右下降。b > 0 交于 y 轴正半轴，b < 0 交于 y 轴负半轴。',
    grade: '八年级下册',
    formula: 'k > 0: 增函数; k < 0: 减函数; 平行: k₁ = k₂, b₁ ≠ b₂',
    keyPoints: [
      'k > 0, b > 0: 图象经过一、二、三象限',
      'k > 0, b < 0: 图象经过一、三、四象限',
      'k < 0, b > 0: 图象经过一、二、四象限',
      'k < 0, b < 0: 图象经过二、三、四象限'
    ],
    tips: '【图象平移口诀】左加右减自变量（x），上加下减常数项（b）。',
    difficulty: 3,
    tags: ['象限分布', '增减性', '直线平移'],
    htmlUrl: '/knowledge_html/linear_function.html'
  },

  // ==================== 图形与几何: 几何初步 ====================
  {
    id: 'geo-001',
    category: '图形与几何',
    subcategory: '几何初步',
    title: '两点确定一条直线',
    content: '经过两点有且只有一条直线，简称“两点确定一条直线”。',
    grade: '七年级上册',
    keyPoints: ['“有”表示存在性，“只有”表示唯一性'],
    difficulty: 1,
    tags: ['几何公理']
  },
  {
    id: 'geo-002',
    category: '图形与几何',
    subcategory: '几何初步',
    title: '两点之间线段最短',
    content: '两点之间的连线中，线段最短。两点之间线段的长度叫作两点间的距离。',
    grade: '七年级上册',
    tips: '常用于求最值问题（将军饮马模型基础）。',
    difficulty: 1,
    tags: ['几何公理', '最值基础']
  },
  {
    id: 'geo-003',
    category: '图形与几何',
    subcategory: '几何初步',
    title: '线段中点与双中点模型',
    content: '把一条线段分成两条相等线段的点叫作线段中点。双中点模型：线段上两线段中点间的距离等于这两条线段长度和（或差）的一半。',
    grade: '七年级上册',
    formula: 'MN = 1/2 AB (与点C在AB上任意位置无关)',
    difficulty: 2,
    tags: ['经典几何模型']
  },
  {
    id: 'geo-004',
    category: '图形与几何',
    subcategory: '几何初步',
    title: '角的概念与度量',
    content: '有公共端点的两条射线组成的图形叫作角。1周角=360°，1平角=180°，1直角=90°，1°=60′，1′=60″。',
    grade: '七年级上册',
    formula: '1° = 60′ = 3600″',
    difficulty: 1,
    tags: ['角的度量']
  },
  {
    id: 'geo-005',
    category: '图形与几何',
    subcategory: '几何初步',
    title: '钟表角度问题',
    content: '表盘分12大格、60小格；每大格30°，每小格6°。分针转速为6°/分，时针转速为0.5°/分；分针比时针每分钟多转5.5°。',
    grade: '七年级上册',
    formula: '时针速度 = 0.5°/min, 分针速度 = 6°/min, 相对速度 = 5.5°/min',
    example: {
      question: '3点30分时，时针与分针的夹角是多少度？',
      analysis: '3点整时夹角90°。30分钟分针转180°，时针转 30×0.5°=15°。',
      solution: '|180° - (90° + 15°)| = 75°。'
    },
    difficulty: 2,
    tags: ['钟表模型', '追及角度']
  },
  {
    id: 'geo-006',
    category: '图形与几何',
    subcategory: '几何初步',
    title: '余角与补角',
    content: '两个角的和为90°时互为余角，同角或等角的余角相等；两个角的和为180°时互为补角，同角或等角的补角相等。',
    grade: '七年级上册',
    formula: '∠1 + ∠2 = 90° ⇒ 互余; ∠1 + ∠2 = 180° ⇒ 互补',
    difficulty: 1,
    tags: ['角的性质']
  },
  {
    id: 'geo-007',
    category: '图形与几何',
    subcategory: '几何初步',
    title: '角平分线的定义与计算',
    content: '从一个角的顶点出发，把这个角分成相等的两个角的射线叫作这个角的平分线。解题思路：欲求半角，先求全角；欲求全角，先求半角。',
    grade: '七年级上册',
    formula: '∠AOC = ∠BOC = 1/2 ∠AOB',
    difficulty: 1,
    tags: ['角平分线']
  },

  // ==================== 数与代数: 二元一次方程组 ====================
  {
    id: 'alg-047',
    category: '数与代数',
    subcategory: '二元一次方程组',
    title: '二元一次方程组的概念与解',
    content: '含有两个未知数，且未知数项的次数都是1的整式方程组。两个方程的公共解叫作二元一次方程组的解。',
    grade: '七年级下册',
    difficulty: 1,
    tags: ['方程组']
  },
  {
    id: 'alg-048',
    category: '数与代数',
    subcategory: '二元一次方程组',
    title: '代入消元法与加减消元法',
    content: '核心思想是“消元”化二元为一元。代入消元法适用于某个未知数系数为±1时；加减消元法适用于同一未知数系数相等或互为相反数（或成倍数）时。',
    grade: '七年级下册',
    tips: '消元思想是初高中求解多元方程组的通用灵魂法则。',
    difficulty: 2,
    tags: ['消元法', '核心解法']
  },

  // ==================== 数与代数: 不等式与不等式组 ====================
  {
    id: 'alg-049',
    category: '数与代数',
    subcategory: '不等式与不等式组',
    title: '不等式的性质',
    content: '性质1：a>b ⇒ a±c>b±c；性质2：a>b, c>0 ⇒ ac>bc；性质3：a>b, c<0 ⇒ ac<bc（两边乘除负数，不等号方向必须改变！）。',
    grade: '七年级下册',
    formula: 'a > b, c < 0 ⇒ ac < bc, a/c < b/c',
    tips: '不等式易错第一定律：乘除负数必变号！',
    difficulty: 2,
    tags: ['不等式性质', '易错']
  },
  {
    id: 'alg-050',
    category: '数与代数',
    subcategory: '不等式与不等式组',
    title: '一元一次不等式组解集的确定',
    content: '利用数轴确定公共解集。口诀：大大取大；小小取小；大小小大中间找；大大小小找不到（无解）。',
    grade: '七年级下册',
    formula: 'x>a, x>b (a>b) ⇒ x>a; x<a, x<b (a>b) ⇒ x<b; b<x<a; 无解',
    tips: '经典口诀：同大取大，同小取小，大小小大取中间，大大小小没得解。',
    difficulty: 2,
    tags: ['解集口诀']
  },

  // ==================== 图形与几何: 相交线与平行线 ====================
  {
    id: 'geo-008',
    category: '图形与几何',
    subcategory: '相交线与平行线',
    title: '对顶角与邻补角',
    content: '两条直线相交，有公共顶点且两边互为反向延长线的两角是对顶角。性质：对顶角相等。邻补角互补。',
    grade: '七年级下册',
    formula: '∠1 = ∠2 (对顶角相等)',
    difficulty: 1,
    tags: ['相交线']
  },
  {
    id: 'geo-009',
    category: '图形与几何',
    subcategory: '相交线与平行线',
    title: '平行公理与判定定理',
    content: '平行公理：过直线外一点有且只有一条直线与已知直线平行。判定定理：同位角相等，两直线平行；内错角相等，两直线平行；同旁内角互补，两直线平行。',
    grade: '七年级下册',
    formula: '同位角相等 / 内错角相等 / 同旁内角互补 ⇔ a ∥ b',
    difficulty: 2,
    tags: ['平行线判定']
  },
  {
    id: 'geo-010',
    category: '图形与几何',
    subcategory: '相交线与平行线',
    title: '平行线的性质定理',
    content: '两直线平行，同位角相等；两直线平行，内错角相等；两直线平行，同旁内角互补。',
    grade: '七年级下册',
    difficulty: 2,
    tags: ['平行线性质']
  },

  // ==================== 数与代数: 平方根、立方根与实数 ====================
  {
    id: 'alg-051',
    category: '数与代数',
    subcategory: '平方根、立方根与实数',
    title: '算术平方根与平方根',
    content: '如果正数x²=a，则x是a的算术平方根，记作√a（0的算术平方根是0）。正数a的平方根为±√a；负数没有平方根。',
    grade: '七年级下册',
    formula: 'x² = a (a ≥ 0) ⇒ x = ±√a; 算术根 = √a',
    difficulty: 2,
    tags: ['平方根']
  },
  {
    id: 'alg-052',
    category: '数与代数',
    subcategory: '平方根、立方根与实数',
    title: '立方根的概念与性质',
    content: '如果x³=a，则x是a的立方根，记作³√a。正数的立方根是正数，负数的立方根是负数，0的立方根是0。',
    grade: '七年级下册',
    formula: '³√(-a) = - ³√a',
    difficulty: 1,
    tags: ['立方根']
  },
  {
    id: 'alg-053',
    category: '数与代数',
    subcategory: '平方根、立方根与实数',
    title: '无理数与实数的分类',
    content: '无限不循环小数叫作无理数（如√2, π, 0.1010010001...）。有理数和无理数统称为实数。实数与数轴上的点一一对应。',
    grade: '七年级下册',
    keyPoints: ['常见无理数：开方开不尽的数、圆周率π构造型、特定规律无限不循环小数'],
    difficulty: 1,
    tags: ['实数分类']
  },

  // ==================== 图形与几何: 平面直角坐标系 ====================
  {
    id: 'geo-011',
    category: '图形与几何',
    subcategory: '平面直角坐标系',
    title: '象限及坐标特征',
    content: '第一象限(+,+)，第二象限(-,+)，第三象限(-,-)，第四象限(+,-)。x轴上纵坐标为0 (x,0)，y轴上横坐标为0 (0,y)。',
    grade: '七年级下册',
    difficulty: 1,
    tags: ['坐标系']
  },
  {
    id: 'geo-012',
    category: '图形与几何',
    subcategory: '平面直角坐标系',
    title: '点关于坐标轴及原点的对称',
    content: 'P(a,b)关于x轴对称点为(a,-b)；关于y轴对称点为(-a,b)；关于原点对称点为(-a,-b)。',
    grade: '七年级下册',
    formula: '关于x轴(横同纵反); 关于y轴(横反纵同); 关于原点(横纵皆反)',
    tips: '口诀：关于谁对称谁不变，关于原点全变号。',
    difficulty: 2,
    tags: ['对称规律', '高频考点']
  },

  // ==================== 统计与概率: 数据的收集、整理与描述 ====================
  {
    id: 'sta-001',
    category: '统计与概率',
    subcategory: '数据的收集、整理与描述',
    title: '全面调查与抽样调查',
    content: '全面调查（普查）：考察全体对象，精确但耗时耗力；抽样调查：抽取部分样本推断总体，省时省力，适用于破坏性或范围过大的调查。',
    grade: '七年级下册',
    difficulty: 1,
    tags: ['调查方式']
  },
  {
    id: 'sta-002',
    category: '统计与概率',
    subcategory: '数据的收集、整理与描述',
    title: '总体、个体、样本与样本容量',
    content: '总体：考察的全体对象；个体：组成总体的每个对象；样本：抽取的个体组合；样本容量：样本中个体的数目（不带单位！）。',
    grade: '七年级下册',
    tips: '易错警示：样本容量是一个纯数字，千万不能带单位（例如：样本容量是500，不能写成500人）！',
    difficulty: 2,
    tags: ['统计概念', '易错']
  },
  {
    id: 'sta-003',
    category: '统计与概率',
    subcategory: '数据的收集、整理与描述',
    title: '三大传统统计图与直方图',
    content: '扇形图：反映各部分占总体的百分比；条形图：反映各具体数量的多少；折线图：反映数据随时间变化的增减趋势；频数分布直方图：反映连续数据的分布规律。',
    grade: '七年级下册',
    formula: '扇形圆心角 = 360° × 所占百分比; 频数和 = 样本容量',
    difficulty: 2,
    tags: ['统计图表']
  },

  // ==================== 图形与几何: 三角形 ====================
  {
    id: 'geo-013',
    category: '图形与几何',
    subcategory: '三角形',
    title: '三角形三边关系定理',
    content: '三角形两边之和大于第三边，两边之差小于第三边。已知两边a,b(a>b)，第三边c的范围为：a-b < c < a+b。',
    grade: '八年级上册',
    formula: 'a - b < c < a + b (a ≥ b)',
    example: {
      question: '已知等腰三角形两边长分别为3和7，求它的周长。',
      analysis: '若腰长为3，底边为7，3+3=6<7构不成三角形；因此腰长必为7，底边为3。',
      solution: '周长 = 7 + 7 + 3 = 17。'
    },
    tips: '等腰三角形已知两边求周长，务必分类讨论并验证三边关系！',
    difficulty: 2,
    tags: ['三边关系', '分类讨论']
  },
  {
    id: 'geo-014',
    category: '图形与几何',
    subcategory: '三角形',
    title: '三角形重要线段与重心',
    content: '高线、中线、角平分线。三角形的三条中线交于一点，该点叫作三角形的重心。重心将中线分为2:1两段。',
    grade: '八年级上册',
    keyPoints: ['重心定理：重心到顶点的距离等于到对边中点距离的2倍'],
    difficulty: 2,
    tags: ['重要线段', '五心之一']
  },
  {
    id: 'geo-015',
    category: '图形与几何',
    subcategory: '三角形',
    title: '三角形内角和与外角性质',
    content: '三角形内角和为180°。三角形的一个外角等于与它不相邻的两个内角的和；三角形的一个外角大于任何一个与它不相邻的内角。',
    grade: '八年级上册',
    formula: '∠A + ∠B + ∠C = 180°; ∠ACD = ∠A + ∠B (∠ACD > ∠A)',
    tips: '外角定理是沟通角之间数量关系的最佳桥梁（“飞镖模型”与“8字模型”本质来源）。',
    difficulty: 2,
    tags: ['内角和', '外角性质']
  },
  {
    id: 'geo-016',
    category: '图形与几何',
    subcategory: '三角形',
    title: '多边形内角和与外角和定理',
    content: 'n边形内角和等于 (n-2)×180°。任何多边形的外角和都等于 360°（与边数n无关！）。',
    grade: '八年级上册',
    formula: 'S内 = (n - 2) × 180°; S外 = 360°',
    example: {
      question: '一个正多边形的每个外角是45°，这是几边形？每个内角是多少度？',
      analysis: '外角和恒为360°，边数 n = 360° / 45° = 8。内角 = 180° - 45° = 135°。',
      solution: '这是正八边形，每个内角为135°。'
    },
    difficulty: 2,
    tags: ['多边形定理']
  },

  // ==================== 图形与几何: 全等三角形 ====================
  {
    id: 'geo-017',
    category: '图形与几何',
    subcategory: '全等三角形',
    title: '全等三角形的判定定理(SSS, SAS, ASA, AAS, HL)',
    content: '①SSS(三边对应相等)；②SAS(两边及夹角对应相等)；③ASA(两角及夹边对应相等)；④AAS(两角及其中一角对边对应相等)；⑤HL(斜边及一直角边对应相等的直角三角形)。',
    grade: '八年级上册',
    formula: '全等五法：SSS, SAS, ASA, AAS, HL',
    tips: '注意：SSA（边边角）和 AAA（角角角）绝对不能证明三角形全等！',
    difficulty: 3,
    tags: ['全等判定', '核心证明']
  },
  {
    id: 'geo-018',
    category: '图形与几何',
    subcategory: '全等三角形',
    title: '角平分线的性质与判定定理',
    content: '性质：角平分线上的点到角两边的距离相等。判定：角的内部到角两边距离相等的点在角的平分线上。',
    grade: '八年级上册',
    formula: 'OP平分∠AOB, PE⊥OA, PF⊥OB ⇒ PE = PF',
    tips: '遇角平分线，常作两边垂线段构造全等。',
    difficulty: 2,
    tags: ['角平分线定理']
  },

  // ==================== 图形与几何: 轴对称 ====================
  {
    id: 'geo-019',
    category: '图形与几何',
    subcategory: '轴对称',
    title: '线段垂直平分线的性质与判定',
    content: '性质：线段垂直平分线上的点到线段两端点的距离相等。判定：到线段两端点距离相等的点在线段的垂直平分线上。',
    grade: '八年级上册',
    formula: 'MN垂直平分AB, P在MN上 ⇒ PA = PB',
    difficulty: 2,
    tags: ['垂直平分线']
  },
  {
    id: 'geo-020',
    category: '图形与几何',
    subcategory: '轴对称',
    title: '等腰三角形的性质(三线合一)与判定',
    content: '等边对等角；顶角平分线、底边上的中线、底边上的高互相重合（简称“三线合一”）。判定：等角对等边。',
    grade: '八年级上册',
    formula: 'AB=AC ⇔ ∠B=∠C; 顶角平分线 = 底边中线 = 底边高',
    tips: '三线合一是证明线段相等、角相等、垂直的最强工具之一。',
    difficulty: 2,
    tags: ['等腰三角形', '三线合一']
  },
  {
    id: 'geo-021',
    category: '图形与几何',
    subcategory: '轴对称',
    title: '等边三角形与30°直角三角形性质',
    content: '等边三角形三角皆为60°。在直角三角形中，如果有一个锐角是30°，那么它所对的直角边等于斜边的一半。',
    grade: '八年级上册',
    formula: '在 Rt△ABC 中，若 ∠A = 30° ⇒ BC = 1/2 AB',
    difficulty: 2,
    tags: ['30°含特角直角三角形']
  },

  // ==================== 数与代数: 整式的乘法与因式分解 ====================
  {
    id: 'alg-054',
    category: '数与代数',
    subcategory: '整式的乘法与因式分解',
    title: '幂的运算性质四大法则',
    content: '①同底数幂乘法：aᵐ·aⁿ=aᵐ⁺ⁿ；②幂的乘方：(aᵐ)ⁿ=aᵐⁿ；③积的乘方：(ab)ⁿ=aⁿbⁿ；④同底数幂除法：aᵐ÷aⁿ=aᵐ⁻ⁿ (a≠0)；零指数幂：a⁰=1 (a≠0)。',
    grade: '八年级上册',
    formula: 'aᵐ·aⁿ=aᵐ⁺ⁿ; (aᵐ)ⁿ=aᵐⁿ; (ab)ⁿ=aⁿbⁿ; aᵐ÷aⁿ=aᵐ⁻ⁿ',
    tips: '牢记底数不变，对应指数是“相加、相乘还是相减”。',
    difficulty: 2,
    tags: ['幂的运算']
  },
  {
    id: 'alg-055',
    category: '数与代数',
    subcategory: '整式的乘法与因式分解',
    title: '乘法公式(平方差与完全平方公式)',
    content: '平方差公式：(a+b)(a-b) = a²-b²；完全平方公式：(a±b)² = a²±2ab+b²。变形技巧：a²+b² = (a+b)²-2ab = (a-b)²+2ab；(a+b)²-(a-b)² = 4ab。',
    grade: '八年级上册',
    formula: '(a+b)(a-b) = a²-b²; (a±b)² = a²±2ab+b²',
    tips: '完全平方公式中间项“±2ab”漏乘2是极其高发的失分点！',
    difficulty: 2,
    tags: ['乘法公式', '核心公式']
  },
  {
    id: 'alg-056',
    category: '数与代数',
    subcategory: '整式的乘法与因式分解',
    title: '因式分解的方法',
    content: '把多项式化为几个整式的积。基本步骤：一提（提公因式法）、二套（套公式法）、三分组（分组分解）、四十字（十字相乘法）。必须分解到不能再分解为止。',
    grade: '八年级上册',
    keyPoints: ['第一步永远先看能否提公因式！', '检查每个因式是否能继续分解'],
    difficulty: 3,
    tags: ['因式分解']
  },

  // ==================== 数与代数: 分式 ====================
  {
    id: 'alg-057',
    category: '数与代数',
    subcategory: '分式',
    title: '分式有意义及值为0的条件',
    content: '若分式 A/B，则有意义的条件是分母 B ≠ 0；分式值为0的条件是分子 A = 0 且 分母 B ≠ 0。',
    grade: '八年级上册',
    formula: 'A/B 有意义 ⇔ B ≠ 0; A/B = 0 ⇔ A = 0 且 B ≠ 0',
    tips: '求分式值为0时，算出的解必须带入分母验证是否使分母为0！',
    difficulty: 2,
    tags: ['分式概念', '易错条件']
  },
  {
    id: 'alg-058',
    category: '数与代数',
    subcategory: '分式',
    title: '分式的运算与化简求值',
    content: '加减法：同分母直接分子相加减，异分母先通分找最简公分母；乘除法：分子分母分别相乘除，能约分先约分。',
    grade: '八年级上册',
    formula: 'a/c ± b/c = (a±b)/c; a/b · c/d = ac/bd; a/b ÷ c/d = ad/bc',
    difficulty: 2,
    tags: ['分式运算']
  },
  {
    id: 'alg-059',
    category: '数与代数',
    subcategory: '分式',
    title: '分式方程的解法与增根检验',
    content: '解分式方程步骤：两边同乘最简公分母化为整式方程 -> 解整式方程 -> 检验（代入最简公分母，若分母为0则为增根必须舍去）。',
    grade: '八年级上册',
    tips: '解分式方程最后必须写“检验”步骤，若产生增根必须注明舍去！',
    difficulty: 3,
    tags: ['分式方程', '增根检验']
  },

  // ==================== 数与代数: 二次根式 ====================
  {
    id: 'alg-060',
    category: '数与代数',
    subcategory: '二次根式',
    title: '二次根式的概念与双重非负性',
    content: '形如√a (a≥0) 的式子。双重非负性：被开方数 a ≥ 0，且根式本身 √a ≥ 0。性质：(√a)² = a (a≥0)，√(a²) = |a|。',
    grade: '八年级下册',
    formula: '√a ≥ 0 且 a ≥ 0; √(a²) = |a|',
    tips: '√(a²) 开出来是绝对值 |a|，再根据 a 的正负去绝对值符号！',
    difficulty: 2,
    tags: ['双重非负性', '开方化简']
  },
  {
    id: 'alg-061',
    category: '数与代数',
    subcategory: '二次根式',
    title: '最简二次根式与二次根式运算',
    content: '最简二次根式满足：①被开方数不含分母；②被开方数中不含能开得尽方的因数或因式。乘除：√a · √b = √(ab)；加减：先化最简，再合并同类二次根式。',
    grade: '八年级下册',
    formula: '√a · √b = √(ab) (a≥0, b≥0); √a / √b = √(a/b) (a≥0, b>0)',
    difficulty: 2,
    tags: ['最简二次根式']
  },

  // ==================== 图形与几何: 勾股定理 ====================
  {
    id: 'geo-022',
    category: '图形与几何',
    subcategory: '勾股定理',
    title: '勾股定理及其证明',
    content: '在直角三角形中，两直角边长为a、b，斜边为c，则 a² + b² = c²。常用勾股数：3-4-5, 5-12-13, 8-15-17, 7-24-25, 9-40-41 等。',
    grade: '八年级下册',
    formula: 'a² + b² = c²',
    keyPoints: ['弦图证明法（赵爽弦图）', '应用场景：已知直角三角形两边求第三边，建立方程求未知线段'],
    difficulty: 2,
    tags: ['勾股定理', '经典几何']
  },
  {
    id: 'geo-023',
    category: '图形与几何',
    subcategory: '勾股定理',
    title: '勾股定理逆定理',
    content: '如果三角形的三边长a、b、c满足 a² + b² = c²，那么这个三角形是直角三角形，其中c为最长边（斜边）。',
    grade: '八年级下册',
    formula: 'a² + b² = c² ⇒ △ABC 为直角三角形',
    difficulty: 2,
    tags: ['垂直判定']
  },

  // ==================== 图形与几何: 平行四边形 ====================
  {
    id: 'geo-024',
    category: '图形与几何',
    subcategory: '平行四边形',
    title: '平行四边形的性质与判定',
    content: '性质：对边平行且相等、对角相等邻角互补、对角线互相平分。判定：两组对边分别平行/相等；一组对边平行且相等；对角线互相平分；两组对角分别相等。',
    grade: '八年级下册',
    difficulty: 2,
    tags: ['平行四边形']
  },
  {
    id: 'geo-025',
    category: '图形与几何',
    subcategory: '平行四边形',
    title: '三角形中位线定理',
    content: '连接三角形两边中点的线段叫作三角形中位线。定理：三角形中位线平行于第三边，并且等于第三边的一半。',
    grade: '八年级下册',
    formula: 'DE ∥ BC 且 DE = 1/2 BC',
    tips: '中点题型首选辅助线：见两中点连中位线，见一中点倍长中线或作中位线。',
    difficulty: 2,
    tags: ['中位线定理']
  },
  {
    id: 'geo-026',
    category: '图形与几何',
    subcategory: '平行四边形',
    title: '矩形的性质与判定',
    content: '有一个角是直角的平行四边形是矩形。性质：四个角都是直角、对角线相等且互相平分。重要推论：直角三角形斜边上的中线等于斜边的一半。判定：有3个直角的四边形；对角线相等的平行四边形。',
    grade: '八年级下册',
    formula: 'Rt△斜边中线: CD = 1/2 AB',
    difficulty: 2,
    tags: ['特殊四边形', '矩形']
  },
  {
    id: 'geo-027',
    category: '图形与几何',
    subcategory: '平行四边形',
    title: '菱形的性质与判定',
    content: '有一组邻边相等的平行四边形是菱形。性质：四条边都相等、对角线互相垂直平分且平分每一组对角；面积等于两对角线乘积的一半。判定：四边相等的四边形；对角线垂直的平行四边形。',
    grade: '八年级下册',
    formula: 'S菱形 = 1/2 · d₁ · d₂',
    difficulty: 2,
    tags: ['菱形']
  },
  {
    id: 'geo-028',
    category: '图形与几何',
    subcategory: '平行四边形',
    title: '正方形的性质与判定',
    content: '四条边相等且四个角都是直角的四边形。兼具矩形和菱形的所有性质：四个直角、四边相等、对角线相等且垂直平分、对角线平分内角（45°角）。',
    grade: '八年级下册',
    difficulty: 3,
    tags: ['正方形', '集大成者']
  },

  // ==================== 数与代数: 一次函数 ====================
  {
    id: 'alg-062',
    category: '数与代数',
    subcategory: '一次函数',
    title: '一次函数与正比例函数的概念及图像性质',
    content: '一般形式：y = kx + b (k≠0)。当b=0时为正比例函数y=kx。k决定直线倾斜方向与增减性（k>0，y随x增大而增大；k<0，y随x增大而减小）；b决定直线与y轴交点(0,b)。',
    grade: '八年级下册',
    formula: 'y = kx + b (k ≠ 0); 交点 (0, b) 和 (-b/k, 0)',
    tips: 'k的正负看增减，b的正负看上下。k₁=k₂时两直线平行。',
    difficulty: 2,
    tags: ['一次函数', '图像与性质']
  },

  // ==================== 综合与实践: 初中数学拓展定理 ====================
  {
    id: 'exp-001',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '射影定理 (欧几里得定理)',
    content: '在Rt△ABC中，∠BAC=90°，AD⊥BC于D，则有：AD² = BD·CD，AB² = BD·BC，AC² = CD·BC。',
    grade: '初中综合拓展',
    formula: 'AD² = BD · CD; AB² = BD · BC; AC² = CD · BC',
    keyPoints: ['高线平方等于两射影之积', '直角边平方等于其射影与斜边之积'],
    tips: '直角三角形中作斜边高线，瞬间产生三大射影关系，极大简化线段计算。',
    difficulty: 3,
    tags: ['拓展定理', '相似形', '几何压轴']
  },
  {
    id: 'exp-002',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '中线长定理 (阿波罗尼斯定理)',
    content: '在△ABC中，AD为BC边上的中线，则有：AB² + AC² = 2(AD² + BD²)。',
    grade: '初中综合拓展',
    formula: 'AB² + AC² = 2(AD² + BD²)',
    keyPoints: ['建立了三角形两边平方和与中线长、半底边长的关系', '利用勾股定理或余弦定理可轻松证明'],
    difficulty: 4,
    tags: ['中线定理', '高频拓展']
  },
  {
    id: 'exp-003',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '角平分线定理',
    content: '在△ABC中，AD为∠BAC的平分线交BC于点D，则有：AB / AC = BD / CD，即 AB · CD = BD · AC。',
    grade: '初中综合拓展',
    formula: 'AB / AC = BD / CD (AB · CD = BD · AC)',
    keyPoints: ['内角平分线分对边成两段，其比等于两夹边之比', '可通过面积法或作平行线相似进行极简证明'],
    difficulty: 3,
    tags: ['角平分线', '比例定理']
  },
  {
    id: 'exp-004',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '斯特瓦尔特定理 (Stewart Theorem)',
    content: '设D是△ABC的底边BC上任意一点，BD=m, CD=n, AD=d, BC=a (a=m+n)，则：b²m + c²n = a(d² + mn)。',
    grade: '初中综合拓展',
    formula: 'b²m + c²n = a(d² + mn)',
    keyPoints: ['计算三角形任意内分线段长度的万能公式', '当D为中点时，即退化为中线长定理'],
    difficulty: 5,
    tags: ['竞赛定理', '线段计算']
  },
  {
    id: 'exp-005',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '圆幂定理 (相交弦、割线、切割线定理)',
    content: '①相交弦定理：圆内两相交弦AB、CD交于P，则 AP·BP = CP·DP；②割线定理：过圆外P作两割线PAB和PCD，则 PA·PB = PC·PD；③切割线定理：PT为切线，PAB为割线，则 PT² = PA·PB。',
    grade: '初中综合拓展',
    formula: '相交弦: AP·BP = CP·DP; 切割线: PT² = PA·PB; 割线: PA·PB = PC·PD',
    difficulty: 4,
    tags: ['圆幂定理', '圆的比例线段']
  },
  {
    id: 'exp-006',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '托勒密定理 (Ptolemy Theorem)',
    content: '圆内接四边形中，两条对角线的乘积等于两组对边乘积之和。若ABCD内接于圆，则 AC · BD = AB · CD + AD · BC。',
    grade: '初中综合拓展',
    formula: 'AC · BD = AB · CD + AD · BC',
    difficulty: 4,
    tags: ['圆内接四边形', '对角线定理']
  },
  {
    id: 'exp-007',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '弦切角定理',
    content: '弦切角的度数等于它所夹的弧所对的圆周角的度数。即顶点在圆上，一边与圆相切，另一边与圆相交的角，等于所夹弧对应的圆周角。',
    grade: '初中综合拓展',
    formula: '弦切角 = 夹弧所对圆周角 = 1/2 圆心角',
    difficulty: 3,
    tags: ['弦切角', '圆的性质']
  },
  {
    id: 'exp-008',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '蝴蝶定理 (Butterfly Theorem)',
    content: 'P是圆O中弦AB的中点，过P点引两条弦CD和EF，连接CF交AB于点M，连接ED交AB于点N，则 PM = PN。',
    grade: '初中综合拓展',
    formula: 'PM = PN',
    difficulty: 4,
    tags: ['几何名题', '对称美学']
  },
  {
    id: 'exp-009',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '余弦定理',
    content: '三角形任何一边的平方等于其他两边平方和减去这两边与它们夹角的余弦的积的两倍。a² = b² + c² - 2bc·cosA。',
    grade: '初中综合拓展',
    formula: 'a² = b² + c² - 2bc·cosA; cosA = (b² + c² - a²) / (2bc)',
    difficulty: 3,
    tags: ['解三角形', '三角函数']
  },
  {
    id: 'exp-010',
    category: '综合与实践',
    subcategory: '初中数学拓展定理',
    title: '西姆松定理与九点圆',
    content: '西姆松定理：过△ABC外接圆上任意一点向三边作垂线，三个垂足共线（西姆松线）。九点圆：三角形三边中点、三高垂足、三顶点与垂心连线中点共九点共圆，圆心在欧拉线上。',
    grade: '初中综合拓展',
    difficulty: 5,
    tags: ['九点圆', '西姆松线', '欧拉线']
  },

  // ==================== 综合与实践: 初中数学拓展公式 ====================
  {
    id: 'exp-011',
    category: '综合与实践',
    subcategory: '初中数学拓展公式',
    title: '平面两点间距离公式与中点坐标公式',
    content: '设 A(x₁, y₁), B(x₂, y₂)，则两点间距离 d = √[(x₂-x₁)² + (y₂-y₁)²]；线段AB的中点坐标为 M((x₁+x₂)/2, (y₁+y₂)/2)。',
    grade: '初中综合拓展',
    formula: 'd = √((x₂-x₁)² + (y₂-y₁)²); M = ((x₁+x₂)/2, (y₁+y₂)/2)',
    tips: '解析几何两大基础金刚公式，做平面直角坐标系动点题必备！',
    difficulty: 2,
    tags: ['坐标几何', '解析必备']
  },
  {
    id: 'exp-012',
    category: '综合与实践',
    subcategory: '初中数学拓展公式',
    title: '两直线平行与垂直的斜率关系',
    content: '直线斜率 k = (y₂-y₁)/(x₂-x₁) = tanα。两直线平行 ⇔ k₁ = k₂ 且 b₁ ≠ b₂；两直线垂直 ⇔ k₁ · k₂ = -1。',
    grade: '初中综合拓展',
    formula: 'l₁ ∥ l₂ ⇔ k₁ = k₂; l₁ ⊥ l₂ ⇔ k₁ · k₂ = -1',
    example: {
      question: '若直线 y = 2x + 1 与直线 y = kx - 3 互相垂直，求 k 的值。',
      analysis: '两直线垂直，斜率乘积为 -1。即 2 · k = -1。',
      solution: 'k = -1/2。'
    },
    difficulty: 3,
    tags: ['斜率关系', '垂直判断']
  },
  {
    id: 'exp-013',
    category: '综合与实践',
    subcategory: '初中数学拓展公式',
    title: '立方和与立方差公式及多项拓展',
    content: '立方和：a³+b³ = (a+b)(a²-ab+b²)；立方差：a³-b³ = (a-b)(a²+ab+b²)；三数和平方：(a+b+c)² = a²+b²+c²+2ab+2bc+2ca。',
    grade: '初中综合拓展',
    formula: 'a³±b³ = (a±b)(a²∓ab+b²); (a+b+c)² = a²+b²+c²+2(ab+bc+ca)',
    difficulty: 3,
    tags: ['高阶乘法公式', '因式分解拓展']
  },
  {
    id: 'exp-014',
    category: '综合与实践',
    subcategory: '初中数学拓展公式',
    title: '自然数求和公式 (高斯求和)',
    content: '首项加末项乘以项数除以2：S = 1 + 2 + 3 + ... + n = n(n+1)/2。推导方法：倒序相加法（2S = n(n+1)）。',
    grade: '初中综合拓展',
    formula: '∑k (k=1 to n) = n(n+1) / 2',
    difficulty: 2,
    tags: ['数列求和', '高斯算法']
  },
  {
    id: 'exp-015',
    category: '综合与实践',
    subcategory: '初中数学拓展公式',
    title: '三角形内切圆半径与面积公式',
    content: '任意三角形面积 S = 1/2 · r · (a+b+c) = 1/2 · r · C，故内切圆半径 r = 2S / (a+b+c)。直角三角形内切圆半径特殊公式：r = (a+b-c)/2。',
    grade: '初中综合拓展',
    formula: '任意△: r = 2S / (a+b+c); Rt△: r = (a + b - c) / 2',
    tips: '直角三角形“两直角边之和减斜边除以2”推导极快，中考选择填空秒杀神器。',
    difficulty: 3,
    tags: ['内切圆半径', '秒杀公式']
  },
  {
    id: 'exp-016',
    category: '综合与实践',
    subcategory: '初中数学拓展公式',
    title: '锐角三角函数定义 (正弦、余弦、正切)',
    content: '在Rt△ABC中，∠C=90°：正弦 sinA = 对边/斜边 = a/c；余弦 cosA = 邻边/斜边 = b/c；正切 tanA = 对边/邻边 = a/b。同角三角函数关系：sin²A + cos²A = 1, tanA = sinA / cosA。',
    grade: '初中综合拓展',
    formula: 'sinA = a/c, cosA = b/c, tanA = a/b; sin²A + cos²A = 1',
    difficulty: 2,
    tags: ['锐角三角函数', '中考核心']
  },

  // ==================== 综合与实践: 部分公式证明 ====================
  {
    id: 'exp-017',
    category: '综合与实践',
    subcategory: '部分公式证明',
    title: '自然数求和公式证明 (倒序相加法)',
    content: '设 S = 1 + 2 + ... + (n-1) + n。倒序写出 S = n + (n-1) + ... + 2 + 1。两式对应项上下相加，共n个(n+1)，得 2S = n(n+1)，所以 S = n(n+1)/2。',
    grade: '初中综合拓展',
    formula: '2S = n · (n + 1) ⇒ S = n(n + 1) / 2',
    keyPoints: ['倒序相加法是构造恒等和的关键思想', '适用于所有等差数列求和'],
    difficulty: 2,
    tags: ['数学思想', '倒序相加']
  },
  {
    id: 'exp-018',
    category: '综合与实践',
    subcategory: '部分公式证明',
    title: '角平分线定理证明 (面积法与辅助线法)',
    content: '方法一（面积法）：S△ABD / S△ACD = BD / CD（等高底之比）；又 S△ABD / S△ACD = (1/2·AB·h) / (1/2·AC·h) = AB / AC（角平分线上点到两边距离相等h相同）。因此 BD / CD = AB / AC。',
    grade: '初中综合拓展',
    formula: 'S△ABD / S△ACD = BD / CD = AB / AC ⇒ AB / AC = BD / CD',
    difficulty: 3,
    tags: ['面积法证明', '优雅推导']
  },
  {
    id: 'exp-019',
    category: '综合与实践',
    subcategory: '部分公式证明',
    title: '中线长定理证明 (勾股代数展开法)',
    content: '在△ABC中，AD为BC中点(BD=CD)，过A作AE⊥BC于E。在Rt△ABE、Rt△ACE、Rt△ADE中分别应用勾股定理，代入展开消除交叉项后，即可证得 AB² + AC² = 2(AD² + BD²)。',
    grade: '初中综合拓展',
    formula: 'AB² + AC² = (AE² + BE²) + (AE² + CE²) = 2(AD² + BD²)',
    difficulty: 4,
    tags: ['勾股证明', '代数几何结合']
  },
  {
    id: 'exp-020',
    category: '综合与实践',
    subcategory: '部分公式证明',
    title: '三角形内切圆半径公式证明 (面积分割法)',
    content: '设内心为I，内切圆半径为r。将△ABC分割为三个小三角形△IAB、△IBC、△ICA，其底分别为c、a、b，高均为内切圆半径r。故总面积 S = 1/2·ar + 1/2·br + 1/2·cr = 1/2·r·(a+b+c)。因此 r = 2S / (a+b+c)。',
    grade: '初中综合拓展',
    formula: 'S = S△IBC + S△ICA + S△IAB = 1/2 · r · (a + b + c)',
    difficulty: 2,
    tags: ['面积分割法', '内心性质']
  },
  {
    id: 'exp-021',
    category: '综合与实践',
    subcategory: '部分公式证明',
    title: '割线定理证明 (相似三角形法)',
    content: '过圆外一点P作割线PAB和PCD。连接AD和BC。因为∠A = ∠C（同弧BD所对圆周角相等），又公用∠P，所以 △PAD ∽ △PCB。由相似比 PA / PC = PD / PB，交叉相乘即得 PA · PB = PC · PD。',
    grade: '初中综合拓展',
    formula: '△PAD ∽ △PCB ⇒ PA / PC = PD / PB ⇒ PA · PB = PC · PD',
    difficulty: 3,
    tags: ['相似证明', '圆周角性质']
  }
];

export const MAIN_CATEGORIES: {
  name: import('../types').MainCategory;
  desc: string;
  icon: string;
  color: string;
  badgeBg: string;
  accentBorder: string;
}[] = [
  {
    name: '数与代数',
    desc: '有理数、整式、方程、不等式、实数、分式、二次根式、一次函数',
    icon: 'Calculator',
    color: 'text-indigo-600 dark:text-indigo-400',
    badgeBg: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300',
    accentBorder: 'border-indigo-500'
  },
  {
    name: '图形与几何',
    desc: '几何初步、相交平行、平面坐标系、三角形、全等、轴对称、勾股定理、四边形',
    icon: 'Shapes',
    color: 'text-emerald-600 dark:text-emerald-400',
    badgeBg: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300',
    accentBorder: 'border-emerald-500'
  },
  {
    name: '统计与概率',
    desc: '数据的收集整理与描述、全面调查、抽样调查、统计图表与频数分布直方图',
    icon: 'BarChart3',
    color: 'text-amber-600 dark:text-amber-400',
    badgeBg: 'bg-amber-50 text-amber-700 dark:bg-amber-950/60 dark:text-amber-300',
    accentBorder: 'border-amber-500'
  },
  {
    name: '综合与实践',
    desc: '拓展定理（射影、中线长、角平分线、圆幂、托勒密）、拓展公式与严谨推导证明',
    icon: 'Sparkles',
    color: 'text-violet-600 dark:text-violet-400',
    badgeBg: 'bg-violet-50 text-violet-700 dark:bg-violet-950/60 dark:text-violet-300',
    accentBorder: 'border-violet-500'
  }
];

export const GRADES = [
  '全部',
  '七年级上册',
  '七年级下册',
  '八年级上册',
  '八年级下册',
  '初中综合拓展'
];
