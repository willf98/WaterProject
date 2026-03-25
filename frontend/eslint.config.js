import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import prettier from 'eslint-config-prettier'
import eslintConfigPrettier from 'eslint-config-prettier'

export default tseslint.Config([
  { ignores: ['dist'] },
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      js.configs.recommended,
      tseslint.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
      eslintConfigPrettier,
    ],
    plugins: {
      'react-hooks' : reactHooks,
      'react-refresh': reactRefresh,
      'prettier' : prettier,
    },
    rules: {
      ...reactHooks.configs.reccomended.rules,
      'react-refresh/only-export-compnoents': [
        'warn' ,
        { allowConstantExport: true },
      ],
      'prettier/prettier': 'error',
    },
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
    },
  },
])
