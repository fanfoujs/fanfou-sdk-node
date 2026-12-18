const xoConfig = [
	{
		files: ['**/*.ts'],
		languageOptions: {
			parserOptions: {
				projectService: {
					// eslint-disable-next-line camelcase
					EXPERIMENTAL_backend: 'tsgo',
				},
			},
		},
	},
	{
		prettier: true,
		rules: {
			'@typescript-eslint/strict-boolean-expressions': 'off',
			'node-test/no-import-test-files': 'off',
			'sort-imports': [
				'error',
				{
					ignoreCase: false,
					ignoreDeclarationSort: true,
					ignoreMemberSort: false,
					memberSyntaxSortOrder: ['none', 'all', 'multiple', 'single'],
					allowSeparatedGroups: false,
				},
			],
			'import-x/order': [
				'error',
				{
					groups: ['builtin', 'external', 'parent', 'sibling', 'index'],
					alphabetize: {
						order: 'asc',
						caseInsensitive: true,
					},
					warnOnUnassignedImports: true,
					'newlines-between': 'never',
				},
			],
		},
	},
];

export default xoConfig;
