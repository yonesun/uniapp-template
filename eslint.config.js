import uniHelper from '@uni-helper/eslint-config'

export default uniHelper()
module.exports = {
    rules: {
        // 关闭此规则
        'import/newline-after-import': 'warn',
        // 或改为警告（warn）而不是错误（error）
        // 'import/newline-after-import': 'warn',
    }
}