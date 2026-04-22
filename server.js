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
                        ]
                    },
                    {
                        pos: 'n.',
                        definitions: [
                            '放任，狂热',
                            '尽情，无拘无束'
                        ]
                    }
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
                        ]
                    }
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
                        ]
                    }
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
                        ]
                    }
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
                        ]
                    }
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
                        ]
                    }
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
                        ]
                    }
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
                        ]
                    }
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
                        ]
                    },
                    {
                        pos: 'adj.',
                        definitions: [
                            '预先的，提前的',
                            '先行的，先遣的'
                        ]
                    }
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
                        ]
                    },
                    {
                        pos: 'v.',
                        definitions: [
                            '有利于，有助于',
                            '使处于有利地位',
                            '利用'
                        ]
                    }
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
