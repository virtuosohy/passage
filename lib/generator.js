const { randomInt, createRandomPicker } = require('./random.js');

/**
 * 替换句子中的占位符
 * @param {Function} pick - 随机选择函数
 * @param {Object} replacer - 替换规则（键为占位符名，值为替换内容或函数）
 * @returns {string} 替换后的句子
 */
function sentence(pick, replacer) {
    let res = pick();
    // 遍历替换规则，替换所有占位符
    for (let key in replacer) {
        res = res.replace(
            new RegExp(`{{${key}}}`, 'g'),
            typeof replacer[key] === 'function' ? replacer[key]() : replacer[key]
        );
    }
    return res;
}

/**
 * 生成文章内容
 * @param {string} title - 文章标题（用于占位符替换）
 * @param {Object} options - 配置项
 * @param {Object} options.corpus - 语料库对象
 * @param {number} [options.min=1000] - 文章最小长度
 * @param {number} [options.max=2000] - 文章最大长度
 * @returns {Array} 文章段落数组
 */
function generate(title, { corpus, min = 1000, max = 2000 }) {
    const articleLength = randomInt(min, max);
    // 解构语料库中的句子类型
    const { famous, bosh_before, bosh, conclude, said } = corpus;
    // 为每种句子类型创建随机选择器
    const [pickFamous, pickBoshBefore, pickBosh, pickConclude, pickSaid] =
        [famous, bosh_before, bosh, conclude, said].map(createRandomPicker);

    const article = [];
    let totalLength = 0;

    // 循环生成段落，直到达到目标长度
    while (totalLength < articleLength) {
        let section = '';
        const sectionLength = randomInt(100, 500);

        // 生成单个段落内容
        while (section.length < sectionLength) {
            const n = randomInt(0, 100);
            if (n < 20) {
                // 20%概率插入名人名言
                section += sentence(pickFamous, { said: pickSaid, conclude: pickConclude });
            } else if (n < 50) {
                // 30%概率插入前置废话+普通废话
                section += sentence(pickBoshBefore, { title }) + sentence(pickBosh, { title });
            } else {
                // 50%概率插入普通废话
                section += sentence(pickBosh, { title });
            }
        }

        totalLength += section.length;
        article.push(section);
    }

    return article;
}

module.exports = {
    generate,
    sentence
};
