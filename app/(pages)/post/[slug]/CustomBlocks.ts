import { ComponentType } from 'react'; 
import { DOMNode } from 'html-react-parser';
import ScrollLinks from './customs/ScrollLinks';
import TestBlock from './customs/TestBlock';

export const customBlocks = {
    ScrollLinks: {
        component: ScrollLinks,
        typeProps: { h3IdAll: [] },
        propsGenerator: (children: DOMNode[]) => {
            /**
             * h3タグのid属性は、microCMSのリッチエディタ内で使用する見出しタグ（h1～h5）における自動採番の機能（テキストをハッシュ化した文字列がidとなる仕組み）を活用
             */
            const h3All = children.filter(child => child.type === 'tag' && child.name === 'h3');
            const h3IdAll = h3All.map(child => (child.type === 'tag' && child.attribs.id) ? child.attribs.id : '');

            return { h3IdAll };
        }
    },
    TestBlock: {
        component: TestBlock,
        typeProps: {},
        propsGenerator: (children: DOMNode[]) => {
            return;
        }
    },
    // カスタムブロック追加分
} as const;

export type CustomBlocksType = typeof customBlocks;
type PropsGeneratorTypeMapping = {
    [K in keyof typeof customBlocks]: (children: DOMNode[]) => ReturnType<typeof customBlocks[K]['propsGenerator']>;
};
type CustomComponentsType = {
    [K in keyof PropsGeneratorTypeMapping]: ComponentType<ReturnType<PropsGeneratorTypeMapping[K]>>;
};
type CustomBlockPropsType = {
    [K in keyof PropsGeneratorTypeMapping]: PropsGeneratorTypeMapping[K];
};

let customComponents: Partial<CustomComponentsType> = {};
let customBlockProps: Partial<CustomBlockPropsType> = {};
export const defaultBlockProps: Record<string, any> = {};

for (const blockName in customBlocks) {
    const block = customBlocks[blockName as keyof CustomBlocksType];
    customComponents = { ...customComponents, [blockName]: block.component };
    customBlockProps = { ...customBlockProps, [blockName]: block.propsGenerator };
    defaultBlockProps[blockName] = block.typeProps;
}

const finalCustomComponents = customComponents as CustomComponentsType;
const finalCustomBlockProps = customBlockProps as CustomBlockPropsType;
export { finalCustomComponents as customComponents, finalCustomBlockProps as customBlockProps };
