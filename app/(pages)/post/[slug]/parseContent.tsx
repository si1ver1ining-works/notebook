import React from 'react';
import parse, { HTMLReactParserOptions, domToReact, DOMNode } from 'html-react-parser';
import { CustomBlocksType, customComponents, customBlockProps, defaultBlockProps } from './CustomBlocks';

const convertShortcodeToHtml = (content: string) => {
    return content
        .replace(/<p>\[(\w+)(\s\w+)?\]<\/p>/g, (match, code, option) => `<div class="${code}${option ? ` ${option.trim()}` : ''}">`) // 開始ショートコードからdiv要素の開始タグへ変換
        .replace(/<p>\[\/(\w+)\]<\/p>/g, '</div>') // 終了ショートコードからdiv要素の終了タグへ変換
        .replace(/<p>\[(\w+)(\s\w+)? \/]<\/p>/g, (match, code, option) => `<div class="${code}${option ? ` ${option.trim()}` : ''}"></div>`); // シングルショートコードから空div要素へ変換
};

const parseContent = (content: string) => {
    const contentHtml = convertShortcodeToHtml(content);
    const options: HTMLReactParserOptions = {
        replace: (node: DOMNode) => {
            if (node.type !== 'tag' || !node.attribs?.class) return;

            const classNameAll = node.attribs.class.split(' ');
            if (!classNameAll.includes('customBlock')) return;

            let CustomBlock;
            const blockName = classNameAll[0];
            if (blockName in customComponents) {
                CustomBlock = customComponents[blockName as keyof CustomBlocksType];
            }
            if (!CustomBlock) return;

            const children = (node.children || []).filter(child => child.type === 'tag').map(child => child as DOMNode);
            const propsGenerator = customBlockProps[blockName as keyof CustomBlocksType];
            const props = propsGenerator ? propsGenerator(children) : defaultBlockProps[blockName as keyof CustomBlocksType];

            return (
                <>
                    <CustomBlock {...props} />
                    {domToReact(children as DOMNode[], options)}
                </>
            );
        }
    };

    return parse(contentHtml, options);
};

export default parseContent;
