module.exports = {
  root: true,
  env: {
    node: true,
    browser: true,
    es6: true
  },
  extends: [
    'plugin:vue/essential',
    '@vue/standard'
  ],
  parserOptions: {
    parser: '@babel/eslint-parser',
    ecmaVersion: 2020,
    sourceType: 'module'
  },
  rules: {
    'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
    'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off',

    // ====== 性能优化：关闭耗时的规则 ======
    'space-before-function-paren': 'off', // 关闭空格检查（性能消耗大）

    // ====== 关闭其他可能耗时的规则 ======
    'vue/max-attributes-per-line': 'off',
    'vue/html-indent': 'off',
    'vue/html-self-closing': 'off',
    'vue/require-default-prop': 'off',
    'vue/singleline-html-element-content-newline': 'off',
    'vue/multiline-html-element-content-newline': 'off',

    // ====== 基本规则保持不变 ======
    semi: ['error', 'never'],
    quotes: ['error', 'single'],
    'comma-dangle': ['error', 'never'],
    indent: 'off' // 关闭缩进检查，由格式化器处理
  }
}
