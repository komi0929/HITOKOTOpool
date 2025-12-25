export type AppData = {
    id: string;
    title: string;
    description: string;
    category: 'SaaS' | 'AI' | 'Design' | 'Game' | 'Other';
    techStack: string[];
    link?: string;
};

export const SAMPLE_APPS: AppData[] = [
    {
        id: 'app1',
        title: 'Contract AI',
        description: 'AIが契約書を自動生成・レビューするSaaS。法務の時間を90%削減します。',
        category: 'SaaS',
        techStack: ['Next.js', 'OpenAI API', 'Stripe'],
    },
    {
        id: 'app2',
        title: 'Deep Ocean Portfolio',
        description: '物理演算を用いた没入型ポートフォリオサイト。ユーザーのアイデアが泡として浮かびます。',
        category: 'Design',
        techStack: ['Matter.js', 'React', 'Tailwind'],
    },
    {
        id: 'app3',
        title: 'Recipe Gacha',
        description: '冷蔵庫の余り物を入力すると、AIがレシピを提案してくれるガチャアプリ。',
        category: 'AI',
        techStack: ['GPT-4', 'Flutter', 'Firebase'],
    },
    {
        id: 'app4',
        title: 'Dungeon Manager',
        description: 'ダンジョン経営シミュレーションゲーム。冒険者を誘き寄せろ。',
        category: 'Game',
        techStack: ['Unity', 'C#'],
    },
    {
        id: 'app5',
        title: 'Voice Notes',
        description: '音声入力でメモを取り、AIが要約・タスク化してくれるツール。',
        category: 'AI',
        techStack: ['Whisper', 'React Native'],
    },
    {
        id: 'app6',
        title: 'Color Palette Gen',
        description: '画像から美しいカラーパレットを抽出・生成するデザイナー向けツール。',
        category: 'Design',
        techStack: ['Svelte', 'WASM'],
    },
    {
        id: 'app7',
        title: 'Inventory Ops',
        description: 'ECサイト向けの在庫管理・発注自動化システム。',
        category: 'SaaS',
        techStack: ['Vue.js', 'AWS'],
    },
    {
        id: 'app8',
        title: 'Pixel Editor',
        description: 'ブラウザで動作するドット絵エディタ。そのままNFT化も可能。',
        category: 'Design',
        techStack: ['Canvas API', 'Web3.js'],
    }
];

export const CATEGORY_COLORS: Record<string, string> = {
    SaaS: 'rgba(56, 189, 248, 0.3)', // Sky blue
    AI: 'rgba(168, 85, 247, 0.3)',   // Purple
    Design: 'rgba(236, 72, 153, 0.3)', // Pink
    Game: 'rgba(34, 197, 94, 0.3)',    // Green
    Other: 'rgba(148, 163, 184, 0.3)' // Slate
};
