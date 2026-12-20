import fs from 'node:fs';
import path from 'node:path';
import { visit } from 'unist-util-visit';

// <include-html src="./path/to/file.html" /> 또는 <include-html src="..." ></include-html>
const INCLUDE_RE = /<include-html\s+[^>]*src=["']([^"']+)["'][^>]*(?:\/>|><\/include-html>|>)/i;

export default function remarkIncludeHtml() {
	return (tree, file) => {
		const currentFilePath = file?.history?.[0] || file?.path;
		const currentDir = currentFilePath ? path.dirname(currentFilePath) : process.cwd();

		visit(tree, ['html', 'raw'], (node) => {
			if (!node.value) return;

			const match = node.value.match(INCLUDE_RE);
			if (!match) return;

			const src = match[1];
			// 상대 경로(./ 또는 ../)는 현재 md 파일 기준, 그 외는 프로젝트 루트 기준
			const resolvedPath = src.startsWith('.')
				? path.resolve(currentDir, src)
				: path.resolve(process.cwd(), src.startsWith('/') ? src.slice(1) : src);

			if (fs.existsSync(resolvedPath)) {
				try {
					const content = fs.readFileSync(resolvedPath, 'utf-8');
					node.value = content;
				} catch (err) {
					console.error(`[remark-include-html] 파일 읽기 실패: ${resolvedPath}`, err);
					node.value = `<!-- include-html error: ${src} 파일을 읽을 수 없습니다. -->`;
				}
			} else {
				console.warn(`[remark-include-html] 파일을 찾을 수 없습니다: ${resolvedPath} (참조 위치: ${currentFilePath})`);
				node.value = `<!-- include-html error: ${src} 파일을 찾을 수 없습니다 (${resolvedPath}). -->`;
			}
		});
	};
}
