const { generate } = require('./lib/generator.js');
const { createRandomPicker } = require('./lib/random.js');
const { loadCorpus } = require('./lib/corpus.js');

// 使用对象包装，确保引用一致性
const data = {
    article: [],
    title: ''
};

/**
 * 核心处理函数：加载语料库并生成文章
 */
function handle() {
    // 1. 加载语料库
    const corpus = loadCorpus('corpus/data.json');
    if (Object.keys(corpus).length === 0) {
        console.error('无法加载语料库');
        return;
    }

    try {
        // 2. 随机生成标题
        data.title = createRandomPicker(corpus.title)();

        // 3. 生成文章内容（标题作为第一个元素）
        data.article = [data.title, ...generate(data.title, { corpus })];
        
        console.log('文章生成成功！标题：', data.title);
    } catch (error) {
        console.error('生成文章时出错：', error.message);
        data.article = ['生成失败', '请检查语料库格式是否正确'];
        data.title = '生成失败';
    }
}

module.exports = {
    data,
    handle
};
