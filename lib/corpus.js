const fs = require('fs');
const path = require('path');

/**
 * 读取语料库文件
 * @param {string} filePath - 语料库路径（相对项目根目录）
 * @returns {Object} 语料库对象
 */
function loadCorpus(filePath) {
    const fullPath = path.resolve(__dirname, '../', filePath);
    try {
        const data = fs.readFileSync(fullPath, 'utf-8');
        return JSON.parse(data);
    } catch (error) {
        console.error('读取语料库失败：', error.message);
        return {};
    }
}

/**
 * 保存语料库文件（可选扩展功能）
 * @param {string} filePath - 保存路径
 * @param {Object} corpus - 语料库对象
 */
function saveCorpus(filePath, corpus) {
    const fullPath = path.resolve(__dirname, '../', filePath);
    try {
        const data = JSON.stringify(corpus, null, 2);
        fs.writeFileSync(fullPath, data, 'utf-8');
        console.log('语料库保存成功');
    } catch (error) {
        console.error('保存语料库失败：', error.message);
    }
}

module.exports = {
    loadCorpus,
    saveCorpus
};
