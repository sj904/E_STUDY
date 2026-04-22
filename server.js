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
            { id: 1, word: 'abandon', meaning: '放弃，抛弃', pronunciation: '/əˈbændən/' },
            { id: 2, word: 'ability', meaning: '能力，才能', pronunciation: '/əˈbɪləti/' },
            { id: 3, word: 'absorb', meaning: '吸收，理解', pronunciation: '/əbˈsɔːrb/' },
            { id: 4, word: 'accomplish', meaning: '完成，实现', pronunciation: '/əˈkɑːmplɪʃ/' },
            { id: 5, word: 'accurate', meaning: '准确的，精确的', pronunciation: '/ˈækjərət/' },
            { id: 6, word: 'achieve', meaning: '达到，实现', pronunciation: '/əˈtʃiːv/' },
            { id: 7, word: 'adequate', meaning: '充足的，适当的', pronunciation: '/ˈædɪkwət/' },
            { id: 8, word: 'adjust', meaning: '调整，适应', pronunciation: '/əˈdʒʌst/' },
            { id: 9, word: 'advance', meaning: '前进，进步', pronunciation: '/ədˈvæns/' },
            { id: 10, word: 'advantage', meaning: '优势，有利条件', pronunciation: '/ədˈvæntɪdʒ/' }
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
