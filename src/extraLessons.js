const makeVocab = (lessonId, rows) => rows.map((row, index) => {
  const [hanzi, pinyin, pos, meaning, english] = row;
  return { id: `${lessonId}-v${index + 1}`, hanzi, pinyin, pos, meaning, english };
});

const makeLesson = ({ level, number, title, pinyin, meaning, description, vocab, grammarTitle, grammarFormula, grammarExplanation, grammarExample, dialogue, readingTitle, readingVi, culture, sentences, question, options, correctIndex, explanation }) => {
  const id = `${level.toLowerCase().replace(' ', '')}-l${number}`;
  const words = makeVocab(id, vocab);
  const sentenceRows = sentences.map(([hanzi, pinyinText, translation, pause]) => ({
    hanzi, hanziPause: pause || hanzi, pinyin: pinyinText, meaning: translation,
    highlights: words.filter((word) => hanzi.includes(word.hanzi)).map((word) => word.hanzi)
  }));
  return {
    id, number, title, pinyin, meaning, description, vocab: words,
    grammar: [{
      title: grammarTitle, formula: grammarFormula, explanation: grammarExplanation,
      examples: [{ hanzi: grammarExample[0], pinyin: grammarExample[1], meaning: grammarExample[2] }]
    }],
    dialogues: [{ title: 'Tình huống giao tiếp', lines: dialogue.map((line, index) => ({
      speaker: index % 2 === 0 ? 'A' : 'B', role: index % 2 === 0 ? 'Bạn A' : 'Bạn B',
      hanzi: line[0], pinyin: line[1], meaning: line[2]
    })) }],
    cultureReading: {
      titleZh: readingTitle, titleVi: readingVi, mascotTip: culture,
      sentences: sentenceRows,
      questions: [{ id: `${id}-q1`, question, options, correctIndex, explanation }]
    },
    contextGames: [{
      id: `${id}-game1`, type: 'choice', scenario: question,
      audioText: grammarExample[0],
      options: options.map((option, index) => ({ hanzi: option, pinyin: '', meaning: option })),
      correctIndex, explanation
    }]
  };
};

export function appendExtraLessons(levels) {
  const hsk1 = levels.find((level) => level.level === 'HSK 1');
  const hsk2 = levels.find((level) => level.level === 'HSK 2');
  hsk1.lessons.push(
    makeLesson({
      level: 'hsk1', number: 4, title: '我的家', pinyin: 'Wǒ de jiā', meaning: 'Gia đình của tôi',
      description: 'Giới thiệu các thành viên trong gia đình và cách nói về người thân.',
      vocab: [
        ['家', 'jiā', 'Danh từ', 'nhà; gia đình', 'home; family'], ['爸爸', 'bàba', 'Danh từ', 'bố, ba', 'father'],
        ['妈妈', 'māma', 'Danh từ', 'mẹ, má', 'mother'], ['儿子', 'érzi', 'Danh từ', 'con trai', 'son'],
        ['女儿', 'nǚ’ér', 'Danh từ', 'con gái', 'daughter'], ['哥哥', 'gēge', 'Danh từ', 'anh trai', 'older brother'],
        ['姐姐', 'jiějie', 'Danh từ', 'chị gái', 'older sister'], ['弟弟', 'dìdi', 'Danh từ', 'em trai', 'younger brother'],
        ['妹妹', 'mèimei', 'Danh từ', 'em gái', 'younger sister'], ['有', 'yǒu', 'Động từ', 'có', 'to have']
      ],
      grammarTitle: 'Dùng 有 để nói “có”', grammarFormula: 'Chủ ngữ + 有 + người / sự vật',
      grammarExplanation: '有 diễn tả sự sở hữu hoặc sự tồn tại. Khi phủ định, thường dùng 没有。',
      grammarExample: ['我有一个姐姐。', 'Wǒ yǒu yí ge jiějie.', 'Tôi có một chị gái.'],
      dialogue: [
        ['你家有几个人？', 'Nǐ jiā yǒu jǐ ge rén?', 'Nhà bạn có mấy người?'],
        ['我家有五个人。', 'Wǒ jiā yǒu wǔ ge rén.', 'Nhà mình có năm người.'],
        ['你有弟弟吗？', 'Nǐ yǒu dìdi ma?', 'Bạn có em trai không?'],
        ['没有，我有一个妹妹。', 'Méiyǒu, wǒ yǒu yí ge mèimei.', 'Không, mình có một em gái.']
      ],
      readingTitle: '我的家人', readingVi: 'Những người thân trong gia đình tôi',
      culture: 'Ở Trung Quốc, cách xưng hô trong gia đình khá cụ thể: anh trai là 哥哥, chị gái là 姐姐; em trai và em gái cũng có cách gọi riêng.',
      sentences: [
        ['我家有五个人。', 'Wǒ jiā yǒu wǔ ge rén.', 'Gia đình tôi có năm người。'],
        ['这是我的爸爸和妈妈。', 'Zhè shì wǒ de bàba hé māma.', 'Đây là bố và mẹ của tôi。'],
        ['我有一个哥哥和一个妹妹。', 'Wǒ yǒu yí ge gēge hé yí ge mèimei.', 'Tôi có một anh trai và một em gái。'],
        ['我们每天一起吃饭。', 'Wǒmen měitiān yìqǐ chīfàn.', 'Chúng tôi ăn cơm cùng nhau mỗi ngày。']
      ],
      question: '“姐姐” có nghĩa là gì?', options: ['Em gái', 'Chị gái', 'Mẹ'], correctIndex: 1,
      explanation: '姐姐 (jiějie) là chị gái; 妹妹 (mèimei) là em gái.'
    }),
    makeLesson({
      level: 'hsk1', number: 5, title: '我喜欢吃中国菜', pinyin: 'Wǒ xǐhuan chī Zhōngguó cài', meaning: 'Tôi thích ăn món Trung Quốc',
      description: 'Gọi tên món ăn, đồ uống và nói về sở thích ăn uống.',
      vocab: [
        ['吃', 'chī', 'Động từ', 'ăn', 'to eat'], ['喝', 'hē', 'Động từ', 'uống', 'to drink'],
        ['水', 'shuǐ', 'Danh từ', 'nước', 'water'], ['茶', 'chá', 'Danh từ', 'trà', 'tea'],
        ['米饭', 'mǐfàn', 'Danh từ', 'cơm', 'cooked rice'], ['面条', 'miàntiáo', 'Danh từ', 'mì sợi', 'noodles'],
        ['菜', 'cài', 'Danh từ', 'món ăn; rau', 'dish; vegetable'], ['水果', 'shuǐguǒ', 'Danh từ', 'trái cây', 'fruit'],
        ['苹果', 'píngguǒ', 'Danh từ', 'táo', 'apple'], ['喜欢', 'xǐhuan', 'Động từ', 'thích', 'to like']
      ],
      grammarTitle: 'Dùng 喜欢 để nói sở thích', grammarFormula: 'Chủ ngữ + 喜欢 + danh từ / động từ',
      grammarExplanation: '喜欢 có thể đứng trước danh từ hoặc động từ để diễn tả điều mình yêu thích.',
      grammarExample: ['我喜欢喝茶。', 'Wǒ xǐhuan hē chá.', 'Tôi thích uống trà.'],
      dialogue: [
        ['你喜欢吃什么？', 'Nǐ xǐhuan chī shénme?', 'Bạn thích ăn gì?'],
        ['我喜欢吃米饭和菜。', 'Wǒ xǐhuan chī mǐfàn hé cài.', 'Mình thích ăn cơm và món ăn.'],
        ['你喝茶吗？', 'Nǐ hē chá ma?', 'Bạn uống trà không?'],
        ['喝，我也喜欢喝水。', 'Hē, wǒ yě xǐhuan hē shuǐ.', 'Có, mình cũng thích uống nước.']
      ],
      readingTitle: '中国人的一日三餐', readingVi: 'Ba bữa ăn trong ngày của người Trung Quốc',
      culture: 'Bữa sáng ở Trung Quốc có thể có cháo, bánh bao (包子), sữa đậu nành (豆浆) hoặc quẩy (油条). Thói quen ăn uống thay đổi theo từng vùng.',
      sentences: [
        ['我喜欢吃中国菜。', 'Wǒ xǐhuan chī Zhōngguó cài.', 'Tôi thích ăn món Trung Quốc。'],
        ['早上我喝豆浆，也吃面条。', 'Zǎoshang wǒ hē dòujiāng, yě chī miàntiáo.', 'Buổi sáng tôi uống sữa đậu nành và ăn mì。'],
        ['中午我常常吃米饭和菜。', 'Zhōngwǔ wǒ chángcháng chī mǐfàn hé cài.', 'Buổi trưa tôi thường ăn cơm và món ăn。'],
        ['晚上我喜欢和家人一起吃饭。', 'Wǎnshang wǒ xǐhuan hé jiārén yìqǐ chīfàn.', 'Buổi tối tôi thích ăn cùng gia đình。']
      ],
      question: '豆浆 là thức uống nào?', options: ['Trà', 'Sữa đậu nành', 'Nước lọc'], correctIndex: 1,
      explanation: '豆浆 (dòujiāng) là sữa đậu nành, thường được dùng trong bữa sáng ở nhiều nơi tại Trung Quốc.'
    })
  );

  hsk2.lessons.push(
    makeLesson({
      level: 'hsk2', number: 2, title: '我的一天', pinyin: 'Wǒ de yì tiān', meaning: 'Một ngày của tôi',
      description: 'Kể về lịch sinh hoạt, thời gian và các hoạt động thường ngày.',
      vocab: [
        ['起床', 'qǐchuáng', 'Động từ', 'thức dậy', 'to get up'], ['早上', 'zǎoshang', 'Danh từ', 'buổi sáng', 'morning'],
        ['晚上', 'wǎnshang', 'Danh từ', 'buổi tối', 'evening'], ['开始', 'kāishǐ', 'Động từ', 'bắt đầu', 'to begin'],
        ['准备', 'zhǔnbèi', 'Động từ', 'chuẩn bị', 'to prepare'], ['休息', 'xiūxi', 'Động từ', 'nghỉ ngơi', 'to rest'],
        ['忙', 'máng', 'Tính từ', 'bận', 'busy'], ['时间', 'shíjiān', 'Danh từ', 'thời gian', 'time']
      ],
      grammarTitle: 'Dùng 先……然后…… để kể trình tự', grammarFormula: '先 + hành động 1，然后 + hành động 2',
      grammarExplanation: 'Cặp từ này giúp trình bày hai hoặc nhiều hành động theo thứ tự trước – sau.',
      grammarExample: ['我先起床，然后吃早饭。', 'Wǒ xiān qǐchuáng, ránhòu chī zǎofàn.', 'Tôi thức dậy trước, sau đó ăn sáng.'],
      dialogue: [
        ['你每天几点起床？', 'Nǐ měitiān jǐ diǎn qǐchuáng?', 'Mỗi ngày bạn thức dậy lúc mấy giờ?'],
        ['我早上七点起床。', 'Wǒ zǎoshang qī diǎn qǐchuáng.', 'Tôi thức dậy lúc bảy giờ sáng.'],
        ['晚上你忙吗？', 'Wǎnshang nǐ máng ma?', 'Buổi tối bạn có bận không?'],
        ['不太忙，我可以休息。', 'Bú tài máng, wǒ kěyǐ xiūxi.', 'Không bận lắm, tôi có thể nghỉ ngơi.']
      ],
      readingTitle: '忙碌的一天', readingVi: 'Một ngày bận rộn',
      culture: 'Ở các thành phố lớn của Trung Quốc, nhiều người đi làm bằng tàu điện ngầm và thường tranh thủ mua bữa sáng trên đường đi làm.',
      sentences: [
        ['我每天早上七点起床。', 'Wǒ měitiān zǎoshang qī diǎn qǐchuáng.', 'Mỗi sáng tôi thức dậy lúc bảy giờ。'],
        ['我先吃早饭，然后去上班。', 'Wǒ xiān chī zǎofàn, ránhòu qù shàngbān.', 'Tôi ăn sáng trước, sau đó đi làm。'],
        ['白天我很忙，晚上有时间休息。', 'Báitiān wǒ hěn máng, wǎnshang yǒu shíjiān xiūxi.', 'Ban ngày tôi rất bận, buổi tối có thời gian nghỉ ngơi。']
      ],
      question: 'Từ nào có nghĩa là “nghỉ ngơi”?', options: ['开始', '休息', '准备'], correctIndex: 1,
      explanation: '休息 (xiūxi) nghĩa là nghỉ ngơi.'
    }),
    makeLesson({
      level: 'hsk2', number: 3, title: '去商店买东西', pinyin: 'Qù shāngdiàn mǎi dōngxi', meaning: 'Đi cửa hàng mua đồ',
      description: 'Hỏi giá, mua đồ và nói về số lượng.',
      vocab: [
        ['商店', 'shāngdiàn', 'Danh từ', 'cửa hàng', 'shop'], ['东西', 'dōngxi', 'Danh từ', 'đồ đạc', 'things'],
        ['便宜', 'piányi', 'Tính từ', 'rẻ', 'cheap'], ['贵', 'guì', 'Tính từ', 'đắt', 'expensive'],
        ['颜色', 'yánsè', 'Danh từ', 'màu sắc', 'color'], ['红色', 'hóngsè', 'Danh từ', 'màu đỏ', 'red'],
        ['件', 'jiàn', 'Lượng từ', 'lượng từ cho áo/quần/sự việc', 'measure word'], ['试', 'shì', 'Động từ', 'thử', 'to try']
      ],
      grammarTitle: 'Câu hỏi giá với 多少钱', grammarFormula: 'Danh từ + 多少钱？',
      grammarExplanation: '多少钱 dùng để hỏi giá tiền. Có thể thêm 一共 để hỏi tổng cộng bao nhiêu tiền.',
      grammarExample: ['这件衣服多少钱？', 'Zhè jiàn yīfu duōshao qián?', 'Chiếc áo này giá bao nhiêu?'],
      dialogue: [
        ['这件衣服多少钱？', 'Zhè jiàn yīfu duōshao qián?', 'Chiếc áo này giá bao nhiêu?'],
        ['一百块。', 'Yì bǎi kuài.', 'Một trăm tệ.'],
        ['有一点儿贵，可以便宜一点儿吗？', 'Yǒu yìdiǎnr guì, kěyǐ piányi yìdiǎnr ma?', 'Hơi đắt, có thể rẻ hơn một chút không?']
      ],
      readingTitle: '逛商店', readingVi: 'Đi dạo và mua sắm ở cửa hàng',
      culture: 'Ở Trung Quốc, 元 (yuán) là đơn vị tiền tệ chính thức; trong giao tiếp thường ngày, người dân cũng hay nói 块 (kuài).',
      sentences: [
        ['星期天我和朋友去商店买东西。', 'Xīngqītiān wǒ hé péngyou qù shāngdiàn mǎi dōngxi.', 'Chủ nhật tôi và bạn đi cửa hàng mua đồ。'],
        ['我看了一件红色的衣服。', 'Wǒ kàn le yí jiàn hóngsè de yīfu.', 'Tôi nhìn thấy một chiếc áo màu đỏ。'],
        ['朋友问：“这件衣服多少钱？”', 'Péngyou wèn: “Zhè jiàn yīfu duōshao qián?”', 'Bạn tôi hỏi: “Chiếc áo này giá bao nhiêu?”']
      ],
      question: 'Trong giao tiếp, 块 thường được dùng để chỉ gì?', options: ['Đơn vị tiền', 'Màu sắc', 'Thời gian'], correctIndex: 0,
      explanation: '块 (kuài) là cách nói khẩu ngữ phổ biến tương ứng với 元 khi nói về tiền Trung Quốc.'
    }),
    makeLesson({
      level: 'hsk2', number: 4, title: '怎么去学校', pinyin: 'Zěnme qù xuéxiào', meaning: 'Đi đến trường bằng cách nào',
      description: 'Hỏi đường và nói về phương tiện di chuyển.',
      vocab: [
        ['公共汽车', 'gōnggòng qìchē', 'Danh từ', 'xe buýt', 'bus'], ['地铁', 'dìtiě', 'Danh từ', 'tàu điện ngầm', 'subway'],
        ['火车', 'huǒchē', 'Danh từ', 'tàu hỏa', 'train'], ['站', 'zhàn', 'Danh từ', 'nhà ga; trạm', 'station'],
        ['附近', 'fùjìn', 'Danh từ', 'gần đây; vùng lân cận', 'nearby'], ['远', 'yuǎn', 'Tính từ', 'xa', 'far'],
        ['近', 'jìn', 'Tính từ', 'gần', 'near'], ['方便', 'fāngbiàn', 'Tính từ', 'thuận tiện', 'convenient']
      ],
      grammarTitle: 'Dùng 怎么 để hỏi cách thức', grammarFormula: '怎么 + động từ？',
      grammarExplanation: '怎么 hỏi cách làm hoặc phương thức thực hiện một hành động.',
      grammarExample: ['你怎么去学校？', 'Nǐ zěnme qù xuéxiào?', 'Bạn đi đến trường bằng cách nào?'],
      dialogue: [
        ['你怎么去学校？', 'Nǐ zěnme qù xuéxiào?', 'Bạn đi đến trường bằng cách nào?'],
        ['我坐地铁去，很方便。', 'Wǒ zuò dìtiě qù, hěn fāngbiàn.', 'Tôi đi tàu điện ngầm, rất thuận tiện.'],
        ['地铁站远吗？', 'Dìtiě zhàn yuǎn ma?', 'Ga tàu điện ngầm có xa không?'],
        ['不远，就在附近。', 'Bù yuǎn, jiù zài fùjìn.', 'Không xa, ngay gần đây.']
      ],
      readingTitle: '城市里的交通', readingVi: 'Giao thông trong thành phố',
      culture: 'Bắc Kinh, Thượng Hải và nhiều thành phố lớn có mạng lưới tàu điện ngầm rộng. Biển chỉ dẫn thường có cả tiếng Trung và tiếng Anh.',
      sentences: [
        ['我家附近有一个地铁站。', 'Wǒ jiā fùjìn yǒu yí ge dìtiě zhàn.', 'Gần nhà tôi có một ga tàu điện ngầm。'],
        ['坐地铁去学校很方便。', 'Zuò dìtiě qù xuéxiào hěn fāngbiàn.', 'Đi tàu điện ngầm đến trường rất thuận tiện。'],
        ['有时候我也坐公共汽车。', 'Yǒu shíhou wǒ yě zuò gōnggòng qìchē.', 'Đôi khi tôi cũng đi xe buýt。']
      ],
      question: '地铁 nghĩa là gì?', options: ['Tàu hỏa', 'Tàu điện ngầm', 'Xe buýt'], correctIndex: 1,
      explanation: '地铁 (dìtiě) là tàu điện ngầm.'
    })
  );

  levels.push({
    level: 'HSK 3', title: 'HSK 3 - Trung cấp sơ khởi',
    description: 'Mở rộng giao tiếp về trải nghiệm, sức khỏe và văn hóa.',
    lessons: [
      makeLesson({
        level: 'hsk3', number: 1, title: '一次难忘的旅行', pinyin: 'Yí cì nánwàng de lǚxíng', meaning: 'Một chuyến du lịch khó quên',
        description: 'Kể lại trải nghiệm du lịch và miêu tả cảm nhận.',
        vocab: [
          ['旅行', 'lǚxíng', 'Danh từ/Động từ', 'chuyến đi; du lịch', 'travel'], ['难忘', 'nánwàng', 'Tính từ', 'khó quên', 'unforgettable'],
          ['风景', 'fēngjǐng', 'Danh từ', 'phong cảnh', 'scenery'], ['拍照', 'pāizhào', 'Động từ', 'chụp ảnh', 'to take photos'],
          ['终于', 'zhōngyú', 'Phó từ', 'cuối cùng thì', 'finally'], ['决定', 'juédìng', 'Động từ', 'quyết định', 'to decide'],
          ['机会', 'jīhuì', 'Danh từ', 'cơ hội', 'opportunity'], ['文化', 'wénhuà', 'Danh từ', 'văn hóa', 'culture']
        ],
        grammarTitle: 'Dùng 过 để nói trải nghiệm', grammarFormula: 'Chủ ngữ + động từ + 过 + tân ngữ',
        grammarExplanation: '过 đứng sau động từ để nói rằng ai đó đã từng trải qua một việc. Cấu trúc nhấn mạnh kinh nghiệm, không nhấn mạnh thời điểm.',
        grammarExample: ['我去过北京。', 'Wǒ qù guo Běijīng.', 'Tôi đã từng đến Bắc Kinh.'],
        dialogue: [
          ['你去过中国吗？', 'Nǐ qù guo Zhōngguó ma?', 'Bạn đã từng đến Trung Quốc chưa?'],
          ['去过一次，我很喜欢那里的风景。', 'Qù guo yí cì, wǒ hěn xǐhuan nàli de fēngjǐng.', 'Tôi đã đi một lần, tôi rất thích phong cảnh ở đó.'],
          ['你还想去吗？', 'Nǐ hái xiǎng qù ma?', 'Bạn còn muốn đi nữa không?'],
          ['当然，希望有机会再去。', 'Dāngrán, xīwàng yǒu jīhuì zài qù.', 'Tất nhiên, hy vọng có cơ hội quay lại.']
        ],
        readingTitle: '我的北京之旅', readingVi: 'Chuyến đi Bắc Kinh của tôi',
        culture: 'Bắc Kinh nổi tiếng với Tử Cấm Thành, Vạn Lý Trường Thành và các khu phố hutong. Khi tham quan di tích, du khách nên tôn trọng quy định bảo tồn.',
        sentences: [
          ['去年夏天，我终于有机会去北京旅行。', 'Qùnián xiàtiān, wǒ zhōngyú yǒu jīhuì qù Běijīng lǚxíng.', 'Mùa hè năm ngoái, cuối cùng tôi cũng có cơ hội đi du lịch Bắc Kinh。'],
          ['我参观了长城，也拍了很多照片。', 'Wǒ cānguān le Chángchéng, yě pāi le hěn duō zhàopiàn.', 'Tôi tham quan Vạn Lý Trường Thành và chụp rất nhiều ảnh。'],
          ['那里的风景让我很难忘。', 'Nàli de fēngjǐng ràng wǒ hěn nánwàng.', 'Phong cảnh ở đó khiến tôi rất khó quên。']
        ],
        question: '过 trong 我去过北京 diễn tả điều gì?', options: ['Kế hoạch tương lai', 'Trải nghiệm đã từng có', 'Mệnh lệnh'], correctIndex: 1,
        explanation: 'Động từ + 过 diễn tả trải nghiệm đã từng xảy ra.'
      }),
      makeLesson({
        level: 'hsk3', number: 2, title: '健康的生活习惯', pinyin: 'Jiànkāng de shēnghuó xíguàn', meaning: 'Thói quen sống lành mạnh',
        description: 'Nói về sức khỏe, vận động và thói quen sinh hoạt.',
        vocab: [
          ['健康', 'jiànkāng', 'Tính từ/Danh từ', 'khỏe mạnh; sức khỏe', 'healthy; health'], ['习惯', 'xíguàn', 'Danh từ', 'thói quen', 'habit'],
          ['锻炼', 'duànliàn', 'Động từ', 'rèn luyện; tập thể dục', 'to exercise'], ['身体', 'shēntǐ', 'Danh từ', 'cơ thể; sức khỏe', 'body'],
          ['必须', 'bìxū', 'Động từ năng nguyện', 'bắt buộc; phải', 'must'], ['如果', 'rúguǒ', 'Liên từ', 'nếu', 'if'],
          ['应该', 'yīnggāi', 'Động từ năng nguyện', 'nên', 'should'], ['影响', 'yǐngxiǎng', 'Động từ/Danh từ', 'ảnh hưởng', 'to affect; influence']
        ],
        grammarTitle: 'Câu điều kiện với 如果……就……', grammarFormula: '如果 + điều kiện，就 + kết quả',
        grammarExplanation: '如果 nêu điều kiện; 就 giới thiệu kết quả tương ứng.',
        grammarExample: ['如果有时间，我就去锻炼。', 'Rúguǒ yǒu shíjiān, wǒ jiù qù duànliàn.', 'Nếu có thời gian, tôi sẽ đi tập thể dục.'],
        dialogue: [
          ['你怎么每天都锻炼？', 'Nǐ zěnme měitiān dōu duànliàn?', 'Sao ngày nào bạn cũng tập luyện vậy?'],
          ['因为运动对身体健康有好处。', 'Yīnwèi yùndòng duì shēntǐ jiànkāng yǒu hǎochu.', 'Vì vận động có lợi cho sức khỏe.'],
          ['如果我很忙，也应该运动吗？', 'Rúguǒ wǒ hěn máng, yě yīnggāi yùndòng ma?', 'Nếu tôi rất bận, tôi vẫn nên vận động chứ?'],
          ['可以先散步，时间不用太长。', 'Kěyǐ xiān sànbù, shíjiān bú yòng tài cháng.', 'Có thể đi bộ trước, không cần quá lâu.']
        ],
        readingTitle: '每天照顾好自己', readingVi: 'Chăm sóc bản thân mỗi ngày',
        culture: 'Ở nhiều công viên Trung Quốc, buổi sáng có thể bắt gặp người dân đi bộ, tập thái cực quyền hoặc nhảy theo nhóm. Đây là những hoạt động cộng đồng quen thuộc.',
        sentences: [
          ['健康的身体需要好的生活习惯。', 'Jiànkāng de shēntǐ xūyào hǎo de shēnghuó xíguàn.', 'Một cơ thể khỏe mạnh cần những thói quen sống tốt。'],
          ['我每天走路，也常常做运动。', 'Wǒ měitiān zǒulù, yě chángcháng zuò yùndòng.', 'Mỗi ngày tôi đi bộ và thường xuyên vận động。'],
          ['如果工作很忙，我就早点儿睡觉。', 'Rúguǒ gōngzuò hěn máng, wǒ jiù zǎodiǎnr shuìjiào.', 'Nếu công việc bận rộn, tôi sẽ đi ngủ sớm hơn。']
        ],
        question: '如果……就…… thường dùng để diễn tả điều gì?', options: ['Nguyên nhân – kết quả', 'Điều kiện – kết quả', 'So sánh'], correctIndex: 1,
        explanation: '如果……就…… là cấu trúc điều kiện: nếu… thì…'
      }),
      makeLesson({
        level: 'hsk3', number: 3, title: '了解中国的节日', pinyin: 'Liǎojiě Zhōngguó de jiérì', meaning: 'Tìm hiểu các ngày lễ Trung Quốc',
        description: 'Tìm hiểu phong tục ngày lễ và cách kể về hoạt động truyền thống.',
        vocab: [
          ['节日', 'jiérì', 'Danh từ', 'ngày lễ; lễ hội', 'festival'], ['春节', 'Chūnjié', 'Danh từ', 'Tết Nguyên Đán', 'Spring Festival'],
          ['团圆', 'tuányuán', 'Động từ/Tính từ', 'đoàn tụ', 'reunion'], ['传统', 'chuántǒng', 'Danh từ/Tính từ', 'truyền thống', 'tradition; traditional'],
          ['饺子', 'jiǎozi', 'Danh từ', 'sủi cảo', 'dumplings'], ['灯笼', 'dēnglong', 'Danh từ', 'đèn lồng', 'lantern'],
          ['热闹', 'rènao', 'Tính từ', 'náo nhiệt', 'lively'], ['代表', 'dàibiǎo', 'Động từ/Danh từ', 'đại diện; tượng trưng', 'to represent']
        ],
        grammarTitle: 'Dùng 除了……以外，还…… để bổ sung', grammarFormula: '除了 A 以外，还 + B',
        grammarExplanation: 'Cấu trúc này có nghĩa “ngoài A ra, còn có B”, dùng để bổ sung thông tin.',
        grammarExample: ['除了饺子以外，我们还吃鱼。', 'Chúle jiǎozi yǐwài, wǒmen hái chī yú.', 'Ngoài sủi cảo, chúng tôi còn ăn cá.'],
        dialogue: [
          ['你最喜欢哪个中国节日？', 'Nǐ zuì xǐhuan nǎ ge Zhōngguó jiérì?', 'Bạn thích ngày lễ Trung Quốc nào nhất?'],
          ['我喜欢春节，因为家人可以团圆。', 'Wǒ xǐhuan Chūnjié, yīnwèi jiārén kěyǐ tuányuán.', 'Tôi thích Tết Nguyên Đán vì gia đình có thể đoàn tụ.'],
          ['春节的时候常常吃什么？', 'Chūnjié de shíhou chángcháng chī shénme?', 'Vào dịp Tết thường ăn gì?'],
          ['北方很多家庭会吃饺子。', 'Běifāng hěn duō jiātíng huì chī jiǎozi.', 'Nhiều gia đình ở miền Bắc sẽ ăn sủi cảo.']
        ],
        readingTitle: '春节：团圆的日子', readingVi: 'Tết Nguyên Đán: Ngày đoàn viên',
        culture: 'Phong tục đón Tết khác nhau theo vùng miền. Ở miền Bắc Trung Quốc, sủi cảo thường xuất hiện trong bữa ăn đêm giao thừa; nhiều gia đình treo câu đối đỏ và đèn lồng.',
        sentences: [
          ['春节是中国很重要的传统节日。', 'Chūnjié shì Zhōngguó hěn zhòngyào de chuántǒng jiérì.', 'Tết Nguyên Đán là một ngày lễ truyền thống rất quan trọng ở Trung Quốc。'],
          ['很多人回家和家人团圆。', 'Hěn duō rén huí jiā hé jiārén tuányuán.', 'Nhiều người về nhà đoàn tụ với gia đình。'],
          ['有些地方吃饺子，也有地方吃年糕。', 'Yǒuxiē dìfang chī jiǎozi, yě yǒu dìfang chī niángāo.', 'Một số nơi ăn sủi cảo, nơi khác ăn bánh tổ。']
        ],
        question: '春节 là ngày lễ nào?', options: ['Tết Trung Thu', 'Tết Nguyên Đán', 'Tết Đoan Ngọ'], correctIndex: 1,
        explanation: '春节 (Chūnjié) là Tết Nguyên Đán, dịp lễ truyền thống quan trọng của Trung Quốc.'
      })
    ]
  });

  hsk1.description = 'Sơ cấp: chào hỏi, gia đình, ăn uống và giao tiếp hằng ngày.';
  hsk2.description = 'Sơ trung cấp: sinh hoạt, mua sắm, thời gian và đi lại.';
}
