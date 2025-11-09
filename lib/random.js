/**
 * 生成min到max之间的随机整数（包含min和max）
 * @param {number} min - 最小值
 * @param {number} max - 最大值
 * @returns {number} 随机整数
 */
function randomInt(min, max) {
    const n = Math.random();
    return Math.floor(min * (1 - n) + max * n);
}

/**
 * 创建随机选择器（保证连续两次选择不同元素）
 * @param {Array} arr - 待选择的数组
 * @returns {Function} 随机选择函数
 */
function createRandomPicker(arr) {
    // 复制数组，避免修改原数组
    arr = [...arr];

    function randomPick() {
        const len = arr.length - 1;
        const index = randomInt(0, len);
        // 交换选中元素与最后一位，保证下次不重复
        [arr[index], arr[len]] = [arr[len], arr[index]];
        return arr[index];
    }

    // 首次调用丢弃，避免初始必选最后一位
    randomPick();
    return randomPick;
}

module.exports = {
    randomInt,
    createRandomPicker
};
