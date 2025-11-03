// api/metadata/[tokenId].js
// 纯Serverless函数 - 无需Node.js环境
export default function handler(request, response) {
    const { tokenId } = request.query;

    // 验证tokenId
    if (!tokenId || isNaN(parseInt(tokenId))) {
        return response.status(400).json({
            error: 'Invalid tokenId',
            message: 'tokenId必须是数字'
        });
    }

    try {
        const metadata = generateMetadata(parseInt(tokenId));

        response.setHeader('Access-Control-Allow-Origin', '*');
        response.setHeader('Cache-Control', 'public, s-maxage=3600');
        response.status(200).json(metadata);

    } catch (error) {
        response.status(500).json({
            error: 'Internal Server Error',
            message: '无法生成元数据'
        });
    }
}

function generateMetadata(tokenId) {
    const seed = tokenId;
    const classes = ["战士", "法师", "弓箭手", "刺客"];
    const backgrounds = ["幽暗森林", "炽热沙漠", "冰封山脉", "古老城堡"];
    const weapons = ["长剑", "法杖", "弓箭", "匕首"];
    const rarities = ["普通", "稀有", "史诗", "传说"];

    const classIndex = seed % classes.length;
    const bgIndex = (seed * 7) % backgrounds.length;
    const weaponIndex = (seed * 11) % weapons.length;
    const rarityIndex = Math.min(Math.floor((seed % 100) / 25), 3);

    const classType = classes[classIndex];
    const background = backgrounds[bgIndex];
    const weapon = weapons[weaponIndex];
    const rarity = rarities[rarityIndex];

    // 基于稀有度的属性
    const statRanges = {
        "普通": { min: 50, max: 70, color: "6B7280" },
        "稀有": { min: 65, max: 80, color: "3B82F6" },
        "史诗": { min: 75, max: 90, color: "8B5CF6" },
        "传说": { min: 85, max: 100, color: "F59E0B" }
    };

    const range = statRanges[rarity];
    const statRange = range.max - range.min;

    const strength = range.min + (seed * 3) % statRange;
    const agility = range.min + (seed * 5) % statRange;
    const intelligence = range.min + (seed * 7) % statRange;
    const level = (seed % 20) + 1;
    const power = Math.floor((strength + agility + intelligence) / 3);

    return {
        name: `加密冒险家 #${tokenId}`,
        description: `一位${rarity}级别的${classType}，手持${weapon}，在${background}中冒险。`,
        image: `https://placehold.co/600x400/${range.color}/white?text=${encodeURIComponent(classType)}+%23${tokenId}`,
        external_url: "https://web3-learning.org",
        attributes: [
            { trait_type: "职业", value: classType },
            { trait_type: "稀有度", value: rarity },
            { trait_type: "等级", value: level, display_type: "number" },
            { trait_type: "力量", value: strength, display_type: "number" },
            { trait_type: "敏捷", value: agility, display_type: "number" },
            { trait_type: "智力", value: intelligence, display_type: "number" },
            { trait_type: "战斗力", value: power, display_type: "number" },
            { trait_type: "武器", value: weapon },
            { trait_type: "背景", value: background }
        ],
        background_color: range.color
    };
}
