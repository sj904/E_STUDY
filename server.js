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
                            {
                                text: '放弃，抛弃',
                                example: 'He abandoned his car in the snowstorm. 他在暴风雪中遗弃了他的汽车。'
                            },
                            {
                                text: '遗弃，离弃',
                                example: 'The sailors abandoned the sinking ship. 水手们放弃了正在下沉的船。'
                            },
                            {
                                text: '放纵，沉湎于',
                                example: 'She abandoned herself to grief after hearing the bad news. 听到坏消息后，她沉浸在悲痛之中。'
                            },
                            {
                                text: '放弃（信念、信仰）',
                                example: 'He abandoned his religious beliefs later in life. 他晚年放弃了自己的宗教信仰。'
                            }
                        ]
                    },
                    {
                        pos: 'n.',
                        definitions: [
                            {
                                text: '放任，狂热',
                                example: 'They danced with wild abandon at the party. 他们在派对上尽情地跳舞。'
                            },
                            {
                                text: '尽情，无拘无束',
                                example: 'The children played with complete abandon in the park. 孩子们在公园里无拘无束地玩耍。'
                            }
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
                            {
                                text: '能力，才能',
                                example: 'She has the ability to solve complex problems. 她有解决复杂问题的能力。'
                            },
                            {
                                text: '本领，才智',
                                example: 'His ability in mathematics is outstanding. 他在数学方面的能力非常出色。'
                            },
                            {
                                text: '技能，才干',
                                example: 'The job requires exceptional leadership abilities. 这份工作需要出色的领导才能。'
                            },
                            {
                                text: '（法律上的）资格，权限',
                                example: 'She has the legal ability to enter into contracts. 她具有签订合同的法律资格。'
                            }
                        ]
                    }
                ],
                synonyms: [
                    { word: 'capacity', meaning: '能力，容量' },
                    { word: 'capability', meaning: '能力，才能' },
                    { word: 'talent', meaning: '天赋，才能' }
                ],
                nearSynonyms: [
                    { word: 'skill', meaning: '技能' },
                    { word: 'competence', meaning: '能力' },
                    { word: 'aptitude', meaning: '天资' }
                ],
                phrases: [
                    { phrase: 'ability to do sth', meaning: '做某事的能力' },
                    { phrase: 'to the best of one\'s ability', meaning: '尽某人最大努力' },
                    { phrase: 'reading/writing ability', meaning: '阅读/写作能力' }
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
                            {
                                text: '吸收（液体、气体等）',
                                example: 'Plants absorb water from the soil. 植物从土壤中吸收水分。'
                            },
                            {
                                text: '理解，掌握（知识）',
                                example: 'It takes time to absorb new information. 吸收新信息需要时间。'
                            },
                            {
                                text: '吸引（注意），使全神贯注',
                                example: 'She was absorbed in her book and didn\'t hear me. 她全神贯注地看书，没听见我的话。'
                            },
                            {
                                text: '吞并，兼并',
                                example: 'The large company absorbed several smaller firms. 这家大公司吞并了几家小公司。'
                            },
                            {
                                text: '承受（冲击、成本等）',
                                example: 'The company absorbed the increased costs. 公司承担了增加的成本。'
                            }
                        ]
                    }
                ],
                synonyms: [
                    { word: 'soak', meaning: '浸泡，吸收' },
                    { word: 'engross', meaning: '使全神贯注' },
                    { word: 'assimilate', meaning: '吸收，同化' }
                ],
                nearSynonyms: [
                    { word: 'take in', meaning: '吸收，理解' },
                    { word: 'incorporate', meaning: '合并，吸收' },
                    { word: 'digest', meaning: '消化，吸收' }
                ],
                phrases: [
                    { phrase: 'be absorbed in', meaning: '全神贯注于' },
                    { phrase: 'absorb knowledge', meaning: '吸收知识' },
                    { phrase: 'absorb the cost', meaning: '承担成本' }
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
                            {
                                text: '完成，实现',
                                example: 'We accomplished our goal ahead of schedule. 我们提前完成了目标。'
                            },
                            {
                                text: '达到，做到',
                                example: 'She accomplished the task with great efficiency. 她高效地完成了这项任务。'
                            },
                            {
                                text: '走完（路程）',
                                example: 'They accomplished the journey in three days. 他们在三天内完成了旅程。'
                            },
                            {
                                text: '使完美，使有造诣',
                                example: 'She is accomplished in both music and art. 她在音乐和艺术方面都有造诣。'
                            }
                        ]
                    }
                ],
                synonyms: [
                    { word: 'achieve', meaning: '达到，实现' },
                    { word: 'fulfill', meaning: '完成，履行' },
                    { word: 'execute', meaning: '执行，完成' }
                ],
                nearSynonyms: [
                    { word: 'complete', meaning: '完成' },
                    { word: 'attain', meaning: '达到' },
                    { word: 'realize', meaning: '实现' }
                ],
                phrases: [
                    { phrase: 'accomplish a task', meaning: '完成任务' },
                    { phrase: 'accomplish a goal', meaning: '实现目标' },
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
                            {
                                text: '准确的，精确的',
                                example: 'The clock is accurate to within a second. 这个时钟的误差在一秒以内。'
                            },
                            {
                                text: '正确的，无误的',
                                example: 'She gave an accurate description of the accident. 她对事故作了准确的描述。'
                            },
                            {
                                text: '精密的，精准的',
                                example: 'This instrument requires accurate measurements. 这个仪器需要精确的测量。'
                            }
                        ]
                    }
                ],
                synonyms: [
                    { word: 'precise', meaning: '精确的，准确的' },
                    { word: 'exact', meaning: '确切的，精确的' },
                    { word: 'correct', meaning: '正确的' }
                ],
                nearSynonyms: [
                    { word: 'true', meaning: '真实的' },
                    { word: 'reliable', meaning: '可靠的' },
                    { word: 'valid', meaning: '有效的' }
                ],
                phrases: [
                    { phrase: 'accurate information', meaning: '准确的信息' },
                    { phrase: 'be accurate in', meaning: '在...方面准确' },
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
                            {
                                text: '达到，实现',
                                example: 'He achieved his dream of becoming a doctor. 他实现了当医生的梦想。'
                            },
                            {
                                text: '完成，成功',
                                example: 'The company achieved record profits this year. 公司今年创下了创纪录的利润。'
                            },
                            {
                                text: '获得，赢得',
                                example: 'She achieved first prize in the competition. 她在比赛中获得了一等奖。'
                            },
                            {
                                text: '通过努力达到',
                                example: 'He achieved success through hard work. 他通过努力工作获得了成功。'
                            }
                        ]
                    }
                ],
                synonyms: [
                    { word: 'attain', meaning: '达到，获得' },
                    { word: 'accomplish', meaning: '完成，实现' },
                    { word: 'reach', meaning: '到达，达成' }
                ],
                nearSynonyms: [
                    { word: 'obtain', meaning: '获得' },
                    { word: 'secure', meaning: '获得，确保' },
                    { word: 'win', meaning: '赢得' }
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
                            {
                                text: '充足的，足够的',
                                example: 'We have adequate time to finish the project. 我们有足够的时间完成这个项目。'
                            },
                            {
                                text: '适当的，胜任的',
                                example: 'She is adequate to the task. 她能胜任这项任务。'
                            },
                            {
                                text: '勉强够的，差强人意的',
                                example: 'Her performance was adequate but not outstanding. 她的表现尚可，但并不出色。'
                            }
                        ]
                    }
                ],
                synonyms: [
                    { word: 'sufficient', meaning: '足够的，充分的' },
                    { word: 'enough', meaning: '足够的' },
                    { word: 'competent', meaning: '胜任的' }
                ],
                nearSynonyms: [
                    { word: 'satisfactory', meaning: '令人满意的' },
                    { word: 'acceptable', meaning: '可接受的' },
                    { word: 'suitable', meaning: '合适的' }
                ],
                phrases: [
                    { phrase: 'adequate resources', meaning: '充足的资源' },
                    { phrase: 'be adequate for', meaning: '对...足够' },
                    { phrase: 'adequate to the task', meaning: '胜任这项任务' }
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
                            {
                                text: '调整，调节',
                                example: 'You need to adjust the camera settings. 你需要调整相机的设置。'
                            },
                            {
                                text: '适应，习惯',
                                example: 'It took her a while to adjust to the new job. 她花了一段时间才适应新工作。'
                            },
                            {
                                text: '校正，校准',
                                example: 'Please adjust the microscope for better focus. 请调整显微镜以便更好地对焦。'
                            },
                            {
                                text: '整理，安排',
                                example: 'He adjusted his schedule to fit the meeting. 他调整了日程以适应会议。'
                            },
                            {
                                text: '解决（纠纷）',
                                example: 'They adjusted their differences peacefully. 他们和平地解决了分歧。'
                            }
                        ]
                    }
                ],
                synonyms: [
                    { word: 'adapt', meaning: '适应，改编' },
                    { word: 'regulate', meaning: '调节，控制' },
                    { word: 'tune', meaning: '调整，调音' }
                ],
                nearSynonyms: [
                    { word: 'modify', meaning: '修改' },
                    { word: 'alter', meaning: '改变' },
                    { word: 'accommodate', meaning: '适应' }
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
                            {
                                text: '前进，推进',
                                example: 'The troops advanced toward the enemy. 部队向敌人前进。'
                            },
                            {
                                text: '进步，进展',
                                example: 'Our research has advanced significantly. 我们的研究取得了重大进展。'
                            },
                            {
                                text: '提前，提早',
                                example: 'The meeting was advanced by one hour. 会议提前了一小时。'
                            },
                            {
                                text: '预付，垫付',
                                example: 'The company advanced him $1000 for travel expenses. 公司预付给他1000美元差旅费。'
                            },
                            {
                                text: '提出（建议等）',
                                example: 'He advanced a new theory at the conference. 他在会议上提出了一个新理论。'
                            }
                        ]
                    },
                    {
                        pos: 'n.',
                        definitions: [
                            {
                                text: '前进，进展',
                                example: 'The advance of the army was slow. 军队的前进很缓慢。'
                            },
                            {
                                text: '进步，改进',
                                example: 'There have been great advances in technology. 技术方面取得了巨大进步。'
                            },
                            {
                                text: '预付款项',
                                example: 'He asked for an advance on his salary. 他要求预支薪水。'
                            },
                            {
                                text: '（价格）上涨',
                                example: 'The advance in stock prices surprised analysts. 股价上涨让分析师感到意外。'
                            },
                            {
                                text: '友好表示',
                                example: 'Her advances were politely rejected. 她的友好表示被礼貌地拒绝了。'
                            }
                        ]
                    },
                    {
                        pos: 'adj.',
                        definitions: [
                            {
                                text: '预先的，提前的',
                                example: 'We need advance notice of your arrival. 我们需要提前收到你到达的通知。'
                            },
                            {
                                text: '先行的，先遣的',
                                example: 'The advance team arrived first. 先遣队最先到达。'
                            }
                        ]
                    }
                ],
                synonyms: [
                    { word: 'progress', meaning: '进步，进展' },
                    { word: 'proceed', meaning: '前进，继续' },
                    { word: 'forward', meaning: '向前推进' }
                ],
                nearSynonyms: [
                    { word: 'develop', meaning: '发展' },
                    { word: 'improve', meaning: '改进' },
                    { word: 'move forward', meaning: '前进' }
                ],
                phrases: [
                    { phrase: 'in advance', meaning: '提前，预先' },
                    { phrase: 'advance payment', meaning: '预付款' },
                    { phrase: 'advance warning', meaning: '预先警告' }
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
                            {
                                text: '优势，有利条件',
                                example: 'His experience gave him an advantage over others. 他的经验使他比别人有优势。'
                            },
                            {
                                text: '好处，利益',
                                example: 'There are many advantages to living in the city. 住在城市有很多好处。'
                            },
                            {
                                text: '优点，长处',
                                example: 'The main advantage of this plan is its simplicity. 这个计划的主要优点是简单。'
                            },
                            {
                                text: '（网球中的）局末平分后领先的一分',
                                example: 'She won the advantage and then the game. 她赢得了优势分，然后赢得了这一局。'
                            }
                        ]
                    },
                    {
                        pos: 'v.',
                        definitions: [
                            {
                                text: '有利于，有助于',
                                example: 'The new policy advantages small businesses. 新政策对小企业有利。'
                            },
                            {
                                text: '使处于有利地位',
                                example: 'His background advantages him in the job market. 他的背景使他在就业市场上处于有利地位。'
                            },
                            {
                                text: '利用',
                                example: 'We should advantage ourselves of this opportunity. 我们应该利用这个机会。'
                            }
                        ]
                    }
                ],
                synonyms: [
                    { word: 'benefit', meaning: '利益，好处' },
                    { word: 'edge', meaning: '优势，边缘' },
                    { word: 'upper hand', meaning: '优势' }
                ],
                nearSynonyms: [
                    { word: 'merit', meaning: '优点' },
                    { word: 'strength', meaning: '长处' },
                    { word: 'profit', meaning: '利益' }
                ],
                phrases: [
                    { phrase: 'take advantage of', meaning: '利用' },
                    { phrase: 'have an advantage over', meaning: '比...有优势' },
                    { phrase: 'to one\'s advantage', meaning: '对某人有利' }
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
