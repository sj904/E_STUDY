const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(express.static('public'));

const DATA_DIR = path.join(__dirname, 'data');
const WORDS_FILE = path.join(DATA_DIR, 'words.json');
const EASY_WRONG_FILE = path.join(DATA_DIR, 'easy_wrong.json');
const HARD_TO_REMEMBER_FILE = path.join(DATA_DIR, 'hard_to_remember.json');

function initDataDir() {
    if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    
    if (!fs.existsSync(WORDS_FILE)) {
        const defaultWords = [
            {
                id: 1,
                word: 'abandon',
                pronunciation: '/əˈbændən/',
                meanings: [
                    {
                        pos: 'v.',
                        definitions: [
                            '放弃，抛弃',
                            '遗弃，离弃',
                            '放纵，沉湎于',
                            '放弃（信念、信仰）'
                        ],
                        examples: [
                            'He abandoned his car in the snowstorm. 他在暴风雪中遗弃了他的汽车。',
                            'She abandoned herself to grief after hearing the bad news. 听到坏消息后，她沉浸在悲痛之中。'
                        ]
                    },
                    {
                        pos: 'n.',
                        definitions: [
                            '放任，狂热',
                            '尽情，无拘无束'
                        ],
                        examples: [
                            'He spent money with abandon on his vacation. 他在度假时尽情挥霍金钱。',
                            'They danced with wild abandon at the party. 他们在派对上疯狂地跳舞。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'desert', meaning: '遗弃，抛弃' },
                    { word: 'forsake', meaning: '放弃，背弃' },
                    { word: 'quit', meaning: '离开，放弃' }
                ],
                nearSynonyms: [
                    { word: 'leave', meaning: '离开' },
                    { word: 'discard', meaning: '丢弃' },
                    { word: 'relinquish', meaning: '放弃' }
                ],
                phrases: [
                    { phrase: 'abandon oneself to', meaning: '沉湎于，纵情于' },
                    { phrase: 'with abandon', meaning: '尽情地，无拘无束地' },
                    { phrase: 'abandon ship', meaning: '弃船（比喻放弃事业）' }
                ]
            },
            {
                id: 2,
                word: 'ability',
                pronunciation: '/əˈbɪləti/',
                meanings: [
                    {
                        pos: 'n.',
                        definitions: [
                            '能力，才能',
                            '本领，才智',
                            '技能，才干',
                            '（法律上的）资格，权限'
                        ],
                        examples: [
                            'She has the ability to solve complex problems quickly. 她有能力快速解决复杂问题。',
                            'The job requires special abilities in computer programming. 这份工作需要计算机编程方面的特殊技能。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'capability', meaning: '能力，才能' },
                    { word: 'capacity', meaning: '能力，容量' },
                    { word: 'skill', meaning: '技能，技巧' }
                ],
                nearSynonyms: [
                    { word: 'talent', meaning: '天赋，才能' },
                    { word: 'gift', meaning: '天赋，礼物' },
                    { word: 'competence', meaning: '能力，胜任' }
                ],
                phrases: [
                    { phrase: 'to the best of one\'s ability', meaning: '尽某人最大努力' },
                    { phrase: 'have the ability to do', meaning: '有能力做某事' },
                    { phrase: 'reading ability', meaning: '阅读能力' }
                ]
            },
            {
                id: 3,
                word: 'absorb',
                pronunciation: '/əbˈsɔːrb/',
                meanings: [
                    {
                        pos: 'v.',
                        definitions: [
                            '吸收（液体、气体等）',
                            '理解，掌握（知识）',
                            '吸引（注意），使全神贯注',
                            '吞并，兼并',
                            '承受（冲击、成本等）'
                        ],
                        examples: [
                            'Plants absorb water from the soil through their roots. 植物通过根部从土壤中吸收水分。',
                            'She was so absorbed in her book that she didn\'t hear the phone ring. 她全神贯注地看书，连电话铃响都没听见。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'soak up', meaning: '吸收' },
                    { word: 'take in', meaning: '吸收，理解' },
                    { word: 'assimilate', meaning: '吸收，同化' }
                ],
                nearSynonyms: [
                    { word: 'engross', meaning: '使全神贯注' },
                    { word: 'immerse', meaning: '沉浸于' },
                    { word: 'consume', meaning: '消耗，消费' }
                ],
                phrases: [
                    { phrase: 'be absorbed in', meaning: '全神贯注于' },
                    { phrase: 'absorb the cost', meaning: '承担费用' },
                    { phrase: 'absorb knowledge', meaning: '吸收知识' }
                ]
            },
            {
                id: 4,
                word: 'accomplish',
                pronunciation: '/əˈkɑːmplɪʃ/',
                meanings: [
                    {
                        pos: 'v.',
                        definitions: [
                            '完成，实现',
                            '达到，做到',
                            '走完（路程）',
                            '使完美，使有造诣'
                        ],
                        examples: [
                            'We accomplished our goal of raising $10,000 for charity. 我们完成了为慈善筹集1万美元的目标。',
                            'She accomplished the difficult task in just one week. 她仅用一周就完成了这项艰巨的任务。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'achieve', meaning: '实现，达到' },
                    { word: 'complete', meaning: '完成' },
                    { word: 'fulfill', meaning: '实现，履行' }
                ],
                nearSynonyms: [
                    { word: 'attain', meaning: '达到，获得' },
                    { word: 'realize', meaning: '实现，意识到' },
                    { word: 'execute', meaning: '执行，完成' }
                ],
                phrases: [
                    { phrase: 'accomplish a goal', meaning: '实现目标' },
                    { phrase: 'accomplish a task', meaning: '完成任务' },
                    { phrase: 'accomplish nothing', meaning: '一事无成' }
                ]
            },
            {
                id: 5,
                word: 'accurate',
                pronunciation: '/ˈækjərət/',
                meanings: [
                    {
                        pos: 'adj.',
                        definitions: [
                            '准确的，精确的',
                            '正确的，无误的',
                            '精密的，精准的'
                        ],
                        examples: [
                            'The weather forecast was accurate - it rained exactly as predicted. 天气预报很准确——正如预测的那样下雨了。',
                            'She gave an accurate description of the suspect to the police. 她向警方准确描述了嫌疑犯的特征。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'precise', meaning: '精确的' },
                    { word: 'exact', meaning: '准确的，确切的' },
                    { word: 'correct', meaning: '正确的' }
                ],
                nearSynonyms: [
                    { word: 'perfect', meaning: '完美的' },
                    { word: 'true', meaning: '真实的' },
                    { word: 'reliable', meaning: '可靠的' }
                ],
                phrases: [
                    { phrase: 'be accurate in', meaning: '在...方面准确' },
                    { phrase: 'accurate information', meaning: '准确信息' },
                    { phrase: 'to be accurate', meaning: '准确地说' }
                ]
            },
            {
                id: 6,
                word: 'achieve',
                pronunciation: '/əˈtʃiːv/',
                meanings: [
                    {
                        pos: 'v.',
                        definitions: [
                            '达到，实现',
                            '完成，成功',
                            '获得，赢得',
                            '通过努力达到'
                        ],
                        examples: [
                            'She achieved her dream of becoming a doctor after years of hard work. 经过多年努力，她实现了当医生的梦想。',
                            'The team achieved victory in the final seconds of the game. 球队在比赛的最后几秒钟取得了胜利。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'accomplish', meaning: '完成，实现' },
                    { word: 'attain', meaning: '达到，获得' },
                    { word: 'reach', meaning: '达到，到达' }
                ],
                nearSynonyms: [
                    { word: 'gain', meaning: '获得' },
                    { word: 'obtain', meaning: '获得' },
                    { word: 'secure', meaning: '获得，确保' }
                ],
                phrases: [
                    { phrase: 'achieve success', meaning: '取得成功' },
                    { phrase: 'achieve one\'s goal', meaning: '实现目标' },
                    { phrase: 'achieve nothing', meaning: '一无所获' }
                ]
            },
            {
                id: 7,
                word: 'adequate',
                pronunciation: '/ˈædɪkwət/',
                meanings: [
                    {
                        pos: 'adj.',
                        definitions: [
                            '充足的，足够的',
                            '适当的，胜任的',
                            '勉强够的，差强人意的'
                        ],
                        examples: [
                            'We have adequate supplies to last through the winter. 我们有足够的物资度过冬天。',
                            'Her performance was adequate but not outstanding. 她的表现尚可，但不算出色。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'sufficient', meaning: '足够的' },
                    { word: 'enough', meaning: '足够的' },
                    { word: 'ample', meaning: '充足的' }
                ],
                nearSynonyms: [
                    { word: 'satisfactory', meaning: '令人满意的' },
                    { word: 'acceptable', meaning: '可接受的' },
                    { word: 'competent', meaning: '有能力的' }
                ],
                phrases: [
                    { phrase: 'be adequate for', meaning: '对...足够' },
                    { phrase: 'adequate preparation', meaning: '充分准备' },
                    { phrase: 'barely adequate', meaning: '勉强够用' }
                ]
            },
            {
                id: 8,
                word: 'adjust',
                pronunciation: '/əˈdʒʌst/',
                meanings: [
                    {
                        pos: 'v.',
                        definitions: [
                            '调整，调节',
                            '适应，习惯',
                            '校正，校准',
                            '整理，安排',
                            '解决（纠纷）'
                        ],
                        examples: [
                            'You need to adjust the camera focus to get a clear picture. 你需要调整相机焦距以获得清晰的照片。',
                            'It took her a few months to adjust to living in a foreign country. 她花了几个月时间才适应在国外的生活。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'adapt', meaning: '适应，改编' },
                    { word: 'modify', meaning: '修改，调整' },
                    { word: 'regulate', meaning: '调节，控制' }
                ],
                nearSynonyms: [
                    { word: 'alter', meaning: '改变' },
                    { word: 'change', meaning: '改变' },
                    { word: 'tune', meaning: '调整，调音' }
                ],
                phrases: [
                    { phrase: 'adjust to', meaning: '适应' },
                    { phrase: 'adjust oneself to', meaning: '使自己适应' },
                    { phrase: 'make adjustments', meaning: '做出调整' }
                ]
            },
            {
                id: 9,
                word: 'advance',
                pronunciation: '/ədˈvæns/',
                meanings: [
                    {
                        pos: 'v.',
                        definitions: [
                            '前进，推进',
                            '进步，进展',
                            '提前，提早',
                            '预付，垫付',
                            '提出（建议等）'
                        ],
                        examples: [
                            'The army advanced slowly toward the enemy\'s position. 军队缓慢地向敌军阵地推进。',
                            'Technology has advanced rapidly in the past decade. 技术在过去十年中进步迅速。'
                        ]
                    },
                    {
                        pos: 'n.',
                        definitions: [
                            '前进，进展',
                            '进步，改进',
                            '预付款项',
                            '（价格）上涨',
                            '友好表示'
                        ],
                        examples: [
                            'Scientists have made significant advances in cancer research. 科学家在癌症研究方面取得了重大进展。',
                            'The company asked for an advance of $50,000 to cover initial costs. 公司要求预付5万美元以支付初始费用。'
                        ]
                    },
                    {
                        pos: 'adj.',
                        definitions: [
                            '预先的，提前的',
                            '先行的，先遣的'
                        ],
                        examples: [
                            'Please give us advance notice if you need to cancel. 如果你需要取消，请提前通知我们。',
                            'The advance team arrived at the venue three hours before the event. 先遣队在活动前三小时到达会场。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'progress', meaning: '进步，前进' },
                    { word: 'proceed', meaning: '继续进行' },
                    { word: 'forward', meaning: '前进' }
                ],
                nearSynonyms: [
                    { word: 'develop', meaning: '发展' },
                    { word: 'improve', meaning: '改进' },
                    { word: 'promote', meaning: '促进' }
                ],
                phrases: [
                    { phrase: 'in advance', meaning: '提前' },
                    { phrase: 'make advances', meaning: '取得进展' },
                    { phrase: 'advance payment', meaning: '预付款' },
                    { phrase: 'advance notice', meaning: '提前通知' }
                ]
            },
            {
                id: 10,
                word: 'advantage',
                pronunciation: '/ədˈvæntɪdʒ/',
                meanings: [
                    {
                        pos: 'n.',
                        definitions: [
                            '优势，有利条件',
                            '好处，利益',
                            '优点，长处',
                            '（网球中的）局末平分后领先的一分'
                        ],
                        examples: [
                            'His height gives him a clear advantage over other basketball players. 他的身高使他比其他篮球运动员有明显优势。',
                            'One advantage of living in the city is having easy access to public transportation. 住在城市的一个好处是交通便利。'
                        ]
                    },
                    {
                        pos: 'v.',
                        definitions: [
                            '有利于，有助于',
                            '使处于有利地位',
                            '利用'
                        ],
                        examples: [
                            'The new tax policy advantages small businesses. 新的税收政策有利于小企业。',
                            'She tried to advantage herself by taking credit for the team\'s work. 她试图把团队工作的功劳归于自己以谋取利益。'
                        ]
                    }
                ],
                synonyms: [
                    { word: 'benefit', meaning: '好处，利益' },
                    { word: 'edge', meaning: '优势' },
                    { word: 'merit', meaning: '优点，价值' }
                ],
                nearSynonyms: [
                    { word: 'strength', meaning: '优势，力量' },
                    { word: 'plus', meaning: '优点，好处' },
                    { word: 'virtue', meaning: '优点，美德' }
                ],
                phrases: [
                    { phrase: 'take advantage of', meaning: '利用' },
                    { phrase: 'have an advantage over', meaning: '比...有优势' },
                    { phrase: 'to one\'s advantage', meaning: '对某人有利' },
                    { phrase: 'give someone an advantage', meaning: '给某人优势' }
                ]
            }
        ];
        fs.writeFileSync(WORDS_FILE, JSON.stringify(defaultWords, null, 2));
    }
    
    if (!fs.existsSync(EASY_WRONG_FILE)) {
        fs.writeFileSync(EASY_WRONG_FILE, JSON.stringify([], null, 2));
    }
    
    if (!fs.existsSync(HARD_TO_REMEMBER_FILE)) {
        fs.writeFileSync(HARD_TO_REMEMBER_FILE, JSON.stringify([], null, 2));
    }
}

initDataDir();

function readJsonFile(filePath) {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data);
}

function writeJsonFile(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

app.get('/api/words', (req, res) => {
    try {
        const words = readJsonFile(WORDS_FILE);
        res.json(words);
    } catch (error) {
        res.status(500).json({ error: '获取单词列表失败' });
    }
});

app.get('/api/words/random', (req, res) => {
    try {
        const words = readJsonFile(WORDS_FILE);
        if (words.length === 0) {
            return res.status(404).json({ error: '没有可用的单词' });
        }
        const randomIndex = Math.floor(Math.random() * words.length);
        res.json(words[randomIndex]);
    } catch (error) {
        res.status(500).json({ error: '获取随机单词失败' });
    }
});

app.get('/api/easy-wrong', (req, res) => {
    try {
        const words = readJsonFile(EASY_WRONG_FILE);
        res.json(words);
    } catch (error) {
        res.status(500).json({ error: '获取易错词库失败' });
    }
});

app.get('/api/easy-wrong/random', (req, res) => {
    try {
        const words = readJsonFile(EASY_WRONG_FILE);
        if (words.length === 0) {
            return res.status(404).json({ error: '易错词库为空' });
        }
        const randomIndex = Math.floor(Math.random() * words.length);
        res.json(words[randomIndex]);
    } catch (error) {
        res.status(500).json({ error: '获取易错单词失败' });
    }
});

app.post('/api/easy-wrong', (req, res) => {
    try {
        const { word } = req.body;
        if (!word) {
            return res.status(400).json({ error: '缺少单词数据' });
        }
        
        const easyWrong = readJsonFile(EASY_WRONG_FILE);
        const exists = easyWrong.some(w => w.id === word.id);
        
        if (!exists) {
            easyWrong.push(word);
            writeJsonFile(EASY_WRONG_FILE, easyWrong);
        }
        
        res.json({ success: true, message: exists ? '单词已存在于易错词库' : '已添加到易错词库' });
    } catch (error) {
        res.status(500).json({ error: '添加到易错词库失败' });
    }
});

app.delete('/api/easy-wrong/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const easyWrong = readJsonFile(EASY_WRONG_FILE);
        const newList = easyWrong.filter(w => w.id !== id);
        
        if (newList.length === easyWrong.length) {
            return res.status(404).json({ error: '单词不存在' });
        }
        
        writeJsonFile(EASY_WRONG_FILE, newList);
        res.json({ success: true, message: '已从易错词库移除' });
    } catch (error) {
        res.status(500).json({ error: '移除单词失败' });
    }
});

app.get('/api/hard-to-remember', (req, res) => {
    try {
        const words = readJsonFile(HARD_TO_REMEMBER_FILE);
        res.json(words);
    } catch (error) {
        res.status(500).json({ error: '获取难记忆词库失败' });
    }
});

app.get('/api/hard-to-remember/random', (req, res) => {
    try {
        const words = readJsonFile(HARD_TO_REMEMBER_FILE);
        if (words.length === 0) {
            return res.status(404).json({ error: '难记忆词库为空' });
        }
        const randomIndex = Math.floor(Math.random() * words.length);
        res.json(words[randomIndex]);
    } catch (error) {
        res.status(500).json({ error: '获取难记忆单词失败' });
    }
});

app.post('/api/hard-to-remember', (req, res) => {
    try {
        const { word } = req.body;
        if (!word) {
            return res.status(400).json({ error: '缺少单词数据' });
        }
        
        const hardToRemember = readJsonFile(HARD_TO_REMEMBER_FILE);
        const exists = hardToRemember.some(w => w.id === word.id);
        
        if (!exists) {
            hardToRemember.push(word);
            writeJsonFile(HARD_TO_REMEMBER_FILE, hardToRemember);
        }
        
        res.json({ success: true, message: exists ? '单词已存在于难记忆词库' : '已添加到难记忆词库' });
    } catch (error) {
        res.status(500).json({ error: '添加到难记忆词库失败' });
    }
});

app.delete('/api/hard-to-remember/:id', (req, res) => {
    try {
        const id = parseInt(req.params.id);
        const hardToRemember = readJsonFile(HARD_TO_REMEMBER_FILE);
        const newList = hardToRemember.filter(w => w.id !== id);
        
        if (newList.length === hardToRemember.length) {
            return res.status(404).json({ error: '单词不存在' });
        }
        
        writeJsonFile(HARD_TO_REMEMBER_FILE, newList);
        res.json({ success: true, message: '已从难记忆词库移除' });
    } catch (error) {
        res.status(500).json({ error: '移除单词失败' });
    }
});

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
    console.log(`英语学习工具已启动: http://localhost:${PORT}`);
});
